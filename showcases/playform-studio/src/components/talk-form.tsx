"use client";

import { useState } from "react";
import { email, minLength, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";

const rules = { name: [required("Tell us what to call you.")], email: [required("We need an email address to write back."), email()], idea: [minLength(12, "A sentence is enough, but we need one.")] };
const kinds = ["A name", "A face", "A thing", "Some noise", "A screen", "No idea yet"];
const nerve = ["Sensible", "Slightly raised eyebrow", "Your boss will ask questions", "Local news", "Are you sure?"];

export function TalkForm() {
  const f = useForm({ site: "playform-studio", form: "talk", initial: { name: "", email: "", idea: "" }, rules });
  const [picks, setPicks] = useState<string[]>([]);
  const [brave, setBrave] = useState(2);
  const field = "mt-2 block w-full rounded-[22px] border-[4px] border-ink bg-white px-5 py-3.5 text-xl font-medium text-ink outline-none focus:border-violet aria-invalid:border-orange";
  const err = "mt-2 inline-block rounded-full bg-orange px-4 py-1 text-base font-bold text-ink";
  if (f.done) return (
    <div role="status" className="slap rounded-[36px] bg-lime p-8 text-ink md:p-12"><h2 className="big">{f.status === "sent" ? "Got it!" : "Nice one."}</h2><p className="mt-5 max-w-[40ch] text-xl leading-snug">{f.status === "sent" ? `Thank you, ${f.values.name.trim()}. We will write back within two days.` : `Thank you, ${f.values.name.trim()}. Playform is a made-up studio, so your message was checked but not sent, and nothing was stored.`}</p><p className="mt-5 max-w-[40ch] text-xl leading-snug font-bold">{picks.length ? picks.join(", ") : "No idea yet"}. Nerve level: {nerve[brave].toLowerCase()}{brave === 4 ? "" : "."}</p><button type="button" className="btn btn-ink mt-8" onClick={() => { f.reset(); setPicks([]); }}>Send another</button></div>
  );
  return (
    <form noValidate onSubmit={(e) => f.submit(e, { picks, nerve: nerve[brave] })} className="grid gap-8 rounded-[36px] bg-plaster p-6 text-ink md:p-12">
      <fieldset><legend className="text-xl font-bold">What do you need?</legend><div className="mt-3 flex flex-wrap gap-2.5">{kinds.map((k, i) => { const on = picks.includes(k); return <button key={k} type="button" aria-pressed={on} onClick={() => setPicks((p) => (on ? p.filter((x) => x !== k) : [...p, k]))} className="min-h-13 rounded-full border-[4px] border-ink px-5 text-lg font-bold transition-transform duration-300 [transition-timing-function:var(--ease-pop)] hover:-rotate-3" style={{ background: on ? ["#b9ff2c", "#ff5cab", "#ffc81f", "#ff5a1f", "#9d74ff", "#7fa0ff"][i] : "transparent", transform: on ? `rotate(${i % 2 ? 3 : -3}deg) scale(1.05)` : undefined }}>{k}</button>; })}</div></fieldset>
      <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]"><div><label htmlFor="nerve" className="text-xl font-bold">How brave are you feeling?</label><input id="nerve" type="range" min="0" max="4" value={brave} onChange={(e) => setBrave(+e.target.value)} aria-valuetext={nerve[brave]} className="fat mt-3 w-full" /><p className="mt-2 text-lg">{nerve[brave]}</p></div><Mood level={brave} /></div>
      <div className="grid gap-6 md:grid-cols-2">
        <div><label htmlFor="talk-name" className="text-xl font-bold">Your name</label><input className={field} autoComplete="name" {...f.field("name")} /><FieldError form="talk" name="name" message={f.errors.name} className={err} /></div>
        <div><label htmlFor="talk-email" className="text-xl font-bold">Your email</label><input className={field} type="email" autoComplete="email" {...f.field("email")} /><FieldError form="talk" name="email" message={f.errors.email} className={err} /></div>
        <div className="md:col-span-2"><label htmlFor="talk-idea" className="text-xl font-bold">The odd thing</label><textarea className={`${field} min-h-40 resize-y`} {...f.field("idea")} /><FieldError form="talk" name="idea" message={f.errors.idea} className={err} /></div>
      </div>
      {f.status === "error" && <p role="alert" className={err}>That did not go through. Your words are still here, so try once more.</p>}
      <button className="btn btn-ink !min-h-16 justify-self-start !px-10 text-xl" disabled={f.status === "sending"}>{f.status === "sending" ? "Throwing it over" : "Throw it over"}</button>
    </form>
  );
}

function Mood({ level }: { level: number }) {
  const t = level / 4;
  return <svg viewBox="0 0 140 140" className="size-32 justify-self-center" aria-hidden="true"><circle cx="70" cy="70" r="66" fill={["#7fa0ff", "#b9ff2c", "#ffc81f", "#ff5cab", "#ff5a1f"][level]} style={{ transition: "fill .3s" }} /><g fill="#fff"><circle cx="46" cy="58" r={11 + t * 8} /><circle cx="94" cy="58" r={11 + t * 8} /></g><g fill="#0c0a12"><circle cx="46" cy="58" r={8 - t * 3} /><circle cx="94" cy="58" r={8 - t * 3} /></g><path d={`M44 ${94 - t * 4}q26 ${2 + t * 44} 52 0${level > 2 ? "Z" : ""}`} fill={level > 2 ? "#0c0a12" : "none"} stroke="#0c0a12" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "d .3s" }} /></svg>;
}
