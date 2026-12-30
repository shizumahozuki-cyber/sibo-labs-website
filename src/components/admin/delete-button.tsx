"use client";
import { Trash2 } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { remove, type Deletable } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";

/** Asks first, because deleting cannot be undone. */
export function DeleteButton({ kind, id, name, warning, then = null, compact }: { kind: Deletable; id: string; /** What is deleted, for example "this inquiry". */ name: string; warning?: string; /** Page to open afterwards. */ then?: string | null; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const run = () => start(async () => {
    const result = await remove(kind, id, then);
    if (result?.status === "failed") setError(result.message ?? "This was not deleted."); else dialog.current?.close();
  });
  return (
    <>
      <button type="button" onClick={() => { setError(""); dialog.current?.showModal(); }} aria-label={compact ? `Delete ${name}` : undefined} className={cn("inline-flex min-h-11 items-center gap-2 rounded-xl font-bold text-danger", compact ? "w-11 shrink-0 justify-center hover:bg-danger/8" : "text-[0.9375rem] underline-offset-4 hover:underline")}>
        <Trash2 size={17} aria-hidden />{!compact && `Delete ${name}`}
      </button>
      <dialog ref={dialog} aria-label={`Delete ${name}?`} className="m-auto w-[min(27rem,calc(100vw-2rem))] rounded-card bg-white p-7 text-ink shadow-2xl backdrop:bg-navy/60">
        <h2 className="text-xl font-extrabold">Delete {name}?</h2>
        <p className="mt-2 text-body">{warning ? `${warning} ` : ""}This cannot be undone.</p>
        {error && <p role="alert" className="mt-3 font-semibold text-danger">{error}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" disabled={pending} onClick={run} className="btn btn-sm bg-danger text-white">{pending ? "Deleting…" : "Delete"}</button>
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-sm btn-ghost-light">Keep it</button>
        </div>
      </dialog>
    </>
  );
}
