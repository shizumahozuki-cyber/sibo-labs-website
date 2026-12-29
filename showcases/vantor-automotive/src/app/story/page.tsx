import type { Metadata } from "next";
import { Photo } from "@showcases/shared/photo";
import { Closing } from "@/components/closing";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Story", description: "How a sketch with the seat in the wrong place became a car company." };
const years = [
  ["2016", "The wrong seat", "Two engineers and a sculptor draw a car with the driver in the middle. Everyone they show it to says the seat is in the wrong place."],
  ["2018", "A room with one lamp", "The first full-size clay is finished in a former bus depot. It has no wheels, no doors and one very good line."],
  ["2020", "It moves", "Prototype one drives 400 metres and stops. The battery is fine. Somebody had left the parking brake on."],
  ["2022", "Minus thirty", "Two winters north of the tree line teach the car to start warm, charge cold and stay calm on ice."],
  ["2024", "The loop", "The test loop opens behind the depot. Every car we build does twenty laps before anyone else may drive it."],
  ["2026", "ONE", "The first cars leave. Each is signed inside the door by the four people who put it together."],
];

export default function Story() {
  return (
    <>
      <header className="relative flex min-h-[92svh] items-end overflow-hidden"><Photo photo={photos.hero} alt="The Vantor pavilion at night, with a dark blue car under ribbons of light" priority sizes="(max-width: 767px) 180vw, 100vw" className="absolute inset-0 size-full object-cover object-[70%_50%]" /><div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.55),transparent_36%,#000)]" /><h1 className="t-page wrap relative max-w-[1720px] pb-14"><span className="block max-w-[14ch]">They said the seat was in the wrong place</span></h1></header>
      <section className="wrap grid gap-x-12 gap-y-8 py-[clamp(80px,11vw,180px)] md:grid-cols-12"><p className="t-mid text-white md:col-span-7">A road has a middle. A steering wheel turns around one. Your eyes sit either side of one. We could not think of a good reason why a driver should not have one too.</p><p className="t-lead md:col-span-4 md:col-start-9">Vantor is 212 people in a former bus depot. We make one car, in three versions, and we intend to keep it that way for a while.</p></section>
      <ol className="wrap">{years.map(([y, t, d]) => <li key={y} className="group grid gap-x-12 gap-y-2 border-t border-slate py-8 transition-colors last:border-b hover:bg-coal md:grid-cols-12 md:items-baseline md:py-10"><p className="num text-[clamp(2.6rem,6vw,6.4rem)] leading-none !text-steel transition-colors duration-500 group-hover:!text-white md:col-span-4">{y}</p><h2 className="t-mid md:col-span-3">{t}</h2><p className="max-w-[46ch] md:col-span-5">{d}</p></li>)}</ol>
      <figure className="my-[clamp(80px,11vw,180px)]"><Photo photo={photos.track} alt="Silver track prototype with a rear wing under the pavilion" className="w-full" /></figure>
      <Closing title="Come and see the depot" text="We open the doors on the first Friday of the month. Bring questions, wear flat shoes." />
    </>
  );
}
