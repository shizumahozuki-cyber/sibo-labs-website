"use client";
import { acceptInvite, getSettings, getUser, handleAuthCallback, login, logout, oauthLogin, refreshSession, requestPasswordRecovery, signup, updateUser } from "@netlify/identity";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { openPage } from "@/lib/open-page";
import { useEffect, useId, useRef, useState } from "react";

type View = "loading" | "sign-in" | "forgot" | "sent" | "create" | "created" | "invite" | "confirmed" | "reset" | "denied";
const home = "/app/admin", shortest = 12;
const open = () => openPage(home);

/** The answer's status code. The library keeps it on the original error, not on its own. */
function statusOf(e: unknown): number | undefined {
  if (!(e instanceof Error)) return undefined;
  const { status, cause } = e as Error & { status?: unknown };
  return typeof status === "number" ? status : statusOf(cause);
}

function explain(e: unknown, fallback: string) {
  const status = statusOf(e);
  if (status === 429) return "Too many tries. Wait 15 minutes, then try again.";
  if (status === undefined || status >= 500) return "The sign-in service did not answer. Check your connection and try again.";
  return fallback;
}

/** Signing in, accepting the invitation and resetting the password, all through Netlify Identity. */
export function AdminSignIn() {
  const reason = useSearchParams().get("reason");
  const [view, setView] = useState<View>("loading");
  const [token, setToken] = useState("");
  const [google, setGoogle] = useState(false);
  /** Accounts can be created here: registration is open, and new addresses have to be confirmed by email. */
  const [signups, setSignups] = useState(false);
  /** Netlify Identity has not been enabled for this project yet. */
  const [off, setOff] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const started = useRef(false), title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      getSettings().then((s) => { setGoogle(Boolean(s.providers?.google)); setSignups(!s.disableSignup && !s.autoconfirm); }).catch(async () => {
        const answer = await fetch("/.netlify/identity/settings").catch(() => null);
        if (answer?.status === 404) setOff(true);
      });
      try {
        const callback = await handleAuthCallback();
        // Take the one-time code out of the address bar and the browser history.
        if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
        if (callback?.type === "invite" && callback.token) { setToken(callback.token); return setView("invite"); }
        if (callback?.type === "recovery") return setView("reset");
        // Always choose the password after the address is confirmed, never before: see create below.
        if (callback?.type === "confirmation") return setView("confirmed");
        if (callback) return open();
      } catch (e) {
        window.history.replaceState(null, "", window.location.pathname);
        setError(explain(e, "This link was already used or has expired. Ask for a new one."));
        return setView("sign-in");
      }
      if (reason === "denied") {
        // So that reloading the page tries again instead of repeating the old answer.
        window.history.replaceState(null, "", window.location.pathname);
        return setView("denied");
      }
      // The session cookie lasts an hour. Renew it quietly when the browser still can, but only once.
      const user = await getUser().catch(() => null);
      if (user && reason === "expired" && !(await refreshSession().catch(() => null))) await logout().catch(() => {});
      else if (user) return open();
      setView("sign-in");
    })();
  }, [reason]);
  useEffect(() => { if (view !== "loading" && view !== "sign-in") title.current?.focus(); }, [view]);

  const submit = (work: (data: { email: string; password: string }) => Promise<void>, fallback: string) => async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true); setError("");
    try { await work({ email: String(form.get("email") ?? "").trim(), password: String(form.get("password") ?? "") }); }
    catch (x) { setError(x instanceof Error && x.name === "Rule" ? x.message : explain(x, fallback)); setPending(false); }
  };
  const go = (v: View) => { setError(""); setPending(false); setView(v); };
  const savePassword = async (password: string) => {
    if (view !== "invite") return void (await updateUser({ password }));
    // Accepting an invitation does not set the session cookie that the server needs, signing in does.
    const user = await acceptInvite(token, password);
    if (user.email) await login(user.email, password);
  };
  /**
   * Asks only for the address. The account starts with a random password that nobody knows, and the owner of the
   * inbox chooses the real one after opening the link. Otherwise somebody could sign up with a foreign address and
   * their own password, and wait for the owner to confirm it.
   */
  const create = async (email: string) => {
    const unknown = Array.from(crypto.getRandomValues(new Uint8Array(32)), (n) => n.toString(16).padStart(2, "0")).join("");
    await signup(email, unknown).catch((e) => {
      // Never reveal which address may sign in. The server refuses all others.
      if (![400, 401, 403, 404, 422].includes(statusOf(e) ?? 0)) throw e;
    });
  };
  const strong = (password: string) => { if (password.length < shortest) throw Object.assign(new Error(`Use at least ${shortest} characters. A few random words work well.`), { name: "Rule" }); };
  const heading = (text: string) => <h1 ref={title} tabIndex={-1} className="text-[1.7rem] font-extrabold outline-none">{text}</h1>;
  const problem = <div aria-live="polite">{error && <p className="mt-5 flex gap-2 rounded-xl bg-[#fdeef0] p-3.5 text-[0.9375rem] font-semibold text-danger"><AlertCircle size={19} className="mt-0.5 shrink-0" aria-hidden />{error}</p>}</div>;
  const button = (text: string) => <button type="submit" disabled={pending} className="btn btn-primary w-full">{pending && <LoaderCircle size={18} className="animate-spin" aria-hidden />}{text}</button>;
  const link = "flex min-h-11 items-center font-bold text-link underline-offset-4 hover:underline";

  if (view === "loading") return <p role="status" className="flex items-center gap-2 text-body"><LoaderCircle size={18} className="animate-spin" aria-hidden />Checking your session…</p>;
  if (off) return <>{heading("Sign-in is not switched on yet")}<p className="mt-2 text-body">Open this project in Netlify, go to Identity and choose Enable Identity. Then reload this page.</p></>;
  if (view === "denied") return <>{heading("No access")}<p className="mt-2 text-body">You are signed in, but this account may not open the admin dashboard.</p><button type="button" className="btn btn-navy mt-6 w-full" onClick={async () => { await logout().catch(() => {}); openPage("/admin/login"); }}>Sign out</button></>;
  if (view === "sent") return <>{heading("Check your email")}<p className="mt-2 text-body">If that address has an account, a link to choose a new password is on its way. Look in the spam folder too.</p><button type="button" className={`${link} mt-4`} onClick={() => go("sign-in")}>Back to sign-in</button></>;
  if (view === "forgot") return (
    <>{heading("Reset your password")}<p className="mt-2 text-body">We send a link to your email address.</p>{problem}
      <form className="mt-6 grid gap-5" onSubmit={submit(async ({ email }) => { await requestPasswordRecovery(email).catch((e) => {
        // Never reveal whether an address has an account.
        if (![400, 404, 422].includes(statusOf(e) ?? 0)) throw e;
      }); go("sent"); }, "That did not work. Try again.")}>
        <Input label="Email" name="email" type="email" autoComplete="username" />{button("Send the link")}
      </form><button type="button" className={`${link} mt-3`} onClick={() => go("sign-in")}>Back to sign-in</button></>
  );
  if (view === "created") return <>{heading("Check your email")}<p className="mt-2 text-body">If this address may open the dashboard, a link from Netlify is on its way. Open it on this device, then choose your password. Look in the spam folder too.</p><button type="button" className={`${link} mt-4`} onClick={() => go("sign-in")}>Back to sign-in</button></>;
  if (view === "create") return (
    <>{heading("Create your account")}<p className="mt-2 text-body">Enter your email address. We send a link to confirm that it is yours, and then you choose a password.</p>{problem}
      <form className="mt-6 grid gap-5" onSubmit={submit(async ({ email }) => { await create(email); go("created"); }, "That did not work. Try again.")}>
        <Input label="Email" name="email" type="email" autoComplete="username" />{button("Send the link")}
      </form><button type="button" className={`${link} mt-3`} onClick={() => go("sign-in")}>Back to sign-in</button></>
  );
  if (view === "invite" || view === "confirmed" || view === "reset") return (
    <>{heading(view === "reset" ? "Choose a new password" : "Choose your password")}<p className="mt-2 text-body">Use at least {shortest} characters that you do not use anywhere else.</p>{problem}
      <form className="mt-6 grid gap-5" onSubmit={submit(async ({ password }) => { strong(password); await savePassword(password); open(); }, view === "invite" ? "This invitation was already used or has expired. Ask for a new one." : "The password was not changed. Ask for a new link.")}>
        <Input label="New password" name="password" type="password" autoComplete="new-password" />{button("Save and open the dashboard")}
      </form></>
  );
  return (
    <>{heading("Admin sign-in")}{reason === "expired" && !error && <p className="mt-2 text-body">Please sign in to continue.</p>}{problem}
      <form className="mt-6 grid gap-5" onSubmit={submit(async ({ email, password }) => { await login(email, password); open(); }, "The email or password is not right.")}>
        <Input label="Email" name="email" type="email" autoComplete="username" />
        <Input label="Password" name="password" type="password" autoComplete="current-password" />
        {button("Sign in")}
      </form>
      {google && <button type="button" className="btn btn-ghost-light mt-3 w-full" onClick={() => oauthLogin("google")}>Continue with Google</button>}
      <button type="button" className={`${link} mt-3`} onClick={() => go("forgot")}>Forgot your password?</button>
      {signups && <button type="button" className={link} onClick={() => go("create")}>First time here? Create your account</button>}</>
  );
}

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return <div><label htmlFor={id} className="block font-bold">{label}</label><input id={id} required {...rest} className="field mt-1.5" /></div>;
}
