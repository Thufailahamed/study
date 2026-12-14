"use client";

import Link from "next/link";
import { Check, ChevronDown, ExternalLink, RotateCcw, X } from "lucide-react";
import { Fragment, useState } from "react";
import type { TopicQuestionItem } from "@/lib/physics-questions";

export function TopicQuestions({ items }: { items: TopicQuestionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showScan, setShowScan] = useState<Record<string, boolean>>({});

  return (
    <ul className="px-q-list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const choice = picked[item.id] ?? null;
        const isChecked = Boolean(checked[item.id]);
        const accepted = item.accepted;
        const showKey = isChecked && accepted;
        const scanVisible = Boolean(showScan[item.id]) || !item.transcription;

        return (
          <li key={item.id} className={isOpen ? "px-q-item open" : "px-q-item"}>
            <button
              type="button"
              className="px-q-toggle"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>
                <strong>{item.title}</strong>
                {item.detail && <small>{item.detail}</small>}
              </span>
              <ChevronDown size={18} className="px-q-chevron" aria-hidden />
            </button>

            {isOpen && (
              <div className="px-q-body">
                {item.transcription && (
                  <div className="px-q-stem">
                    {item.transcription.paragraphs.map((paragraph, index) => (
                      <Fragment key={index}>
                        <p>{paragraph}</p>
                        {item.transcription?.figures
                          ?.filter((fig) => (fig.afterParagraph ?? 0) === index)
                          .map((fig) => (
                            <figure key={fig.url} className="px-q-figure">
                              <a href={fig.url} target="_blank" rel="noreferrer">
                                <img src={fig.url} alt={fig.alt} />
                              </a>
                            </figure>
                          ))}
                      </Fragment>
                    ))}
                  </div>
                )}

                {!item.written && item.transcription?.choices && (
                  <fieldset className="px-q-choices" disabled={isChecked}>
                    <legend className="sr-only">Choose an option</legend>
                    {item.transcription.choices.map((option, idx) => {
                      const isChosen = choice === idx;
                      const isCorrect = Boolean(showKey && accepted.includes(idx));
                      const isWrong = Boolean(showKey && isChosen && !accepted.includes(idx));
                      return (
                        <label
                          key={idx}
                          className={`px-q-choice${isChosen ? " chosen" : ""}${isCorrect ? " correct" : ""}${isWrong ? " wrong" : ""}`}
                        >
                          <input
                            type="radio"
                            name={`topic-q-${item.id}`}
                            checked={isChosen}
                            onChange={() => setPicked((prev) => ({ ...prev, [item.id]: idx }))}
                          />
                          <span className="px-q-num" aria-hidden>{idx + 1}</span>
                          <span className="px-q-label">
                            {option.text}
                            {option.figure && <img className="px-q-choice-fig" src={option.figure.url} alt="" />}
                          </span>
                          {isCorrect && <Check size={16} className="px-q-mark" aria-hidden />}
                          {isWrong && <X size={16} className="px-q-mark" aria-hidden />}
                        </label>
                      );
                    })}
                  </fieldset>
                )}

                {showKey && (
                  <p
                    className={`px-q-feedback${choice !== null && !accepted.includes(choice) ? " wrong" : ""}`}
                    role="status"
                  >
                    {choice !== null && (accepted.includes(choice) ? "Correct. " : "Incorrect. ")}
                    {accepted.length === 5
                      ? "All five options accepted."
                      : `Accepted ${accepted.length === 1 ? "option" : "options"} ${accepted.map((n) => n + 1).join(", ")}.`}
                  </p>
                )}

                <div className="px-q-actions">
                  {!item.written && accepted && (
                    !isChecked ? (
                      <button
                        type="button"
                        className="button primary"
                        disabled={choice === null}
                        onClick={() => setChecked((prev) => ({ ...prev, [item.id]: true }))}
                      >
                        Check answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="button secondary"
                        onClick={() => {
                          setChecked((prev) => ({ ...prev, [item.id]: false }));
                          setPicked((prev) => {
                            const next = { ...prev };
                            delete next[item.id];
                            return next;
                          });
                        }}
                      >
                        <RotateCcw size={14} /> Try again
                      </button>
                    )
                  )}

                  {item.diagrams.length > 0 && item.transcription && (
                    <button
                      type="button"
                      className="button secondary"
                      onClick={() => setShowScan((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    >
                      {scanVisible ? "Hide original scan" : "View original scan"}
                    </button>
                  )}

                  <Link href={item.href} className="px-q-full">
                    Open in full paper <ExternalLink size={13} aria-hidden />
                  </Link>
                </div>

                {scanVisible && item.diagrams.length > 0 && (
                  <div className="px-q-scans">
                    {item.diagrams.map((scan) => (
                      <a key={scan.url} href={scan.url} target="_blank" rel="noreferrer">
                        <img src={scan.url} alt={`${item.detail ?? item.title} original scan`} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
