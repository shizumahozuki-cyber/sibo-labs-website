import type { Metadata, Viewport } from "next";
import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource/knewave/latin-400.css";
import "@fontsource-variable/familjen-grotesk/index.css";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: { default: "Playform Studio | Ideas in motion", template: "%s | Playform Studio" },
  description: "A creative studio for bold brands, odd ideas and things people remember. Demonstration website by Sibo Labs.",
  // A fictional business: keep it out of search results. The showcase index is listed instead.
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#0c0a12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
