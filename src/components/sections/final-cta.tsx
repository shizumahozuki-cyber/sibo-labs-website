import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";

export function FinalCta({ title = "Your next stage of growth starts here.", text = "Have an idea, a business challenge or a system you want to build? Let's make it happen.", primary = { label: "Start a Project", href: "/contact" }, secondary = { label: "Contact Sibo Labs", href: "/contact#details" } }: { title?: string; text?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="bg-white px-3 pb-3 md:px-5 md:pb-5">
      <div data-theme="dark" className="slab bg-[linear-gradient(180deg,#081321_0%,#0b2347_62%,#123a78_100%)] text-white">
        <Image src="/images/city.webp" alt="" width={2200} height={1000} sizes="(width < 48rem) 170vw, 100vw" className="absolute right-0 bottom-0 -z-10 w-[165%] max-w-none md:w-[104%] lg:w-[88%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#081321_20%,rgb(8_19_33/0.6)_52%,transparent_78%)] lg:bg-[linear-gradient(90deg,#081321_22%,rgb(8_19_33/0.78)_44%,transparent_74%)]" />
        <div className="wrap relative grid min-h-[44rem] content-start pt-20 pb-72 md:min-h-[38rem] md:pt-28 lg:content-center lg:py-28">
          <h2 data-reveal className="display-2 max-w-[13ch] lg:text-[4.25rem]">{title}</h2>
          <p data-reveal className="lede mt-6 max-w-[42ch] text-[#d5e1f2]">{text}</p>
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} arrow>{primary.label}</ButtonLink>
            <ButtonLink href={secondary.href} variant="ghost-dark">{secondary.label}</ButtonLink>
          </div>
        </div>
        <Image src="/mascot/peek.webp" alt="" width={900} height={900} sizes="260px" className="absolute right-[6%] -bottom-[4.5rem] w-44 rotate-[-4deg] md:right-[8%] md:-bottom-24 md:w-60" />
      </div>
    </section>
  );
}
