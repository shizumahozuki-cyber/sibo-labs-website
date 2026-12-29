"use client";

import { useEffect, useState } from "react";
import { email, optional, phone, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";
import { Photo } from "@showcases/shared/photo";
import { buildOf, cabins, editions, money, paints, wheels, type Build } from "@/data/cars";
import { photos } from "@/data/photos";
import { readBuild } from "@/lib/build";
import { Swatches } from "./home/film";

const rules = { name: [required("Enter your name.")], email: [required("Enter an email address so we can answer."), email()], phone: [optional(phone())], city: [required("Tell us the city nearest to you.")] };
const wants = [["reserve", "Reserve a car"], ["drive", "Book a drive"], ["ask", "Ask a question"]] as const;

export function Inquiry() {
  const f = useForm({ site: "vantor-automotive", form: "inquiry", initial: { name: "", email: "", phone: "", city: "", month: "", note: "" }, rules });
  const [b, setB] = useState<Build>(buildOf(editions[0])); const [want, setWant] = useState<string>("reserve");
  useEffect(() => { const id = requestAnimationFrame(() => { const old = readBuild(); if (old && editions.some((e) => e.slug === old.edition)) setB(old); }); return () => cancelAnimationFrame(id); }, []);
  const e = editions.find((x) => x.slug === b.edition) ?? editions[0]; const name = (l: { id: string; name: string }[], id: string) => l.find((x) => x.id === id)?.name; const spec = `${name(paints, b.paint)}, ${name(wheels, b.wheel)?.toLowerCase()} wheels, ${name(cabins, b.cabin)?.toLowerCase()} cabin`;
  if (f.done) return (
    <div role="status" className="rise grid items-center gap-10 border-t border-slate pt-12 md:grid-cols-2"><div><h2 className="t-big">{f.status === "sent" ? "We have it" : "All in order"}</h2><p className="t-lead mt-5 max-w-[42ch]">{f.status === "sent" ? `Thank you, ${f.values.name.trim()}. Someone near ${f.values.city.trim()} will write to you within two days.` : `Thank you, ${f.values.name.trim()}. Your details are complete, but Vantor is a demonstration, so nothing was sent or stored and no car is reserved.`}</p><dl className="mt-8">{[["You asked to", wants.find((w) => w[0] === want)?.[1].toLowerCase()], ["Car", e.name], ["Finish", spec], ["Near", f.values.city], ["When", f.values.month || "Any time"]].map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-slate py-3"><dt className="text-steel">{k}</dt><dd className="text-right text-white">{v}</dd></div>)}</dl><button type="button" className="btn btn-line mt-8" onClick={f.reset}>Start again</button></div><Photo photo={photos[e.photo]} alt={`${e.name} from the side`} sizes="(min-width: 768px) 50vw, 100vw" className="w-full" /></div>
  );
  return (
    <form noValidate onSubmit={(x) => f.submit(x, { want, build: b })}>
      <fieldset><legend className="sr-only">Model</legend><div className="grid gap-x-6 md:grid-cols-3">{editions.map((x) => <button key={x.slug} type="button" aria-pressed={x.slug === b.edition} onClick={() => setB(buildOf(x))} className="group relative overflow-hidden border-t border-slate bg-black text-left transition-colors aria-pressed:border-white"><Photo photo={photos[x.photo]} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="w-full opacity-45 transition-opacity duration-500 group-hover:opacity-80 group-aria-pressed:opacity-100" /><span className="flex items-baseline justify-between gap-4 px-1 pt-2 pb-5"><span className="t-mid text-steel group-aria-pressed:text-white">{x.short}</span><span className="tabular-nums">{money(x.price)}</span></span></button>)}</div></fieldset>
      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]">
        <div><h2 className="text-base font-normal tracking-normal text-steel">Your car</h2><p className="t-mid mt-1 text-white" aria-live="polite">{e.name}</p><p className="mt-1">{spec}</p><div className="mt-4 -ml-2"><Swatches value={b.paint} onPick={(id) => setB({ ...b, paint: id })} /></div>
          <fieldset className="mt-10"><legend className="text-steel">I would like to</legend><div className="mt-2 grid">{wants.map(([id, label]) => <label key={id} className="flex min-h-13 cursor-pointer items-center gap-4 border-b border-slate text-lg text-silver has-checked:text-white"><input type="radio" name="want" value={id} checked={want === id} onChange={() => setWant(id)} className="size-4 accent-[#a5d8ff]" />{label}</label>)}</div></fieldset></div>
        <div className="grid content-start gap-x-10 gap-y-7 sm:grid-cols-2">
          <div><label htmlFor="inquiry-name">Name</label><input className="field" autoComplete="name" {...f.field("name")} /><FieldError form="inquiry" name="name" message={f.errors.name} className="error" /></div>
          <div><label htmlFor="inquiry-email">Email</label><input className="field" type="email" autoComplete="email" {...f.field("email")} /><FieldError form="inquiry" name="email" message={f.errors.email} className="error" /></div>
          <div><label htmlFor="inquiry-phone">Phone (optional)</label><input className="field" type="tel" autoComplete="tel" {...f.field("phone")} /><FieldError form="inquiry" name="phone" message={f.errors.phone} className="error" /></div>
          <div><label htmlFor="inquiry-city">Nearest city</label><input className="field" autoComplete="address-level2" {...f.field("city")} /><FieldError form="inquiry" name="city" message={f.errors.city} className="error" /></div>
          <div><label htmlFor="inquiry-month">When suits you (optional)</label><select className="field" {...f.field("month")}><option value="">Any time</option>{["This month", "Next month", "This spring", "Later this year"].map((m) => <option key={m}>{m}</option>)}</select></div>
          <div className="sm:col-span-2"><label htmlFor="inquiry-note">Anything else (optional)</label><textarea className="field min-h-28 resize-y" {...f.field("note")} /></div>
          {f.status === "error" && <p role="alert" className="error sm:col-span-2">That did not go through. Everything you typed is still here, so please try again.</p>}
          <div className="sm:col-span-2"><button className="btn" disabled={f.status === "sending"}>{f.status === "sending" ? "Checking" : want === "ask" ? "Send the question" : want === "drive" ? "Request a drive" : "Reserve this car"}</button><p className="mt-4 max-w-[52ch] text-steel">No payment is taken. This is a demonstration form.</p></div>
        </div>
      </div>
    </form>
  );
}
