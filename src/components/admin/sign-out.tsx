"use client";
import { getUser, logout } from "@netlify/identity";
import { LogOut } from "lucide-react";
import { openPage } from "@/lib/open-page";
import { useEffect, useState } from "react";

/** Also keeps the session alive while the dashboard is open: getUser() starts the automatic renewal. */
export function SignOut() {
  const [pending, setPending] = useState(false);
  useEffect(() => { getUser().catch(() => {}); }, []);
  const leave = async () => {
    setPending(true);
    await logout().catch(() => {});
    openPage("/admin/login");
  };
  return <button type="button" onClick={leave} disabled={pending} className="flex min-h-11 items-center gap-2 rounded-xl px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap text-haze transition-colors hover:text-white"><LogOut size={17} aria-hidden />{pending ? "Signing out…" : "Sign out"}</button>;
}
