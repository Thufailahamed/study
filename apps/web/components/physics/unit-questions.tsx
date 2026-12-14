"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { TopicQuestionItem } from "@/lib/physics-questions";
import { TopicQuestions } from "./topic-questions";

export type UnitQuestionGroup = {
  code: string;
  title: string;
  href: string;
  items: TopicQuestionItem[];
};

export function UnitQuestions({ groups }: { groups: UnitQuestionGroup[] }) {
  const [selected, setSelected] = useState<string>("all");
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const visible = selected === "all" ? groups : groups.filter((group) => group.code === selected);

  return (
    <div className="px-uq">
      {groups.length > 1 && (
        <div className="px-uq-filters" role="group" aria-label="Filter by sub-unit">
          <button
            type="button"
            className={`px-uq-chip${selected === "all" ? " on" : ""}`}
            aria-pressed={selected === "all"}
            onClick={() => setSelected("all")}
          >
            All ({total})
          </button>
          {groups.map((group) => (
            <button
              key={group.code}
              type="button"
              className={`px-uq-chip${selected === group.code ? " on" : ""}`}
              aria-pressed={selected === group.code}
              onClick={() => setSelected(group.code)}
            >
              {group.code} ({group.items.length})
            </button>
          ))}
        </div>
      )}

      <div className="px-uq-groups">
        {visible.map((group) => (
          <section key={group.code} className="px-card px-uq-group" aria-labelledby={`uq-${group.code}`}>
            <header className="px-uq-group-head">
              <div>
                <span className="px-uq-code">{group.code}</span>
                <h2 id={`uq-${group.code}`}>{group.title}</h2>
              </div>
              <Link className="text-link px-uq-link" href={group.href}>
                Study {group.code} <ArrowRight size={14} aria-hidden />
              </Link>
            </header>
            <TopicQuestions items={group.items} />
          </section>
        ))}
      </div>
    </div>
  );
}
