import { useId, useRef, useState, type PointerEvent } from "react";

type Point = [number,number];
export type Sketch = Point[][];

export function PaperSketch({value,onChange,locked}:{value:Sketch;onChange:(value:Sketch) => void;locked:boolean}) {
  const grid = useId();
  const pen = useRef<{id:number;points:Point[]} | null>(null);
  const [preview,setPreview] = useState<Point[]>([]);

  function location(event:PointerEvent<SVGSVGElement>):Point {
    const bounds = event.currentTarget.getBoundingClientRect();
    return [
      Math.max(0,Math.min(600,Math.round((event.clientX-bounds.x)*600/bounds.width))),
      Math.max(0,Math.min(360,Math.round((event.clientY-bounds.y)*360/bounds.height))),
    ];
  }
  function end(event:PointerEvent<SVGSVGElement>) {
    if (pen.current?.id !== event.pointerId) return;
    const points = pen.current.points;
    pen.current = null;
    setPreview([]);
    if (points.length >= 2) onChange([...value,points]);
  }
  return <details>
    <summary>Sketch or graph</summary>
    <div className="stack">
      <svg viewBox="0 0 600 360" aria-label="Sketch grid" className="paper-sketch-grid"
        onPointerDown={(event) => {
          if (locked || value.length >= 80 || pen.current || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          const points = [location(event)];
          pen.current = {id:event.pointerId,points};
          setPreview(points);
        }}
        onPointerMove={(event) => {
          const penState = pen.current;
          if (!penState || penState.id !== event.pointerId || penState.points.length >= 160) return;
          const point = location(event);
          const last = penState.points.at(-1);
          if (last?.[0] === point[0] && last[1] === point[1]) return;
          penState.points.push(point);
          setPreview([...penState.points]);
        }}
        onPointerUp={end} onPointerCancel={end}>
        <defs><pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#aab7bc" strokeWidth=".8" />
        </pattern></defs>
        <rect width="600" height="360" fill={`url(#${grid})`} />
        {[...value,preview].map((stroke,index) => <polyline key={index} fill="none" stroke="#102f49" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" points={stroke.map(([x,y]) => `${x},${y}`).join(" ")} />)}
      </svg>
      {!locked && <button type="button" className="button secondary" disabled={!value.length} onClick={() => onChange(value.slice(0,-1))}>Undo stroke</button>}
    </div>
  </details>;
}
