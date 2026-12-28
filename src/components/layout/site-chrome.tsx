"use client";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { Header } from "@/components/navigation/header";
import { RevealObserver } from "@/components/animations/reveal-observer";
import { Assistant } from "@/components/assistant/assistant";

/** Public header, footer and assistant. The private /app area has its own layout. */
export function SiteChrome({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <Header />
      <ViewTransition key={pathname} enter="page" exit="page" default="none">
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      </ViewTransition>
      {footer}
      <Assistant />
      <RevealObserver />
    </>
  );
}
