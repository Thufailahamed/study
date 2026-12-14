"use client";

import { BookOpenText, FileQuestion, FlaskConical, ListChecks, NotebookPen } from "lucide-react";
import { Tabs } from "radix-ui";
import { useEffect, useState, type ReactNode } from "react";

const tabs = [
  { id: "study", label: "Study notes", icon: BookOpenText },
  { id: "practicals", label: "Practicals", icon: FlaskConical },
  { id: "questions", label: "Past questions", icon: FileQuestion },
  { id: "mynotes", label: "My notes", icon: NotebookPen },
  { id: "syllabus", label: "Syllabus", icon: ListChecks },
] as const;
export type TabId = (typeof tabs)[number]["id"];

export function LevelTabs({ panels, counts }: { panels: Partial<Record<TabId, ReactNode>>; counts: Partial<Record<TabId, number>> }) {
  const [tab, setTab] = useState<string>("study");
  const shown = tabs.filter(({ id }) => panels[id]);
  // The address keeps the open tab. Any other hash points inside the study notes.
  useEffect(() => {
    const follow = () => {
      const wanted = window.location.hash.slice(1);
      setTab(tabs.some(({ id }) => id === wanted) ? wanted : "study");
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  function select(value: string) {
    setTab(value);
    window.history.replaceState(null, "", `#${value}`);
  }
  return <Tabs.Root value={tab} onValueChange={select}>
    <Tabs.List className="px-tabs" aria-label="Study materials">
      {shown.map(({ id, label, icon: Icon }) => <Tabs.Trigger key={id} value={id}>
        <Icon size={16} aria-hidden />{label}{!!counts[id] && <span>{counts[id]}</span>}
      </Tabs.Trigger>)}
    </Tabs.List>
    {shown.map(({ id }) => <Tabs.Content key={id} value={id} className="px-panel">{panels[id]}</Tabs.Content>)}
  </Tabs.Root>;
}
