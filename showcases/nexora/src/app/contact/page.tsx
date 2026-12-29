import type { Metadata } from "next";
import { StartForm } from "@/components/start-form";

export const metadata: Metadata = { title: "Contact", description: "Tell Nexora which task to take off your hands." };

const next = [["Day 1", "We read it and reply with questions, or say it is not for us."], ["Week 1", "You show us the task as it is done today."], ["Week 2", "You watch an agent do it on your data."], ["After that", "You decide. The trial costs nothing and nothing stays behind."]];

export default function Contact() {
  return (
    <div className="wrap grid gap-16 pt-40 pb-32 md:pt-52 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
      <div><h1 className="h-page max-w-[9ch]">Name the task</h1><p className="lead mt-6 max-w-[40ch]">One is enough. The duller the better.</p><ol className="mt-12">{next.map(([t, d]) => <li key={t} className="grid grid-cols-[110px_1fr] gap-4 border-t border-line py-4"><span className="font-mono text-cyan">{t}</span><span className="text-fog">{d}</span></li>)}</ol><p className="mt-8 text-fog">hello@nexora.example<br />+00 555 0190</p></div>
      <div className="panel self-start p-6 sm:p-10"><StartForm /></div>
    </div>
  );
}
