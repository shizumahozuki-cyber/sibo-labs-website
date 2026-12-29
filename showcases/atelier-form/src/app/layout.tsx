import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: { default: "Atelier Form | Architecture and interiors", template: "%s | Atelier Form" },
  description: "A studio for contemporary houses, interiors and small public buildings. Demonstration website by Sibo Labs.",
  // A fictional business: keep it out of search results. The showcase index is listed instead.
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
