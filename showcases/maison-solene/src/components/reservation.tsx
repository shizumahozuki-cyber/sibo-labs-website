"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { email, optional, phone, required, useForm } from "@showcases/shared/use-form";
import { FieldError } from "@showcases/shared/field-error";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { findVilla, villas } from "@/data/resort";
import { addDays, Calendar, key, long, MIN_NIGHTS, nightsBetween } from "./calendar";
import { Mark } from "./mark";

const wishes = [
  { id: "quiet", label: "The quietest side", say: "as far from the music as possible" },
  { id: "pool", label: "Close to the pool", say: "close to the pool" },
  { id: "early", label: "An early arrival", say: "ready early, because we land before noon" },
  { id: "bath", label: "A bathhouse hour", say: "with an hour in the bathhouse on our first evening" },
  { id: "crib", label: "A crib or small bed", say: "with a small bed made up" },
];
const occasions = ["", "an anniversary", "a birthday", "a wedding", "nothing in particular"];
const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const count = (n: number, one: string, many: string) => `${words[n] ?? n} ${n === 1 ? one : many}`;

const initial = { name: "", email: "", phone: "", notes: "", occasion: "" };
const rules = {
  name: [required("Tell us who the letter is from.")],
  email: [required("We need an email address to reply."), email()],
  phone: [optional(phone())],
};
const noop = () => () => {};
const useToday = () => useSyncExternalStore(noop, () => key(new Date()), () => null);

function Blank({ children, width = "7ch" }: { children?: ReactNode; width?: string }) {
  return children ? <strong className="font-medium text-ink">{children}</strong> : <span className="inline-block border-b border-dotted border-[#a08f73]" style={{ width }}>&nbsp;<span className="sr-only">not chosen yet</span></span>;
}

export function Reservation({ compact = false }: { compact?: boolean }) {
  const today = useToday();
  const f = useForm({ site: "maison-solene", form: "stay", initial, rules });
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [villa, setVilla] = useState("");
  const [wish, setWish] = useState<string[]>([]);
  const [problem, setProblem] = useState<{ dates?: string; villa?: string }>({});
  const datesRef = useRef<HTMLFieldSetElement>(null);
  const villaRef = useRef<HTMLFieldSetElement>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // A villa chosen on its own page arrives here already selected.
    const id = requestAnimationFrame(() => {
      try {
        const v = sessionStorage.getItem("solene-villa");
        if (v && findVilla(v)) setVilla(v);
        sessionStorage.removeItem("solene-villa");
      } catch { /* storage can be blocked */ }
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => { if (f.done) top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [f.done]);

  const guests = adults + children;
  const chosen = findVilla(villa);
  const nights = from && to ? nightsBetween(from, to) : 0;
  const total = chosen ? chosen.rate * nights : 0;

  const send = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const p = {
      dates: !from || !to ? `Choose an arrival and a departure, at least ${MIN_NIGHTS} nights apart.` : undefined,
      villa: !chosen ? "Choose where you would like to stay." : guests > chosen.sleeps ? `${chosen.name} sleeps ${chosen.sleeps}. Choose a larger one or fewer guests.` : undefined,
    };
    setProblem(p);
    const contactOk = f.validate();
    if (p.dates) datesRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    else if (p.villa) villaRef.current?.querySelector<HTMLElement>("input")?.focus();
    if (p.dates || p.villa || !contactOk) return;
    f.submit(undefined, { arrival: from, departure: to, nights, adults, children, villa: chosen?.name, wishes: wish, estimate: total });
  };

  const letter = (
    <div className="i-lg grid gap-5 text-[1.45rem]! leading-[1.5]! text-[#4a3f30]">
      <p>To Maison Soléne,</p>
      <p>
        We would like to arrive on <Blank width="9ch">{from && long(from)}</Blank> and leave on <Blank width="9ch">{to && long(to)}</Blank>{nights > 0 && <>, {count(nights, "night", "nights")} in all</>}.
        There will be <Blank>{count(adults, "adult", "adults")}{children > 0 && ` and ${count(children, "child", "children")}`}</Blank>. Please keep {chosen?.slug === "the-residence" ? "" : "a "}<Blank width="8ch">{chosen?.name}</Blank> for us
        {wish.length > 0 && <>, <Blank>{wish.map((w) => wishes.find((x) => x.id === w)!.say).join(", ")}</Blank></>}.
        {f.values.occasion && <> We are celebrating <Blank>{f.values.occasion}</Blank>.</>}
      </p>
      {f.values.notes.trim() && <p className="[overflow-wrap:anywhere]">{f.values.notes.trim()}</p>}
      <p>With thanks,<br /><Blank width="8ch">{f.values.name.trim()}</Blank></p>
    </div>
  );

  if (f.done) {
    return (
      <div ref={top} className="appear mx-auto max-w-[760px] scroll-mt-10" role="status">
        <div className="relative bg-white px-7 pt-12 pb-20 shadow-[0_30px_80px_-40px_rgb(60_44_20/0.5)] sm:px-16 sm:pt-16">
          {letter}
          <span className="absolute -bottom-9 left-1/2 grid size-[4.75rem] -translate-x-1/2 place-items-center rounded-full bg-[#8c2f1c] text-[#f0c9b4] shadow-[inset_0_0_0_5px_#7a2515,0_8px_18px_-8px_rgb(80_20_10/0.8)]"><Mark className="size-11" /></span>
        </div>
        <div className="mt-20 text-center">
          <h2 className="d-xl">{f.status === "sent" ? "Your letter is on its way." : "Sealed, but not sent."}</h2>
          <p className="mx-auto mt-5 max-w-[50ch]">{f.status === "sent" ? `We will answer ${f.values.email} within a day.` : "This is a demonstration site, so nothing left your browser and no villa was held. On a live website, the reservations team would now read this letter and reply by email."}</p>
          <button type="button" className="btn btn-ink mt-9" onClick={() => { f.reset(); setFrom(null); setTo(null); setVilla(""); setWish([]); }}>Write another</button>
        </div>
      </div>
    );
  }

  const stepper = (label: string, note: string, value: number, set: (n: number) => void, min: number) => (
    <div className="flex items-center justify-between gap-6 border-b border-[#d5c6aa] py-4">
      <div><p>{label}</p><p className="text-[1rem] text-[#7a6a52]">{note}</p></div>
      <div className="flex items-center gap-1">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => set(value - 1)} className="grid size-11 place-items-center rounded-full border border-[#b5a588] text-xl leading-none disabled:opacity-30">&minus;</button>
        <span className="w-10 text-center text-[1.35rem] tabular-nums" aria-live="polite">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={guests >= 10} onClick={() => set(value + 1)} className="grid size-11 place-items-center rounded-full border border-[#b5a588] text-xl leading-none disabled:opacity-30">+</button>
      </div>
    </div>
  );
  const err = (n: string) => <FieldError form="stay" name={n} message={f.errors[n]} className="error" />;
  const legend = "d-lg float-left mb-7 w-full [&+*]:clear-both";

  return (
    <div ref={top} className="grid items-start gap-x-16 gap-y-14 lg:grid-cols-[1.25fr_1fr] xl:gap-x-24">
      <form noValidate onSubmit={send} className="grid min-w-0 gap-16" aria-label="Request a stay">
        <fieldset ref={datesRef} className="min-w-0">
          <legend className={legend}>When would you like to come?</legend>
          {today ? <Calendar today={today} from={from} to={to} onChange={(a, b) => { setFrom(a); setTo(b); if (b) setProblem((p) => ({ ...p, dates: undefined })); }} /> : <div className="h-[380px]" aria-hidden="true" />}
          <p className="mt-5 min-h-7 text-[1rem] text-[#7a6a52]" role="status">{from && !to ? `Arriving ${long(from)}. Now choose your departure, from ${long(addDays(from, MIN_NIGHTS))}.` : nights ? `${nights} nights, ${long(from!)} to ${long(to!)}.` : `The shortest stay is ${MIN_NIGHTS} nights.`}</p>
          {problem.dates && <p role="alert" className="error">{problem.dates}</p>}
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legend}>Who is coming?</legend>
          <div>{stepper("Adults", "Thirteen and over", adults, setAdults, 1)}{stepper("Children", "Under thirteen", children, setChildren, 0)}</div>
        </fieldset>

        <fieldset ref={villaRef} className="min-w-0">
          <legend className={legend}>Where would you like to stay?</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {villas.map((v) => {
              const small = guests > v.sleeps;
              return (
                <label key={v.slug} className={`group relative block cursor-pointer bg-white transition-shadow has-checked:shadow-[0_0_0_2px_var(--color-ink)] has-focus-visible:shadow-[0_0_0_2px_var(--color-bronze)] ${small ? "opacity-45" : ""}`}>
                  <input type="radio" name="villa" value={v.slug} checked={villa === v.slug} disabled={small} onChange={() => { setVilla(v.slug); setProblem((p) => ({ ...p, villa: undefined })); }} className="sr-only" />
                  <Photo photo={photos[v.cover]} alt="" sizes="(min-width: 640px) 30vw, 90vw" className="aspect-[16/9] w-full object-cover" />
                  <span className="block px-5 py-4"><span className="block font-display text-[1.45rem] leading-tight">{v.name}</span><span className="text-[1rem] text-[#7a6a52]">{small ? `Sleeps ${v.sleeps}, too small for ${guests}` : `Sleeps ${v.sleeps}, $${v.rate.toLocaleString("en-US")} a night`}</span></span>
                </label>
              );
            })}
          </div>
          {problem.villa && <p role="alert" className="error">{problem.villa}</p>}
        </fieldset>

        {!compact && (
          <fieldset className="min-w-0">
            <legend className={legend}>Anything we should prepare?</legend>
            <div className="flex flex-wrap gap-3">
              {wishes.map((w) => {
                const on = wish.includes(w.id);
                return <button key={w.id} type="button" aria-pressed={on} onClick={() => setWish(on ? wish.filter((x) => x !== w.id) : [...wish, w.id])} className={`min-h-12 rounded-full border px-5 transition-colors ${on ? "border-ink bg-ink text-ivory" : "border-[#b5a588] hover:border-ink"}`}>{w.label}</button>;
              })}
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div><label className="label" htmlFor="stay-occasion">Are you celebrating? (optional)</label><select className="field" {...f.field("occasion")}>{occasions.map((o) => <option key={o} value={o}>{o ? o[0].toUpperCase() + o.slice(1) : "Choose one"}</option>)}</select></div>
              <div><label className="label" htmlFor="stay-notes">Food, access or anything else (optional)</label><textarea rows={1} className="field resize-y" {...f.field("notes")} /></div>
            </div>
          </fieldset>
        )}

        <fieldset className="min-w-0">
          <legend className={legend}>Where should we reply?</legend>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="label" htmlFor="stay-name">Your name</label><input className="field" autoComplete="name" {...f.field("name")} />{err("name")}</div>
            <div><label className="label" htmlFor="stay-email">Email</label><input type="email" className="field" autoComplete="email" {...f.field("email")} />{err("email")}</div>
            <div><label className="label" htmlFor="stay-phone">Phone (optional)</label><input type="tel" className="field" autoComplete="tel" {...f.field("phone")} />{err("phone")}</div>
          </div>
        </fieldset>

        <div>
          <button className="btn btn-ink w-full sm:w-auto" disabled={f.status === "sending"}>{f.status === "sending" ? "Sealing the letter" : "Send the request"}</button>
          <p className="mt-4 max-w-[52ch] text-[1rem] text-[#7a6a52]">This is a request, not a booking. Nothing is charged, and in this demonstration nothing is sent.</p>
          {f.status === "error" && <p role="alert" className="error">The request could not be delivered. Everything you wrote is still here, so please try again.</p>}
        </div>
      </form>

      <aside aria-label="Your letter so far" className="lg:sticky lg:top-10">
        <div className="bg-white px-7 py-10 shadow-[0_30px_80px_-46px_rgb(60_44_20/0.55)] sm:px-11 sm:py-12">{letter}</div>
        <dl className="mt-6 grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 px-1 tabular-nums">
          <dt>{chosen && nights ? `${nights} nights in ${chosen.slug === "the-residence" ? "The Residence" : `a ${chosen.name}`}` : "Estimate"}</dt>
          <dd className="text-[1.45rem] leading-none">{total ? `$${total.toLocaleString("en-US")}` : "..."}</dd>
          <dd className="col-span-2 text-[1rem] text-[#7a6a52]">Example rates, before taxes.</dd>
        </dl>
      </aside>
    </div>
  );
}
