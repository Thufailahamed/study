"use client";

import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { syllabusMediums, type SyllabusMedium } from "@/lib/syllabus-medium";
import { useCatalogue } from "@/lib/queries";

interface Entry {
  id:string; unit_id:string; unit_title:string; title:string; periods:number;
  component:string|null; competency_codes:string|null; pdf_page:number;
  competencies:{
    code:string;source_code:string|null;pdf_page:number;
    learning_outcomes:{pages:number[];precision:"column"|"table";focus:string|null;summaries:{text:string;page:number}[]}|null;
  }[];
  plan_references:{code:string;pdf_page:number}[];
}
interface Outline {
  source:{title:string;publisher:string;url:string;effective_year:number;verified_on:string;status:"edition"|"draft"};
  items:Entry[];
}

export function VerifiedSyllabus() {
  const catalogue = useCatalogue();
  const [medium,setMedium] = useState<SyllabusMedium>("en");
  const [selectedSubject,setSubject] = useState("");
  const [selectedVersion,setVersion] = useState("");
  const editions = catalogue.data?.curricula.filter(({demo}) => !demo) ?? [];
  const offerings = catalogue.data?.offerings.filter(({locale}) => locale === medium) ?? [];
  const subjects = catalogue.data?.subjects.filter(({id}) => offerings.some(({subject_id}) => subject_id === id)) ?? [];
  const subject = subjects.some(({id}) => id === selectedSubject) ? selectedSubject : subjects[0]?.id;
  const versions = editions.filter((edition) => offerings.some((item) => subject === item.subject_id && edition.id === item.syllabus_id));
  const version = selectedVersion || versions[0]?.id;
  const outline = useQuery({
    enabled:Boolean(subject && version), queryKey:["verified-outline",version,subject,medium],
    queryFn:() => api<Outline>(`/curricula/${version}/subjects/${subject}?locale=${medium}`),
  });

  if (catalogue.isPending) return <p role="status" className="panel">Loading verified syllabuses…</p>;
  if (catalogue.isError) return <p role="alert" className="panel">{catalogue.error.message}</p>;

  const rows = outline.data?.items ?? [];
  const sourceUrl = outline.data?.source.url;
  return <div className="stack">
    <section className="panel form form-grid syllabus-filters" aria-label="Syllabus filters">
      <label>Medium<select value={medium} onChange={(event) => {setMedium(event.target.value as SyllabusMedium);setVersion("");}}>
        {Object.entries(syllabusMediums).map(([key,label]) => <option key={key} value={key} lang={key}>{label}</option>)}
      </select></label>
      <label>Subject<select value={subject} onChange={(event) => {setSubject(event.target.value);setVersion("");}}>
        {subjects.map(({id,name}) => <option key={id} value={id}>{name}</option>)}
      </select></label>
      <label>Syllabus edition<select value={version} onChange={(event) => setVersion(event.target.value)}>
        {versions.map(({id,label}) => <option key={id} value={id}>{label}</option>)}
      </select></label>
    </section>
    {!subjects.length && <p className="panel">No verified A/L outlines are available for this medium.</p>}
    {subject && outline.isPending && <p role="status" className="panel">Loading the outline…</p>}
    {outline.isError && <p role="alert" className="panel">{outline.error.message}</p>}
    {outline.data && <section className="panel stack" aria-label="Verified syllabus outline">
      <div className="section-title"><div>
        <h2 lang={medium}>{outline.data.source.title}</h2>
        <p>{outline.data.source.publisher} · Effective from {outline.data.source.effective_year} · <span lang={medium}>{syllabusMediums[medium]}</span></p>
      </div><a className="text-link" href={outline.data.source.url}>Official PDF <ExternalLink size={15} /></a></div>
      {outline.data.source.status === "draft" && <p className="feedback">NIE’s source PDF is marked Draft. The Ministry’s copy has the same draft marking.</p>}
      {rows.length === 0 && <p>No verified entries have been published for this outline.</p>}
      {!!rows.length && <div className="syllabus-table-wrap">
        <table className="syllabus-table">
          <caption className="sr-only">Topic order, teaching periods and source pages</caption>
          <thead><tr><th scope="col">Topic</th><th scope="col">Periods</th><th scope="col">Source</th></tr></thead>
          <tbody>{rows.map((item,index) => <tr key={item.id}>
            <th scope="row"><span lang={medium}>{item.title}</span><small>{item.component
              ? <span lang={medium}>{item.unit_title} · {item.component}</span>
              : `Unit ${index+1}`}</small>
              {item.competencies.length > 0 && <details className="syllabus-competencies"><summary>{item.competencies.length} competency levels</summary>
                <ul>{item.competencies.map((level) => <li key={level.code}>
                  <a className="text-link" href={`${sourceUrl}#page=${level.pdf_page}`}>{level.code} · PDF page {level.pdf_page}</a>
                  <small>{level.source_code === null ? "Unnumbered in this edition" : level.source_code !== level.code ? `Printed as ${level.source_code}` : ""}</small>
                  {level.learning_outcomes && <div className="outcome-references">
                    <span>{level.learning_outcomes.precision === "column" ? "Learning outcome pages" : "Learning outcomes in the source table"}</span>
                    {level.learning_outcomes.pages.map((page) => <a key={page} className="text-link"
                      href={`${sourceUrl}#page=${page}`} aria-label={`Learning outcomes for ${level.code}, PDF page ${page}`}>Page {page}</a>)}
                    {level.learning_outcomes.focus && <p lang={medium}>{level.learning_outcomes.focus}</p>}
                    {!!level.learning_outcomes.summaries.length && <details>
                      <summary>Selected outcome summaries</summary>
                      <ul>{level.learning_outcomes.summaries.map(({text,page}) => <li key={text} lang={medium}>
                        {text} <a className="text-link" href={`${sourceUrl}#page=${page}`}>Page {page}</a>
                      </li>)}</ul>
                    </details>}
                  </div>}
                </li>)}</ul>
                {item.plan_references.map(({code,pdf_page}) => <p key={code}><a className="text-link" href={`${sourceUrl}#page=${pdf_page}`}>
                  {code} · Proposed term plan only
                </a></p>)}
              </details>}
            </th>
            <td>{item.periods}</td>
            <td><a className="text-link" href={`${outline.data.source.url}#page=${item.pdf_page}`} aria-label={`${item.title} · official PDF page ${item.pdf_page}`}>Page {item.pdf_page}</a></td>
          </tr>)}</tbody>
        </table>
      </div>}
    </section>}
  </div>;
}
