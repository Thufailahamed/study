import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { physicsArchivePath as path, physicsArchiveFiles as files, physicsArchiveYears as catalog } from "@/lib/physics-archive";
import archive from "../../../../../infrastructure/exam-archive/al-1997-2026.json";
import answerKeys from "../../../../../infrastructure/exam-archive/al-physics-en-paper-i.keys.json";
import writtenRegions from "../../../../../infrastructure/exam-archive/al-physics-en-paper-ii.regions.json";

export const metadata = { title: "English A/L Physics paper archive" };

const sections = [
  {part:"I",section:null,title:"Paper I · Multiple choice"},
  {part:"II",section:"A",title:"Paper II Part A · Structured responses"},
  {part:"II",section:"B",title:"Paper II Part B · Essays"},
];

export default async function Page({searchParams}:{searchParams:Promise<{paper?:string|string[]}>}) {
  const {paper} = await searchParams;
  const {record,audit,label} = catalog.find(entry => entry.record.id === paper) ?? catalog[0];
  const questions = archive.questions.filter(question => question.paper_id === record.id);
  const hasWrittenPractice = Object.hasOwn(writtenRegions,record.id);

  return <div className="stack pp-page">
    <Link href="/study/practice" className="back-link"><ArrowLeft size={16} /> Practice questions</Link>
    <header className="page-intro">
      <div><h1>English A/L Physics paper archive</h1>
        <p>Choose an exam year to find questions and open their source pages.</p></div>
    </header>
    <nav className="actions" aria-label="Examination year">
      {catalog.map(entry => <Link key={entry.record.id} href={entry.href}
        className={`button ${entry.record.id === record.id ? "primary" : "secondary"}`}
        aria-current={entry.record.id === record.id ? "page" : undefined}>{entry.label}</Link>)}
    </nav>
    <section className="panel stack" aria-labelledby="physics-archive-paper">
      <h2 id="physics-archive-paper">{label} Physics</h2>
      <p>{audit.remaining}</p>
      <div className="actions">
        <a href={record.source_url} target="_blank" rel="noreferrer" className="text-link">
          {record.kind === "Marking scheme" ? "Open Department marking scheme" : "Open paper source"} <ExternalLink size={14} />
        </a>
        {record.id === "physics-2026-en" && <>
          <Link href="/practice/papers/al-physics-en-2026-i" className="text-link">Practise Paper I</Link>
          <Link href="/practice/papers/al-physics-en-2026-ii" className="text-link">Practise Paper II</Link>
        </>}
        {Object.hasOwn(answerKeys,record.id) && <Link href={`${path}/${record.id}`} className="button secondary">
          Start Paper I answer sheet
        </Link>}
        {hasWrittenPractice && <Link href={`${path}/${record.id}?part=II`} className="button secondary">
          Start Paper II practice
        </Link>}
      </div>
    </section>
    {sections.map(({part,section,title}) => {
      const found = questions.filter(question => question.part === part && question.section === section)
        .sort((left,right) => left.number.join(".").localeCompare(right.number.join("."),"en",{numeric:true}));
      return <details className="panel pp-info" key={title} open={part === "I"}>
        <summary>{title} · {found.length} references</summary>
        {found.length ? <div className="syllabus-table-wrap">
          <table className="syllabus-table">
            <thead><tr><th scope="col">Question</th><th scope="col">Note</th><th scope="col">Source</th></tr></thead>
            <tbody>{found.map(question => {
              const source = files.get(question.source_paper_id ?? record.id);
              const number = question.number.join(".");
              const query = new URLSearchParams({q:question.number[0]});
              if (question.number[1]) query.set("variant",question.number[1]);
              const practiceUrl = record.id === "physics-2026-en"
                ? `/practice/papers/al-physics-en-2026-${part.toLowerCase()}?${query}`
                : part === "II" && hasWrittenPractice
                  ? `${path}/${record.id}?part=II&${query}`
                  : part === "I" && Object.hasOwn(answerKeys,record.id) ? `${path}/${record.id}?${query}` : null;
              return <tr key={number}><th scope="row">{practiceUrl ? <Link href={practiceUrl}
                aria-label={`Practise Paper ${part} Question ${number}`}>{number}</Link> : number}</th><td>{question.note ?? ""}</td>
                <td>{source?.pdf_url && <a href={`${source.pdf_url}#page=${question.pdf_page}`}
                  aria-label={`Question ${number}, PDF page ${question.pdf_page}`}
                  target="_blank" rel="noreferrer">PDF page {question.pdf_page}</a>}</td></tr>;
            })}</tbody>
          </table>
        </div> : <p>Candidate pages are still being sourced for this section.</p>}
      </details>;
    })}
  </div>;
}
