import Link from "next/link";
import { Pit } from "./pit";

export function Talk() {
  return (
    <section className="relative overflow-hidden bg-ink pt-24 md:pt-32" aria-labelledby="talk-title">
      <div className="wrap relative z-10 pointer-events-none text-center"><h2 id="talk-title" className="mega">Got something odd?</h2><p className="mx-auto mt-6 max-w-[34ch] text-[clamp(1.2rem,1.7vw,1.6rem)] leading-snug">Send it over. A half idea, a bad sketch or a problem nobody wants to touch.</p><Link href="/contact/" className="btn btn-pink pointer-events-auto mt-8 !min-h-16 !px-9 text-xl">Let&apos;s talk</Link></div>
      <Pit className="-mt-24 block h-[430px] w-full md:-mt-40 md:h-[620px]" />
    </section>
  );
}
