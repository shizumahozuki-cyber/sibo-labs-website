import type { Metadata } from "next";
import { Pit } from "@/components/pit";
import { TalkForm } from "@/components/talk-form";

export const metadata: Metadata = { title: "Contact", description: "Send Playform Studio a half idea, a bad sketch or a problem nobody wants to touch." };

export default function Contact() {
  return (
    <div className="bg-violet text-white">
      <div className="relative overflow-hidden"><h1 className="mega wrap pointer-events-none relative z-10 pt-40 md:pt-48">Say something odd</h1><Pit letters="HELLO" count={15} className="-mt-16 block h-[300px] w-full md:-mt-40 md:h-[440px]" /></div>
      <div className="bg-ink py-16 md:py-24"><div className="wrap grid gap-14 lg:grid-cols-[1.7fr_1fr]"><TalkForm /><aside className="grid content-start gap-10 text-xl"><section><h2 className="mid text-lime">Come over</h2><address className="mt-3 not-italic">Dock 12, the yellow door<br />Harbour Yard</address></section><section><h2 className="mid text-pink">Write</h2><p className="mt-3 select-all">hello@playform.example</p></section><section><h2 className="mid text-sun">When</h2><p className="mt-3">Monday to Thursday, nine to six. Fridays are for things nobody asked for.</p></section></aside></div></div>
    </div>
  );
}
