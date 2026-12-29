import { Photo } from "@showcases/shared/photo";
import { photos, type PhotoName } from "@/data/photos";
import { Film } from "./film";
import { Arrow, get, href } from "./parts";

const shot = (n: string) => photos[n as PhotoName];

function Atelier() {
  const c = get("atelier-form");
  return (
    <a href={href(c.slug)} className="site relative block overflow-hidden bg-[#f3efe7] text-[#23211e] lg:col-span-7" style={{ fontFamily: c.font }}>
      <div className="grid h-full gap-10 p-[clamp(24px,3.4vw,56px)] pr-0 md:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col justify-between gap-10 pr-6"><h3 className="text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[0.98] font-normal tracking-[-0.035em]">{c.name}</h3><div className="text-[1.16rem] leading-snug"><p className="italic">{c.collection} collection</p><p className="mt-4">{c.concept}. {c.text}</p><span className="open mt-6 border-b border-current">Open the site<Arrow className="stroke-[1.2]" /></span></div></div>
        <div className="peek aspect-[4/3.5] min-h-[300px] self-end overflow-hidden border border-r-0 border-[#23211e]/25 bg-white p-2.5 pr-0 md:aspect-auto md:h-[clamp(400px,38vw,600px)]"><Photo photo={shot("atelier-form-long")} alt="Atelier Form home page with a concrete house and large serif headline" sizes="(min-width: 1024px) 34vw, 90vw" /></div>
      </div>
    </a>
  );
}

function Nexora() {
  const c = get("nexora");
  return (
    <a href={href(c.slug)} className="site relative flex flex-col overflow-hidden rounded-[26px] bg-[#04060f] text-[#eaf1ff] ring-1 ring-[#2f6bff]/45 lg:col-span-5" style={{ fontFamily: c.font }}>
      <div className="peek relative aspect-[16/10] overflow-hidden"><Photo photo={shot("nexora-long")} alt="Nexora home page with a glowing cube built from smaller cubes" sizes="(min-width: 1024px) 42vw, 96vw" /><span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#04060f]" /></div>
      <div className="flex grow flex-col justify-between gap-7 p-[clamp(22px,2.4vw,38px)] pt-3"><div><h3 className="text-[clamp(2.6rem,4.6vw,4.8rem)] font-semibold">{c.name}</h3><p className="mt-3 text-[#9fb2e6]">{c.collection} collection</p><p className="mt-4 max-w-[38ch] text-[1.12rem] leading-snug">{c.concept}. {c.text}</p></div><span className="open self-start rounded-xl bg-[#4fe3ff] px-6 font-semibold text-[#04060f]">Open the site<Arrow /></span></div>
    </a>
  );
}

function Solene() {
  const c = get("maison-solene");
  return (
    <a href={href(c.slug)} className="site group relative flex flex-col items-center overflow-hidden bg-[#0d0b09] px-6 pt-[clamp(34px,4vw,64px)] pb-[clamp(28px,3vw,48px)] text-center text-[#f4e9d4] lg:col-span-5">
      <span className="absolute inset-3 border border-[#c79f5c]/35" aria-hidden="true" />
      <div className="relative aspect-[4/5] w-[74%] max-w-[400px] overflow-hidden rounded-t-full border border-[#c79f5c]/60"><Photo photo={photos["solene-dusk"]} alt="Maison Soléne resort at dusk, pool and palms by the sea" sizes="(min-width: 1024px) 28vw, 70vw" className="absolute inset-0 size-full object-cover object-[62%_50%]" /><Photo photo={photos["solene-dawn"]} alt="" sizes="(min-width: 1024px) 28vw, 70vw" className="absolute inset-0 size-full object-cover object-[62%_50%] opacity-0 transition-opacity duration-[1600ms] group-hover:opacity-100" /></div>
      <h3 className="relative mt-8 text-[clamp(2.7rem,4.7vw,5rem)] font-normal tracking-[-0.02em]" style={{ fontFamily: c.font }}>{c.name}</h3>
      <p className="relative mt-3 text-[#c79f5c]" style={{ fontFamily: "var(--font-atelier)" }}>{c.collection} collection</p><p className="relative mt-4 max-w-[36ch] text-[1.14rem] leading-snug" style={{ fontFamily: "var(--font-atelier)" }}>{c.concept}. {c.text}</p>
      <span className="open relative mt-7 rounded-full border border-[#c79f5c] px-7 text-[#e9d5ad] transition-colors group-hover:bg-[#e9d5ad] group-hover:text-[#0d0b09]" style={{ fontFamily: "var(--font-atelier)" }}>Open the site<Arrow className="stroke-[1.3]" /></span>
    </a>
  );
}

function Playform() {
  const c = get("playform-studio");
  return (
    <a href={href(c.slug)} className="site group relative block min-h-[620px] overflow-hidden rounded-[44px] bg-[#b9ff2c] text-[#0c0a12] lg:col-span-7">
      <svg viewBox="0 0 600 600" className="absolute -right-[14%] -bottom-[24%] w-[58%] transition-transform duration-1000 group-hover:rotate-[24deg] max-md:-top-[14%] max-md:-right-[34%] max-md:bottom-auto max-md:w-[118%] xl:-right-[19%] xl:-bottom-[30%] xl:w-[70%]" aria-hidden="true"><path fill="#6d2bff" d="M302 62c96-24 214 26 240 128 24 92-46 142-42 214 5 86-66 152-160 148-86-4-112-74-190-96C62 432 18 356 52 268c30-80 108-74 154-118 34-32 42-74 96-88Z" /></svg>
      <div className="peek absolute top-[clamp(24px,3vw,46px)] right-[clamp(16px,3vw,46px)] h-[46%] w-[56%] rotate-[5deg] overflow-hidden rounded-[18px] border-[6px] border-[#0c0a12] bg-[#0c0a12] transition-transform duration-500 group-hover:rotate-0 max-md:h-[36%] max-md:w-[84%]"><Photo photo={shot("playform-studio-long")} alt="Playform Studio home page with a plaster bust wearing violet glasses" sizes="(min-width: 1024px) 34vw, 80vw" /></div>
      <Photo photo={photos.bust} alt="" sizes="(min-width: 1024px) 30vw, 60vw" className="absolute right-[2%] -bottom-[17%] w-[44%] transition-transform duration-500 [transition-timing-function:cubic-bezier(.34,1.45,.5,1)] group-hover:-translate-y-6 group-hover:-rotate-6 max-md:hidden" />
      <div className="absolute bottom-0 left-0 max-w-[62%] p-[clamp(24px,3vw,46px)] max-md:max-w-[90%]"><h3 className="text-[clamp(2.7rem,5vw,5.4rem)] leading-[0.88] font-normal tracking-[-0.05em]" style={{ fontFamily: c.font }}>{c.name}</h3><p className="mt-4 text-[1.12rem] font-bold">{c.collection} collection</p><p className="mt-2 max-w-[29ch] text-[1.12rem] leading-snug font-semibold">{c.concept}. {c.text}</p><span className="open mt-5 rounded-full bg-[#0c0a12] px-7 font-bold text-white">Open the site<Arrow /></span></div>
    </a>
  );
}

function Novacare() {
  const c = get("novacare-dental");
  return (
    <a href={href(c.slug)} className="site relative grid overflow-hidden rounded-[30px] bg-[#eaf2fd] text-[#12294f] md:grid-cols-[1fr_1.45fr] lg:col-span-12" style={{ fontFamily: c.font }}>
      <div className="flex flex-col justify-center gap-6 p-[clamp(24px,3.6vw,60px)]"><h3 className="text-[clamp(2.4rem,4.2vw,4.4rem)] font-semibold">{c.name}</h3><div><p className="font-semibold text-[#1a5fb8]">{c.collection} collection</p><p className="mt-3 max-w-[38ch] text-[1.16rem] leading-relaxed">{c.concept}. {c.text}</p></div><span className="open self-start rounded-full bg-[#1a62c0] px-7 font-semibold text-white">Open the site<Arrow /></span></div>
      <div className="relative min-h-[340px] md:min-h-[500px]"><div className="peek absolute inset-y-[9%] left-[4%] right-[-3%] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_70px_-30px_rgb(18_41_79/.5)]"><Photo photo={shot("novacare-dental-long")} alt="Novacare Dental home page with a treatment room and booking card" sizes="(min-width: 768px) 56vw, 94vw" /></div><div className="absolute bottom-[5%] left-[-1%] w-[clamp(110px,12vw,190px)] overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_24px_50px_-18px_rgb(18_41_79/.6)] max-md:left-[2%]"><Photo photo={shot("novacare-dental-phone")} alt="The same page on a phone" sizes="190px" className="w-full" /></div></div>
    </a>
  );
}

function Vantor() {
  const c = get("vantor-automotive");
  return (
    <div className="relative overflow-hidden bg-black"><Film />
    <a href={href(c.slug)} className="site group relative z-10 flex min-h-[min(100svh,980px)] items-end text-[#f3f5f7] max-md:min-h-[88svh]" style={{ fontFamily: c.font }}>
      <span className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-navy),transparent_16%,transparent_48%,rgb(0_0_0/.82))]" />
      <div className="wrap relative grid items-end gap-x-12 gap-y-6 pb-[clamp(32px,6vh,84px)] lg:grid-cols-[1.4fr_1fr]"><div><p className="text-[1.1rem] text-[#a5d8ff]">{c.collection} collection</p><h3 className="mt-3 text-[clamp(3rem,8.6vw,10.4rem)] leading-[0.92] font-light tracking-[-0.055em] [font-stretch:125%]">Vantor<br />Automotive</h3></div><div className="lg:pb-4"><p className="max-w-[40ch] text-[clamp(1.15rem,1.4vw,1.4rem)] leading-snug">{c.concept}. {c.text}</p><span className="open mt-6 rounded-[3px] bg-[#ccd2d9] px-7 font-medium text-black transition-colors group-hover:bg-white">Start the film<Arrow /></span></div></div>
    </a></div>
  );
}

/** Six cards, each laid out in the manner of the site it opens. */
export function Cards() {
  return (
    <section id="six" aria-labelledby="six-title">
      <div className="wrap pt-[clamp(80px,10vw,150px)]"><h2 id="six-title" className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.6rem)]">Each one plays by its own rules</h2><p className="mt-5 max-w-[56ch] text-lg text-haze">Every showcase is a working website with its own pages, forms and phone version. Hover a card to scroll through the page, or open it and try it.</p>
        <div className="mt-[clamp(36px,4.5vw,72px)] grid gap-[clamp(14px,1.6vw,26px)] lg:grid-cols-12"><Atelier /><Nexora /><Solene /><Playform /><Novacare /></div>
      </div>
      <div className="mt-[clamp(14px,3vw,48px)]"><Vantor /></div>
    </section>
  );
}
