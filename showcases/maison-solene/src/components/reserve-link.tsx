"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** Goes to the reservation page with a villa already chosen. */
export function ReserveLink({ villa, children, className }: { villa: string; children: ReactNode; className?: string }) {
  return <Link href="/reservations/" className={className} onClick={() => { try { sessionStorage.setItem("solene-villa", villa); } catch { /* storage can be blocked; the page still works */ } }}>{children}</Link>;
}
