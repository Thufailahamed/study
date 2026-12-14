import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ArchivePaperExercise } from "@/components/archive-paper-exercise";
import type { PaperQuestion, Variant } from "@/components/paper-exercise";
import type { PaperRegion } from "@/components/local-paper-preview";
import archive from "../../../../../../infrastructure/exam-archive/al-1997-2026.json";
import data from "../../../../../../infrastructure/exam-archive/al-physics-en-paper-i.keys.json";
import regions from "../../../../../../infrastructure/exam-archive/al-physics-en-paper-i.regions.json";
import writtenRegions from "../../../../../../infrastructure/exam-archive/al-physics-en-paper-ii.regions.json";

type PrintedKey = {source:string;options:(number|number[]|null)[]};
const keys:Record<string,PrintedKey|{sameAs:string}> = data;
const sources = new Map(archive.records.map(record => [record.id,record]));
const reviewedRegions:Record<string,PaperRegion[]> = regions;
const reviewedWrittenRegions:Record<string,Record<string,PaperRegion[]>> = writtenRegions;
function validBox(box:readonly number[]) {
  return box.length === 4 && box.every(n => Number.isFinite(n) && n>=0 && n<=1) && box[0]<box[2] && box[1]<box[3];
}

export const metadata = {title:"A/L Physics practice paper"};

export default async function Page({params,searchParams}:{params:Promise<{paper:string}>;searchParams:Promise<{part?:string}>}) {
  const {paper:id} = await params;
  const {part} = await searchParams;
  if (!Object.hasOwn(keys,id)) notFound();
  const reference = keys[id];
  const key = "sameAs" in reference ? keys[reference.sameAs] : reference;
  const paper = sources.get(id);
  if (!paper || !key || !("options" in key) || key.options.length !== 50) notFound();
  const variant = id === "physics-2020-en-old-scheme" ? "Old" : paper.syllabus_variant;
  const label = `${paper.label_year}${variant ? ` ${variant} Syllabus` : ""}`;
  if (part === "II") return <WrittenPaper id={id} label={label} year={paper.label_year} />;

  const questions = archive.questions.filter(question => question.paper_id === id && question.part === "I")
    .sort((left,right) => Number(left.number[0])-Number(right.number[0]));
  if (questions.length !== 50) throw new Error(`Incomplete Physics Paper I index: ${id}.`);
  const items:PaperQuestion[] = questions.map(({number:[printedNumber],source_paper_id,pdf_page},index) => {
    const number = Number(printedNumber);
    const source = sources.get(source_paper_id ?? id);
    const choices = key.options[index];
    const options = choices === null ? [] : Array.isArray(choices) ? choices : [choices];
    if (number !== index+1 || !source?.pdf_url ||
      new Set(options).size !== options.length || options.some(option => !Number.isInteger(option) || option < 1 || option > 5)) {
      throw new Error(`Invalid Physics Paper I source or marking data for question ${number} in ${id}.`);
    }
    return {number,diagrams:[],sourceLink:{url:`${source.pdf_url}#page=${pdf_page}`,page:pdf_page},
      accepted:options.length ? options.map(option => option-1) : undefined};
  });

  const boxes = reviewedRegions[id];
  const localPaper = boxes && boxes.length === items.length && paper.sha256 && paper.pdf_url
    ? {questions:Object.fromEntries(boxes.map((region,index) => [index+1,[region]])),sha256:paper.sha256,citation:paper.pdf_url}
    : undefined;
  if (localPaper && boxes.some(({page,box,mask},index) => page !== items[index].sourceLink?.page ||
    !validBox(box) || mask?.some(rect => !validBox(rect)))) {
    throw new Error(`Invalid preview coordinates for ${id}.`);
  }
  return <div className="stack pp-page">
    <Link href={`/practice/physics-archive?paper=${id}`} className="back-link"><ArrowLeft size={16} /> Physics paper archive</Link>
    <header className="page-intro pp-intro">
      <div><h1>{label} A/L Physics · Paper I answer sheet</h1>
        <p>{localPaper ? "Choose the reviewed PDF to display questions here or open each question in the source." : "Open the PDF for each question and select an answer here."} Your progress is saved on this device.</p></div>
    </header>
    <ArchivePaperExercise key={`${id}:I`} items={items} localPaper={localPaper} storageKey={`paper-answer-sheet:${id}`} paper={{
      publisher:"Department of Examinations, Sri Lanka",
      code:`${paper.label_year} · 01 E I`,
      instructions:"Choose one option per question. The original Paper I allows two hours.",
      written:false,
      readingMinutes:0,
    }} />
    <a className="text-link" href={key.source} target="_blank" rel="noreferrer">Open Paper I marking scheme <ExternalLink size={14} /></a>
  </div>;
}

function WrittenPaper({id,label,year}:{id:string;label:string;year:string}) {
  const paper = sources.get(id);
  if (!Object.hasOwn(reviewedWrittenRegions,id) || !paper?.sha256 || !paper.pdf_url) notFound();
  const questions = reviewedWrittenRegions[id];
  const citation = paper.pdf_url;
  const markingKey = keys[id];
  const references = archive.questions.filter(question => question.paper_id === id && question.part === "II");
  const items:PaperQuestion[] = references.filter(question => question.number.length === 1).map(reference => {
    const number = Number(reference.number[0]);
    const alternatives = references.filter(question => question.number.length === 2 && Number(question.number[0]) === number);
    const sourceLink = (page:number) => ({url:`${citation}#page=${page}`,page});
    return {number,section:reference.section as Variant,diagrams:[],sourceLink:sourceLink(reference.pdf_page),
      alternatives:alternatives.length ? alternatives.map(({number:[,label],pdf_page}) =>
        ({label:label as Variant,diagrams:[],sourceLink:sourceLink(pdf_page)})) : undefined};
  }).sort((left,right) => left.number-right.number);
  const cropReferences = items.flatMap(item => item.alternatives
    ? item.alternatives.map(alternative => [`${item.number}.${alternative.label}`,alternative.sourceLink?.page] as const)
    : [[String(item.number),item.sourceLink?.page] as const]);
  if (items.length !== 10 || items.some((item,index) => item.number !== index+1) ||
    cropReferences.length !== Object.keys(questions).length || cropReferences.some(([key,page]) => {
      const regions = questions[key];
      return !regions?.length || regions[0].page !== page ||
        regions.some((region,index) => !validBox(region.box) || region.page !== regions[0].page+index ||
          region.mask?.some(rect => !validBox(rect)));
    })) throw new Error(`Incomplete or invalid Physics Paper II previews for ${id}.`);
  return <div className="stack pp-page">
    <Link href={`/practice/physics-archive?paper=${id}`} className="back-link"><ArrowLeft size={16} /> Physics paper archive</Link>
    <header className="page-intro pp-intro">
      <div><h1>{label} A/L Physics · Paper II practice</h1>
        <p>Choose the reviewed PDF to display the diagrams and question continuations. Written responses and sketches save on this device.</p></div>
    </header>
    <ArchivePaperExercise key={`${id}:II`} items={items} localPaper={{questions,citation,sha256:paper.sha256}} storageKey={`paper-written-practice:${id}`} paper={{
      publisher:"Department of Examinations, Sri Lanka",
      code:`${year} · 01 E II`,
      instructions:"Answer all four structured questions in Part A and four essays in Part B. Use g = 10 m/s². For questions 9 and 10, answer one alternative each if selected.",
      written:true,
      readingMinutes:10,
    }} />
    {markingKey && "source" in markingKey && <a href={markingKey.source.split("#")[0]}
      className="text-link" target="_blank" rel="noreferrer">Open marking scheme scan <ExternalLink size={14} /></a>}
  </div>;
}
