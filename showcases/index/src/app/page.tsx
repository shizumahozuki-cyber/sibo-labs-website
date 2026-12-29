import { Cards } from "@/components/cards";
import { Doors } from "@/components/doors";
import { Finder } from "@/components/finder";
import { contact } from "@/components/shell";

export default function Index() {
  return (
    <>
      <section className="wrap pt-[clamp(20px,4vh,56px)]"><h1 className="rise text-[clamp(2.7rem,7.9vw,8.6rem)] leading-[0.94] font-extrabold tracking-[-0.055em]"><span className="block">Six directions.</span> <span className="block">Infinite possibilities.</span></h1><p className="rise mt-[clamp(16px,2.6vh,28px)] mb-[clamp(24px,4vh,44px)] max-w-[66ch] text-[clamp(1.1rem,1.3vw,1.3rem)] leading-relaxed text-haze" style={{ animationDelay: "120ms" }}>Explore six different approaches to digital design, each demonstrating how we transform ideas into distinctive online experiences.</p><Doors /></section>
      <Cards />
      <Finder />
      <section className="wrap grid items-end gap-x-12 gap-y-8 py-[clamp(90px,12vw,190px)] lg:grid-cols-[1.5fr_1fr]"><h2 className="text-[clamp(2.6rem,6.4vw,6.8rem)] leading-[0.95] font-extrabold tracking-[-0.05em]">Yours would be the seventh</h2><div><p className="max-w-[42ch] text-lg text-haze">None of these was picked from a theme list. We start from what your business is like in person and draw the site from there.</p>{contact ? <a href={contact} className="btn mt-7">Start a project</a> : <a href="#six" className="btn mt-7">Look at the six again</a>}</div></section>
    </>
  );
}
