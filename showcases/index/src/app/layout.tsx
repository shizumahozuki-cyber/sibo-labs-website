import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/newsreader/index.css";
import "@fontsource-variable/funnel-display/index.css";
import "@fontsource/italiana/latin-400.css";
import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { Shell } from "@/components/shell";

const text = "Explore six different approaches to digital design, each demonstrating how we transform ideas into distinctive online experiences.";
const address = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  // Only inside the main site's build, which has the address and the picture.
  ...(address && process.env.SHOWCASES_BASE && {
    metadataBase: new URL(address),
    alternates: { canonical: `${process.env.SHOWCASES_BASE}/` },
    openGraph: { title: "Six directions | Sibo Labs showcases", description: text, url: `${process.env.SHOWCASES_BASE}/`, siteName: "Sibo Labs", type: "website", images: [{ url: `${new URL(address).origin}/images/social-preview.png`, width: 1200, height: 630, alt: "Sibo, the Sibo Labs robot, beside the words Build smarter. Grow beyond." }] },
    twitter: { card: "summary_large_image" },
  }),
  title: { default: "Six directions | Sibo Labs showcases", template: "%s | Sibo Labs showcases" },
  description: text,
};
export const viewport: Viewport = { themeColor: "#081321" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
