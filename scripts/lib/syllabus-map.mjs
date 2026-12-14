// Shared builder for syllabus maps: parses the line-format transcription, validates it
// against the syllabus totals, and renders the JSON map and a readable doc.
// Each subject script passes its own config (see scripts/build-physics-map.mjs).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../../", import.meta.url);
const file = (path) => fileURLToPath(new URL(path, root));
const rank = (code) => code.split(".").reduce((major, minor) => major * 100 + Number(minor), 0);

export const levelsOf = (map) => map.units.flatMap((u) => u.competencies.flatMap((c) => c.levels));
export const flatten = (nodes) => nodes.flatMap((node) => [node, ...flatten(node.children)]);

export const idIndex = (map) => new Map(levelsOf(map).flatMap((level) => [
  [level.id, level.title],
  ...flatten(level.topics).map((topic) => [topic.id, topic.title]),
  ...level.outcomes.map((outcome) => [outcome.id, outcome.text]),
]));

/**
 * @param {{
 *   prefix: string, subject: string, slug: string, command: string,
 *   url: string, sha256: string, transcribedOn: string, periods: number,
 *   terms: [number, number, string, string][],
 *   expect: { units: number, levels: number, firstPage: number, lastPage: number },
 *   levelTotals?: Record<string, number>,
 *   dir?: string, doc?: string,
 * }} config
 */
export function createSyllabusMap(config) {
  const { prefix, subject, slug } = config;
  // A subject split into parts keeps one folder: `dir/al-nie-2017.<slug>.txt`.
  const dir = config.dir ?? slug;
  const doc = config.doc ?? `${subject.toUpperCase()}_SYLLABUS_MAP.md`;
  const paths = {
    source: file(`infrastructure/curriculum/${dir}/al-nie-2017.${slug}.txt`),
    json: file(`infrastructure/curriculum/${dir}/al-nie-2017.${slug}.map.json`),
    doc: file(`docs/${doc}`),
  };

  function parse(text) {
    const units = [];
    let unit, competency, level, stack;
    const fail = (line, why) => { throw new Error(`Line ${line}: ${why}`); };
    text.split("\n").forEach((raw, index) => {
      const n = index + 1;
      const line = raw.trimEnd();
      if (!line) return;
      const [tag, ...fields] = line.split("|");
      if (tag === "U") {
        const [number, title, periods] = fields;
        unit = { id: `${prefix}-U${number.padStart(2, "0")}`, number: Number(number), title, periods: Number(periods), notes: [], competencies: [] };
        units.push(unit);
        competency = level = undefined;
      } else if (tag === "C") {
        competency = { id: `${prefix}-C${fields[0].padStart(2, "0")}`, number: Number(fields[0]), statement: fields[1], levels: [] };
        unit.competencies.push(competency);
      } else if (tag === "L") {
        const [code, title, periods, pages] = fields;
        const [start, end = start] = pages.split("-").map(Number);
        const term = config.terms.find(([, , from, to]) => rank(code) >= rank(from) && rank(code) <= rank(to));
        if (!term) fail(n, `no term for ${code}`);
        level = {
          id: `${prefix}-${code}`, code, title, periods: Number(periods), grade: term[0], term: term[1],
          pdfPages: { start, end }, notes: [], topics: [], outcomes: [],
        };
        competency.levels.push(level);
        stack = [];
      } else if (tag === "T") {
        level.periodsByMedium = { ta: fields[0] === "-" ? null : Number(fields[0]) };
      } else if (line.startsWith("! ")) {
        (level ?? unit).notes.push(line.slice(2));
      } else if (line.startsWith("= ")) {
        level.outcomes.push({ id: `${level.id}-o${level.outcomes.length + 1}`, text: line.slice(2) });
      } else {
        const match = /^(-+) (.+?)( \[P\])?$/.exec(line);
        if (!match) fail(n, `unreadable: ${line}`);
        const depth = match[1].length;
        if (depth > stack.length + 1) fail(n, "content skips a depth");
        stack.length = depth - 1;
        const siblings = depth === 1 ? level.topics : stack[depth - 2].children;
        const parentId = depth === 1 ? `${level.id}-t` : `${stack[depth - 2].id}.`;
        const node = { id: `${parentId}${siblings.length + 1}`, title: match[2], practical: Boolean(match[3]), children: [] };
        siblings.push(node);
        stack.push(node);
      }
    });
    return {
      subject: { id: prefix, title: subject, examination: "G.C.E. Advanced Level", country: "LK" },
      syllabus: {
        id: "al-nie-2017", publisher: "National Institute of Education", effectiveFrom: 2017,
        url: config.url, sha256: config.sha256,
        locale: "en", transcribedOn: config.transcribedOn, periods: config.periods,
      },
      units,
    };
  }

  function validate(map) {
    const problems = [];
    const sum = (items) => items.reduce((total, item) => total + item.periods, 0);
    const { expect } = config;
    if (map.units.length !== expect.units) problems.push(`expected ${expect.units} units, got ${map.units.length}`);
    if (sum(map.units) !== map.syllabus.periods) problems.push(`unit periods total ${sum(map.units)}`);
    for (const unit of map.units) {
      const total = sum(unit.competencies.flatMap((c) => c.levels));
      // Some printed unit totals disagree with their own levels; the source file notes each one.
      const expected = config.levelTotals?.[unit.id] ?? unit.periods;
      if (total !== expected) problems.push(`${unit.id}: levels total ${total}, unit says ${unit.periods}`);
    }
    const levels = levelsOf(map);
    if (levels.length !== expect.levels) problems.push(`expected ${expect.levels} competency levels, got ${levels.length}`);
    let lastPage = expect.firstPage;
    for (const level of levels) {
      if (!level.topics.length || !level.outcomes.length) problems.push(`${level.id}: missing topics or outcomes`);
      if (level.pdfPages.start < lastPage || level.pdfPages.end < level.pdfPages.start || level.pdfPages.end > expect.lastPage) {
        problems.push(`${level.id}: pages out of order`);
      }
      lastPage = level.pdfPages.start;
    }
    return problems;
  }

  function render(map) {
    const lines = [
      `# A/L ${subject} syllabus map`, "",
      `Generated by \`${config.command}\`. Edit \`infrastructure/curriculum/${dir}/al-nie-2017.${slug}.txt\`, not this file.`,
      `Source: [NIE syllabus, English](${map.syllabus.url}). Wording is paraphrased; page numbers are PDF pages. 🔬 marks a practical.`, "",
      "| Unit | Title | Periods | Levels | Grade |", "| --- | --- | ---: | ---: | --- |",
    ];
    for (const unit of map.units) {
      const levels = unit.competencies.flatMap((c) => c.levels);
      lines.push(`| ${unit.number} | ${unit.title} | ${unit.periods} | ${levels.length} | ${levels[0].grade} |`);
    }
    const topicLines = (nodes, depth) => nodes.flatMap((node) => [
      `${"  ".repeat(depth)}- ${node.title}${node.practical ? " 🔬" : ""} \`${node.id.split("-").pop()}\``,
      ...topicLines(node.children, depth + 1),
    ]);
    for (const unit of map.units) {
      lines.push("", `## Unit ${unit.number}: ${unit.title} (${unit.periods} periods)`, "");
      for (const note of unit.notes) lines.push(`> Source note: ${note}`, "");
      for (const competency of unit.competencies) {
        lines.push(`**Competency ${competency.number}:** ${competency.statement}`);
        for (const level of competency.levels) {
          const { start, end } = level.pdfPages;
          const tamil = level.periodsByMedium ? ` · Tamil edition: ${level.periodsByMedium.ta ?? "blank"}` : "";
          lines.push("", `### ${level.code} ${level.title}`, "",
            `\`${level.id}\` · ${level.periods} periods${tamil} · Grade ${level.grade} term ${level.term} · p. ${start === end ? start : `${start}–${end}`}`, "");
          for (const note of level.notes) lines.push(`> Source note: ${note}`, "");
          lines.push("**Content**", "", ...topicLines(level.topics, 0), "", "**Learning outcomes**", "");
          level.outcomes.forEach((outcome, i) => lines.push(`${i + 1}. ${outcome.text}`));
        }
        lines.push("");
      }
    }
    return `${lines.join("\n").trimEnd()}\n`;
  }

  const sources = () => ({ text: readFileSync(paths.source, "utf8"), paths });

  function run(argv = process.argv) {
    const map = parse(readFileSync(paths.source, "utf8"));
    const problems = validate(map);
    if (existsSync(paths.json) && !argv.includes("--allow-id-changes")) {
      const next = idIndex(map);
      for (const [id, title] of idIndex(JSON.parse(readFileSync(paths.json, "utf8")))) {
        if (next.get(id) !== title) problems.push(`${id} changed or removed ("${title}")`);
      }
    }
    if (problems.length) {
      console.error(problems.join("\n"));
      process.exit(1);
    }
    if (!argv.includes("--check")) {
      writeFileSync(paths.json, `${JSON.stringify(map, null, 1)}\n`);
      writeFileSync(paths.doc, render(map));
    }
    const levels = levelsOf(map);
    console.log({
      units: map.units.length, levels: levels.length,
      contentNodes: levels.reduce((n, l) => n + flatten(l.topics).length, 0),
      practicalNodes: levels.reduce((n, l) => n + flatten(l.topics).filter((t) => t.practical).length, 0),
      outcomes: levels.reduce((n, l) => n + l.outcomes.length, 0),
    });
  }

  return { parse, validate, render, sources, run, levelsOf, flatten, idIndex };
}
