import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact", description: "Tell Atelier Form about your site." };

export default function Contact() {
  return (
    <div className="wrap grid12 gap-y-16 pt-16 pb-28 md:pt-28 md:pb-44">
      <h1 className="t-page col-span-12 max-w-[11ch]">Tell us about your site.</h1>
      <div className="col-span-12 md:col-span-4 md:pt-4">
        <p className="max-w-[34ch] text-[1.125rem] text-stone">A photograph and two sentences are enough to begin. A partner reads every message.</p>
        <address className="mt-12 grid gap-8 not-italic">
          <p><span className="t-note block">Studio</span>14 Quarry Lane<br />Port Alda</p>
          <p><span className="t-note block">Write or call</span>studio@atelierform.example<br />+00 555 0114</p>
          <p><span className="t-note block">Open</span>Monday to Friday, 9:00 to 17:30<br />Visitors welcome on Thursdays</p>
        </address>
      </div>
      <div className="col-span-12 md:col-span-7 md:col-start-6"><ContactForm /></div>
    </div>
  );
}
