"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { startTransition, Suspense, useActionState, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, Copy, LoaderCircle } from "lucide-react";
import { partners } from "@/data/company";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { budgets, contactMethods, serviceChoices } from "@/data/site";
import { submitInquiry, type InquiryState } from "@/lib/inquiries/actions";
import { validate, type FieldErrors, type InquiryKind } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Option = { id: string; label: string };
const industryOptions: Option[] = [...industries.map((i) => ({ id: i.slug, label: i.name })), { id: "other", label: "Other" }];
const roleOptions: Option[] = [...partners.roles.map((r) => ({ id: r.id, label: r.name })), { id: "unsure", label: "Not sure yet" }];
const idle: InquiryState = { status: "idle", errors: {}, values: {} };

export function InquiryForm({ kind = "project", contactEmail = null }: { kind?: InquiryKind; /** Shown when sending fails. */ contactEmail?: string | null }) {
  // The fallback is the same form without preselected values, so it works before hydration too.
  return <Suspense fallback={<Form kind={kind} contactEmail={contactEmail} preset={{}} />}><WithParams kind={kind} contactEmail={contactEmail} /></Suspense>;
}

function WithParams({ kind, contactEmail }: { kind: InquiryKind; contactEmail: string | null }) {
  const q = useSearchParams();
  const pick = (k: string, list: readonly Option[]) => { const v = q.get(k); return list.some((o) => o.id === v) ? v! : ""; };
  const product = products.find((p) => p.slug === q.get("product"));
  return <Form kind={kind} contactEmail={contactEmail} preset={{ service: product ? "other" : pick("service", serviceChoices), industry: pick("industry", industryOptions), role: pick("role", roleOptions), product: product?.slug ?? "", description: product ? `I'd like to join the ${product.name} waitlist. ` : "" }} />;
}

function Form({ kind, preset, contactEmail }: { kind: InquiryKind; contactEmail: string | null; preset: Record<string, string> }) {
  const [state, action, pending] = useActionState(submitInquiry.bind(null, kind), idle);
  const [local, setLocal] = useState<FieldErrors | null>(null);
  const [touched, setTouched] = useState<FieldErrors>({});
  const form = useRef<HTMLFormElement>(null), panel = useRef<HTMLDivElement>(null), started = useRef(0);
  const errors = { ...(local ?? (state.status === "invalid" ? state.errors : {})), ...touched };
  const val = (k: string) => state.values[k] ?? preset[k] ?? "";
  const project = kind === "project";
  const received = state.status === "delivered" || state.status === "development";
  const problem = state.status === "blocked" || state.status === "failed" || state.status === "not_configured";

  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    else if (received || problem) panel.current?.focus();
  }, [state, received, problem]);

  const read = () => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v)]));
  const base = { phone: "", business: "", method: "email" };
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = validate(kind, { ...base, ...read() });
    setTouched({});
    if (!r.data) { setLocal(r.errors); requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return; }
    setLocal(null);
    const data = new FormData(form.current!);
    data.set("elapsed", String(Date.now() - started.current));
    startTransition(() => action(data));
  }
  function onBlur(e: React.FocusEvent) {
    const { name, value } = e.target as HTMLInputElement;
    if (!value || !["email", "phone"].includes(name)) return;
    const message = validate(kind, { ...base, ...read() }).errors[name];
    setTouched((t) => { const n = { ...t }; if (message) n[name] = message; else delete n[name]; return n; });
  }
  function onChange(e: React.FormEvent) {
    const n = (e.target as HTMLInputElement).name;
    if (errors[n]) setLocal((l) => { const c = { ...(l ?? (state.status === "invalid" ? state.errors : {})) }; delete c[n]; return c; });
    if (touched[n]) setTouched((t) => { const c = { ...t }; delete c[n]; return c; });
  }
  const copy = () => navigator.clipboard?.writeText(Object.entries(state.values).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"));

  if (received) return (
    <div ref={panel} tabIndex={-1} role="status" className="grid justify-items-center rounded-card bg-white p-8 text-center shadow-[var(--shadow-card)] outline-none md:p-12">
      <Image src="/mascot/thumb.webp" alt="" width={900} height={900} sizes="220px" className="w-52" />
      {state.status === "delivered"
        ? <><h2 className="display-3 mt-4">Your {project ? "inquiry" : "application"} is in.</h2><p className="mt-3 max-w-[42ch] text-body">Thank you. We have your details and will reply using the contact information you gave us.</p></>
        : <><h2 className="display-3 mt-4">Saved locally, not sent.</h2><p className="mt-3 max-w-[46ch] text-body">Development mode: the form works and this entry was written to <code className="rounded bg-mist px-1.5">.data/inquiries.ndjson</code>. No one has been notified. Set <code className="rounded bg-mist px-1.5">INQUIRY_WEBHOOK_URL</code> to deliver inquiries.</p></>}
    </div>
  );

  const F = { errors, val };
  return (
    <form ref={form} action={action} onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} noValidate className="rounded-card bg-white p-6 text-ink shadow-[var(--shadow-card)] md:p-10">
      {problem && (
        <div ref={panel} tabIndex={-1} role="alert" className="mb-8 rounded-2xl bg-[#fdeef0] p-5 outline-none">
          <p className="flex gap-3 font-bold text-danger"><AlertCircle className="shrink-0" aria-hidden />{state.status === "blocked" ? "This submission was held back by our spam check." : "Your details were not sent."}</p>
          <p className="mt-2 text-[0.9375rem]">{state.status === "blocked" ? "Wait a moment, then send it again. Everything you typed is still here." : state.status === "not_configured" ? "Online inquiries are not connected on this site yet. Copy your message so you do not lose it." : "Something went wrong on our side. Try again, or copy your message so you do not lose it."}{contactEmail && <> You can also email <a className="font-bold underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}</p>
          {state.status !== "blocked" && <button type="button" onClick={copy} className="btn btn-ghost-light btn-sm mt-4"><Copy size={16} aria-hidden />Copy my message</button>}
        </div>
      )}
      <p className="mb-6 text-[0.9375rem] text-body">Fields marked optional can be left empty.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Input {...F} name="name" label="Your name" autoComplete="name" />
        <Input {...F} name="business" label="Business name" autoComplete="organization" optional={!project} />
        <Input {...F} name="email" label="Email" type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="name@company.com" />
        <Input {...F} name="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+63 912 345 6789" optional />
        {project ? <>
          <Select {...F} name="industry" label="Industry" options={industryOptions} placeholder="Choose an industry" />
          <Select {...F} name="service" label="What do you need?" options={serviceChoices} placeholder="Choose a service" />
        </> : <div className="sm:col-span-2"><Select {...F} name="role" label="Which role fits you?" options={roleOptions} placeholder="Choose a role" /></div>}
        <div className="sm:col-span-2">
          <Field name="description" label={project ? "Tell us about the project" : "Tell us about you and your network"} errors={errors} hint={project ? "What is happening today, and what should be different?" : "Who do you usually work with, and what do they ask for?"}>
            {(a) => <textarea {...a} rows={5} defaultValue={val("description")} className="field resize-y" />}
          </Field>
        </div>
        {project && <>
          <Select {...F} name="budget" label="Estimated budget" options={budgets} placeholder="Choose a range" />
          <fieldset aria-describedby={errors.method ? "method-error" : undefined}>
            <legend className="font-bold">Preferred contact method</legend>
            <div className="mt-2 grid gap-1">
              {contactMethods.map((m, i) => (
                <label key={m.id} className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input type="radio" name="method" value={m.id} defaultChecked={(val("method") || "email") === m.id} aria-invalid={i === 0 && errors.method ? true : undefined} className="h-5 w-5 accent-blue" />{m.label}
                </label>
              ))}
            </div>
            <ErrorText name="method" errors={errors} />
          </fieldset>
        </>}
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden"><label>Leave this empty<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="product" value={preset.product ?? ""} />
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" disabled={pending} className="btn btn-primary">{pending ? <><LoaderCircle size={18} className="animate-spin" aria-hidden />Sending…</> : <>{project ? "Send inquiry" : "Send application"}<ArrowRight className="arrow" size={18} aria-hidden /></>}</button>
        <p className="max-w-[36ch] text-sm text-body">We use these details only to respond to you. See the <a className="font-semibold text-link underline underline-offset-2" href="/privacy">privacy policy</a>.</p>
      </div>
    </form>
  );
}

type Shared = { errors: FieldErrors; val: (k: string) => string; name: string; label: string; optional?: boolean };
type Attrs = { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string };

function ErrorText({ name, errors }: { name: string; errors: FieldErrors }) {
  return errors[name] ? <p id={`${name}-error`} className="mt-2 flex gap-2 text-[0.9375rem] font-semibold text-danger"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />{errors[name]}</p> : null;
}
function Field({ name, label, optional, hint, errors, children }: { name: string; label: string; optional?: boolean; hint?: string; errors: FieldErrors; children: (a: Attrs) => React.ReactNode }) {
  const describe = [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={name} className="flex justify-between font-bold">{label}{optional && <span className="text-sm font-medium text-body">Optional</span>}</label>
      {hint && <p id={`${name}-hint`} className="mt-0.5 text-[0.9375rem] text-body">{hint}</p>}
      <div className="mt-2">{children({ id: name, name, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": describe || undefined })}</div>
      <ErrorText name={name} errors={errors} />
    </div>
  );
}
function Input({ errors, val, name, label, optional, ...rest }: Shared & React.InputHTMLAttributes<HTMLInputElement>) {
  return <Field name={name} label={label} optional={optional} errors={errors}>{(a) => <input type="text" {...rest} {...a} defaultValue={val(name)} className="field" />}</Field>;
}
function Select({ errors, val, name, label, options, placeholder }: Shared & { options: readonly Option[]; placeholder: string }) {
  return <Field name={name} label={label} errors={errors}>{(a) => (
    <select {...a} defaultValue={val(name)} className={cn("field")}><option value="" disabled>{placeholder}</option>{options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select>
  )}</Field>;
}
