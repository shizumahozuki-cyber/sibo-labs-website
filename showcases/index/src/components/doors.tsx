import { Photo } from "@showcases/shared/photo";
import { photos, type PhotoName } from "@/data/photos";
import { full, href } from "./parts";

/** Six slices of the six real home pages. */
export function Doors() {
  return (
    <nav aria-label="Open a showcase" className="doors flex h-[clamp(330px,50vh,600px)] gap-1.5 max-[900px]:h-auto max-[900px]:flex-wrap">
      {full.map((c, i) => (
        <a key={c.slug} href={href(c.slug)} className="door unfold group relative block overflow-hidden rounded-[6px] first:rounded-l-[34px] last:rounded-r-[34px] max-[900px]:h-[34vw] max-[900px]:rounded-[6px]! max-[900px]:first:rounded-tl-[26px]! max-[900px]:last:rounded-br-[26px]!" style={{ animationDelay: `${i * 90}ms`, background: c.ground }}>
          <Photo photo={photos[`${c.slug}-desk` as PhotoName]} alt="" priority={i < 3} sizes="(min-width: 900px) 52vw, 50vw" className="absolute inset-0 size-full object-cover" style={{ objectPosition: { "atelier-form": "82% 50%", nexora: "74% 40%", "maison-solene": "70% 50%", "playform-studio": "80% 40%", "novacare-dental": "88% 50%", "vantor-automotive": "72% 50%" }[c.slug] }} />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_56%,rgb(4_8_16/.82))]" />
          <span className="absolute inset-x-0 bottom-0 flex items-end p-4 text-white md:p-5"><span className="block"><span className="block text-[clamp(1.05rem,1.55vw,1.6rem)] leading-[1.05]" style={{ fontFamily: c.font, fontStretch: c.slug === "vantor-automotive" ? "125%" : undefined, fontWeight: c.slug === "vantor-automotive" ? 350 : undefined }}>{c.name}</span><span className="mt-1.5 block text-[0.95rem] leading-tight text-white/80">{c.collection}</span></span></span>
        </a>
      ))}
    </nav>
  );
}
