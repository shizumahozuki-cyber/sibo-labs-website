import type { ReactNode } from "react";
import { DemoBar } from "@showcases/shared/demo-bar";
import { Footer } from "./footer";
import { Header } from "./header";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[99] focus:bg-champagne focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
      <DemoBar slug="maison-solene" />
      <div className="relative"><Header /><main id="main">{children}</main></div>
      <Footer />
    </>
  );
}
