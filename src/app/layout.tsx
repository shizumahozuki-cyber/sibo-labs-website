import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";

const manrope = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};
export const viewport: Viewport = { themeColor: "#081321", width: "device-width", initialScale: 1 };

// Marks the page as scripted before first paint. If the app never starts, content is shown anyway.
const boot = `document.documentElement.classList.add("js");setTimeout(function(){window.__reveal||document.documentElement.classList.remove("js")},4000)`;
const org = { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, slogan: site.tagline, description: site.description };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* First in the body, not in the head: hosts may inject text into the head, which breaks hydration there. */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
