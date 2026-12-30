import { assistant } from "@/data/assistant";

export type AssistantReply = { text: string; links: { label: string; href: string }[]; source: "approved" | "live" | "fallback" };

/** Picks the approved answer that shares the most keywords with the question. */
export function guidedReply(input: string): AssistantReply {
  const exact = assistant.topics.find((t) => t.question === input);
  const words = new Set(input.toLowerCase().match(/[a-z]+/g) ?? []);
  const scored = assistant.topics.map((t) => ({ t, n: t.keywords.filter((k) => (k.includes(" ") ? input.toLowerCase().includes(k) : words.has(k))).length + (t.names?.some((k) => words.has(k)) ? 5 : 0) })).sort((a, b) => b.n - a.n);
  const hit = exact ?? (scored[0].n > 0 ? scored[0].t : null);
  if (!hit) return { text: assistant.fallback, links: [{ label: "Contact the team", href: "/contact" }], source: "fallback" };
  return { text: hit.answer, links: hit.links, source: "approved" };
}

/** Live answers are used only when NEXT_PUBLIC_ASSISTANT_LIVE=1 and the API route is configured. */
export async function askAssistant(message: string, history: { role: "user" | "assistant"; text: string }[]): Promise<AssistantReply> {
  if (process.env.NEXT_PUBLIC_ASSISTANT_LIVE !== "1") return guidedReply(message);
  try {
    const res = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, history: history.slice(-8) }) });
    if (!res.ok) return guidedReply(message);
    const data = (await res.json()) as { reply: string };
    return { text: data.reply, links: [], source: "live" };
  } catch { return guidedReply(message); }
}
