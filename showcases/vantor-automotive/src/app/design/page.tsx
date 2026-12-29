import type { Metadata } from "next";
import { Photo } from "@showcases/shared/photo";
import { Closing } from "@/components/closing";
import { LightRoom } from "@/components/light-room";
import { paints } from "@/data/cars";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Design", description: "One line, one lamp and five paints. How the shape of the Vantor ONE was judged." };
/** Roof line of the car, measured on the model: metres from the middle, height. */
const roof: [number, number][] = [[2.42, 0.42], [2.34, 0.55], [2.24, 0.64], [2.09, 0.72], [1.9, 0.79], [1.7, 0.81], [1.5, 0.86], [1.25, 0.92], [1, 0.98], [0.76, 1.035], [0.51, 1.086], [0.26, 1.124], [0, 1.146], [-0.23, 1.149], [-0.48, 1.141], [-0.72, 1.125], [-0.97, 1.1], [-1.22, 1.066], [-1.47, 1.024], [-1.66, 0.97], [-1.81, 0.885], [-1.91, 0.733], [-1.94, 0.6]];

export default function Design() {
  const X = (z: number) => 60 + (2.5 - z) * 196, Y = (y: number) => 300 - y * 196; const line = roof.map(([z, y]) => `${X(z).toFixed(1)} ${Y(y).toFixed(1)}`).join("L");
  return (
    <>
      <header className="wrap pt-40 md:pt-52"><h1 className="t-page max-w-[12ch]">First a line, then a car</h1>
        <svg viewBox="0 40 1000 300" className="mt-6 w-full overflow-visible" role="img" aria-label="The roof line of the car as a single drawn stroke, 4.4 metres long and 1.15 metres high"><path pathLength="1" className="stroke-in" d={`M${line}`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><g fill="none" stroke="#3a434c">{[1.485, -1.314].map((z) => <circle key={z} cx={X(z)} cy={Y(0.384)} r={75} />)}<path d={`M20 ${Y(0)}H980`} /></g><g fill="#8b96a3" fontSize="13"><path d={`M${X(2.42)} 326H${X(-1.94)}M${X(2.42)} 320v12M${X(-1.94)} 320v12`} stroke="#5d6874" /><text x={X(0.24)} y="321" textAnchor="middle" className="tick-x [paint-order:stroke]" stroke="#000" strokeWidth="10">4.36 m</text></g></svg>
      </header>
      <section className="pt-[clamp(80px,10vw,160px)]" aria-labelledby="lamp"><div className="wrap mb-6 grid gap-4 md:grid-cols-2"><h2 id="lamp" className="t-big max-w-[12ch]">One lamp in a dark room</h2><p className="t-lead max-w-[46ch] md:pt-2">This is how every panel was judged. If the reflection wobbled, the clay went back. Move the lamp and look for a wobble. We think you will not find one.</p></div><LightRoom /></section>
      <section className="grid md:grid-cols-12" aria-label="Details"><figure className="md:col-span-5"><Photo photo={photos.top} alt="Vantor seen from above, tapering towards the tail" sizes="(min-width: 768px) 42vw, 100vw" className="size-full object-cover" /></figure><div className="flex flex-col justify-end px-[clamp(20px,4.2vw,72px)] py-16 md:col-span-7"><h2 className="t-big max-w-[13ch]">Wide shoulders, narrow waist</h2><p className="t-lead mt-6 max-w-[44ch]">With the driver in the middle, the cabin could taper towards the tail like a drop of water. That is worth 34 kilometres of range, and it is why the car looks the way it does from above.</p></div></section>
      <section className="wrap py-[clamp(90px,12vw,200px)]" aria-labelledby="paints"><h2 id="paints" className="t-big">Five paints</h2><ul className="mt-10 grid gap-px sm:grid-cols-5">{paints.map((p) => <li key={p.id} className="paint relative flex min-h-[300px] flex-col justify-end p-5 md:min-h-[440px]" style={{ "--a": p.base, "--b": p.flake } as React.CSSProperties}><h3 className="text-xl font-normal tracking-normal" style={{ color: ["silver", "salt"].includes(p.id) ? "#0a0c0e" : "#fff" }}>{p.name}</h3><p className="mt-1 leading-snug" style={{ color: ["silver", "salt"].includes(p.id) ? "#1b2026" : "#dfe4e9" }}>{p.note}</p></li>)}</ul></section>
      <Closing />
    </>
  );
}
