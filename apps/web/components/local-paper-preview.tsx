"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist/types/src/display/api";
import type { Worker as TextWorker } from "tesseract.js";

export type PaperRegion = {page:number;box:readonly number[];mask?:readonly (readonly number[])[]};
export type PdfSource = {sha256:string;citation:string;periodicTablePage?:number;periodicTableUrl?:string};
export type LocalPaper = PdfSource & {questions:Record<string,PaperRegion[]>};

export function LocalPaperPreview({paper,number,variant,regions,localCopyUrl,onDocument}:{
  paper:PdfSource;number:number;variant?:string;regions?:PaperRegion[];localCopyUrl?:string;
  onDocument?:(pdf:PDFDocumentProxy|null) => void;
}) {
  const [selected,setSelected] = useState<File|null>(null);
  const [pdf,setPdf] = useState<PDFDocumentProxy|null>(null);
  const [error,setError] = useState("");
  const [localCopyUnavailable,setLocalCopyUnavailable] = useState(false);
  const key = variant ? `${number}.${variant}` : String(number);

  useEffect(() => {
    if (!selected && !localCopyUrl) return;
    const controller = new AbortController();
    let close:(() => Promise<void>)|undefined;
    async function open() {
      try {
        const bytes = selected ? await selected.arrayBuffer() : await fetch(localCopyUrl!,{
          signal:controller.signal,
        }).then(response => {
          if (!response.ok) throw new Error("Copy unavailable");
          return response.arrayBuffer();
        });
        const digest = await crypto.subtle.digest("SHA-256",bytes);
        const sha256 = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2,"0")).join("");
        if (controller.signal.aborted) return;
        if (sha256 !== paper.sha256) {
          if (selected) setError("This PDF differs from the reviewed scan. Open the linked copy to use the question crops.");
          else setLocalCopyUnavailable(true);
          return;
        }
        const { getDocument, GlobalWorkerOptions } = await import("pdfjs-dist");
        if (controller.signal.aborted) return;
        GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs",import.meta.url).href;
        const task = getDocument({data:new Uint8Array(bytes),wasmUrl:new URL("/ocr/pdf-wasm/",window.location.href).href,
          disableWorkerRendering:true,enableXfa:false,stopAtErrors:true});
        close = () => task.destroy();
        const loaded = await task.promise;
        if (!controller.signal.aborted) {
          setPdf(loaded);
          onDocument?.(loaded);
        }
      } catch {
        if (controller.signal.aborted) return;
        if (selected) setError("The PDF could not be opened. You can still read the question in the source PDF.");
        else setLocalCopyUnavailable(true);
      }
    }
    void open();
    return () => {
      controller.abort();
      void close?.().catch(() => {});
    };
  },[selected,paper.sha256,localCopyUrl,onDocument]);

  const showPicker = !localCopyUrl || localCopyUnavailable;
  const opening = !pdf && !error && (selected || (localCopyUrl && !localCopyUnavailable));
  return <div className="pp-local-preview">
    {showPicker && <details className="pp-info" open>
      <summary>Crop questions from your PDF</summary>
      <p>Choose the <a href={paper.citation} target="_blank" rel="noreferrer">reviewed copy</a> from your device. The file stays in this browser session.</p>
      <label className="form">Choose PDF
        <input type="file" accept="application/pdf,.pdf" onChange={event => {
          setPdf(null);
          onDocument?.(null);
          setError("");
          setSelected(event.currentTarget.files?.[0] ?? null);
        }} />
      </label>
    </details>}
    {error && <p role="alert">{error}</p>}
    {opening && <p role="status">Loading question…</p>}
    {pdf && regions?.map(region => <QuestionCrop key={`${key}:${region.page}`} pdf={pdf} region={region} number={number} />)}
  </div>;
}

export function PdfChoiceImage({pdf,region}:{pdf:PDFDocumentProxy;region:PaperRegion}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status,setStatus] = useState<"loading"|"ready"|"unavailable">("loading");
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let task:RenderTask|undefined;
    void pdf.getPage(region.page).then(page => {
      if (disposed) return;
      task = renderCrop(page,region,canvas);
      return task.promise;
    }).then(() => {
      if (!disposed) setStatus("ready");
    }).catch(() => {
      if (!disposed) setStatus("unavailable");
    });
    return () => {
      disposed = true;
      task?.cancel();
    };
  },[pdf,region]);
  return <>
    <canvas className="pp-pdf-choice" ref={canvasRef} aria-hidden="true" hidden={status !== "ready"}
      style={{width:Math.ceil(870*(region.box[2]-region.box[0]))}} />
    {status === "unavailable" && <small>See this option in the question</small>}
  </>;
}

function renderCrop(page:Awaited<ReturnType<PDFDocumentProxy["getPage"]>>,region:PaperRegion,canvas:HTMLCanvasElement) {
  const [left,top,right,bottom] = region.box;
  const size = page.getViewport({scale:1});
  const viewport = page.getViewport({scale:1500/size.width});
  canvas.width = Math.ceil((right-left)*viewport.width);
  canvas.height = Math.ceil((bottom-top)*viewport.height);
  return page.render({canvas,viewport,annotationMode:0,
    transform:[1,0,0,1,-left*viewport.width,-top*viewport.height]});
}

function QuestionCrop({pdf,region,number}:{pdf:PDFDocumentProxy;region:PaperRegion;number:number}) {
  const [ready,setReady] = useState(false);
  const [error,setError] = useState("");
  const [text,setText] = useState("");
  const [textLayerChecked,setTextLayerChecked] = useState(false);
  const [zoomed,setZoomed] = useState(false);
  const [recognize,setRecognize] = useState(false);
  const [ocr,setOcr] = useState<{text?:string;error?:string}|null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let rendering:RenderTask|undefined;
    const [left,top,right,bottom] = region.box;

    async function show(element:HTMLCanvasElement) {
      try {
        const page = await pdf.getPage(region.page);
        if (disposed) return;
        const viewport = page.getViewport({scale:1500/page.getViewport({scale:1}).width});
        rendering = renderCrop(page,region,element);
        await rendering.promise;
        if (disposed) return;
        const context = element.getContext("2d");
        if (context && region.mask) {
          context.fillStyle = "#fff";
          for (const [x,y,xEnd,yEnd] of region.mask) {
            context.fillRect((x-left)*viewport.width,(y-top)*viewport.height,(xEnd-x)*viewport.width,(yEnd-y)*viewport.height);
          }
        }
        setReady(true);
        const content = await page.getTextContent();
        const selection = content.items.flatMap(item => {
          if (!("str" in item)) return [];
          const [x,y] = viewport.convertToViewportPoint(item.transform[4],item.transform[5]);
          if (x<left*viewport.width || x>right*viewport.width || y<top*viewport.height || y>bottom*viewport.height) return [];
          return item.str+(item.hasEOL ? "\n" : " ");
        }).join("").trim();
        if (!disposed) setText(selection);
      } catch {
        if (!disposed) setError("This question crop could not be shown. Open the source PDF to continue.");
      } finally {
        if (!disposed) setTextLayerChecked(true);
      }
    }
    void show(canvas);
    return () => {
      disposed = true;
      rendering?.cancel();
    };
  },[pdf,region]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!recognize || !canvas) return;
    const controller = new AbortController();
    let worker:TextWorker|undefined;
    async function read(element:HTMLCanvasElement) {
      try {
        const { createWorker, OEM } = await import("tesseract.js");
        if (controller.signal.aborted) return;
        worker = await createWorker("eng",OEM.LSTM_ONLY,{
          workerPath:new URL("tesseract.js/dist/worker.min.js",import.meta.url).href,
          corePath:new URL("tesseract.js-core/tesseract-core-lstm.wasm.js",import.meta.url).href,
          langPath:new URL("/ocr/",window.location.href).href,workerBlobURL:false,
        });
        if (controller.signal.aborted) return;
        const {data:result} = await worker.recognize(element);
        if (!controller.signal.aborted) {
          const recognized = result.text.trim();
          setOcr(recognized ? {text:recognized} : {error:"No text could be read from this scan."});
        }
      } catch {
        if (!controller.signal.aborted) setOcr({error:"Text recognition failed. The original crop is still available."});
      } finally {
        await worker?.terminate().catch(() => {});
      }
    }
    void read(canvas);
    return () => {
      controller.abort();
      void worker?.terminate().catch(() => {});
    };
  },[recognize]);

  return <>
    {!ready && !error && <p role="status">Loading Question {number}…</p>}
    {!ready && error && <p role="alert">{error}</p>}
    {ready && <div className="pp-tools">
      <span>PDF page {region.page}</span>
      <button type="button" className="button secondary" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
        {zoomed ? "Fit crop to width" : "Enlarge crop"}
      </button>
    </div>}
    <div className="pp-local-scroll" hidden={!ready} tabIndex={ready && zoomed ? 0 : undefined}
      role={zoomed ? "region" : undefined} aria-label={zoomed ? `Scroll enlarged crop on PDF page ${region.page}` : undefined}>
      <canvas ref={canvasRef} className={zoomed ? "is-zoomed" : undefined} role="img"
        aria-label={`Original crop of Question ${number}, PDF page ${region.page}`} />
    </div>
    {ready && text && <details className="pp-info">
      <summary>Read the PDF text</summary>
      <p className="pp-local-text">{text}</p>
    </details>}
    {ready && textLayerChecked && !text && <>
      {!recognize && <div><button type="button" className="button secondary" onClick={() => setRecognize(true)}>Extract text from scan</button></div>}
      {recognize && !ocr && <p role="status">Reading the scan on this device…</p>}
      {ocr?.error && <p role="status">{ocr.error}</p>}
      {ocr?.text && <details className="pp-info" open>
        <summary>Extracted text</summary>
        <p className="muted">Check formulas, symbols and diagrams against the scan.</p>
        <p className="pp-local-text">{ocr.text}</p>
      </details>}
    </>}
  </>;
}
