import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BookOpenText, ExternalLink, FileQuestion,
  FlaskConical, Info, Layers, Layers3, Target,
} from "lucide-react";
import { LevelTabs } from "@/components/physics/level-tabs";
import { Empty, MaterialList } from "@/components/physics/material-list";
import { LevelNotes } from "@/components/physics/notes";
import { OutcomeChecklist, ProgressBar } from "@/components/physics/progress";
import { LevelNotebook, LevelStats, Reader, StartReading } from "@/components/physics/reader";
import { StudyMode } from "@/components/physics/study-mode";
import { TopicQuestions } from "@/components/physics/topic-questions";
import { UnitQuestions } from "@/components/physics/unit-questions";
import { TopicSearch, type SearchEntry } from "@/components/physics/topic-search";
import { flatten, hueOf, levelsOf, outcomeIds, practicalsIn, statsOf, type SubjectMap, type Topic } from "@/lib/syllabus-map";
import "@/app/study/syllabus/physics/physics.css";
import "@/app/study/syllabus/physics/notes.css";
import "@/app/study/syllabus/physics/study.css";

type CSS = React.CSSProperties;

/* ---------- Overview: /study/syllabus/<subject> ---------- */

export function MapOverview({ subject }: { subject: SubjectMap }) {
  const { units, syllabus, unitHref, levelHref } = subject;
  const entries: SearchEntry[] = units.flatMap((unit) => levelsOf(unit).flatMap((level) => [
    ...(flatten(level.topics).some((topic) => topic.title === level.title) ? [] : [{ title: level.title, practical: false }]),
    ...flatten(level.topics),
  ].map((topic) => ({
    title: topic.title, practical: topic.practical, code: level.code, unit: unit.title,
    href: levelHref(level.code),
  }))));
  const stats = units.map(statsOf);
  const total = (key: "levels" | "practicals" | "outcomes") => stats.reduce((sum, item) => sum + item[key], 0);
  const hasNotes = Object.keys(subject.notes).length > 0;
  return <div className="px">
    <Link className="back-link" href="/study/syllabus"><ArrowLeft size={15} />All syllabuses</Link>
    <section className="px-hero">
      <div className="px-hero-copy">
        <p className="px-tag">G.C.E. Advanced Level · NIE syllabus {syllabus.effectiveFrom}</p>
        <h1>{subject.name}, <em>unit by unit.</em></h1>
        <p>{hasNotes
          ? "Open a unit, pick a sub-unit and study it: detailed notes with activities, practicals and past questions in one place."
          : "Open a unit, pick a sub-unit and see exactly what it covers: every topic, practical and learning outcome, with your progress saved as you tick them off."}</p>
      </div>
      <dl className="px-figures">
        {[["Units", units.length], ["Sub-units", total("levels")], ["Learning outcomes", total("outcomes")],
          ...(total("practicals") ? [["Practical items", total("practicals")]] : [])].map(([label, value]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="px-weight">
        <p>Where the {syllabus.periods} teaching periods go</p>
        <div className="px-weight-bar">{units.map((unit) =>
          <Link key={unit.id} href={unitHref(unit)} style={{ flexGrow: unit.periods, background: hueOf(unit) }}
            title={`${unit.title}: ${unit.periods} periods`} aria-label={`${unit.title}: ${unit.periods} periods`}><span>{unit.number}</span></Link>)}
        </div>
      </div>
    </section>

    <TopicSearch entries={entries} subject={subject.name.toLowerCase()} examples={subject.searchExamples} />

    {[12, 13].map((grade) => {
      const list = units.filter((unit) => statsOf(unit).grade === grade);
      return <section className="px-grade" key={grade}>
        <header><h2>Grade {grade}</h2><p>{list.length} units · {list.reduce((sum, unit) => sum + unit.periods, 0)} periods</p></header>
        <div className="px-units">{list.map((unit) => {
          const { levels, practicals, outcomes } = statsOf(unit);
          return <Link className="px-unit" key={unit.id} href={unitHref(unit)} style={{ "--hue": hueOf(unit) } as CSS}>
            <span className="px-unit-number">{String(unit.number).padStart(2, "0")}</span>
            <ArrowUpRight className="px-unit-arrow" size={20} aria-hidden />
            <h3>{unit.title}</h3>
            <p>{levels} sub-units · {outcomes} outcomes</p>
            <ProgressBar ids={outcomeIds(levelsOf(unit))} label={`Progress in ${unit.title}`} />
            <div className="px-unit-foot">
              <span>{unit.periods} periods</span>
              {practicals > 0 && <span><FlaskConical size={13} aria-hidden />{practicals} practical</span>}
            </div>
          </Link>;
        })}</div>
      </section>;
    })}

    <p className="px-source">Outcomes and level titles are short paraphrases. <a href={syllabus.url} target="_blank" rel="noreferrer">Read the official NIE syllabus</a>.</p>
  </div>;
}

/* ---------- Unit: /study/syllabus/<subject>/<unit> ---------- */

type UnitParams = { params: Promise<{ unit: string }> };
const findUnit = (subject: SubjectMap, value: string) => subject.units.find((unit) => String(unit.number) === value);

export const unitRoute = (subject: SubjectMap) => ({
  generateStaticParams: () => subject.units.map((unit) => ({ unit: String(unit.number) })),
  async generateMetadata({ params }: UnitParams): Promise<Metadata> {
    const unit = findUnit(subject, (await params).unit);
    return { title: unit ? `${subject.name} unit ${unit.number}: ${unit.title}` : subject.name };
  },
  async Page({ params }: UnitParams) {
    const unit = findUnit(subject, (await params).unit);
    if (!unit) notFound();
    return <UnitView subject={subject} unitNumber={unit.number} />;
  },
});

function UnitView({ subject, unitNumber }: { subject: SubjectMap; unitNumber: number }) {
  const { base, levelHref, unitHref, notes, materialsFor } = subject;
  const unit = findUnit(subject, String(unitNumber))!;
  const { practicals, outcomes, grade } = statsOf(unit);
  const levels = levelsOf(unit);
  const totalQuestions = levels.reduce((sum, level) => sum + materialsFor(level.code, "question").length, 0);
  const previous = findUnit(subject, String(unit.number - 1));
  const next = findUnit(subject, String(unit.number + 1));
  const unitWide = [
    { kind: "revision", title: "Unit revision", icon: BookOpenText, text: "Summaries that tie the sub-units together will appear here." },
    { kind: "practice", title: "Unit practice", icon: Target, text: "Mixed self-tests across the whole unit will appear here." },
    { kind: "question", title: "Past paper questions", icon: FileQuestion, text: "Questions that span several sub-units will appear here." },
  ] as const;
  return <div className="px" style={{ "--hue": hueOf(unit) } as CSS}>
    <Link className="back-link" href={base}><ArrowLeft size={15} />{subject.name} syllabus</Link>
    <header className="px-head">
      <span className="px-head-number" aria-hidden>{String(unit.number).padStart(2, "0")}</span>
      <p className="px-tag">Unit {unit.number} · Grade {grade}</p>
      <h1>{unit.title}</h1>
      {unit.competencies.map((competency) => <p className="px-competency" key={competency.id}>{competency.statement}.</p>)}
      <ul className="px-head-stats">
        <li><strong>{unit.periods}</strong> periods</li><li><strong>{levels.length}</strong> sub-units</li>
        <li><strong>{outcomes}</strong> outcomes</li>{practicals > 0 && <li><strong>{practicals}</strong> practical items</li>}
        {totalQuestions > 0 && (subject.questionsFor ? (
          <li className="px-head-stat-link"><Link href={`${unitHref(unit)}/questions`}><strong>{totalQuestions}</strong> {totalQuestions === 1 ? "question" : "questions"} <ArrowRight size={13} aria-hidden /></Link></li>
        ) : (
          <li><strong>{totalQuestions}</strong> {totalQuestions === 1 ? "question" : "questions"}</li>
        ))}
      </ul>
      <ProgressBar ids={outcomeIds(levels)} label={`Progress in ${unit.title}`} />
    </header>
    {unit.notes.map((note) => <p className="px-note" key={note}><Info size={15} aria-hidden />{note}</p>)}

    <section className="px-section">
      <header><h2>Sub-units</h2><p>Open one to study it</p></header>
      <ol className="px-subunits">{levels.map((level) => {
        const questionCount = materialsFor(level.code, "question").length;
        return <li key={level.id}>
        <Link href={levelHref(level.code)}>
          <span className="px-subunit-code">{level.code}</span>
          <span className="px-subunit-main">
            <span className="px-subunit-title">
              <strong>{level.title}</strong>
              {notes[level.code] && <em className="px-ready">Notes ready</em>}
            </span>
            <span className="px-subunit-meta">
              <span><Layers3 size={13} aria-hidden />{level.topics.length} main {level.topics.length === 1 ? "topic" : "topics"}</span>
              <span><Target size={13} aria-hidden />{level.outcomes.length} outcomes</span>
              {practicalsIn(level) > 0 && <span><FlaskConical size={13} aria-hidden />{practicalsIn(level)} practical</span>}
              {level.periods > 0 && <span><BookOpen size={13} aria-hidden />{level.periods} periods</span>}
              {questionCount > 0 && <span><FileQuestion size={13} aria-hidden />{questionCount} {questionCount === 1 ? "question" : "questions"}</span>}
            </span>
          </span>
          <ProgressBar ids={outcomeIds([level])} label={`Progress in ${level.title}`} />
          <ArrowRight className="px-subunit-arrow" size={18} aria-hidden />
        </Link>
      </li>;
      })}</ol>
    </section>

    <section className="px-section">
      <header><h2>Whole unit</h2><p>After you finish the sub-units</p></header>
      <div className="px-wide">{unitWide.map(({ kind, title, icon, text }) => {
        const items = materialsFor(String(unit.number), kind);
        if (kind === "question" && subject.questionsFor && (totalQuestions > 0 || items.length > 0)) {
          const nonEmpty = levels.filter((level) => materialsFor(level.code, "question").length > 0).length;
          return <div className="px-card px-uq-summary" key={kind}>
            <h3>{title}</h3>
            {totalQuestions > 0 && (
              <p className="px-uq-summary-text">
                {totalQuestions} past paper {totalQuestions === 1 ? "question" : "questions"} combined across {nonEmpty} {nonEmpty === 1 ? "sub-unit" : "sub-units"}.
              </p>
            )}
            {items.length > 0 && <MaterialList items={items} />}
            <Link className="button primary px-uq-cta" href={`${unitHref(unit)}/questions`}>
              Practice all {totalQuestions} questions <ArrowRight size={15} aria-hidden />
            </Link>
          </div>;
        }
        return items.length
          ? <div className="px-card" key={kind}><h3>{title}</h3><MaterialList items={items} /></div>
          : <Empty key={kind} icon={icon} title={title}>{text}</Empty>;
      })}</div>
    </section>

    <nav className="px-pager" aria-label="Other units">
      {previous ? <Link href={unitHref(previous)}><ArrowLeft size={18} /><span><small>Previous unit</small>{previous.title}</span></Link> : <span />}
      {next ? <Link className="next" href={unitHref(next)}><span><small>Next unit</small>{next.title}</span><ArrowRight size={18} /></Link> : <span />}
    </nav>
  </div>;
}

/* ---------- Combined unit questions: /study/syllabus/<subject>/<unit>/questions ---------- */

export const unitQuestionsRoute = (subject: SubjectMap) => ({
  generateStaticParams: () => subject.units.map((unit) => ({ unit: String(unit.number) })),
  async generateMetadata({ params }: UnitParams): Promise<Metadata> {
    const unit = findUnit(subject, (await params).unit);
    return { title: unit ? `${subject.name} unit ${unit.number} questions: ${unit.title}` : subject.name };
  },
  async Page({ params }: UnitParams) {
    const unit = findUnit(subject, (await params).unit);
    if (!unit) notFound();
    return <UnitQuestionsView subject={subject} unitNumber={unit.number} />;
  },
});

function UnitQuestionsView({ subject, unitNumber }: { subject: SubjectMap; unitNumber: number }) {
  const { base, unitHref, levelHref, questionsFor } = subject;
  const unit = findUnit(subject, String(unitNumber))!;
  const levels = levelsOf(unit);
  const groups = levels
    .map((level) => ({
      code: level.code,
      title: level.title,
      href: levelHref(level.code),
      items: questionsFor ? questionsFor(level.code) : [],
    }))
    .filter((group) => group.items.length > 0);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return <div className="px" style={{ "--hue": hueOf(unit) } as CSS}>
    <nav className="px-crumbs" aria-label="Breadcrumb">
      <Link href={base}>{subject.name}</Link><span aria-hidden>/</span>
      <Link href={unitHref(unit)}>Unit {unit.number}: {unit.title}</Link><span aria-hidden>/</span>
      <span aria-current="page">All questions</span>
    </nav>
    <header className="px-head">
      <span className="px-head-number" aria-hidden>{String(unit.number).padStart(2, "0")}</span>
      <p className="px-tag">Unit {unit.number} · All questions</p>
      <h1>{unit.title}</h1>
      <p className="px-competency">All past paper questions across the sub-units of Unit {unit.number}, combined in one place.</p>
      <ul className="px-head-stats">
        <li><strong>{total}</strong> {total === 1 ? "question" : "questions"}</li>
        <li><strong>{groups.length}</strong> {groups.length === 1 ? "sub-unit" : "sub-units"}</li>
      </ul>
    </header>

    <section className="px-section">
      {groups.length > 0 ? <UnitQuestions groups={groups} /> : (
        <Empty icon={FileQuestion} title="No questions linked yet">
          Past paper questions for Unit {unit.number} will appear here. Meanwhile, <Link href="/study/practice">practise with full past papers</Link>.
        </Empty>
      )}
    </section>

    <nav className="px-pager" aria-label="Unit navigation">
      <Link href={unitHref(unit)}><ArrowLeft size={18} /><span><small>Back to unit</small>Unit {unit.number}: {unit.title}</span></Link>
      <span />
    </nav>
  </div>;
}

/* ---------- Sub-unit: /study/syllabus/<subject>/<unit>/<level> ---------- */

type LevelParams = { params: Promise<{ unit: string; level: string }> };
const allLevels = (subject: SubjectMap) => subject.units.flatMap((unit) => levelsOf(unit).map((level) => ({ unit, level })));
const levelIndex = (subject: SubjectMap, { unit, level }: Awaited<LevelParams["params"]>) =>
  allLevels(subject).findIndex((entry) => entry.level.code === `${unit}.${level}`);

export const levelRoute = (subject: SubjectMap) => ({
  generateStaticParams: () => allLevels(subject).map(({ level }) => {
    const [unit, ...rest] = level.code.split(".");
    return { unit: unit!, level: rest.join(".") };
  }),
  async generateMetadata({ params }: LevelParams): Promise<Metadata> {
    const entry = allLevels(subject)[levelIndex(subject, await params)];
    return { title: entry ? `${subject.name} ${entry.level.code} ${entry.level.title}` : subject.name };
  },
  async Page({ params }: LevelParams) {
    const index = levelIndex(subject, await params);
    if (index < 0) notFound();
    return <LevelView subject={subject} index={index} />;
  },
});

function Tree({ topics }: { topics: Topic[] }) {
  return <ul>{topics.map((topic) => <li key={topic.id}>
    <span className={topic.practical ? "px-node practical" : "px-node"}>
      {topic.practical && <FlaskConical size={13} aria-label="Practical:" />}{topic.title}
    </span>
    {topic.children.length > 0 && <Tree topics={topic.children} />}
  </li>)}</ul>;
}

function LevelView({ subject, index }: { subject: SubjectMap; index: number }) {
  const { base, syllabus, unitHref, levelHref, materialsFor } = subject;
  const all = allLevels(subject);
  const { unit, level } = all[index]!;
  const previous = all[index - 1]?.level;
  const next = all[index + 1]?.level;
  const guides = materialsFor(level.code, "practical");
  const questions = materialsFor(level.code, "question");
  const practicals = flatten(level.topics).filter((topic) => topic.practical);
  const sections = subject.notes[level.code];

  const panels = {
    study: sections ? <Reader code={level.code} sections={sections} />
      : <Empty icon={BookOpenText} title="Notes are not written yet">Detailed notes with activities for {level.code} will appear here. The Syllabus tab lists what they will cover.</Empty>,
    practicals: practicals.length ? <ul className="px-modules">{practicals.map((topic) => {
      const items = guides.filter((item) => item.topicId === topic.id);
      return <li className="px-card" key={topic.id}>
        <span className="px-module-number"><FlaskConical size={17} aria-hidden /></span>
        <div><h2>{topic.title}</h2>{items.length ? <MaterialList items={items} /> : <p className="px-soon">Practical guide not added yet</p>}</div>
      </li>;
    })}</ul> : undefined,
    questions: questions.length ? <div className="px-card">{subject.questionsFor
      ? <TopicQuestions items={subject.questionsFor(level.code)} /> : <MaterialList items={questions} />}</div>
      : <Empty icon={FileQuestion} title="No questions linked yet">Past paper questions on {level.code} will appear here. Meanwhile, <Link href="/study/practice">practise with full past papers</Link>.</Empty>,
    mynotes: sections ? <LevelNotebook code={level.code} title={`${level.code} ${level.title}`} sections={sections} />
      : <LevelNotes code={level.code} subject={subject.slug} />,
    syllabus: <div className="px-overview">
      <section className="px-card"><h2>Topics</h2><div className="px-tree"><Tree topics={level.topics} /></div></section>
      <section className="px-card">
        <h2>You should be able to</h2>
        <p className="px-hint">Tick each one when you can do it without your notes.</p>
        <OutcomeChecklist outcomes={level.outcomes} />
      </section>
    </div>,
  };

  return <div className="px" style={{ "--hue": hueOf(unit) } as CSS}>
    <nav className="px-crumbs" aria-label="Breadcrumb">
      <Link href={base}>{subject.name}</Link><span aria-hidden>/</span>
      <Link href={unitHref(unit)}>Unit {unit.number}: {unit.title}</Link><span aria-hidden>/</span>
      <span aria-current="page">{level.code}</span>
    </nav>
    <header className="lv-hero">
      <span className="lv-hero-number" aria-hidden>{level.code}</span>
      <div className="lv-hero-main">
        <p className="lv-hero-tag"><span>{level.code}</span>Grade {level.grade} · Term {level.term}{level.periods > 0 && ` · ${level.periods} periods`}</p>
        <h1>{level.title}</h1>
        <ul className="lv-chips">
          {sections && <li><Layers size={14} aria-hidden />{sections.length} parts</li>}
          <li><Target size={14} aria-hidden />{level.outcomes.length} outcomes</li>
          {practicals.length > 0 && <li><FlaskConical size={14} aria-hidden />{practicals.length} practical{practicals.length > 1 ? "s" : ""}</li>}
          <li><a href={`${syllabus.url}#page=${level.pdfPages.start}`} target="_blank" rel="noreferrer">
            Official syllabus, p. {level.pdfPages.start}<ExternalLink size={12} aria-hidden /></a></li>
        </ul>
        {sections && <StartReading code={level.code} sections={sections} />}
      </div>
      <LevelStats code={level.code} outcomes={outcomeIds([level])} sections={sections} />
    </header>

    <LevelTabs panels={panels} counts={{ practicals: practicals.length, questions: questions.length }} />

    {level.notes.length > 0 && <details className="px-source-notes">
      <summary><Info size={14} aria-hidden />{level.notes.length} syllabus source note{level.notes.length > 1 ? "s" : ""}</summary>
      {level.notes.map((note) => <p key={note}>{note}</p>)}
    </details>}

    {sections && <StudyMode code={level.code} title={level.title} trail={`Unit ${unit.number}`} hue={hueOf(unit)} sections={sections} />}

    <nav className="px-pager" aria-label="Other sub-units">
      {previous ? <Link href={levelHref(previous.code)}><ArrowLeft size={18} /><span><small>Previous · {previous.code}</small>{previous.title}</span></Link> : <span />}
      {next ? <Link className="next" href={levelHref(next.code)}><span><small>Next · {next.code}</small>{next.title}</span><ArrowRight size={18} /></Link> : <span />}
    </nav>
  </div>;
}
