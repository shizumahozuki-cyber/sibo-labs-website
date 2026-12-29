import type { Metadata } from "next";
import { DentistCard } from "@/components/dentist-card";
import { dentists } from "@/data/clinic";

export const metadata: Metadata = { title: "Our dentists", description: "The four dentists at Novacare Dental and the days they work." };

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Dentists() {
  return (
    <>
      <section className="wrap pt-14 lg:pt-20"><h1 className="h-page">Our dentists</h1><p className="lead mt-5">You keep the same dentist from visit to visit unless you ask to change, which is also fine.</p>
        <h2 className="sr-only">The team</h2><ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{dentists.map((d) => <li key={d.id}><DentistCard dentist={d} full /></li>)}</ul></section>
      <section className="section wrap" aria-labelledby="days"><h2 id="days" className="h-sec">Who is in, and when</h2>
        <div className="relative mt-8 overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label="Working days, scrolls sideways on small screens"><table className="w-full min-w-[640px] text-left"><thead className="bg-mist"><tr><th scope="col" className="p-4 font-semibold">Dentist</th>{days.map((d) => <th key={d} scope="col" className="p-4 text-center font-semibold"><abbr title={d} className="no-underline">{d.slice(0, 3)}</abbr></th>)}</tr></thead>
          <tbody>{dentists.map((d) => <tr key={d.id} className="border-t border-line"><th scope="row" className="p-4 font-medium whitespace-nowrap">{d.name}</th>{days.map((x, i) => <td key={x} className="p-4 text-center">{d.days.includes(i + 1) ? <span className="inline-block size-3.5 rounded-full bg-blue"><span className="sr-only">In</span></span> : <span className="text-slate" aria-label="Not in">&ndash;</span>}</td>)}</tr>)}</tbody></table></div>
        <p className="mt-6 text-slate">These people are fictional and drawn, not photographed. A real clinic would show its own team, their registration numbers and qualifications.</p></section>
    </>
  );
}
