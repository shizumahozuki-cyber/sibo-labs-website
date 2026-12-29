import { asset } from "./asset";

/** Fetches a binary model from /public with download progress from 0 to 1. */
export async function loadModel(path: string, onProgress?: (done: number) => void): Promise<ArrayBuffer> {
  if (process.env.NEXT_PUBLIC_PORTABLE) {
    // The portable preview ships models as text modules, because some hosts refuse .glb files.
    const url = new URL(`.${path}.js`, document.baseURI).href;
    const text: string = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ /* @vite-ignore */ url)).default;
    onProgress?.(0.9);
    const bin = atob(text);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    onProgress?.(1);
    return bytes.buffer;
  }
  const answer = await fetch(asset(path));
  if (!answer.ok || !answer.body) throw new Error(`Model ${path} answered ${answer.status}`);
  const total = Number(answer.headers.get("content-length")) || 0;
  const reader = answer.body.getReader();
  const parts: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    if (total) onProgress?.(Math.min(0.99, got / total));
  }
  const out = new Uint8Array(got);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  onProgress?.(1);
  return out.buffer;
}
