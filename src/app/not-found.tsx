import Image from "next/image";
import { Footer } from "@/components/footer/footer";
import { SiteChrome } from "@/components/layout/site-chrome";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteChrome footer={<Footer />}><section data-theme="dark" className="night grid min-h-dvh items-center pt-28 pb-16 text-white">
      <div className="wrap grid items-center gap-8 md:grid-cols-2">
        <div><h1 className="display-2 font-extrabold">This page isn&apos;t here.</h1><p className="lede mt-5 max-w-[40ch] text-[#d5e1f2]">The link may be old or mistyped. These two are good places to continue.</p><div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/">Go to the homepage</ButtonLink><ButtonLink href="/solutions" variant="ghost-dark">Browse solutions</ButtonLink></div></div>
        <Image src="/mascot/think.webp" alt="" width={900} height={900} sizes="420px" className="mx-auto w-72 md:w-[26rem]" />
      </div>
    </section></SiteChrome>
  );
}
