import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api";
import { type SyllabusMedium } from "@/lib/syllabus-medium";

type PracticeOutline = {items:{
  id:string;title:string;component:string|null;
  competencies:{code:string;learning_outcomes:{focus:string|null}|null}[];
}[]};
type Exercise = {prompt:string;steps:string[];citation:{title:string;url:string}};

const copy = {
  en:{title:"Outcome practice",topic:"Practice topic",outcome:"Practice outcome",chooseTopic:"Select a topic",chooseOutcome:"Select an outcome",
    loading:"Loading practice…",reveal:"Show worked solution",source:"NIE syllabus reference",empty:"No mapped outcomes are available.",
    description:"Original practice questions aligned to the NIE syllabus.",error:"Practice could not be loaded."},
  si:{title:"ඉගෙනුම් ඵල පුහුණුව",topic:"පුහුණු මාතෘකාව",outcome:"පුහුණු ඉගෙනුම් ඵලය",chooseTopic:"මාතෘකාවක් තෝරන්න",chooseOutcome:"ඉගෙනුම් ඵලයක් තෝරන්න",
    loading:"පුහුණුව පූරණය වෙමින්…",reveal:"පියවර සහිත විසඳුම බලන්න",source:"NIE විෂය නිර්දේශ යොමුව",empty:"සිතියම්ගත ඉගෙනුම් ඵල නොමැත.",
    description:"NIE විෂය නිර්දේශයට ගැළපෙන ලෙස සකස් කළ පුහුණු ප්‍රශ්න.",error:"පුහුණුව පූරණය කළ නොහැකි විය."},
  ta:{title:"கற்றல் பேறுகளுக்கான பயிற்சி",topic:"பயிற்சித் தலைப்பு",outcome:"பயிற்சிக்கான கற்றல் பேறு",chooseTopic:"தலைப்பைத் தேர்ந்தெடுக்கவும்",chooseOutcome:"கற்றல் பேற்றைத் தேர்ந்தெடுக்கவும்",
    loading:"பயிற்சி ஏற்றப்படுகிறது…",reveal:"விளக்கத்துடன் தீர்வைக் காண்க",source:"NIE பாடத்திட்ட மேற்கோள்",empty:"இணைக்கப்பட்ட கற்றல் பேறுகள் இல்லை.",
    description:"NIE பாடத்திட்டத்துக்கு ஏற்ப உருவாக்கிய பயிற்சி வினாக்கள்.",error:"பயிற்சியை ஏற்ற முடியவில்லை."},
};

export function TutorPractice({subject,syllabus,medium}:{subject:string;syllabus:string;medium:SyllabusMedium}) {
  const [topic,setTopic] = useState("");
  const [outcome,setOutcome] = useState("");
  const text = copy[medium];
  const outline = useQuery({
    queryKey:["verified-outline",syllabus,subject,medium],
    queryFn:() => api<PracticeOutline>(`/curricula/${syllabus}/subjects/${subject}?locale=${medium}`),
  });
  const topics = outline.data?.items.filter((item) => item.competencies.some(({learning_outcomes}) => learning_outcomes)) ?? [];
  const competencies = topics.find(({id}) => id === topic)?.competencies.filter(({learning_outcomes}) => learning_outcomes) ?? [];
  const query = new URLSearchParams({subject,syllabus,locale:medium});
  const exercise = useQuery({
    enabled:Boolean(topic && outcome),
    queryKey:["outcome-practice",syllabus,subject,medium,topic,outcome],
    queryFn:() => api<Exercise>(`/ai/practice/${topic}/${outcome}?${query}`),
  });

  return <section className="panel form stack" lang={medium} aria-labelledby="outcome-practice-heading">
    <h2 id="outcome-practice-heading">{text.title}</h2>
    <p className="muted">{text.description}</p>
    {outline.isPending && <p role="status">{text.loading}</p>}
    {outline.isError && <p role="alert">{text.error}</p>}
    {outline.isSuccess && topics.length === 0 && <p>{text.empty}</p>}
    {topics.length > 0 && <div className="form-grid">
      <label>{text.topic}<select value={topic} onChange={(event) => {setTopic(event.target.value);setOutcome("");}}>
        <option value="">{text.chooseTopic}</option>
        {topics.map(({id,title,component}) => <option key={id} value={id}>{component ? `${component} · ` : ""}{title}</option>)}
      </select></label>
      <label>{text.outcome}<select disabled={!topic} value={outcome} onChange={(event) => setOutcome(event.target.value)}>
        <option value="">{text.chooseOutcome}</option>
        {competencies.map(({code,learning_outcomes}) => <option key={code} value={code}>
          {code}{learning_outcomes?.focus ? ` · ${learning_outcomes.focus}` : ""}
        </option>)}
      </select></label>
    </div>}
    {exercise.isLoading && <p role="status">{text.loading}</p>}
    {exercise.isError && <p role="alert">{text.error}</p>}
    {exercise.data && <article className="stack" key={`${topic}:${outcome}`}>
      <p className="note">{exercise.data.prompt}</p>
      <details>
        <summary>{text.reveal}</summary>
        <ol>{exercise.data.steps.map((step,index) => <li className="note" key={index}>{step}</li>)}</ol>
      </details>
      <p>{text.source} <a className="text-link" href={exercise.data.citation.url}>{exercise.data.citation.title}</a></p>
    </article>}
  </section>;
}
