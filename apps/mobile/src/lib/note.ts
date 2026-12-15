/**
 * Turns a plain-text study note body into structured sections.
 *
 * Bodies are paragraphs separated by blank lines. A short first line with no
 * closing punctuation is a section heading. Inside a section we pull out
 * stand-alone equations (so they can be shown as formula cards), bullet lists,
 * and inline maths spans inside ordinary prose.
 */

export type Inline = { kind: "text" | "math"; text: string };
export type Formula = { label?: string; expr: string; note?: string };
export type LabVar = { symbol: string; label: string; unit: string; min: number; max: number; step: number; initial: number };
export type Piece =
  | { kind: "para"; inline: Inline[]; lead?: string }
  | { kind: "formulas"; items: Formula[] }
  | { kind: "bullets"; items: Inline[][] }
  | { kind: "example"; problem: string; solution: string }
  | { kind: "checkpoint"; question: string; options: string[]; answerIndex: number; explanation: string }
  | { kind: "lab"; title: string; formula: string; vars: LabVar[]; op: string; outLabel: string; outUnit: string };
export type Tone = "core" | "formula" | "example" | "exam" | "practical" | "apply" | "caution" | "topic";
export type Section = { heading?: string; qualifier?: string; tone: Tone; pieces: Piece[] };

const STOP = new Set([
  "a", "an", "the", "is", "of", "to", "at", "in", "on", "and", "or", "as", "by", "be", "for", "its", "if", "so",
  "it", "we", "are", "has", "was", "per", "via", "all", "any", "two", "one", "use", "can", "not", "but", "out",
  "may", "how", "why", "new", "from", "with", "when", "then", "where", "this", "that", "into",
]);
const MATH_WORDS = new Set(["sin", "cos", "tan", "log", "ln", "max", "min", "exp", "lim", "const", "constant"]);
const SYMBOLS = /[=+−×÷±√∝≈≠≤≥<>^_²³¹⁰-⁹⁻⁺₀-₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ\/ΣπωθλρμεαβγδτφηνκχψξζσΩΦΨΘΛΔ∆½¼¾·∫∂∞→⇌⊥∥°′]/;

function core(token: string) {
  return token.replace(/^[(\[“"']+/, "").replace(/[)\]”"',.;:]+$/, "");
}

function isMathy(token: string) {
  if (/^[=+−\-×÷±→⇌]$/.test(token)) return true;
  const word = core(token);
  if (!word) return false;
  if (SYMBOLS.test(word) || /\d/.test(word)) return true;
  if (/^[A-Za-z]{1,3}$/.test(word)) return !STOP.has(word.toLowerCase());
  return MATH_WORDS.has(word.toLowerCase());
}

const endsClause = (token: string) => /[,;:.]$/.test(token) && !/\d\.$/.test(token.slice(-3));

/** Splits prose into text and maths spans: every "x = …" run, plus lone symbol tokens like μ₀ or 10⁻¹⁵. */
export function inline(text: string): Inline[] {
  const tokens = text.split(/(\s+)/);
  const words = tokens.map((token, index) => (index % 2 === 0 ? token : null));
  const math = new Array<boolean>(tokens.length).fill(false);
  const wordIdx = words.flatMap((word, index) => (word ? [index] : []));

  wordIdx.forEach((index, position) => {
    if (words[index] !== "=") return;
    const english = (word?: string | null) => !!word && /^[A-Za-z]{4,}$/.test(core(word)) && !MATH_WORDS.has(core(word).toLowerCase());
    if (english(words[wordIdx[position - 1]]) && english(words[wordIdx[position + 1]])) return;
    math[index] = true;
    // Left side: always one token, then further mathy tokens.
    for (let p = position - 1, first = true; p >= 0; p -= 1, first = false) {
      const word = words[wordIdx[p]]!;
      if (!first && (!isMathy(word) || endsClause(word))) break;
      if (first && endsClause(word) && !/[)]$/.test(word)) break;
      math[wordIdx[p]] = true;
    }
    // Right side: always one token, then mathy tokens until a clause ends.
    for (let p = position + 1, first = true; p < wordIdx.length; p += 1, first = false) {
      const word = words[wordIdx[p]]!;
      if (!first && !isMathy(word)) break;
      math[wordIdx[p]] = true;
      if (endsClause(word)) break;
    }
  });
  wordIdx.forEach((index) => {
    const word = core(words[index]!);
    if (/[⁰-⁹¹²³⁻₀-₉_]/.test(word) || /^[α-ωΑ-Ω][₀-₉ᵢₖₚₘₙₓ]*$/.test(word)) math[index] = true;
  });
  // Pull neighbouring unit symbols into a lone maths token: "m s⁻¹", "kg m⁻³", "10⁻¹⁵ m".
  const unit = (word: string) => /^[A-Za-zμΩ]{1,3}$/.test(core(word)) && !STOP.has(core(word).toLowerCase());
  wordIdx.forEach((index, position) => {
    if (!math[index] || words[index] === "=") return;
    for (let p = position - 1; p >= 0 && !math[wordIdx[p]]; p -= 1) {
      const word = words[wordIdx[p]]!;
      if (!unit(word) || endsClause(word)) break;
      math[wordIdx[p]] = true;
    }
    if (endsClause(words[index]!)) return;
    for (let p = position + 1; p < wordIdx.length && !math[wordIdx[p]]; p += 1) {
      const word = words[wordIdx[p]]!;
      if (!unit(word)) break;
      math[wordIdx[p]] = true;
      if (endsClause(word) || word.endsWith(")")) break;
    }
  });
  // Whitespace between two maths tokens is maths too.
  for (let i = 1; i < tokens.length - 1; i += 2) math[i] = math[i - 1] && math[i + 1] && !endsClause(tokens[i - 1]);

  const out: Inline[] = [];
  const push = (kind: Inline["kind"], piece: string) => {
    if (!piece) return;
    const last = out[out.length - 1];
    if (last?.kind === kind) last.text += piece;
    else out.push({ kind, text: piece });
  };
  const count = (text: string, char: string) => text.split(char).length - 1;
  let run = "";
  const flushRun = () => {
    if (!run) return;
    let lead = "";
    let tail = run.match(/[,.;:]+$/)?.[0] ?? "";
    let body = run.slice(0, run.length - tail.length);
    const dangling = body.match(/\s+[+−\-=×÷\/]$/)?.[0] ?? "";
    if (dangling) { tail = dangling + tail; body = body.slice(0, -dangling.length); }
    // Brackets that belong to the surrounding sentence stay outside the maths span.
    while (body.endsWith(")") && count(body, ")") > count(body, "(")) { tail = ")" + tail; body = body.slice(0, -1); }
    while (body.startsWith("(") && count(body, "(") > count(body, ")")) { lead += "("; body = body.slice(1); }
    // "(U = mg)" → keep the outer brackets as prose so only the maths is styled.
    const inner = body.slice(1, -1);
    if (body.startsWith("(") && body.endsWith(")") && count(inner, "(") === count(inner, ")")
      && !/[()]/.test(inner.replace(/\([^()]*\)/g, ""))) {
      lead += "(";
      tail = ")" + tail;
      body = inner;
    }
    const quote = body.match(/^[“"']+/)?.[0] ?? "";
    push("text", lead + quote);
    push("math", body.slice(quote.length));
    push("text", tail);
    run = "";
  };
  tokens.forEach((token, index) => {
    if (math[index]) run += token;
    else { flushRun(); push("text", token); }
  });
  flushRun();
  return out;
}

/** Sentence split on ". " / "; " without breaking decimals or "e.g.". */
function sentences(line: string) {
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if ((char !== "." && char !== ";") || line[i + 1] !== " ") continue;
    const before = line.slice(start, i + 1);
    if (char === "." && /\b(e\.g|i\.e|etc|vs|approx|cf|Fig|no)\.$/i.test(before)) continue;
    if (char === "." && !/^ +[A-Z(0-9“"]/.test(line.slice(i + 1))) continue;
    out.push(before.trim());
    start = i + 1;
  }
  const rest = line.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

const englishCount = (text: string) =>
  text.replace(/\([^()]*\)/g, " ").split(/\s+/).map(core)
    .filter((word) => /^[A-Za-z]{4,}$/.test(word) && !MATH_WORDS.has(word.toLowerCase())).length;

/** Returns a formula when the sentence is mostly an equation, optionally with a label and a note. */
function asFormula(sentence: string): Formula | null {
  let text = sentence.replace(/[.;]$/, "").trim();
  if (!text.includes("=") || text.length > 110) return null;
  let label: string | undefined;
  const colon = text.match(/^([^=:]{2,60}):\s+(.+)$/);
  if (colon) {
    label = colon[1].trim();
    text = colon[2];
  } else {
    const tokens = text.split(/\s+/);
    let take = 0;
    while (take < tokens.length && /^[A-Za-z–'-]+,?$/.test(tokens[take]) && (tokens[take].length >= 3 || STOP.has(tokens[take].toLowerCase()))
      && !MATH_WORDS.has(tokens[take].toLowerCase())) {
      take += 1;
      if (tokens[take - 1].endsWith(",")) break;
    }
    if (take > 0 && tokens[take] === "=") take -= 1;
    if (take > 0 && tokens.slice(0, take).some((word) => word.length >= 4)) {
      label = tokens.slice(0, take).join(" ").replace(/,$/, "");
      text = tokens.slice(take).join(" ");
    }
  }
  if (!text.includes("=") || /^[=(]/.test(text)) return null;
  let note: string | undefined;
  const paren = text.match(/^(.*\S)\s+\(([^()]+)\)$/);
  if (paren && paren[1].includes("=") && !/[\/×·+−\-=*^√]$/.test(paren[1])) {
    text = paren[1];
    note = paren[2];
  }
  if (englishCount(text) > 1) return null;
  return { label: label ? label[0].toUpperCase() + label.slice(1) : undefined, expr: text, note };
}

/** "v = …, maximum v_max = …" becomes two rows so each formula stands alone. */
function splitFormula(formula: Formula): Formula[] {
  const parts = formula.expr.split(/,\s+(?=[^,=()]{1,30}=)/);
  if (parts.length < 2 || !parts.every((part) => part.includes("="))) return [formula];
  const rest = parts.slice(1).map((part) => asFormula(part));
  if (rest.some((item) => !item || STOP.has(item.expr.split(/\s+/)[0].toLowerCase())
    || (item.label && STOP.has(item.label.split(/\s+/)[0].toLowerCase())))) return [formula];
  return [{ ...formula, expr: parts[0], note: undefined }, ...(rest as Formula[]).slice(0, -1),
    { ...(rest[rest.length - 1] as Formula), note: formula.note }];
}

function toneFor(heading?: string): Tone {
  if (!heading) return "topic";
  if (/example|worked|sample|try this/i.test(heading)) return "example";
  if (/\bexam\b|remember|\btips?\b|විභාග|பரீட்சை/i.test(heading)) return "exam";
  if (/core concept|definition|overview|introduction|මූලික සංකල්පය|அடிப்படைக் கருத்து/i.test(heading)) return "core";
  if (/equation|formula|rule|law|theorem|සමීකරණ|சமன்பாடு/i.test(heading)) return "formula";
  if (/practical|experiment|method of|bridge|potentiometer|measurement|ප්‍රායෝගික|செய்முறை/i.test(heading)) return "practical";
  if (/application|society|uses|in daily/i.test(heading)) return "apply";
  if (/limitation|defect|correction|caution|error|mistake|සැලකිලිමත්|கவனிக்க/i.test(heading)) return "caution";
  return "topic";
}

function piecesFor(lines: string[]): Piece[] {
  const pieces: Piece[] = [];
  const add = (piece: Piece) => {
    const last = pieces[pieces.length - 1];
    if (piece.kind === "formulas" && last?.kind === "formulas") last.items.push(...piece.items);
    else if (piece.kind === "bullets" && last?.kind === "bullets") last.items.push(...piece.items);
    else pieces.push(piece);
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const bullet = line.match(/^(?:[-•*▪●]|\d{1,2}[.)])\s+(.+)$/);
    if (bullet) {
      add({ kind: "bullets", items: [inline(bullet[1])] });
      continue;
    }
    // "Second law: …" reads better with the label in bold.
    const lead = line.match(/^([A-Z][A-Za-z0-9'’ –-]{1,32}):\s+(?=\S)/);
    if (lead && !asFormula(line)) {
      add({ kind: "para", lead: lead[1], inline: inline(line.slice(lead[0].length)) });
      continue;
    }
    const parts = sentences(line);
    const formulas = parts.map(asFormula);
    if (!formulas.some(Boolean)) {
      add({ kind: "para", inline: inline(line) });
      continue;
    }
    let prose: string[] = [];
    const flush = () => {
      if (prose.length) add({ kind: "para", inline: inline(prose.join(" ")) });
      prose = [];
    };
    parts.forEach((part, index) => {
      const formula = formulas[index];
      if (formula) {
        flush();
        add({ kind: "formulas", items: splitFormula(formula) });
      } else prose.push(part);
    });
    flush();
  }
  return pieces;
}

function parseExampleBlock(lines: string[]): Piece | null {
  const text = lines.join("\n");
  const idx = text.indexOf("\nSolution:");
  if (idx === -1) return null;
  return {
    kind: "example",
    problem: text.slice(0, idx).replace(/^Problem:\s*/i, "").trim(),
    solution: text.slice(idx + "\nSolution:".length).trim(),
  };
}

function parseCheckpointBlock(lines: string[]): Piece | null {
  let question = "", answerIndex = 0;
  const options: string[] = [], explain: string[] = [];
  let inExplain = false;
  for (const line of lines) {
    if (inExplain) { explain.push(line); continue; }
    if (/^Q:\s*/i.test(line)) question = line.replace(/^Q:\s*/i, "").trim();
    else if (/^[A-D]\)\s*/.test(line)) options.push(line.replace(/^[A-D]\)\s*/, "").trim());
    else if (/^Answer:\s*/i.test(line)) {
      const idx = line.replace(/^Answer:\s*/i, "").trim().toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < 4) answerIndex = idx;
    } else if (/^Explain:\s*/i.test(line)) {
      inExplain = true;
      explain.push(line.replace(/^Explain:\s*/i, "").trim());
    }
  }
  if (!question || options.length < 2) return null;
  return { kind: "checkpoint", question, options, answerIndex, explanation: explain.join(" ").trim() };
}

function parseLabBlock(lines: string[]): Piece | null {
  let title = "Formula", formula = "", op = "mul", outLabel = "Result", outUnit = "";
  const vars: LabVar[] = [];
  for (const line of lines) {
    if (line.startsWith("Title:")) title = line.slice(6).trim();
    else if (line.startsWith("Formula:")) formula = line.slice(8).trim();
    else if (line.startsWith("Op:")) op = line.slice(3).trim();
    else if (line.startsWith("Out:")) {
      const [lbl, unit = ""] = line.slice(4).trim().split("|");
      outLabel = lbl.trim(); outUnit = unit.trim();
    } else if (line.startsWith("Var:")) {
      const [symbol, label, unit, min, max, step, initial] = line.slice(4).trim().split("|");
      vars.push({ symbol, label, unit, min: Number(min), max: Number(max), step: Number(step), initial: Number(initial) });
    }
  }
  if (!formula || !vars.length) return null;
  return { kind: "lab", title, formula, vars, op, outLabel, outUnit };
}

export function parseNote(body: string): Section[] {
  const blocks = body.replace(/\r/g, "").split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  const sections: Section[] = [];
  for (const block of blocks) {
    const lines = block.split("\n");
    const first = lines[0].replace(/^#+\s*/, "").replace(/^\*\*(.+)\*\*$/, "$1").trim();
    const tag = first.toLowerCase();
    if (tag === "worked example" && lines.length > 1) {
      const piece = parseExampleBlock(lines.slice(1));
      if (piece) { sections.push({ heading: "Worked example", tone: "example", pieces: [piece] }); continue; }
    }
    if (tag === "checkpoint" && lines.length > 1) {
      const piece = parseCheckpointBlock(lines.slice(1));
      if (piece) { sections.push({ heading: "Check your understanding", tone: "exam", pieces: [piece] }); continue; }
    }
    if (tag === "formula lab" && lines.length > 1) {
      const piece = parseLabBlock(lines.slice(1));
      if (piece) { sections.push({ heading: "Interactive formula lab", tone: "formula", pieces: [piece] }); continue; }
    }
    const outside = first.replace(/\([^()]*\)/g, "");
    const isHeading = lines.length > 1 && first.length <= 90 && !/[.?!;:]$/.test(first) && !outside.includes("=");
    if (!isHeading) {
      const pieces = piecesFor(lines);
      const last = sections[sections.length - 1];
      if (last) last.pieces.push(...pieces);
      else sections.push({ tone: "topic", pieces });
      continue;
    }
    const qualifier = first.match(/^(.*?)\s*\((.+)\)$/);
    const heading = qualifier ? qualifier[1] : first;
    sections.push({ heading, qualifier: qualifier?.[2], tone: toneFor(heading), pieces: piecesFor(lines.slice(1)) });
  }
  return sections;
}

const SUB: Record<string, string> = {
  0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ",
  j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ",
  "+": "₊", "-": "₋", "−": "₋", "=": "₌", "(": "₍", ")": "₎",
};

/** Splits maths text into base runs and `_sub` subscripts; short subscripts become Unicode where possible. */
export function subscripts(text: string, decode = false): { text: string; sub: boolean }[] {
  if (decode) {
    // Turn Unicode subscript letters back into `_x` so they can be drawn as real lowered text.
    const back = Object.fromEntries(Object.entries(SUB).map(([plain, sub]) => [sub, plain]));
    text = text.replace(/[₀-₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵧ₊₋₌₍₎]+/g, (run) => `_{${[...run].map((char) => back[char] ?? (char === "ᵧ" ? "y" : char)).join("")}}`);
  }
  const out: { text: string; sub: boolean }[] = [];
  const pattern = /_(\{[^}]+\}|[A-Za-z0-9]+)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const raw = match[1].replace(/^\{|\}$/g, "");
    const unicode = !decode && [...raw].every((char) => SUB[char]);
    const before = text.slice(last, match.index);
    if (unicode) {
      out.push({ text: before + [...raw].map((char) => SUB[char]).join(""), sub: false });
    } else {
      out.push({ text: before, sub: false }, { text: raw, sub: true });
    }
    last = match.index! + match[0].length;
  }
  out.push({ text: text.slice(last), sub: false });
  return out.filter((part) => part.text);
}

export const formulaCount = (sections: Section[]) =>
  sections.reduce((total, section) => total + section.pieces.reduce(
    (sum, piece) => sum + (piece.kind === "formulas" ? piece.items.length : 0), 0), 0);
