"use client";

import Link from "next/link";
import { ArrowRight, FlaskConical, Search, X } from "lucide-react";
import { useDeferredValue, useState } from "react";

export interface SearchEntry { title: string; href: string; code: string; unit: string; practical: boolean }

export function TopicSearch({ entries, subject = "physics", examples = ["Doppler", "potentiometer"] }: {
  entries: SearchEntry[]; subject?: string; examples?: [string, string];
}) {
  const [query, setQuery] = useState("");
  const words = useDeferredValue(query).toLowerCase().split(/\s+/).filter(Boolean);
  const active = words.join("").length >= 2;
  const found = active ? entries.filter((entry) => words.every((word) => entry.title.toLowerCase().includes(word))) : [];
  return <div className="px-search">
    <div className="px-search-field">
      <Search size={18} aria-hidden />
      <input value={query} onChange={(event) => setQuery(event.target.value)} maxLength={80}
        onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }}
        aria-label={`Search ${subject} topics`} placeholder={`Find a topic, e.g. “${examples[0]}” or “${examples[1]}”`} />
      {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
    </div>
    <p className="sr-only" role="status">{active ? `${found.length} topics found` : ""}</p>
    {active && <div className="px-results">
      {found.length ? <ul>{found.slice(0, 40).map((entry, index) => <li key={index}>
        <Link href={entry.href}>
          <span className="px-code">{entry.code}</span>
          <span><strong>{entry.title}</strong><small>{entry.unit}</small></span>
          {entry.practical && <FlaskConical size={15} aria-label="Practical" />}
          <ArrowRight size={15} aria-hidden />
        </Link>
      </li>)}</ul> : <p>No topic matches “{query}”.</p>}
      {found.length > 40 && <p>Showing 40 of {found.length}. Add a word to narrow it.</p>}
    </div>}
  </div>;
}
