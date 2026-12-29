import type { Metadata } from "next";
import { Inquiry } from "@/components/inquiry";

export const metadata: Metadata = { title: "Reserve or ask", description: "Reserve a Vantor, book a drive or ask a question." };

export default function Contact() {
  return (
    <div className="wrap pb-[clamp(80px,10vw,160px)]">
      <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-40 pb-12 md:pt-48"><h1 className="t-page max-w-[10ch]">Which one is yours?</h1><address className="pb-2 leading-relaxed not-italic">Vantor Depot, Hall 3, Loop Road<br />hello@vantor.example</address></header>
      <Inquiry />
    </div>
  );
}
