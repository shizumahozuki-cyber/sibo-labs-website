import { z } from "zod";
import { assistant } from "@/data/assistant";
import { rateLimit, clientKey } from "@/lib/rate-limit";

/**
 * Integration point for a live assistant. Without ASSISTANT_API_URL it answers 501, and
 * the chat window keeps using approved answers. Contract: docs/assistant-api.md
 */
const body = z.object({
  message: z.string().trim().min(1).max(800),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(2000) })).max(8).default([]),
});

export async function POST(req: Request) {
  const url = process.env.ASSISTANT_API_URL;
  if (!url) return Response.json({ error: "not_configured" }, { status: 501 });
  if (!rateLimit(`assistant:${clientKey(req.headers)}`, 20, 60_000)) return Response.json({ error: "rate_limited" }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid_request" }, { status: 400 });
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.ASSISTANT_API_KEY ? { Authorization: `Bearer ${process.env.ASSISTANT_API_KEY}` } : {}) },
      body: JSON.stringify({ ...parsed.data, approvedContent: assistant.topics.map(({ question, answer }) => ({ question, answer })) }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = z.object({ reply: z.string().min(1) }).safeParse(await res.json());
    if (!res.ok || !data.success) return Response.json({ error: "upstream_error" }, { status: 502 });
    return Response.json({ reply: data.data.reply });
  } catch { return Response.json({ error: "upstream_error" }, { status: 502 }); }
}
