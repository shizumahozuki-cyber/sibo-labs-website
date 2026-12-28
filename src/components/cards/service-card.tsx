import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { BrandObject } from "@/components/ui/brand-object";
import { Tilt } from "@/components/animations/tilt";
import { cn } from "@/lib/utils";

const tints: Record<Service["slug"], string> = {
  websites: "bg-[#dfecff]", software: "bg-[#e6f8df]", ai: "bg-[#e3e9fb]",
  automation: "bg-[#e6f8df]", systems: "bg-[#dfecff]", operations: "bg-[#e7edf5]",
};

export function ServiceCard({ service, wide, delay = 0 }: { service: Service; wide?: boolean; delay?: number }) {
  return (
    <li data-reveal style={{ "--delay": `${delay}ms` } as React.CSSProperties} className={cn("group", wide && "md:col-span-2")}>
      <Tilt max={wide ? 3 : 5} glow="rgb(255 255 255 / 0.65)" className={cn("h-full overflow-hidden rounded-card transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]", tints[service.slug])}>
        <Link href={`/solutions/${service.slug}`} className={cn("relative z-10 flex h-full flex-col p-7", wide && "md:flex-row md:items-center md:gap-4 md:p-9")}>
          <span className={cn("-mt-3 block transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04]", wide ? "md:order-2 md:mt-0 md:w-[46%] md:shrink-0" : "")}>
            <BrandObject name={service.object} morph size={wide ? 340 : 240} className={cn("h-44 w-44 object-contain", wide && "md:h-auto md:w-full")} />
          </span>
          <span className="flex flex-1 flex-col">
            <h3 className={cn("font-extrabold", wide ? "display-3" : "text-[1.375rem]")}>{service.name}</h3>
            <span className="mt-2.5 text-[#42526b]">{service.line}</span>
            <span className="mt-4 text-[0.9375rem] leading-snug font-semibold text-ink">{service.offerings.slice(0, 3).map((o) => o.name).join(", ")}</span>
            <span className="mt-auto flex items-center gap-2 pt-6 font-bold text-link">Learn more<span className="sr-only"> about {service.name}</span><ArrowRight className="arrow transition-transform duration-200 ease-out" size={18} aria-hidden /></span>
          </span>
        </Link>
      </Tilt>
    </li>
  );
}
