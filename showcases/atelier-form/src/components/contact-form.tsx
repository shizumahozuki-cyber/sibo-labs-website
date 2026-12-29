"use client";

import { email, minLength, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";
import { Arrow } from "./arrow";

const kinds = ["A new house", "An interior", "A renovation or extension", "A public building", "Something else"];
const stages = ["Still looking for a site", "We have a site", "We have drawings", "Construction has begun"];

const initial = { name: "", email: "", kind: "", stage: "", place: "", message: "" };
const rules = {
  name: [required("Tell us your name.")],
  email: [required("Enter your email so we can reply."), email()],
  kind: [required("Choose the closest match.")],
  message: [minLength(20, "Two sentences are enough, about 20 characters or more.")],
};

export function ContactForm() {
  const f = useForm({ site: "atelier-form", form: "contact", initial, rules });
  const err = (n: string) => <FieldError form="contact" name={n} message={f.errors[n]} className="error" />;

  if (f.done) {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <h2 className="t-xl">Thank you, {f.values.name.split(" ")[0]}.</h2>
        <p className="mt-5 max-w-[48ch] text-[1.125rem]">{f.status === "sent" ? "Your message has been delivered. A partner will answer within three working days." : "This is a demonstration site, so nothing was sent. On a live website, the studio would now receive this:"}</p>
        <dl className="mt-8 grid gap-4 bg-bone p-6">
          {Object.entries({ Name: f.values.name, Email: f.values.email, Project: f.values.kind, Stage: f.values.stage, Place: f.values.place, Message: f.values.message }).filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="grid gap-x-6 sm:grid-cols-[110px_1fr]"><dt className="text-stone">{k}</dt><dd className="[overflow-wrap:anywhere]">{v}</dd></div>
          ))}
        </dl>
        <button type="button" className="btn btn-line mt-8" onClick={f.reset}>Write another message</button>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={f.submit} className="grid gap-9">
      <div className="grid gap-9 sm:grid-cols-2">
        <div><label className="label" htmlFor="contact-name">Your name</label><input className="field" autoComplete="name" {...f.field("name")} />{err("name")}</div>
        <div><label className="label" htmlFor="contact-email">Email</label><input className="field" type="email" autoComplete="email" {...f.field("email")} />{err("email")}</div>
        <div><label className="label" htmlFor="contact-kind">What would you like to build?</label>
          <select className="field" {...f.field("kind")}><option value="">Choose one</option>{kinds.map((k) => <option key={k}>{k}</option>)}</select>{err("kind")}</div>
        <div><label className="label" htmlFor="contact-stage">Where are you now? (optional)</label>
          <select className="field" {...f.field("stage")}><option value="">Choose one</option>{stages.map((k) => <option key={k}>{k}</option>)}</select></div>
      </div>
      <div><label className="label" htmlFor="contact-place">Where is it? (optional)</label><input className="field" placeholder="Town, region or coordinates" {...f.field("place")} /></div>
      <div><label className="label" htmlFor="contact-message">Tell us about it</label><textarea className="field min-h-36 resize-y" rows={5} {...f.field("message")} />{err("message")}</div>
      {f.status === "error" && <p role="alert" className="error">The message could not be delivered. Your text is still here, so please try again in a minute.</p>}
      <div><button className="btn" disabled={f.status === "sending"}>{f.status === "sending" ? "Checking" : "Send message"} <Arrow /></button></div>
    </form>
  );
}
