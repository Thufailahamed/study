"use client";

import { Check, Lightbulb, RotateCcw, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Block } from "@/lib/notes/types";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

function Activity({ kind, prompt, onReset, children }: { kind: string; prompt: string; onReset?: () => void; children: ReactNode }) {
  return <div className="nb-activity">
    <div className="nb-activity-head">
      <span>{kind}</span>
      {onReset && <button type="button" onClick={onReset}><RotateCcw size={13} aria-hidden />Start again</button>}
    </div>
    <p className="nb-prompt">{prompt}</p>
    {children}
  </div>;
}

export function Quiz({ block }: { block: Of<"quiz"> }) {
  const [picked, setPicked] = useState<number>();
  const answered = picked !== undefined;
  return <Activity kind="Check yourself" prompt={block.question} onReset={answered ? () => setPicked(undefined) : undefined}>
    <div className="nb-options">{block.options.map((option, index) => {
      const state = !answered ? "" : index === block.answer ? "right" : index === picked ? "wrong" : "";
      return <button type="button" key={option} className={state} disabled={answered} onClick={() => setPicked(index)}>
        <span>{String.fromCharCode(65 + index)}</span>{option}
        {state === "right" && <Check size={16} aria-label="Correct answer" />}
        {state === "wrong" && <X size={16} aria-label="Your answer, not correct" />}
      </button>;
    })}</div>
    <div role="status">{answered && <p className="nb-why"><strong>{picked === block.answer ? "Correct." : "Not quite."}</strong> {block.why}</p>}</div>
  </Activity>;
}

export function Think({ block }: { block: Of<"think"> }) {
  const [open, setOpen] = useState(false);
  return <Activity kind="Stop and think" prompt={block.question}>
    <button type="button" className="nb-reveal" aria-expanded={open} onClick={() => setOpen(!open)}>
      <Lightbulb size={15} aria-hidden />{open ? "Hide the answer" : "Think first, then show the answer"}
    </button>
    {open && <p className="nb-why">{block.answer}</p>}
  </Activity>;
}

export function Cards({ block }: { block: Of<"cards"> }) {
  const [turned, setTurned] = useState<number[]>([]);
  return <Activity kind="Flip cards" prompt={block.prompt} onReset={turned.length ? () => setTurned([]) : undefined}>
    <div className="nb-cards">{block.cards.map((card, index) => {
      const back = turned.includes(index);
      return <button type="button" key={card.front} aria-pressed={back}
        onClick={() => setTurned(back ? turned.filter((item) => item !== index) : [...turned, index])}>
        <span>{back ? card.back : card.front}</span><small>{back ? "Show question" : "Show explanation"}</small>
      </button>;
    })}</div>
  </Activity>;
}

export function Sort({ block }: { block: Of<"sort"> }) {
  const [chosen, setChosen] = useState<Record<number, number>>({});
  const right = block.items.filter((item, index) => chosen[index] === item.group).length;
  return <Activity kind="Sort it" prompt={block.prompt} onReset={Object.keys(chosen).length ? () => setChosen({}) : undefined}>
    <ul className="nb-sort">{block.items.map((item, index) => {
      const solved = chosen[index] === item.group;
      return <li key={item.text} className={solved ? "solved" : undefined}>
        <p>{item.text}</p>
        <div role="group" aria-label={item.text}>{block.groups.map((group, value) =>
          <button type="button" key={group} aria-pressed={chosen[index] === value} disabled={solved}
            className={chosen[index] === value ? (solved ? "right" : "wrong") : undefined}
            onClick={() => setChosen({ ...chosen, [index]: value })}>{group}</button>)}
        </div>
        {solved && item.why && <small>{item.why}</small>}
      </li>;
    })}</ul>
    <p className="nb-score" role="status">{right} of {block.items.length} sorted{right === block.items.length ? ". All correct!" : ""}</p>
  </Activity>;
}

export function Order({ block }: { block: Of<"order"> }) {
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<string>();
  // A fixed mix, so the server and the browser draw the same list.
  const mixed = block.steps.map((_, index) => block.steps[(index * 5 + 3) % block.steps.length]!);
  const shown = new Set(mixed).size === block.steps.length ? mixed : [...block.steps].reverse();
  function pick(step: string) {
    if (step === block.steps[placed]) { setPlaced(placed + 1); setWrong(undefined); }
    else setWrong(step);
  }
  return <Activity kind="Put in order" prompt={block.prompt} onReset={placed || wrong ? () => { setPlaced(0); setWrong(undefined); } : undefined}>
    {placed > 0 && <ol className="nb-ordered">{block.steps.slice(0, placed).map((step) => <li key={step}>{step}</li>)}</ol>}
    <div className="nb-choices">{shown.filter((step) => block.steps.indexOf(step) >= placed).map((step) =>
      <button type="button" key={step} className={wrong === step ? "wrong" : undefined} onClick={() => pick(step)}>{step}</button>)}
    </div>
    <p className="nb-score" role="status">{placed === block.steps.length ? "That is the whole method. Well done!" : wrong ? "Not that one yet. What has to happen first?" : ""}</p>
  </Activity>;
}

const superscript = (value: number) => String(value).replace(/./g, (char) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(char)] ?? "⁻");

export function Scale({ block }: { block: Of<"scale"> }) {
  const [index, setIndex] = useState(Math.floor(block.stops.length / 2));
  const stop = block.stops[index]!;
  return <Activity kind="Explore" prompt={block.prompt}>
    <div className="nb-scale">
      <p className="nb-scale-power">10{superscript(stop.power)}<span> m</span></p>
      <div><strong>{stop.name}</strong><p>{stop.text}</p></div>
    </div>
    <input type="range" min={0} max={block.stops.length - 1} value={index} onChange={(event) => setIndex(Number(event.target.value))}
      aria-label="Size" aria-valuetext={`${stop.name}, about ten to the power ${stop.power} metres`} />
    <div className="nb-scale-ends"><span>Smaller</span><span>Larger</span></div>
  </Activity>;
}

/** Simple pendulum with the small-angle correction, g = 9.81 m s⁻². */
const periodOf = (length: number, degrees: number) => 2 * Math.PI * Math.sqrt(length / 9.81) * (1 + (degrees * Math.PI / 180) ** 2 / 16);

export function Pendulum({ block }: { block: Of<"pendulum"> }) {
  const [length, setLength] = useState(1);
  const [mass, setMass] = useState(100);
  const [angle, setAngle] = useState(10);
  const [readings, setReadings] = useState<{ length: number; mass: number; angle: number; ten: number }[]>([]);
  const period = periodOf(length, angle);
  const string = 50 + length * 70;
  const controls = [
    { label: "Length of string", value: length, set: setLength, min: 0.2, max: 2, step: 0.1, text: `${length.toFixed(1)} m` },
    { label: "Mass of bob", value: mass, set: setMass, min: 50, max: 500, step: 50, text: `${mass} g` },
    { label: "Size of swing", value: angle, set: setAngle, min: 5, max: 15, step: 5, text: `${angle}°` },
  ];
  return <Activity kind="Virtual experiment" prompt={block.prompt} onReset={readings.length ? () => setReadings([]) : undefined}>
    <div className="nb-lab">
      <svg viewBox="0 0 240 220" role="img" aria-label={`Pendulum of length ${length.toFixed(1)} metres swinging`}>
        <path d="M70 12h100" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <g key={`${period}-${angle}`} className="nb-swing" style={{ "--swing": `${angle}deg`, animationDuration: `${period}s` } as React.CSSProperties}>
          <line x1="120" y1="14" x2="120" y2={14 + string} stroke="currentColor" strokeWidth="2" />
          <circle cx="120" cy={14 + string} r={8 + mass / 60} fill="var(--hue)" />
        </g>
      </svg>
      <div className="nb-controls">
        {controls.map(({ label, value, set, min, max, step, text }) => <label key={label}>
          <span>{label}<strong>{text}</strong></span>
          <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => set(Number(event.target.value))} />
        </label>)}
        <button type="button" className="nb-record" onClick={() => setReadings([...readings, { length, mass, angle, ten: Math.round(period * 100) / 10 }].slice(-8))}>Time 10 swings</button>
      </div>
    </div>
    {readings.length > 0 ? <div className="nb-table"><table>
      <caption className="sr-only">Your pendulum readings</caption>
      <thead><tr><th>Length / m</th><th>Mass / g</th><th>Swing / °</th><th>10 swings / s</th><th>Period / s</th></tr></thead>
      <tbody>{readings.map((row, index) => <tr key={index}><td>{row.length.toFixed(1)}</td><td>{row.mass}</td><td>{row.angle}</td><td>{row.ten.toFixed(1)}</td><td>{(row.ten / 10).toFixed(2)}</td></tr>)}</tbody>
    </table></div> : <p className="nb-score">Your readings will appear here.</p>}
  </Activity>;
}

const PREFIXES = [
  { symbol: "T", name: "tera", power: 12 },
  { symbol: "G", name: "giga", power: 9 },
  { symbol: "M", name: "mega", power: 6 },
  { symbol: "k", name: "kilo", power: 3 },
  { symbol: "h", name: "hecto", power: 2 },
  { symbol: "da", name: "deca", power: 1 },
  { symbol: "", name: "(base)", power: 0 },
  { symbol: "d", name: "deci", power: -1 },
  { symbol: "c", name: "centi", power: -2 },
  { symbol: "m", name: "milli", power: -3 },
  { symbol: "μ", name: "micro", power: -6 },
  { symbol: "n", name: "nano", power: -9 },
  { symbol: "p", name: "pico", power: -12 },
  { symbol: "f", name: "femto", power: -15 },
];

function formatSci(value: number) {
  if (!Number.isFinite(value) || value === 0) return { coeff: "0", exp: 0 };
  const exp = Math.floor(Math.log10(Math.abs(value)));
  const coeff = value / 10 ** exp;
  return { coeff: Number(coeff.toPrecision(6)).toString(), exp };
}

export function PrefixLab({ block }: { block: Of<"prefix"> }) {
  const unit = block.unit ?? "m";
  const [amount, setAmount] = useState("25");
  const [fromIdx, setFromIdx] = useState(8); // centi
  const [toIdx, setToIdx] = useState(6); // base
  const [dim, setDim] = useState<1 | 2 | 3>(1);

  const from = PREFIXES[fromIdx]!;
  const to = PREFIXES[toIdx]!;
  const num = Number(amount);
  const valid = amount.trim() !== "" && Number.isFinite(num);
  const shift = (from.power - to.power) * dim;
  const converted = valid ? num * 10 ** shift : 0;
  const sci = formatSci(converted);
  const dimSuffix = dim === 1 ? "" : dim === 2 ? "²" : "³";

  return <Activity kind="Interactive converter" prompt={block.prompt} onReset={() => { setAmount("25"); setFromIdx(8); setToIdx(6); setDim(1); }}>
    <div className="nb-prefix-dims" role="group" aria-label="Unit power">
      {([1, 2, 3] as const).map((d) => (
        <button key={d} type="button" aria-pressed={dim === d} onClick={() => setDim(d)}>
          {d === 1 ? `Length (${unit})` : d === 2 ? `Area (${unit}²)` : `Volume (${unit}³)`}
        </button>
      ))}
    </div>
    <div className="nb-prefix-grid">
      <label>
        <span>Value</span>
        <input type="number" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <label>
        <span>From unit</span>
        <select value={fromIdx} onChange={(e) => setFromIdx(Number(e.target.value))}>
          {PREFIXES.map((p, i) => <option key={p.name} value={i}>{p.symbol}{unit}{dimSuffix} — {p.name} (10{superscript(p.power)})</option>)}
        </select>
      </label>
      <label>
        <span>To unit</span>
        <select value={toIdx} onChange={(e) => setToIdx(Number(e.target.value))}>
          {PREFIXES.map((p, i) => <option key={p.name} value={i}>{p.symbol}{unit}{dimSuffix} — {p.name} (10{superscript(p.power)})</option>)}
        </select>
      </label>
    </div>
    <div className="nb-prefix-out" role="status">
      {valid ? <>
        <p className="nb-prefix-eq">
          <strong>{amount} {from.symbol}{unit}{dimSuffix}</strong> = <strong>{sci.coeff} × 10{superscript(sci.exp)} {to.symbol}{unit}{dimSuffix}</strong>
        </p>
        <p className="nb-prefix-step">
          Factor: (10{superscript(from.power)} / 10{superscript(to.power)}){dim > 1 ? superscript(dim) : ""} = 10{superscript(shift)}
        </p>
      </> : <p className="nb-score">Enter a valid number to convert.</p>}
    </div>
  </Activity>;
}

export function DeriveLab({ block }: { block: Of<"derive"> }) {
  const [selected, setSelected] = useState(0);
  const [hideBase, setHideBase] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const q = block.quantities[selected]!;

  return <Activity kind="Unit explorer" prompt={block.prompt}>
    <div className="nb-derive-tabs" role="tablist" aria-label="Derived quantities">
      {block.quantities.map((item, idx) => (
        <button key={item.name} type="button" role="tab" aria-selected={selected === idx}
          onClick={() => { setSelected(idx); setRevealed(false); }}>
          {item.name}
        </button>
      ))}
    </div>
    <div className="nb-derive-card">
      <div className="nb-derive-top">
        <div>
          <strong>{q.name} ({q.symbol})</strong>
          <span>Defining relation: {q.formula}</span>
        </div>
        <button type="button" className="nb-derive-mode" onClick={() => { setHideBase(!hideBase); setRevealed(false); }}>
          {hideBase ? "Study mode" : "Quiz mode"}
        </button>
      </div>
      <dl className="nb-derive-grid">
        <div><dt>Derived SI unit</dt><dd>{q.derived}</dd></div>
        <div>
          <dt>In SI base units</dt>
          <dd>
            {!hideBase || revealed ? q.base : (
              <button type="button" className="nb-reveal" onClick={() => setRevealed(true)}>Reveal base units</button>
            )}
          </dd>
        </div>
      </dl>
      <p className="nb-derive-note">{q.note}</p>
    </div>
  </Activity>;
}

export function DimLab({ block }: { block: Of<"dimcheck"> }) {
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const item = block.cases[idx]!;
  const answered = guess !== null;
  const correct = guess === item.valid;

  return <Activity kind="Equation tester" prompt={block.prompt} onReset={() => { setIdx(0); setGuess(null); }}>
    <div className="nb-derive-tabs" role="tablist" aria-label="Equations to test">
      {block.cases.map((c, i) => (
        <button key={c.equation} type="button" role="tab" aria-selected={idx === i}
          onClick={() => { setIdx(i); setGuess(null); }}>
          {c.equation}
        </button>
      ))}
    </div>
    <div className="nb-derive-card">
      <p className="nb-dim-eq">{item.equation}</p>
      <div className="nb-dim-btns">
        <button type="button" className={answered ? (item.valid ? "right" : guess === true ? "wrong" : "") : ""}
          disabled={answered} onClick={() => setGuess(true)}>
          Dimensionally consistent
        </button>
        <button type="button" className={answered ? (!item.valid ? "right" : guess === false ? "wrong" : "") : ""}
          disabled={answered} onClick={() => setGuess(false)}>
          Dimensionally invalid
        </button>
      </div>
      {answered && (
        <div className="nb-dim-result" role="status">
          <p className="nb-why">
            <strong>{correct ? "Correct." : "Not quite."}</strong> {item.note}
          </p>
          <ul className="nb-dim-terms">
            {item.terms.map((t) => (
              <li key={t.label}><span>{t.label}</span><code>{t.dims}</code></li>
            ))}
          </ul>
          {item.valid && !item.physicallyRight && (
            <p className="nb-dim-warn">Careful: dimensionally consistent, but missing the true numerical factor—so it is physically wrong!</p>
          )}
        </div>
      )}
    </div>
  </Activity>;
}

export function VernierLab({ block }: { block: Of<"vernier"> }) {
  const [divs, setDivs] = useState<10 | 20>(10);
  const [rawMm, setRawMm] = useState(12.6);
  const [zeroMm, setZeroMm] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [reveal, setReveal] = useState(false);

  const lc = divs === 10 ? 0.1 : 0.05; // mm
  const shownMm = Math.round((rawMm + zeroMm) / lc) * lc;
  const msr = Math.floor(shownMm + 1e-9);
  const vsd = Math.round((shownMm - msr) / lc);
  const correctedMm = Math.round((shownMm - zeroMm) * 100) / 100;
  const pxPerMm = 14;
  const vernierSpan = divs === 10 ? 9 : 19;

  return <Activity kind="Virtual instrument" prompt={block.prompt} onReset={() => { setRawMm(12.6); setZeroMm(0); setReveal(false); }}>
    <div className="nb-inst-bar">
      <div className="nb-prefix-dims" role="group" aria-label="Vernier scale divisions">
        <button type="button" aria-pressed={divs === 10} onClick={() => { setDivs(10); setReveal(false); }}>10 div (LC 0.01 cm)</button>
        <button type="button" aria-pressed={divs === 20} onClick={() => { setDivs(20); setReveal(false); }}>20 div (LC 0.005 cm)</button>
      </div>
      <button type="button" className="nb-derive-mode" onClick={() => { setQuizMode(!quizMode); setReveal(false); }}>
        {quizMode ? "Show reading" : "Test yourself"}
      </button>
    </div>

    <div className="nb-inst-svg">
      <svg viewBox="0 0 460 118" role="img" aria-label={`Vernier caliper showing ${(shownMm / 10).toFixed(3)} cm`}>
        <rect x="8" y="10" width="444" height="46" rx="6" fill="var(--paper)" stroke="var(--line)" />
        {Array.from({ length: 31 }, (_, mm) => {
          const x = 22 + mm * pxPerMm;
          const major = mm % 10 === 0;
          const mid = mm % 5 === 0;
          return <g key={mm}>
            <line x1={x} y1={56} x2={x} y2={major ? 30 : mid ? 38 : 44} stroke="currentColor" strokeWidth={major ? 1.8 : 1} />
            {major && <text x={x} y={24} textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">{mm / 10}</text>}
          </g>;
        })}
        <text x="442" y="24" textAnchor="end" fontSize="10" fill="var(--muted)">cm</text>

        <g transform={`translate(${shownMm * pxPerMm}, 0)`}>
          <rect x="14" y="58" width={vernierSpan * pxPerMm + 22} height="48" rx="6" fill="color-mix(in srgb, var(--hue) 22%, var(--paper))" stroke="var(--ink)" strokeWidth="1.3" />
          {Array.from({ length: divs + 1 }, (_, v) => {
            const x = 22 + v * (vernierSpan / divs) * pxPerMm;
            const match = v === vsd;
            return <g key={v}>
              <line x1={x} y1={58} x2={x} y2={v % 5 === 0 ? 80 : 72} stroke={match ? "#2f855a" : "currentColor"} strokeWidth={match ? 2.2 : 1} />
              {(divs === 10 || v % 2 === 0) && (
                <text x={x} y={95} textAnchor="middle" fontSize="9.5" fontWeight={match ? "700" : "500"} fill={match ? "#2f855a" : "currentColor"}>
                  {divs === 10 ? v : v / 2}
                </text>
              )}
            </g>;
          })}
        </g>
      </svg>
    </div>

    <div className="nb-inst-controls">
      <label>
        <span>True gap<strong>{(rawMm / 10).toFixed(2)} cm ({rawMm.toFixed(1)} mm)</strong></span>
        <input type="range" min={0} max={18} step={0.1} value={rawMm} onChange={(e) => { setRawMm(Number(e.target.value)); setReveal(false); }} />
      </label>
      <label>
        <span>Zero error</span>
        <select value={zeroMm} onChange={(e) => { setZeroMm(Number(e.target.value)); setReveal(false); }}>
          <option value={0}>None (0.00 cm)</option>
          <option value={0.3}>Positive (+0.03 cm)</option>
          <option value={-0.2}>Negative (−0.02 cm)</option>
        </select>
      </label>
    </div>

    {(!quizMode || reveal) ? (
      <div className="nb-derive-grid nb-inst-readout" role="status">
        <div><dt>Observed (MSR + VSD × LC)</dt><dd>{(msr / 10).toFixed(1)} cm + {vsd} × {(lc / 10).toFixed(3)} cm = {(shownMm / 10).toFixed(3)} cm</dd></div>
        <div><dt>Corrected (Observed − Zero error)</dt><dd>{(correctedMm / 10).toFixed(3)} cm ({correctedMm.toFixed(2)} mm)</dd></div>
      </div>
    ) : (
      <button type="button" className="nb-reveal" onClick={() => setReveal(true)}>Check my reading</button>
    )}
  </Activity>;
}

export function MicrometerLab({ block }: { block: Of<"micrometer"> }) {
  const [rawMm, setRawMm] = useState(3.74);
  const [zeroMm, setZeroMm] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [reveal, setReveal] = useState(false);

  const shownMm = Math.round((rawMm + zeroMm) * 100) / 100;
  const sleeveMm = Math.floor(shownMm * 2 + 1e-9) / 2;
  const thimbleDiv = Math.round((shownMm - sleeveMm) / 0.01);
  const correctedMm = Math.round((shownMm - zeroMm) * 100) / 100;
  const pxPerMm = 24;
  const datumY = 64;
  const thimbleX = 48 + shownMm * pxPerMm;

  return <Activity kind="Virtual instrument" prompt={block.prompt} onReset={() => { setRawMm(3.74); setZeroMm(0); setReveal(false); }}>
    <div className="nb-inst-bar">
      <span className="nb-inst-spec">Pitch = 0.50 mm · 50 thimble divisions · LC = 0.01 mm</span>
      <button type="button" className="nb-derive-mode" onClick={() => { setQuizMode(!quizMode); setReveal(false); }}>
        {quizMode ? "Show reading" : "Test yourself"}
      </button>
    </div>

    <div className="nb-inst-svg">
      <svg viewBox="0 0 460 128" role="img" aria-label={`Micrometer screw gauge showing ${shownMm.toFixed(2)} mm`}>
        <rect x="16" y="34" width="320" height="60" rx="6" fill="var(--paper)" stroke="var(--line)" />
        <line x1="24" y1={datumY} x2="328" y2={datumY} stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 21 }, (_, half) => {
          const x = 48 + (half * 0.5) * pxPerMm;
          const whole = half % 2 === 0;
          return <g key={half}>
            <line x1={x} y1={datumY} x2={x} y2={whole ? datumY - 18 : datumY + 14} stroke="currentColor" strokeWidth={whole ? 1.5 : 1.1} />
            {whole && (half / 2) % 5 === 0 && <text x={x} y={datumY - 22} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="currentColor">{half / 2}</text>}
          </g>;
        })}

        <g transform={`translate(${thimbleX}, 0)`}>
          <rect x="0" y="16" width="96" height="96" rx="8" fill="color-mix(in srgb, var(--hue) 22%, var(--paper))" stroke="var(--ink)" strokeWidth="1.4" />
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((offset) => {
            const div = (thimbleDiv + offset + 50) % 50;
            const y = datumY - offset * 9;
            const match = offset === 0;
            return <g key={offset}>
              <line x1="0" y1={y} x2={div % 5 === 0 ? 28 : 18} y2={y} stroke={match ? "#2f855a" : "currentColor"} strokeWidth={match ? 2.2 : 1} />
              {div % 5 === 0 && <text x="34" y={y + 3.5} fontSize="10" fontWeight={match ? "700" : "500"} fill={match ? "#2f855a" : "currentColor"}>{div}</text>}
            </g>;
          })}
        </g>
      </svg>
    </div>

    <div className="nb-inst-controls">
      <label>
        <span>True thickness<strong>{rawMm.toFixed(2)} mm</strong></span>
        <input type="range" min={0} max={9.5} step={0.01} value={rawMm} onChange={(e) => { setRawMm(Number(e.target.value)); setReveal(false); }} />
      </label>
      <label>
        <span>Zero error</span>
        <select value={zeroMm} onChange={(e) => { setZeroMm(Number(e.target.value)); setReveal(false); }}>
          <option value={0}>None (0.00 mm)</option>
          <option value={0.03}>Positive (+0.03 mm)</option>
          <option value={-0.02}>Negative (−0.02 mm)</option>
        </select>
      </label>
    </div>

    {(!quizMode || reveal) ? (
      <div className="nb-derive-grid nb-inst-readout" role="status">
        <div><dt>Observed (Sleeve + Thimble × 0.01)</dt><dd>{sleeveMm.toFixed(1)} mm + {thimbleDiv} × 0.01 mm = {shownMm.toFixed(2)} mm</dd></div>
        <div><dt>Corrected (Observed − Zero error)</dt><dd>{correctedMm.toFixed(2)} mm</dd></div>
      </div>
    ) : (
      <button type="button" className="nb-reveal" onClick={() => setReveal(true)}>Check my reading</button>
    )}
  </Activity>;
}

export function VectorAddLab({ block }: { block: Of<"vectoradd"> }) {
  const [a, setA] = useState(6);
  const [b, setB] = useState(4);
  const [theta, setTheta] = useState(60);
  const [mode, setMode] = useState<"parallelogram" | "triangle">("parallelogram");

  const rad = (theta * Math.PI) / 180;
  const rx = a + b * Math.cos(rad);
  const ry = b * Math.sin(rad);
  const r = Math.hypot(rx, ry);
  const alpha = (Math.atan2(ry, rx) * 180) / Math.PI;

  const scale = 12;
  const ox = 80;
  const oy = 175;
  const ax = ox + a * scale;
  const ay = oy;
  const bx = ox + b * Math.cos(rad) * scale;
  const by = oy - b * Math.sin(rad) * scale;
  const px = ox + rx * scale;
  const py = oy - ry * scale;

  return <Activity kind="Interactive lab" prompt={block.prompt} onReset={() => { setA(6); setB(4); setTheta(60); }}>
    <div className="nb-inst-bar">
      <div className="nb-prefix-dims" role="group" aria-label="Construction method">
        <button type="button" aria-pressed={mode === "parallelogram"} onClick={() => setMode("parallelogram")}>Parallelogram</button>
        <button type="button" aria-pressed={mode === "triangle"} onClick={() => setMode("triangle")}>Triangle (head-to-tail)</button>
      </div>
    </div>

    <div className="nb-inst-svg">
      <svg viewBox="0 0 360 205" role="img" aria-label={`Resultant of A=${a} and B=${b} at ${theta} degrees is ${r.toFixed(2)}`}>
        <defs>
          <marker id="vec-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#2b6cb0" /></marker>
          <marker id="vec-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#d97706" /></marker>
          <marker id="vec-r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#2f855a" /></marker>
        </defs>
        <line x1="20" y1={oy} x2="340" y2={oy} stroke="var(--line)" strokeWidth="1" />
        <line x1={ox} y1="15" x2={ox} y2="195" stroke="var(--line)" strokeWidth="1" />

        {mode === "parallelogram" ? <>
          <line x1={ax} y1={ay} x2={px} y2={py} stroke="#d97706" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.65" />
          <line x1={bx} y1={by} x2={px} y2={py} stroke="#2b6cb0" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.65" />
          <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#d97706" strokeWidth="2.6" markerEnd="url(#vec-b)" />
          <text x={(ox + bx) / 2 - 12} y={(oy + by) / 2 - 6} fontSize="12" fontWeight="700" fill="#d97706">B</text>
        </> : <>
          <line x1={ax} y1={ay} x2={px} y2={py} stroke="#d97706" strokeWidth="2.6" markerEnd="url(#vec-b)" />
          <text x={(ax + px) / 2 + 6} y={(ay + py) / 2 - 6} fontSize="12" fontWeight="700" fill="#d97706">B</text>
        </>}

        <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#2b6cb0" strokeWidth="2.6" markerEnd="url(#vec-a)" />
        <text x={(ox + ax) / 2} y={oy + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#2b6cb0">A</text>

        <line x1={ox} y1={oy} x2={px} y2={py} stroke="#2f855a" strokeWidth="3" markerEnd="url(#vec-r)" />
        <text x={(ox + px) / 2 - 10} y={(oy + py) / 2 - 8} fontSize="12.5" fontWeight="700" fill="#2f855a">R</text>
      </svg>
    </div>

    <div className="nb-vec-sliders">
      <label><span>Vector A<strong>{a} N</strong></span><input type="range" min={1} max={10} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
      <label><span>Vector B<strong>{b} N</strong></span><input type="range" min={1} max={10} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} /></label>
      <label><span>Angle θ<strong>{theta}°</strong></span><input type="range" min={0} max={180} step={5} value={theta} onChange={(e) => setTheta(Number(e.target.value))} /></label>
    </div>

    <div className="nb-derive-grid nb-inst-readout" role="status">
      <div><dt>Resultant magnitude R</dt><dd>{r.toFixed(2)} N</dd></div>
      <div><dt>Direction α (from A)</dt><dd>{alpha.toFixed(1)}°</dd></div>
    </div>
  </Activity>;
}

export function VectorResolveLab({ block }: { block: Of<"vectorres"> }) {
  const [f, setF] = useState(50);
  const [theta, setTheta] = useState(30);
  const [inclined, setInclined] = useState(false);

  const rad = (theta * Math.PI) / 180;
  const comp1 = inclined ? f * Math.sin(rad) : f * Math.cos(rad);
  const comp2 = inclined ? f * Math.cos(rad) : f * Math.sin(rad);

  return <Activity kind="Interactive lab" prompt={block.prompt} onReset={() => { setF(50); setTheta(30); }}>
    <div className="nb-inst-bar">
      <div className="nb-prefix-dims" role="group" aria-label="Coordinate frame">
        <button type="button" aria-pressed={!inclined} onClick={() => setInclined(false)}>Horizontal / Vertical (x, y)</button>
        <button type="button" aria-pressed={inclined} onClick={() => setInclined(true)}>Inclined plane (weight mg)</button>
      </div>
    </div>

    <div className="nb-inst-svg">
      <svg viewBox="0 0 360 185" role="img" aria-label={`Vector ${f} N at ${theta} degrees`}>
        {!inclined ? <>
          <line x1="50" y1="150" x2="310" y2="150" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="50" y1="20" x2="50" y2="155" stroke="var(--line)" strokeWidth="1.2" />
          {(() => {
            const len = f * 1.4;
            const ex = 50 + len * Math.cos(rad);
            const ey = 150 - len * Math.sin(rad);
            return <>
              <line x1={ex} y1="150" x2={ex} y2={ey} stroke="var(--muted)" strokeDasharray="4 4" />
              <line x1="50" y1={ey} x2={ex} y2={ey} stroke="var(--muted)" strokeDasharray="4 4" />
              <line x1="50" y1="150" x2={ex} y2="150" stroke="#2b6cb0" strokeWidth="2.8" />
              <line x1="50" y1="150" x2="50" y2={ey} stroke="#d97706" strokeWidth="2.8" />
              <line x1="50" y1="150" x2={ex} y2={ey} stroke="#2f855a" strokeWidth="3" />
              <text x={(50 + ex) / 2} y="168" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2b6cb0">Fx = {comp1.toFixed(1)} N</text>
              <text x="58" y={(150 + ey) / 2} fontSize="11.5" fontWeight="700" fill="#d97706">Fy = {comp2.toFixed(1)} N</text>
              <text x={ex + 6} y={ey - 4} fontSize="12" fontWeight="700" fill="#2f855a">F = {f} N</text>
            </>;
          })()}
        </> : <>
          <line x1="40" y1="155" x2="310" y2="155" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="40" y1="155" x2={40 + 240 * Math.cos(rad)} y2={155 - 240 * Math.sin(rad)} stroke="currentColor" strokeWidth="2.2" />
          {(() => {
            const cx = 40 + 135 * Math.cos(rad);
            const cy = 155 - 135 * Math.sin(rad);
            const wLen = Math.min(85, f * 0.9);
            const px = cx - wLen * Math.sin(rad) * Math.cos(rad);
            const py = cy + wLen * Math.sin(rad) * Math.sin(rad);
            const nx = cx + wLen * Math.cos(rad) * Math.sin(rad);
            const ny = cy + wLen * Math.cos(rad) * Math.cos(rad);
            return <>
              <circle cx={cx} cy={cy} r="5" fill="var(--ink)" />
              <line x1={cx} y1={cy} x2={cx} y2={cy + wLen} stroke="#2f855a" strokeWidth="2.8" />
              <line x1={cx} y1={cy} x2={px} y2={py} stroke="#2b6cb0" strokeWidth="2.4" />
              <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#d97706" strokeWidth="2.4" />
              <text x={cx + 6} y={cy + wLen + 4} fontSize="11.5" fontWeight="700" fill="#2f855a">mg = {f} N</text>
              <text x={px - 6} y={py - 6} textAnchor="end" fontSize="11" fontWeight="700" fill="#2b6cb0">mg sin θ</text>
              <text x={nx + 6} y={ny + 4} fontSize="11" fontWeight="700" fill="#d97706">mg cos θ</text>
            </>;
          })()}
        </>}
      </svg>
    </div>

    <div className="nb-inst-controls">
      <label><span>{inclined ? "Weight mg" : "Force F"}<strong>{f} N</strong></span><input type="range" min={10} max={100} step={5} value={f} onChange={(e) => setF(Number(e.target.value))} /></label>
      <label><span>Angle θ<strong>{theta}°</strong></span><input type="range" min={5} max={85} step={5} value={theta} onChange={(e) => setTheta(Number(e.target.value))} /></label>
    </div>

    <div className="nb-derive-grid nb-inst-readout" role="status">
      <div><dt>{inclined ? "Parallel to slope (mg sin θ)" : "Horizontal (F cos θ)"}</dt><dd>{comp1.toFixed(2)} N</dd></div>
      <div><dt>{inclined ? "Perpendicular to slope (mg cos θ)" : "Vertical (F sin θ)"}</dt><dd>{comp2.toFixed(2)} N</dd></div>
    </div>
  </Activity>;
}
