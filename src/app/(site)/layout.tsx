import { SiteChrome } from "@/components/layout/site-chrome";
import { Footer } from "@/components/footer/footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome footer={<Footer />}>{children}</SiteChrome>;
}
