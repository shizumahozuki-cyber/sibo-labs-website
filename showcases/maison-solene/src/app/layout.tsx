import type { Metadata, Viewport } from "next";
import "@fontsource/italiana/index.css";
import "@fontsource-variable/jost/index.css";
import "@fontsource-variable/cormorant/index.css";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: { default: "Maison Soléne | Private villas on Cap Soléne", template: "%s | Maison Soléne" },
  description: "Twenty-eight private villas and suites on a quiet cape. Demonstration website by Sibo Labs.",
  // A fictional business: keep it out of search results. The showcase index is listed instead.
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#0d0b09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
