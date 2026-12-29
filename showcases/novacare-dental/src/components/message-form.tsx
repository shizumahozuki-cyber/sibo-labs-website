"use client";

import { email, minLength, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";

const rules = { name: [required("Enter your name.")], email: [required("Enter an email address so we can reply."), email()], message: [minLength(10, "Write at least a short sentence.")] };

export function MessageForm() {
  const f = useForm({ site: "novacare-dental", form: "message", initial: { name: "", email: "", message: "" }, rules });
  if (f.done) return <div role="status" className="rise-in"><h2 className="h-sec">Thank you, {f.values.name.split(" ")[0]}.</h2><p className="lead mt-3">{f.status === "sent" ? "Your message has been delivered. We reply within one working day." : "This is a demonstration site, so your message was not sent. On a live website the front desk would now have it."}</p><button type="button" className="btn btn-soft mt-7" onClick={f.reset}>Write another message</button></div>;
  return (
    <form noValidate onSubmit={f.submit} className="grid gap-6">
      <h2 className="h-sec">Send a message</h2>
      <div><label className="label" htmlFor="message-name">Name</label><input className="field" autoComplete="name" {...f.field("name")} /><FieldError form="message" name="name" message={f.errors.name} className="error" /></div>
      <div><label className="label" htmlFor="message-email">Email</label><input className="field" type="email" autoComplete="email" {...f.field("email")} /><FieldError form="message" name="email" message={f.errors.email} className="error" /></div>
      <div><label className="label" htmlFor="message-message">Message</label><textarea className="field min-h-36 resize-y" {...f.field("message")} /><FieldError form="message" name="message" message={f.errors.message} className="error" /><p className="mt-2 text-slate">Please do not include private medical details here.</p></div>
      {f.status === "error" && <p role="alert" className="error">The message could not be delivered. Your text is still here, so please try again.</p>}
      <button className="btn justify-self-start" disabled={f.status === "sending"}>{f.status === "sending" ? "Checking" : "Send message"}</button>
    </form>
  );
}
