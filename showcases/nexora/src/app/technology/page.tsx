import type { Metadata } from "next";
import Link from "next/link";
import { StackStory } from "@/components/stack-story";

export const metadata: Metadata = { title: "Technology", description: "The five floors of the Nexora core, and the limits we build in." };

const limits = [
  ["It may only touch what you list", "Each agent has its own keys. If a tool is not on the list, the agent cannot see that it exists."],
  ["It has a budget", "Time, money and number of actions are capped per task and per day."],
  ["It says how sure it is", "Confidence is measured against past corrections, not felt. Low scores go to a person."],
  ["It can be stopped", "One switch pauses everything. Work in progress is saved, not lost."],
];

export default function Technology() {
  return (
    <>
      <section className="wrap pt-40 md:pt-52"><h1 className="h-page max-w-[12ch]">Built to be looked into</h1><p className="lead mt-7 max-w-[48ch]">Most systems ask for trust. We would rather hand you a torch. Scroll to take the core apart.</p></section>
      <StackStory />
      <section className="section border-t border-line bg-deep"><div className="wrap"><h2 className="h-sec max-w-[14ch]">Limits come first</h2><dl className="mt-14 grid gap-x-16 md:grid-cols-2">{limits.map(([t, d]) => <div key={t} className="border-t border-[#2c3f7f] py-8"><dt className="h-card font-display font-semibold">{t}</dt><dd className="lead mt-3 max-w-[48ch]">{d}</dd></div>)}</dl><Link href="/contact/" className="btn mt-10">Ask a technical question</Link></div></section>
    </>
  );
}
