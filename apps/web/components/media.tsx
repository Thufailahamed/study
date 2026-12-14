"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { BookOpen, ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { api,write } from "@/lib/api";
import { useStudent } from "@/lib/queries";

type Resource = {id:string;title:string;kind:string;owner:string;license:string;source_url:string;subject:string;access:"public"|"registered"};
export function ResourceFiles() {
  const [term,setTerm] = useState("");
  const [after,setAfter] = useState<string>();
  const student = useStudent();
  const list = useQuery({queryKey:["resources",term,after],queryFn:() => api<{items:Resource[];next:string|null}>("/resources?"+new URLSearchParams({q:term,...(after ? {after} : {})}))});
  return <section className="stack">
    <h2>Study materials</h2>
    <label className="inline-label">Search resources<input className="library-search" maxLength={100} value={term} onChange={(event) => {setTerm(event.target.value);setAfter(undefined);}} /></label>
    {list.isPending && <p role="status">Loading resources…</p>}
    {list.isError && <p className="panel" role="alert">{list.error.message}</p>}
    {list.data?.items.length === 0 && <p className="panel">No resources match your search.</p>}
    {list.data?.items.map((item) => <article className="panel source-card" key={item.id}>
      <span className="next-icon sage"><BookOpen size={17} /></span>
      <div><h3>{item.title}</h3><p>{item.subject} · {item.license}</p><small>{item.owner}</small></div>
      {item.access === "public" || student.data
        ? <a className="text-link" href={`/api/v1/resources/${item.id}/file`} target="_blank" rel="noreferrer" aria-label={`Open ${item.title}`}>Open <ExternalLink size={15} /></a>
        : <Link className="text-link" href="/login">Sign in to open</Link>}
    </article>)}
    <div className="actions">{after && <button className="button secondary" onClick={() => setAfter(undefined)}>First page</button>}
      {list.data?.next && <button className="button secondary" onClick={() => setAfter(list.data?.next ?? undefined)}>Next page</button>}</div>
  </section>;
}

type Video = {id:string;title:string;duration_seconds:number;transcript:string|null};
function VideoPlayer({video}:{video:Video}) {
  const playback = useMutation({mutationFn:() => api<{embed:string}>(`/videos/${video.id}/playback`,write("POST"))});
  return <div className="stack">
    <h4>{video.title}</h4>
    {playback.data ? <iframe className="lesson-video" title={video.title} src={playback.data.embed}
      allow="fullscreen; encrypted-media; picture-in-picture" referrerPolicy="no-referrer" allowFullScreen />
      : <button className="button secondary" disabled={playback.isPending} onClick={() => playback.mutate()}><Play size={16} /> Load recording</button>}
    {playback.isError && <p role="alert">{playback.error.message}</p>}
    {video.transcript && <details><summary>Transcript</summary><p className="note">{video.transcript}</p></details>}
  </div>;
}

export function LessonVideos({id}:{id:string}) {
  const student = useStudent();
  const recordings = useQuery({enabled:Boolean(student.data),queryKey:["recordings",id],queryFn:() => api<{items:Video[]}>(`/lessons/${id}/videos`)});
  if (recordings.isError && student.data) return <p role="alert">{recordings.error.message}</p>;
  if (!student.data || !recordings.data?.items.length) return null;
  return <section className="stack section" aria-label="Lesson recordings">{recordings.data.items.map((video) => <VideoPlayer key={video.id} video={video} />)}</section>;
}
