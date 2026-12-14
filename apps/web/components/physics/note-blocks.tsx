"use client";

import { AlertTriangle, BookmarkCheck, GraduationCap } from "lucide-react";
import { Fragment } from "react";
import type { Block, Section } from "@/lib/notes/types";
import { Cards, DeriveLab, DimLab, MicrometerLab, Order, Pendulum, PrefixLab, Quiz, Scale, Sort, Think, VectorAddLab, VectorResolveLab, VernierLab } from "./blocks";

const rich = (text: string) => text.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>);
const tones = { remember: { label: "Remember", icon: BookmarkCheck }, exam: { label: "Exam tip", icon: GraduationCap }, careful: { label: "Be careful", icon: AlertTriangle } };

/** Reading blocks carry data-block, so a highlight can point at them. Activities do not. */
export function BlockView({ block, index }: { block: Block; index: number }) {
  const anchor = { "data-block": index };
  switch (block.type) {
    case "p": return <p {...anchor}>{rich(block.text)}</p>;
    case "h": return <h3 {...anchor}>{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List {...anchor}>{block.items.map((item) => <li key={item}>{rich(item)}</li>)}</List>;
    }
    case "key": return <dl className="nb-key" {...anchor}><dt>{block.term}</dt><dd>{rich(block.text)}</dd></dl>;
    case "note": {
      const { label, icon: Icon } = tones[block.tone];
      return <aside className={`nb-note ${block.tone}`}><Icon size={18} aria-hidden /><p {...anchor}><strong>{label}.</strong> {rich(block.text)}</p></aside>;
    }
    case "table": return <figure className="nb-figure">
      <figcaption>{block.caption}</figcaption>
      <div className="nb-table"><table {...anchor}>
        <thead><tr>{block.head.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead>
        <tbody>{block.rows.map((row) => <tr key={row[0]}>{row.map((cell, position) => <td key={position}>{rich(cell)}</td>)}</tr>)}</tbody>
      </table></div>
    </figure>;
    case "quiz": return <Quiz block={block} />;
    case "think": return <Think block={block} />;
    case "cards": return <Cards block={block} />;
    case "sort": return <Sort block={block} />;
    case "order": return <Order block={block} />;
    case "scale": return <Scale block={block} />;
    case "pendulum": return <Pendulum block={block} />;
    case "prefix": return <PrefixLab block={block} />;
    case "derive": return <DeriveLab block={block} />;
    case "dimcheck": return <DimLab block={block} />;
    case "vernier": return <VernierLab block={block} />;
    case "micrometer": return <MicrometerLab block={block} />;
    case "vectoradd": return <VectorAddLab block={block} />;
    case "vectorres": return <VectorResolveLab block={block} />;
  }
}

const plain = (text: string) => text.replaceAll("**", "");
function wordsIn(block: Block): string {
  switch (block.type) {
    case "p": case "h": return plain(block.text);
    case "list": return block.items.map(plain).join(" ");
    case "key": return `${block.term} ${plain(block.text)}`;
    case "note": return plain(block.text);
    case "table": return block.rows.flat().map(plain).join(" ");
    case "quiz": return `${block.question} ${block.options.join(" ")}`;
    case "think": return `${block.question} ${block.answer}`;
    case "cards": return block.cards.map((card) => `${card.front} ${card.back}`).join(" ");
    case "sort": return block.items.map((item) => item.text).join(" ");
    case "order": return block.steps.join(" ");
    case "scale": return block.stops.map((stop) => stop.text).join(" ");
    case "pendulum": return block.prompt;
    case "prefix": return block.prompt;
    case "derive": return `${block.prompt} ${block.quantities.map((q) => q.name).join(" ")}`;
    case "dimcheck": return `${block.prompt} ${block.cases.map((c) => c.equation).join(" ")}`;
    case "vernier": case "micrometer": case "vectoradd": case "vectorres": return block.prompt;
  }
}

/** Minutes to read a section, at about 200 words a minute, plus time for each activity. */
export function minutesFor(section: Section) {
  const words = section.blocks.reduce((total, block) => total + wordsIn(block).split(/\s+/).length, 0);
  const activities = section.blocks.filter((block) => !["p", "h", "list", "key", "note", "table"].includes(block.type)).length;
  return Math.max(1, Math.round(words / 200 + activities * 1.5));
}
