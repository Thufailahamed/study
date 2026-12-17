import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const DOWNLOADS_DIR = join(ROOT, "downloads");
const OUT_SQL = join(ROOT, "infrastructure", "migrations", "0043_downloaded_papers.sql");

function walkPdfs(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkPdfs(full, acc);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) acc.push(full);
  }
  return acc;
}

function parseMeta(filename, relPath) {
  const text = `${filename} ${relPath}`.toLowerCase();
  const yearMatch = filename.match(/(19[89]\d|20[0-3]\d)/) ?? relPath.match(/(19[89]\d|20[0-3]\d)/);
  const year = yearMatch ? Number(yearMatch[1]) : 0;

  let subject = "unknown";
  if (/ict|information/.test(text)) subject = "ict";
  else if (/physics/.test(text)) subject = "physics";
  else if (/chemistry/.test(text)) subject = "chemistry";
  else if (/biology/.test(text)) subject = "biology";
  else if (/combined|math/.test(text)) subject = "combined-mathematics";

  let kind = "Question paper";
  if (/marking|scheme|\bms\b/.test(text)) kind = "Marking scheme";

  let medium = "en";
  if (/sinhala|[_\- ]si[_\-. ]/.test(text)) medium = "si";
  else if (/tamil|[_\- ]ta[_\-. ]/.test(text)) medium = "ta";

  return { year, subject, kind, medium };
}

function sqlEscape(value) {
  if (value === null || value === undefined) return "NULL";
  return `'${String(value).replace(/'/g, "''")}'`;
}

const pdfs = walkPdfs(DOWNLOADS_DIR).sort();
const rows = [];
const seenHashes = new Set();

for (const fullPath of pdfs) {
  const buf = readFileSync(fullPath);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  if (seenHashes.has(sha256)) continue;
  seenHashes.add(sha256);

  const relPath = relative(ROOT, fullPath).replace(/\\/g, "/");
  const filename = fullPath.split(/[\\/]/).pop();
  const { year, subject, kind, medium } = parseMeta(filename, relPath);
  const id = `dl-${sha256.slice(0, 16)}`;
  const bytes = statSync(fullPath).size;

  rows.push({ id, filename, relPath, subject, medium, year, kind, sha256, bytes });
}

const lines = [
  "-- Downloaded past papers ingested from local downloads/ directory",
  "",
  "CREATE TABLE IF NOT EXISTS downloaded_paper (",
  "  id TEXT PRIMARY KEY,",
  "  filename TEXT NOT NULL,",
  "  relative_path TEXT NOT NULL,",
  "  subject_id TEXT NOT NULL,",
  "  medium TEXT NOT NULL,",
  "  year INTEGER NOT NULL,",
  "  kind TEXT NOT NULL,",
  "  sha256 TEXT NOT NULL UNIQUE,",
  "  bytes INTEGER NOT NULL,",
  "  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP",
  ");",
  "",
];

if (rows.length > 0) {
  lines.push("INSERT OR IGNORE INTO downloaded_paper (id, filename, relative_path, subject_id, medium, year, kind, sha256, bytes) VALUES");
  lines.push(
    rows
      .map((r) => `  (${sqlEscape(r.id)}, ${sqlEscape(r.filename)}, ${sqlEscape(r.relPath)}, ${sqlEscape(r.subject)}, ${sqlEscape(r.medium)}, ${r.year}, ${sqlEscape(r.kind)}, ${sqlEscape(r.sha256)}, ${r.bytes})`)
      .join(",\n") + ";",
  );
}

writeFileSync(OUT_SQL, lines.join("\n") + "\n", "utf8");
console.log(`Ingested ${rows.length} downloaded PDF(s) -> ${relative(ROOT, OUT_SQL)}`);
