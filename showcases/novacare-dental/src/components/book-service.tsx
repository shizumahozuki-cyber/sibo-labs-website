"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { rememberVisit } from "./visit";

export function BookService({ service, children }: { service: string; children: ReactNode }) {
  return <Link href="/appointment/" className="btn" onClick={() => rememberVisit({ service })}>{children}</Link>;
}
