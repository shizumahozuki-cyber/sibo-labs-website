"use client";
import { AlertCircle, Check, LoaderCircle } from "lucide-react";
import { createContext, startTransition, useActionState, useContext, useEffect, useId, useRef } from "react";
import type { Choice } from "@/data/admin";
import { idle, type FormAction } from "@/lib/admin/state";
import { cn } from "@/lib/utils";

const Errors = createContext<Record<string, string>>({});

/** Form for the dashboard. It keeps what was typed when something is wrong, and says clearly when it is saved. */
export function ActionForm({ action, submit = "Save", clear, small, className, children }: { action: FormAction; submit?: string; /** Empty the form after saving, for "add" forms. */ clear?: boolean; small?: boolean; className?: string; children: React.ReactNode }) {
  const [state, dispatch, pending] = useActionState(action, idle);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    if (state.status === "saved" && clear) form.current?.reset();
  }, [state, clear]);
  return (
    <Errors value={state.errors}>
      <form ref={form} action={dispatch} noValidate className={className} onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => dispatch(data)); }}>
        {children}
        <div className="col-span-full flex flex-wrap items-center gap-x-4 gap-y-2">
          <button type="submit" disabled={pending} className={cn("btn btn-navy", small && "btn-sm")}>{pending && <LoaderCircle size={17} className="animate-spin" aria-hidden />}{submit}</button>
          <p role="status" className={cn("flex items-center gap-1.5 text-[0.9375rem] font-semibold", state.status === "saved" ? "text-leaf" : "text-danger")}>
            {!pending && state.status === "saved" && <><Check size={17} aria-hidden />{state.message}</>}
            {!pending && state.status === "failed" && <><AlertCircle size={17} className="shrink-0" aria-hidden />{state.message}</>}
            {!pending && state.status === "invalid" && <><AlertCircle size={17} className="shrink-0" aria-hidden />Not saved yet. Check the marked fields.</>}
          </p>
        </div>
      </form>
    </Errors>
  );
}

type Base = { name: string; label: string; hint?: string; className?: string };
function Field({ name, label, hint, className, children }: Base & { children: (a: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode }) {
  const id = useId(), error = useContext(Errors)[name];
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.9375rem] font-bold">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-sm text-body">{hint}</p>}
      <div className="mt-1.5">{children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}</div>
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-danger">{error}</p>}
    </div>
  );
}

export function TextField({ name, label, hint, className, ...rest }: Base & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "className">) {
  return <Field {...{ name, label, hint, className }}>{(a) => <input type="text" autoComplete="off" {...rest} {...a} className="field" />}</Field>;
}
export function AreaField({ name, label, hint, className, rows = 4, ...rest }: Base & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "className">) {
  return <Field {...{ name, label, hint, className }}>{(a) => <textarea rows={rows} {...rest} {...a} className="field resize-y" />}</Field>;
}
export function SelectField({ name, label, hint, className, options, empty, value }: Base & { options: readonly Choice[]; /** Label of an extra empty choice. */ empty?: string; value?: string | null }) {
  // The key makes the menu follow a value that changed on the server.
  return <Field {...{ name, label, hint, className }}>{(a) => <select key={value} {...a} defaultValue={value ?? ""} className="field">{empty !== undefined && <option value="">{empty}</option>}{options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select>}</Field>;
}
