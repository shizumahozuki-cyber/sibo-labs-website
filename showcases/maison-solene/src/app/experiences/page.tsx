import type { Metadata } from "next";
import Link from "next/link";
import { DayStory } from "@/components/day-story";

export const metadata: Metadata = { title: "Experiences", description: "One day at Maison Soléne, hour by hour." };

const more = [
  ["Oysters with Marc", "He rows, you eat. Two hours in the bay behind the cape.", "Mornings, October to May"],
  ["The night market", "Our driver knows which stall to stand at and when to leave.", "Thursdays"],
  ["Cooking with the garden", "Pick first, decide later. The cook is patient.", "Most afternoons, up to six"],
  ["The forty-two steps", "A picnic is already waiting at the bottom.", "Any day without wind"],
];

export default function Experiences() {
  return (
    <>
      <section className="wrap pt-16 text-center md:pt-24"><h1 className="d-page mx-auto max-w-[12ch] text-champagne">Your day, at the speed you like</h1><p className="i-lg mx-auto mt-8 max-w-[40ch] text-sand">Nothing here starts on the hour. This is roughly how a good day goes.</p></section>
      <section className="wrap py-16 md:py-24"><h2 className="sr-only">One day at Soléne</h2><DayStory /></section>
      <section className="bg-ember py-24 md:py-36" aria-labelledby="also">
        <div className="wrap"><h2 id="also" className="d-xl">Only if you ask</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">{more.map(([n, t, w]) => <li key={n} className="border-t border-gold/25 py-9"><h3 className="d-lg text-champagne">{n}</h3><p className="mt-3 max-w-[40ch] text-shade">{t}</p><p className="mt-3">{w}</p></li>)}</ul>
          <Link href="/reservations/" className="btn mt-10">Plan a stay</Link></div>
      </section>
    </>
  );
}
