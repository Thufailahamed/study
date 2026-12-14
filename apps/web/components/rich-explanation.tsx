"use client";

import katex from "katex";
import "katex/dist/katex.min.css";
import { Fragment, type ReactNode } from "react";

function renderMath(tex: string, displayMode: boolean, key: string) {
  const html = katex.renderToString(tex.trim(), { displayMode, throwOnError: false });
  return displayMode ? (
    <div key={key} className="pp-math-block" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span key={key} className="pp-math-inline" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

/** Render inline $math$, **bold**, and *italic* segments without raw HTML. */
function renderInline(text: string, prefix: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|\*[^*\n]+?\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      tokens.push(text.slice(last, match.index));
    }
    const token = match[0];
    const key = `${prefix}-${idx++}`;
    if (token.startsWith("$$") && token.endsWith("$$")) {
      tokens.push(renderMath(token.slice(2, -2), true, key));
    } else if (token.startsWith("$") && token.endsWith("$")) {
      tokens.push(renderMath(token.slice(1, -1), false, key));
    } else if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(<strong key={key}>{renderInline(token.slice(2, -2), `${key}b`)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      tokens.push(<em key={key}>{renderInline(token.slice(1, -1), `${key}i`)}</em>);
    }
    last = match.index + token.length;
  }

  if (last < text.length) {
    tokens.push(text.slice(last));
  }
  return tokens;
}

type Block =
  | { kind: "math"; tex: string }
  | { kind: "ol"; items: string[] }
  | { kind: "ul"; items: string[] }
  | { kind: "p"; text: string };

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith("$$")) {
      const rest = trimmed.slice(2);
      if (rest.endsWith("$$") && rest.length >= 2) {
        blocks.push({ kind: "math", tex: rest.slice(0, -2) });
        i++;
        continue;
      }
      const buf = [rest];
      i++;
      while (i < lines.length && !lines[i].trim().endsWith("$$")) {
        buf.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        buf.push(lines[i].trim().slice(0, -2));
        i++;
      }
      blocks.push({ kind: "math", tex: buf.join("\n") });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const line = lines[i].trim();
        const m = line.match(/^\d+\.\s+(.*)$/);
        if (m) {
          items.push(m[1]);
          i++;
        } else if (line && !/^[-•]\s+/.test(line) && !line.startsWith("$$") && /^\s{2,}/.test(lines[i])) {
          items[items.length - 1] += `\n${line}`;
          i++;
        } else if (line.startsWith("$$") && items.length > 0) {
          // Attach display math inside the current list item if indented or immediately following.
          let tex = line;
          if (!line.slice(2).endsWith("$$")) {
            const buf = [line];
            i++;
            while (i < lines.length && !lines[i].trim().endsWith("$$")) {
              buf.push(lines[i]);
              i++;
            }
            if (i < lines.length) buf.push(lines[i].trim());
            tex = buf.join("\n");
          }
          items[items.length - 1] += `\n${tex}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ kind: "ol", items });
      continue;
    }

    if (/^[-•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const line = lines[i].trim();
        const m = line.match(/^[-•]\s+(.*)$/);
        if (m) {
          items.push(m[1]);
          i++;
        } else if (line && !/^\d+\.\s+/.test(line) && !line.startsWith("$$") && /^\s{2,}/.test(lines[i])) {
          items[items.length - 1] += `\n${line}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ kind: "ul", items });
      continue;
    }

    const para: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (!next || next.startsWith("$$") || /^\d+\.\s+/.test(next) || /^[-•]\s+/.test(next)) break;
      para.push(next);
      i++;
    }
    blocks.push({ kind: "p", text: para.join("\n") });
  }

  return blocks;
}

function renderListItem(text: string, key: string) {
  const parts = text.split("\n");
  return parts.map((part, idx) => (
    <Fragment key={`${key}-${idx}`}>
      {idx > 0 && !part.startsWith("$$") && <br />}
      {renderInline(part, `${key}-${idx}`)}
    </Fragment>
  ));
}

export function RichExplanation({ text }: { text: string }) {
  const blocks = parseBlocks(text);
  return (
    <div className="pp-rich">
      {blocks.map((block, index) => {
        const key = `b${index}`;
        if (block.kind === "math") return renderMath(block.tex, true, key);
        if (block.kind === "ol") {
          return (
            <ol key={key}>
              {block.items.map((item, idx) => (
                <li key={`${key}-${idx}`}>{renderListItem(item, `${key}-${idx}`)}</li>
              ))}
            </ol>
          );
        }
        if (block.kind === "ul") {
          return (
            <ul key={key}>
              {block.items.map((item, idx) => (
                <li key={`${key}-${idx}`}>{renderListItem(item, `${key}-${idx}`)}</li>
              ))}
            </ul>
          );
        }
        return <p key={key}>{renderListItem(block.text, key)}</p>;
      })}
    </div>
  );
}
