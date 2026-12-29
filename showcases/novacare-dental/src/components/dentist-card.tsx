"use client";

import Link from "next/link";
import type { Dentist } from "@/data/clinic";
import { Portrait } from "./portrait";
import { rememberVisit } from "./visit";

const week = ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function DentistCard({ dentist: d, full = false }: { dentist: Dentist; full?: boolean }) {
  return (
    <article className="flex h-full flex-col">
      <Portrait look={d.look} name={d.name} className="w-full rounded-card" />
      <h3 className="h-card mt-5">{d.name}</h3>
      <p className="text-slate">{d.role}. {d.focus}.</p>
      {full && <p className="mt-3">{d.text}</p>}
      {full && <p className="mt-3 text-slate">In the clinic {d.days.map((x) => week[x]).join(", ")}</p>}
      <p className="mt-auto pt-4"><Link href="/appointment/" className="more" onClick={() => rememberVisit({ dentist: d.id })}>Book with {d.name}</Link></p>
    </article>
  );
}
