import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree/index.css";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: { default: "Novacare Dental | Healthy smiles, brighter lives", template: "%s | Novacare Dental" },
  description: "Modern dental care for the whole family. Demonstration website by Sibo Labs.",
  // A fictional business: keep it out of search results. The showcase index is listed instead.
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
