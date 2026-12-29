"use client";

import { email, minLength, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";
import { solutions } from "@/data/content";

const rules = { name: [required("Enter your name.")], email: [required("Enter a work email so we can reply."), email()], task: [minLength(15, "Describe the task in a sentence or two.")] };

export function StartForm() {
  const f = useForm({ site: "nexora", form: "start", initial: { name: "", email: "", company: "", area: "", task: "" }, rules });
  if (f.done) {
    const row = Object.entries({ name: f.values.name, email: f.values.email, company: f.values.company, area: f.values.area, task: f.values.task }).filter(([, v]) => v);
    return <div role="status" className="enter"><h2 className="h-sec">{f.status === "sent" ? "Received." : "Checked, not sent."}</h2><p className="lead mt-4">{f.status === "sent" ? "Someone will write back within one working day." : "This is a demonstration site, so nothing left your browser. A live version would hand this record to the team:"}</p><pre className="mono mt-6 overflow-x-auto rounded-2xl bg-[#050917] p-5 leading-[1.8] whitespace-pre-wrap [overflow-wrap:anywhere]">{row.map(([k, v]) => <span key={k} className="block"><span className="text-cyan">{k}</span>: {v}</span>)}</pre><button type="button" className="btn btn-line mt-7" onClick={f.reset}>Start over</button></div>;
  }
  return (
    <form noValidate onSubmit={f.submit} className="grid gap-6 sm:grid-cols-2">
      <div><label className="label" htmlFor="start-name">Name</label><input className="field" autoComplete="name" {...f.field("name")} /><FieldError form="start" name="name" message={f.errors.name} className="error" /></div>
      <div><label className="label" htmlFor="start-email">Work email</label><input className="field" type="email" autoComplete="email" {...f.field("email")} /><FieldError form="start" name="email" message={f.errors.email} className="error" /></div>
      <div><label className="label" htmlFor="start-company">Company (optional)</label><input className="field" autoComplete="organization" {...f.field("company")} /></div>
      <div><label className="label" htmlFor="start-area">Area (optional)</label><select className="field" {...f.field("area")}><option value="">Not sure yet</option>{solutions.map((s) => <option key={s.id}>{s.name}</option>)}</select></div>
      <div className="sm:col-span-2"><label className="label" htmlFor="start-task">Which task would you like to stop doing?</label><textarea className="field min-h-36 resize-y" placeholder="For example: we retype delivery notes into two systems every morning" {...f.field("task")} /><FieldError form="start" name="task" message={f.errors.task} className="error" /></div>
      {f.status === "error" && <p role="alert" className="error sm:col-span-2">The form could not be delivered. Your text is still here, so please try again.</p>}
      <button className="btn justify-self-start" disabled={f.status === "sending"}>{f.status === "sending" ? "Checking" : "Get started"}</button>
    </form>
  );
}
