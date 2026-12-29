import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";

export function Closing({ title = "Put your name on one", text = "Tell us which car and when you would like to drive it. A person answers." }: { title?: string; text?: string }) {
  return (
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-black" aria-label={title}>
      <Photo photo={photos.tunnel} alt="Vantor ONE at speed in a tunnel of light" sizes="(max-width: 767px) 180vw, 100vw" className="slow-zoom absolute inset-0 size-full object-cover object-[57%_50%] md:object-[70%_50%]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#000,transparent_26%,transparent_44%,rgb(0_0_0/.86))]" />
      <div className="wrap relative pb-[clamp(48px,9vh,110px)]"><h2 className="t-page max-w-[11ch]">{title}</h2><p className="t-lead mt-6 max-w-[36ch]">{text}</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/contact/" className="btn">Reserve yours</Link><Link href="/vehicles/" className="btn btn-line">Compare the three</Link></div></div>
    </section>
  );
}
