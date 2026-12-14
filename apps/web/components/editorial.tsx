"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { api,write } from "@/lib/api";

interface LessonFields {topic:string;title:string;summary:string;content:string;minutes:number;source:string;rightsHolder:string;license:string}
interface Entry {id:string;title:string;topic_title:string;status:string;own:number}
interface Editorial {roles:{author:boolean;reviewer:boolean;publish:boolean};topics:{id:string;title:string;syllabus:string}[];lessons:Entry[]}

function LessonForm({topics,entry,existing,done}:{
  topics:Editorial["topics"];entry?:Entry;existing?:LessonFields;done:() => void;
}) {
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values:LessonFields) => api(entry ? `/admin/editorial/lessons/${entry.id}` : "/admin/editorial/lessons",write(entry ? "PUT" : "POST",values)),
    onSuccess: async () => {
      await client.invalidateQueries({queryKey:["editorial"]});
      if (entry) await client.invalidateQueries({queryKey:["editorial-detail",entry.id]});
      done();
    },
  });
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (field:string) => String(form.get(field) ?? "");
    mutation.mutate({topic:existing?.topic ?? get("topic"),title:get("title"),summary:get("summary"),content:get("content"),
      minutes:Number(get("minutes")),source:get("source"),rightsHolder:get("rightsHolder"),license:get("license")});
  }
  return <form className="panel form stack" onSubmit={submit}>
    <h2>{entry ? "Edit lesson" : "Create a draft lesson"}</h2>
    {!entry && <label>Topic<select name="topic" required><option value="">Choose a topic</option>
      {topics.map((topic) => <option value={topic.id} key={topic.id}>{topic.syllabus} · {topic.title}</option>)}
    </select></label>}
    <label>Title<input required name="title" defaultValue={existing?.title} minLength={3} maxLength={160} /></label>
    <label>Summary<input required name="summary" defaultValue={existing?.summary} minLength={5} maxLength={400} /></label>
    <label>Lesson text<textarea name="content" required rows={6} defaultValue={existing?.content} minLength={20} maxLength={16000} /></label>
    <div className="form-grid">
      <label>Study minutes<input name="minutes" required type="number" min={1} max={240} defaultValue={existing?.minutes ?? 10} /></label>
      <label>Source URL<input name="source" required type="url" defaultValue={existing?.source} /></label>
      <label>Rights holder<input name="rightsHolder" required maxLength={240} defaultValue={existing?.rightsHolder} /></label>
      <label>License or permission<input name="license" required maxLength={240} defaultValue={existing?.license} /></label>
    </div>
    <div className="actions"><button className="button primary" disabled={mutation.isPending}>{entry ? "Save changes" : "Create draft"}</button>
      <button className="button secondary" type="button" onClick={done}>Cancel</button></div>
    {mutation.isError && <p role="alert">{mutation.error.message}</p>}
  </form>;
}

function LessonEntry({entry,settings}:{entry:Entry;settings:Editorial}) {
  const [open,setOpen] = useState(false);
  const [edit,setEdit] = useState(false);
  const [comment,setComment] = useState("");
  const client = useQueryClient();
  const detail = useQuery({queryKey:["editorial-detail",entry.id],enabled:open,
    queryFn:() => api<{lesson:LessonFields;events:{stage:string;comment:string;created_at:string}[]}>(`/admin/editorial/lessons/${entry.id}`)});
  const transition = useMutation({
    mutationFn:(stage:string) => api(`/admin/editorial/lessons/${entry.id}/transition`,write("POST",{stage,comment})),
    onSuccess:async() => {
      setComment("");
      await Promise.all([client.invalidateQueries({queryKey:["editorial"]}),client.invalidateQueries({queryKey:["editorial-detail",entry.id]}),
        client.invalidateQueries({queryKey:["catalogue"]}),client.invalidateQueries({queryKey:["subject"]})]);
    },
  });
  const authored = settings.roles.author && Boolean(entry.own) && ["draft","revision"].includes(entry.status);
  const review = settings.roles.reviewer && !entry.own && entry.status === "review";
  const publish = settings.roles.publish && !entry.own && entry.status === "approved";
  return <article className="panel stack">
    <p className="overline">{entry.status.toUpperCase()} · {entry.topic_title}</p><h2>{entry.title}</h2>
    <button className="button secondary" aria-expanded={open} onClick={() => {setOpen(!open);setEdit(false);}}>{open ? "Close preview" : "Open preview"}</button>
    {open && detail.isPending && <p role="status">Loading preview…</p>}
    {open && detail.isError && <p role="alert">{detail.error.message}</p>}
    {open && detail.data && (edit ? <LessonForm entry={entry} topics={settings.topics} existing={detail.data.lesson} done={() => setEdit(false)} /> : <>
      <p>{detail.data.lesson.summary}</p><p className="note">{detail.data.lesson.content}</p>
      <p><a className="text-link" href={detail.data.lesson.source}>Academic source</a> · {detail.data.lesson.rightsHolder} · {detail.data.lesson.license}</p>
      {detail.data.events.filter((event) => event.comment).map((event,index) => <p className="feedback" key={index}>{event.stage}: {event.comment}</p>)}
      {(review || publish) && <label className="inline-label">Review comment<input maxLength={1800} value={comment} onChange={(e) => setComment(e.target.value)} /></label>}
      <div className="actions">
        {authored && <><button className="button secondary" onClick={() => setEdit(true)}>Edit draft</button>
          <button className="button primary" disabled={transition.isPending} onClick={() => transition.mutate("review")}>Submit for review</button></>}
        {review && <><button className="button secondary" disabled={transition.isPending || !comment.trim()} onClick={() => transition.mutate("revision")}>Request changes</button>
          <button className="button primary" disabled={transition.isPending} onClick={() => transition.mutate("approved")}>Approve lesson</button></>}
        {publish && <button className="button primary" disabled={transition.isPending} onClick={() => transition.mutate("published")}>Publish lesson</button>}
      </div>
      {transition.isError && <p role="alert">{transition.error.message}</p>}
    </>)}
  </article>;
}

export function EditorialWorkspace() {
  const [create,setCreate] = useState(false);
  const list = useQuery({queryKey:["editorial"],queryFn:() => api<Editorial>("/admin/editorial")});
  return <>
    <div className="page-intro"><div><div className="eyebrow"><span /> ACADEMIC CONTENT</div><h1>Editorial workspace</h1>
      <p>Draft, review and publish lessons.</p></div></div>
    {list.isPending && <p role="status" className="panel">Loading your editorial queue…</p>}
    {list.isError && <p role="alert" className="panel">{list.error.message}</p>}
    {list.data && <div className="stack">
      {list.data.roles.author && (create ? <LessonForm topics={list.data.topics} done={() => setCreate(false)} /> :
        <button className="button primary" onClick={() => setCreate(true)}>Create draft</button>)}
      {!list.data.lessons.length && <p className="panel">Your editorial queue is empty.</p>}
      {list.data.lessons.map((entry) => <LessonEntry entry={entry} settings={list.data} key={entry.id} />)}
    </div>}
  </>;
}
