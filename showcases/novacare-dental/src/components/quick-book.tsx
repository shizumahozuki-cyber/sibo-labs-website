"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { services } from "@/data/clinic";
import { rememberVisit } from "./visit";

export function QuickBook() {
  const router = useRouter();
  const [service, setService] = useState("check-ups");
  const [part, setPart] = useState("morning");
  return (
    <form onSubmit={(e) => { e.preventDefault(); rememberVisit({ service, part }); router.push("/appointment/"); }} className="rounded-card bg-white p-6 shadow-[0_24px_60px_-28px_rgb(18_41_79/0.45)] sm:p-7">
      <h2 className="text-[1.3rem]">Find a time that suits you</h2>
      <label className="label mt-5" htmlFor="quick-service">What do you need?</label>
      <select id="quick-service" className="field" value={service} onChange={(e) => setService(e.target.value)}>{services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}<option value="urgent">I am in pain</option><option value="unsure">I am not sure</option></select>
      <fieldset className="mt-5"><legend className="label">Best time of day</legend>
        <div className="grid grid-cols-2 gap-3">{[["morning", "Morning"], ["afternoon", "Afternoon"]].map(([v, l]) => <label key={v} className="pick justify-center font-medium"><input type="radio" name="part" value={v} checked={part === v} onChange={() => setPart(v)} className="sr-only" />{l}</label>)}</div>
      </fieldset>
      <button className="btn mt-6 w-full">See times <ArrowRight className="size-5" aria-hidden="true" /></button>
    </form>
  );
}
