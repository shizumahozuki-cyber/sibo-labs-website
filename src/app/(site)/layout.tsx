import type { Metadata } from "next";
import { getSiteDetails } from "@/lib/site/details";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Footer } from "@/components/footer/footer";

/** The Google code from the dashboard. Google looks for it on the home page. */
export async function generateMetadata(): Promise<Metadata> {
  const { google } = await getSiteDetails();
  return google ? { verification: { google } } : {};
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome footer={<Footer />}>{children}</SiteChrome>;
}
