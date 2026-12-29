import type { Metadata } from "next";
import Link from "next/link";
import { NoteForm } from "@/components/note-form";

export const metadata: Metadata = { title: "Contact", description: "How to reach Maison Soléne." };

const steps = [["Fly", "To Port Marin. Send us your flight and forget about the rest."], ["Meet Étienne", "He is at the arrivals gate in a straw hat, holding a sign with a fish on it."], ["Cross", "Forty minutes by our own boat, with something cold to drink."]];

export default function Contact() {
  return (
    <div className="paper pt-16 pb-28 md:pt-24 md:pb-44">
      <div className="wrap">
        <h1 className="d-page max-w-[11ch]">Someone is always awake</h1>
        <div className="mt-16 grid gap-x-24 gap-y-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <address className="i-lg not-italic">stay@maisonsolene.example<br />+00 555 0137<br />Cap Soléne, east pier</address>
            <p className="mt-8 max-w-[40ch]">For dates and rates, the <Link href="/reservations/" className="underline decoration-1 underline-offset-4">reservation letter</Link> is quickest.</p>
            <h2 className="d-lg mt-16">Getting here</h2>
            <ol className="mt-5">{steps.map(([t, d]) => <li key={t} className="border-t border-[#d5c6aa] py-5"><h3 className="font-display text-[1.45rem]">{t}</h3><p className="max-w-[44ch] text-[#6f5f48]">{d}</p></li>)}</ol>
          </div>
          <div className="bg-white px-7 py-10 shadow-[0_30px_80px_-46px_rgb(60_44_20/0.5)] sm:px-12 sm:py-14"><NoteForm /></div>
        </div>
      </div>
    </div>
  );
}
