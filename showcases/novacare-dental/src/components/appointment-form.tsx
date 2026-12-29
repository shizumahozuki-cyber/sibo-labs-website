"use client";

import { ArrowLeft, ArrowRight, Check, CircleCheck, Phone } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { email, optional, phone, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";
import { clinic, dentists, services } from "@/data/clinic";
import { Portrait } from "./portrait";
import { takeVisit, type Visit } from "./visit";

const steps = ["Reason", "Time", "Your details", "Review"];
const reasons = [...services.map((s) => ({ id: s.slug, label: s.name, note: s.time })), { id: "urgent", label: "I am in pain", note: "We try to see you the same day" }, { id: "unsure", label: "I am not sure", note: "We will call and help you choose" }];
const initial = { name: "", phone: "", email: "", patient: "new", note: "" };
const rules = { name: [required("Enter your full name.")], phone: [required("Enter a phone number so we can confirm."), phone()], email: [optional(email())] };

type Day = { key: string; week: string; day: string; month: string; weekday: number; full: string };
let cache: Day[] | null = null;
function openDays(): Day[] {
  if (cache) return cache;
  const out: Day[] = [];
  const d = new Date();
  while (out.length < 12) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({ key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, week: d.toLocaleDateString("en-GB", { weekday: "short" }), day: String(d.getDate()), month: d.toLocaleDateString("en-GB", { month: "short" }), weekday: d.getDay(), full: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) });
  }
  return (cache = out);
}
const noop = () => () => {};

/** Example availability: the same day always shows the same open times. */
function slots(day: Day, who: string) {
  const end = day.weekday === 6 ? 12.5 : day.weekday === 5 ? 15.5 : 17.5;
  const start = day.weekday === 6 ? 9 : 8;
  const out: { time: string; free: boolean; pm: boolean }[] = [];
  for (let h = start; h <= end; h += 0.5) {
    if (h === 12 || h === 12.5) { if (day.weekday !== 6) continue; }
    let x = 0;
    for (const c of `${day.key}${who}${h}`) x = (x * 31 + c.charCodeAt(0)) % 997;
    out.push({ time: `${Math.floor(h)}:${h % 1 ? "30" : "00"}`, free: x % 5 > 1, pm: h >= 12 });
  }
  return out;
}

export function AppointmentForm() {
  const days = useSyncExternalStore(noop, openDays, () => null);
  const f = useForm({ site: "novacare-dental", form: "visit", initial, rules });
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState("");
  const [who, setWho] = useState("any");
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState("");
  const [from, setFrom] = useState<Visit>({});
  const [miss, setMiss] = useState("");
  const head = useRef<HTMLHeadingElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const v = takeVisit();
      setFrom(v);
      if (v.service) setReason(v.service);
      if (v.dentist) setWho(v.dentist);
      if (v.service) setStep(1);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => { if (seen.current) head.current?.focus({ preventScroll: true }); seen.current = true; if (step) head.current?.scrollIntoView({ block: "center", behavior: "smooth" }); }, [step, f.done]);

  const dentist = dentists.find((d) => d.id === who);
  const works = (d: Day) => !dentist || dentist.days.includes(d.weekday);
  const chosen = days?.find((d) => d.key === day && works(d)) ?? days?.find(works);
  const list = chosen ? slots(chosen, who) : [];
  const label = reasons.find((r) => r.id === reason)?.label ?? "";

  const next = () => {
    if (step === 0 && !reason) return setMiss("Choose the closest reason. You can explain more later.");
    if (step === 1 && !time) return setMiss("Choose a time, or call us if none of these work.");
    if (step === 2 && !f.validate()) return;
    setMiss("");
    if (step === 3) { f.submit(undefined, { reason, dentist: who, day: chosen?.key, time, tooth: from.tooth, feeling: from.feeling }); return; }
    setStep(step + 1);
  };
  const summary: [string, string, number][] = [
    ["Reason", [label, from.tooth && `for your ${from.tooth}`].filter(Boolean).join(", "), 0],
    ...(from.feeling ? [["How it feels", from.feeling, 0] as [string, string, number]] : []),
    ["When", chosen ? `${chosen.full} at ${time}` : "", 1],
    ["With", dentist?.name ?? "First available dentist", 1],
    ["Name", f.values.name, 2], ["Phone", f.values.phone, 2],
    ...(f.values.email ? [["Email", f.values.email, 2] as [string, string, number]] : []),
    ["Patient", f.values.patient === "new" ? "New to the clinic" : "Has been here before", 2],
    ...(f.values.note ? [["Note", f.values.note, 2] as [string, string, number]] : []),
  ];

  if (f.done) {
    return (
      <div className="rise-in rounded-[28px] border border-line p-7 sm:p-12" role="status">
        <CircleCheck className="size-14 text-good" strokeWidth={1.6} aria-hidden="true" />
        <h2 ref={head} tabIndex={-1} className="h-sec mt-5 outline-none">{f.status === "sent" ? "We have your request." : "Your request is complete."}</h2>
        <p className="lead mt-3">{f.status === "sent" ? `We will call ${f.values.phone} during opening hours to confirm.` : "This is a demonstration site, so it was not sent and no appointment was made. On a live website the front desk would receive these details and call to confirm."}</p>
        <dl className="mt-8 grid gap-3 rounded-card bg-mist p-6">{summary.map(([k, v]) => <div key={k} className="grid gap-x-6 sm:grid-cols-[130px_1fr]"><dt className="text-slate">{k}</dt><dd className="font-medium [overflow-wrap:anywhere]">{v}</dd></div>)}</dl>
        <button type="button" className="btn btn-soft mt-8" onClick={() => { f.reset(); setStep(0); setReason(""); setTime(""); setFrom({}); }}>Start again</button>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); next(); }} className="rounded-[28px] border border-line p-5 sm:p-10">
      <ol className="grid grid-cols-4 gap-2 sm:gap-3">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <button type="button" disabled={i >= step} onClick={() => { setMiss(""); setStep(i); }} className="w-full text-left disabled:cursor-default">
              <span className={`block h-1.5 rounded-full ${i <= step ? "bg-blue" : "bg-[#dbe5f0]"}`} />
              <span className={`mt-2 flex items-center gap-1 text-[0.875rem] font-medium sm:text-base ${i === step ? "text-navy" : "text-slate"}`}>{i < step && <Check className="size-4 text-blue" aria-label="Done:" />}{s}</span>
            </button>
          </li>
        ))}
      </ol>
      <div key={step} className="rise-in mt-9 min-h-[380px]">
        <h2 ref={head} tabIndex={-1} className="h-sec outline-none">{["What brings you in?", "When would you like to come?", "Who is the visit for?", "Does this look right?"][step]}</h2>

        {step === 0 && (
          <fieldset className="mt-7"><legend className="sr-only">Reason for your visit</legend>
            <div className="grid gap-3 sm:grid-cols-2">{reasons.map((r) => <label key={r.id} className="pick flex-col items-start! gap-0.5 py-3.5!"><input type="radio" name="reason" value={r.id} checked={reason === r.id} onChange={() => { setReason(r.id); setMiss(""); }} className="sr-only" /><span className="font-semibold">{r.label}</span><span className="text-slate">{r.note}</span></label>)}</div>
            {reason === "urgent" && <p className="mt-5 flex flex-wrap items-center gap-x-2 rounded-xl bg-sky p-4"><Phone className="size-5 text-blue" aria-hidden="true" />Calling is quicker: <strong>{clinic.phone}</strong></p>}
          </fieldset>
        )}

        {step === 1 && days && chosen && (
          <div className="mt-7 grid gap-8">
            <fieldset><legend className="label">Dentist</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[{ id: "any", name: "First available" }, ...dentists].map((d) => <label key={d.id} className="pick flex-col gap-2 text-center text-[0.9375rem] leading-tight font-medium"><input type="radio" name="who" value={d.id} checked={who === d.id} onChange={() => { setWho(d.id); setTime(""); }} className="sr-only" />{"look" in d ? <Portrait look={d.look} name={d.name} className="size-14 rounded-full" /> : <span className="grid size-14 place-items-center rounded-full bg-sky"><Check className="size-6 text-blue" aria-hidden="true" /></span>}{d.name}</label>)}
              </div>
            </fieldset>
            <fieldset><legend className="label">Day</legend>
              <div className="-mx-5 flex snap-x gap-2.5 overflow-x-auto px-5 py-1 sm:-mx-10 sm:px-10">
                {days.map((d) => { const off = !works(d); return <button key={d.key} type="button" disabled={off} aria-pressed={chosen.key === d.key} aria-label={`${d.full}${off ? `, ${dentist?.name} is not in` : ""}`} onClick={() => { setDay(d.key); setTime(""); }} className="pick min-w-[74px] shrink-0 snap-start flex-col justify-center gap-0 py-2! leading-tight disabled:cursor-default disabled:opacity-35"><span className="text-[0.9375rem] text-slate">{d.week}</span><span className="text-[1.4rem] font-semibold tabular-nums">{d.day}</span><span className="text-[0.9375rem] text-slate">{d.month}</span></button>; })}
              </div>
            </fieldset>
            {[["Morning", false], ["Afternoon", true]].map(([n, pm]) => {
              const s = list.filter((x) => x.pm === pm);
              return s.length > 0 && (
                <fieldset key={n as string}><legend className="label">{n}{from.part === (n as string).toLowerCase() && <span className="font-normal text-slate"> (your preference)</span>}</legend>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">{s.map((x) => <button key={x.time} type="button" disabled={!x.free} aria-pressed={time === x.time} aria-label={`${x.time}${x.free ? "" : ", taken"}`} onClick={() => { setTime(x.time); setMiss(""); }} className="pick justify-center font-medium tabular-nums disabled:cursor-default disabled:border-line disabled:bg-mist disabled:text-[#8b9bb1] disabled:line-through">{x.time}</button>)}</div>
                </fieldset>
              );
            })}
            <p className="text-slate">Example availability for this demonstration.</p>
          </div>
        )}

        {step === 2 && (
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="label" htmlFor="visit-name">Full name</label><input className="field" autoComplete="name" {...f.field("name")} /><FieldError form="visit" name="name" message={f.errors.name} className="error" /></div>
            <div><label className="label" htmlFor="visit-phone">Phone</label><input className="field" type="tel" autoComplete="tel" {...f.field("phone")} /><FieldError form="visit" name="phone" message={f.errors.phone} className="error" /></div>
            <div><label className="label" htmlFor="visit-email">Email (optional)</label><input className="field" type="email" autoComplete="email" {...f.field("email")} /><FieldError form="visit" name="email" message={f.errors.email} className="error" /></div>
            <fieldset className="sm:col-span-2"><legend className="label">Have you been here before?</legend><div className="grid gap-3 sm:grid-cols-2">{[["new", "No, this is my first visit"], ["returning", "Yes, I am a patient"]].map(([v, l]) => <label key={v} className="pick font-medium"><input type="radio" name="patient" value={v} checked={f.values.patient === v} onChange={() => f.set("patient", v)} className="sr-only" />{l}</label>)}</div></fieldset>
            <div className="sm:col-span-2"><label className="label" htmlFor="visit-note">Anything we should know? (optional)</label><textarea className="field min-h-28 resize-y" placeholder="For example: I am nervous, I use a wheelchair, I am bringing a child" {...f.field("note")} /></div>
          </div>
        )}

        {step === 3 && (
          <>
            <dl className="mt-7 border-t border-line">{summary.map(([k, v, s]) => <div key={k} className="grid grid-cols-[1fr_auto] items-center gap-x-6 border-b border-line py-3.5 sm:grid-cols-[130px_1fr_auto]"><dt className="text-slate max-sm:col-span-2">{k}</dt><dd className="min-w-0 font-medium [overflow-wrap:anywhere]">{v}</dd><button type="button" className="more min-h-11 px-2" onClick={() => setStep(s)} aria-label={`Change ${k.toLowerCase()}`}>Change</button></div>)}</dl>
            <p className="mt-6 text-slate">This asks for an appointment. It is confirmed only when we call you, and in this demonstration nothing is sent.</p>
            {f.status === "error" && <p role="alert" className="error">The request could not be delivered. Your details are still here. Please try again, or call {clinic.phone}.</p>}
          </>
        )}
        {miss && <p role="alert" className="error mt-5">{miss}</p>}
      </div>
      <div className="mt-9 flex items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? <button type="button" className="btn btn-soft" onClick={() => { setMiss(""); setStep(step - 1); }}><ArrowLeft className="size-5" aria-hidden="true" />Back</button> : <span />}
        <button className="btn" disabled={f.status === "sending"}>{step === 3 ? (f.status === "sending" ? "Checking" : "Request appointment") : "Continue"}{step < 3 && <ArrowRight className="size-5" aria-hidden="true" />}</button>
      </div>
    </form>
  );
}
