"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, X } from "lucide-react";
import { assistant } from "@/data/assistant";
import { askAssistant, type AssistantReply } from "@/lib/assistant";

type Msg = { role: "user" | "assistant"; text: string; links?: AssistantReply["links"] };
const live = process.env.NEXT_PUBLIC_ASSISTANT_LIVE === "1";

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: assistant.welcome }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null), toggle = useRef<HTMLButtonElement>(null), log = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) input.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => {
    // Keep the latest question at the top, so an answer is read from its first line.
    const asked = log.current?.querySelectorAll<HTMLElement>("[data-from=user]"), last = asked?.[asked.length - 1];
    if (last) log.current!.scrollTo({ top: last.offsetTop - log.current!.offsetTop - 12 });
  }, [msgs, busy]);

  const close = () => { setOpen(false); toggle.current?.focus(); };
  async function send(q: string) {
    const question = q.trim(); if (!question || busy) return;
    const history = msgs; setMsgs([...history, { role: "user", text: question }]); setText(""); setBusy(true);
    const r = await askAssistant(question, history);
    setMsgs((m) => [...m, { role: "assistant", text: r.text, links: r.links }]); setBusy(false);
  }
  const asked = new Set(msgs.filter((m) => m.role === "user").map((m) => m.text));
  const suggestions = assistant.topics.filter((t) => !asked.has(t.question));

  return (
    <div className="assistant-root fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6" onKeyDown={(e) => { if (e.key === "Escape" && open) close(); }}>
      <section id="sibo-assistant" role="dialog" aria-label="Sibo assistant" data-open={open} className="chat-panel absolute right-0 bottom-[4.75rem] flex h-[min(36rem,calc(100dvh-7.5rem))] w-[min(23.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white text-ink shadow-2xl shadow-navy/35">
        <header data-theme="dark" className="night flex items-center gap-3 px-4 py-3 text-white">
          <Image src="/mascot/sibo-head.webp" alt="" width={96} height={96} sizes="48px" className="h-12 w-12" />
          <div className="min-w-0 flex-1 leading-tight">
            <h2 className="text-base font-bold tracking-normal">Sibo</h2>
            <p className="text-[0.8125rem] text-haze">{live ? "Answers can be wrong. Check key details." : "Guided answers. Live AI is not connected yet."}</p>
          </div>
          <button type="button" onClick={close} aria-label="Close assistant" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><X size={20} aria-hidden /></button>
        </header>
        <div ref={log} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-mist p-4 text-[0.9375rem] leading-relaxed">
          {msgs.map((m, i) => (
            <div key={i} data-from={m.role} className={m.role === "user" ? "flex justify-end" : "flex"}>
              <div className={m.role === "user" ? "max-w-[85%] rounded-2xl rounded-br-md bg-navy px-4 py-2.5 break-words text-white" : "max-w-[90%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 break-words shadow-sm"}>
                <p>{m.text}</p>
                {m.links && m.links.length > 0 && <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">{m.links.map((l) => <Link key={l.href} href={l.href} onClick={() => { if (innerWidth < 640) setOpen(false); }} className="py-1 font-bold text-link underline underline-offset-4">{l.label}</Link>)}</p>}
              </div>
            </div>
          ))}
          {busy && <p className="text-sm text-body">Sibo is replying…</p>}
          {!busy && suggestions.length > 0 && (
            <ul aria-label="Suggested questions" className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((t) => <li key={t.id}><button type="button" onClick={() => send(t.question)} className="min-h-10 rounded-full border border-blue/35 bg-white px-3.5 py-1.5 text-left text-sm font-semibold text-link transition-colors hover:border-blue hover:bg-[#eaf3ff]">{t.question}</button></li>)}
            </ul>
          )}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2 border-t border-ink/10 p-3">
          <label htmlFor="sibo-q" className="sr-only">Your question</label>
          <input ref={input} id="sibo-q" name="question" autoComplete="off" maxLength={800} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about services, AI, partners…" className="field min-h-11 flex-1 py-2" />
          <button type="submit" aria-label="Send question" disabled={!text.trim() || busy} className="btn btn-primary h-11 min-h-11 w-11 shrink-0 p-0"><ArrowUp size={20} aria-hidden /></button>
        </form>
      </section>
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="sibo-assistant" aria-label={open ? "Close Sibo assistant" : "Open Sibo assistant"} onClick={() => (open ? close() : setOpen(true))} className="ml-auto grid h-16 w-16 place-items-center rounded-full border border-electric/40 bg-navy text-white shadow-xl shadow-navy/40 transition-transform duration-200 ease-out hover:scale-105 active:scale-95">
        {open ? <X size={24} aria-hidden /> : <Image src="/mascot/sibo-head.webp" alt="" width={120} height={120} sizes="60px" className="h-[3.6rem] w-[3.6rem]" />}
      </button>
    </div>
  );
}
