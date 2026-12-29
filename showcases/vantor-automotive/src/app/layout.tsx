import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/michroma/latin-400.css";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: { default: "Vantor | Drive the future", template: "%s | Vantor" },
  description: "Next-generation electric performance in a stunning new form. Demonstration website by Sibo Labs.",
  // A fictional business: keep it out of search results. The showcase index is listed instead.
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
