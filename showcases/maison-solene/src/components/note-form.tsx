"use client";

import { email, minLength, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";

const rules = { name: [required("Tell us your name.")], email: [required("Enter your email so we can reply."), email()], message: [minLength(10, "Write at least a short sentence.")] };

export function NoteForm() {
  const f = useForm({ site: "maison-solene", form: "note", initial: { name: "", email: "", message: "" }, rules });
  const err = (n: string) => <FieldError form="note" name={n} message={f.errors[n]} className="error" />;
  if (f.done) return <div role="status"><h2 className="d-xl">Thank you, {f.values.name.split(" ")[0]}.</h2><p className="mt-5 max-w-[46ch]">{f.status === "sent" ? "Your note has been delivered. We answer within a day." : "This is a demonstration site, so your note stayed in this browser and was not sent."}</p><button type="button" className="btn btn-ink mt-8" onClick={f.reset}>Write another</button></div>;
  return (
    <form noValidate onSubmit={f.submit} className="grid gap-8">
      <div><label className="label" htmlFor="note-name">Your name</label><input className="field" autoComplete="name" {...f.field("name")} />{err("name")}</div>
      <div><label className="label" htmlFor="note-email">Email</label><input type="email" className="field" autoComplete="email" {...f.field("email")} />{err("email")}</div>
      <div><label className="label" htmlFor="note-message">Your note</label><textarea rows={4} className="field resize-y" {...f.field("message")} />{err("message")}</div>
      {f.status === "error" && <p role="alert" className="error">The note could not be delivered. Your text is still here, so please try again.</p>}
      <button className="btn btn-ink justify-self-start" disabled={f.status === "sending"}>{f.status === "sending" ? "Folding" : "Send the note"}</button>
    </form>
  );
}
