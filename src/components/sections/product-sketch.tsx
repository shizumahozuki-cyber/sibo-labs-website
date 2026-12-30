"use client";
import { Check, CircleUserRound, FileText, FolderKanban, Handshake, LifeBuoy, MousePointerClick, Play, Quote, Receipt, Users } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/*
 * Small models that explain an idea by letting people try it. They are not screenshots and must not look like
 * live data: no numbers, no customer names, and the caption always says what this is.
 */
const chip = (on: boolean) => cn("min-h-11 rounded-full border px-4 text-[0.875rem] font-semibold transition-colors duration-150", on ? "border-growth bg-growth text-navy" : "border-white/22 text-white hover:border-white/60");

const flows = [
  { start: "A form is sent", steps: ["Save the contact", "Send a thank-you message", "Remind the team to call"] },
  { start: "A booking is made", steps: ["Add it to the calendar", "Confirm by message", "Remind the day before"] },
  { start: "An invoice is overdue", steps: ["Check the payment again", "Send a polite reminder", "Tell the owner"] },
];

function FlowSketch() {
  const [pick, setPick] = useState(0);
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const flow = flows[pick], finished = done === flow.steps.length;
  useEffect(() => {
    if (!running) return;
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => { if (done + 1 >= flow.steps.length) setRunning(false); setDone(done + 1); }, quick ? 0 : 650);
    return () => clearTimeout(t);
  }, [running, done, flow.steps.length]);
  return (
    <>
      <p className="font-bold">When this happens</p>
      <div className="mt-2.5 flex flex-wrap gap-2">{flows.map((f, i) => <button key={f.start} type="button" aria-pressed={i === pick} onClick={() => { setPick(i); setDone(0); setRunning(false); }} className={chip(i === pick)}>{f.start}</button>)}</div>
      <ol className="mt-5 grid gap-2">
        {flow.steps.map((s, i) => (
          <li key={s} className={cn("flex min-h-12 items-center gap-3 rounded-xl border px-3.5 transition-colors duration-300", i < done ? "border-growth/60 bg-growth/12" : "border-white/14 bg-white/4")}>
            <span aria-hidden className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold transition-colors duration-300", i < done ? "bg-growth text-navy" : "bg-white/14")}>{i < done ? <Check size={14} strokeWidth={3} /> : i + 1}</span>{s}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex min-h-11 items-center gap-4">
        <button type="button" disabled={running} onClick={() => { setDone(0); setRunning(true); }} className="btn btn-sm btn-primary"><Play size={16} aria-hidden />{finished ? "Run it again" : "Run it"}</button>
        <p role="status" className="text-[0.9375rem] text-haze">{finished ? "All steps done." : running ? "Running…" : ""}</p>
      </div>
    </>
  );
}

const roles = ["Owner", "Staff", "Partner"] as const;
type Role = (typeof roles)[number];
const modules = [
  { name: "Clients", icon: Users, sees: ["Owner", "Staff"] }, { name: "Projects", icon: FolderKanban, sees: ["Owner", "Staff", "Partner"] },
  { name: "Files", icon: FileText, sees: ["Owner", "Staff", "Partner"] }, { name: "Invoices", icon: Receipt, sees: ["Owner"] },
  { name: "Support", icon: LifeBuoy, sees: ["Owner", "Staff"] }, { name: "Referrals", icon: Handshake, sees: ["Owner", "Partner"] },
] as const;

function PlatformSketch() {
  const [role, setRole] = useState<Role>("Owner");
  const [on, setOn] = useState<string[]>(["Clients", "Projects", "Referrals"]);
  const visible = modules.filter((m) => on.includes(m.name) && (m.sees as readonly string[]).includes(role));
  return (
    <>
      <p className="font-bold">Add modules</p>
      <div className="mt-2.5 flex flex-wrap gap-2">{modules.map((m) => { const active = on.includes(m.name); return <button key={m.name} type="button" aria-pressed={active} onClick={() => setOn(active ? on.filter((x) => x !== m.name) : [...on, m.name])} className={chip(active)}>{m.name}</button>; })}</div>
      <p className="mt-5 font-bold">View as</p>
      <div className="mt-2.5 grid grid-cols-3 rounded-full border border-white/18 p-1">{roles.map((r) => <button key={r} type="button" aria-pressed={r === role} onClick={() => setRole(r)} className={cn("min-h-11 rounded-full text-[0.9375rem] font-semibold transition-colors duration-150", r === role ? "bg-white text-ink" : "text-white hover:bg-white/8")}>{r}</button>)}</div>
      <div className="mt-4 min-h-[8.75rem]">
        {visible.length ? <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{visible.map(({ name, icon: Icon }) => <li key={name} className="grid gap-2 rounded-xl border border-white/14 bg-white/6 p-3 text-[0.9375rem] font-semibold"><Icon size={19} className="text-electric" aria-hidden />{name}</li>)}</ul>
          : <p className="rounded-xl border border-dashed border-white/28 p-4 text-[0.9375rem] text-haze">Nothing for this role yet. Add another module.</p>}
      </div>
      <p role="status" className="sr-only">{`${role} sees ${visible.length ? visible.map((v) => v.name).join(", ") : "nothing yet"}.`}</p>
    </>
  );
}

const approved = ["We are open Monday to Saturday, 9 AM to 6 PM.", "We deliver within the city. Orders before noon arrive the same day."];
const chats = [
  { q: "Are you open on Saturday?", a: "Yes, on Saturday from 9 AM to 6 PM.", from: 0 },
  { q: "Can I get it today?", a: "Yes, if you are in the city and order before noon.", from: 1 },
  { q: "Do you give discounts?", a: "I have no approved answer for that. I am passing your question to the team.", from: null },
];

function AnswerSketch() {
  const [pick, setPick] = useState(0);
  const c = chats[pick];
  return (
    <>
      <p className="font-bold">Approved by the shop</p>
      <ul className="mt-2.5 grid gap-2">{approved.map((t, i) => <li key={t} className={cn("flex gap-2.5 rounded-xl border px-3.5 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-200", c.from === i ? "border-growth bg-growth/12" : "border-white/14 bg-white/4 text-haze")}><Quote size={16} className={cn("mt-0.5 shrink-0", c.from === i && "text-growth")} aria-hidden />{t}</li>)}</ul>
      <p className="mt-5 font-bold">Ask a question</p>
      <div className="mt-2.5 flex flex-wrap gap-2">{chats.map((x, i) => <button key={x.q} type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className={chip(i === pick)}>{x.q}</button>)}</div>
      <div role="status" className="mt-4 flex min-h-[4.75rem] gap-3 rounded-2xl bg-white p-3.5 text-[0.9375rem] leading-snug text-ink">
        {c.from === null ? <CircleUserRound size={20} className="mt-0.5 shrink-0 text-link" aria-hidden /> : <Check size={20} className="mt-0.5 shrink-0 text-leaf" aria-hidden />}
        <p>{c.a}<span className="mt-1 block text-[0.8125rem] text-body">{c.from === null ? "Handed over to a person" : "From the highlighted text"}</span></p>
      </div>
    </>
  );
}

const sketches = { flow: FlowSketch, os: PlatformSketch, ai: AnswerSketch };

export function ProductSketch({ product }: { product: Product }) {
  const Sketch = sketches[product.glyph], id = useId();
  return (
    <figure aria-labelledby={id} className="rounded-2xl border border-white/14 bg-[linear-gradient(160deg,#17385f,#0b1b33)] p-4 text-left text-white shadow-2xl shadow-black/30 sm:p-6">
      <Sketch />
      <figcaption id={id} className="mt-5 flex gap-2 border-t border-white/12 pt-3.5 text-[0.8125rem] leading-snug text-haze"><MousePointerClick size={15} className="mt-0.5 shrink-0" aria-hidden />Try it: this is a sketch of the {product.name} idea, not the real product.</figcaption>
    </figure>
  );
}
