import { cn } from "@/lib/utils";
import { Words } from "@/components/animations/words";

/** Inner-page opening. `visual` sits on the right and may hang below the edge. */
export function PageHero({ title, text, actions, visual, tone = "blue", crumb }: { title: string; text: string; actions?: React.ReactNode; visual?: React.ReactNode; tone?: "blue" | "green"; crumb?: React.ReactNode }) {
  return (
    <section data-theme="dark" className={cn("relative isolate overflow-hidden rounded-b-[2rem] text-white md:rounded-b-[3rem]", tone === "green"
      ? "bg-[radial-gradient(50rem_34rem_at_82%_70%,rgb(70_160_60/0.42),transparent_70%),linear-gradient(200deg,#0b2a4d,#081321_58%)]"
      : "bg-[radial-gradient(52rem_36rem_at_80%_60%,#17529f_0%,#0d2a50_42%,transparent_72%),linear-gradient(#081321,#081321)]")}>
      <div className={cn("wrap grid items-center gap-x-10 pt-32 pb-16 md:pt-40 md:pb-20", visual && "lg:min-h-[40rem] lg:grid-cols-[1.15fr_1fr] lg:pt-28 lg:pb-14")}>
        <div className="relative z-10">
          {crumb}
          <h1 className="text-[clamp(2.4rem,1.2rem+4.2vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.04em]"><Words text={title} /></h1>
          <p className="rise lede mt-6 max-w-[52ch] text-[#d5e1f2]" style={{ "--delay": "320ms" } as React.CSSProperties}>{text}</p>
          {actions && <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--delay": "420ms" } as React.CSSProperties}>{actions}</div>}
        </div>
        {visual && <div className="relative mx-auto mt-8 w-full max-w-[22rem] lg:mt-0 lg:max-w-[34rem]">{visual}</div>}
      </div>
    </section>
  );
}
