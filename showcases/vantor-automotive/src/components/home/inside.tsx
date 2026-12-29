import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { ChargeTool } from "../tools/charge";

/** Technology on the home page: battery, performance, intelligent systems, cabin and body. */
export function Inside() {
  return (
    <section className="relative z-10 bg-black" aria-labelledby="inside">
      <div className="wrap pt-[clamp(90px,14vw,220px)]"><h2 id="inside" className="t-page max-w-[13ch]">What makes the quiet possible</h2></div>
      <div className="wrap mt-[clamp(60px,9vw,140px)]"><div className="mb-10 grid gap-4 md:grid-cols-2"><h3 className="t-big">Sixteen minutes is a coffee</h3><p className="t-lead max-w-[42ch] md:pt-3">The pack charges at 340 kW for its first half and slows down gently after that. Move the two handles to plan a stop.</p></div><ChargeTool /></div>
      <div className="mt-[clamp(80px,12vw,190px)] grid md:grid-cols-12">
        <figure className="relative min-h-[64vh] overflow-hidden md:col-span-7"><Photo photo={photos.wheel} alt="Front wheel of the Vantor ONE with a blue brake caliper" sizes="(min-width: 768px) 58vw, 100vw" className="absolute inset-0 size-full object-cover" /></figure>
        <div className="flex flex-col justify-center px-[clamp(20px,4.2vw,72px)] py-14 md:col-span-5"><h3 className="t-big">Grip, worked out</h3><p className="t-lead mt-5">Every motor listens to its own wheel a thousand times a second. On our performance page you can hold the button and feel what that does on dry, wet and snowy ground.</p><p className="mt-6"><Link href="/performance/" className="link">Launch it yourself</Link></p></div>
      </div>
      <div className="grid md:grid-cols-12">
        <div className="order-2 flex flex-col justify-center px-[clamp(20px,4.2vw,72px)] py-14 md:order-1 md:col-span-5"><h3 className="t-big">It watches, you decide</h3><p className="t-lead mt-5">Nine sensors look around the car at all times. They warn, they brake if they must, and they never drive for you without being asked.</p><p className="mt-6"><Link href="/technology/" className="link">Try the sensors</Link></p></div>
        <figure className="relative order-1 min-h-[64vh] overflow-hidden md:order-2 md:col-span-7"><Photo photo={photos.cabin} alt="Central driving position with a slim display and light along the doors" sizes="(min-width: 768px) 58vw, 100vw" className="absolute inset-0 size-full object-cover" /></figure>
      </div>
      <div className="relative mt-[clamp(80px,12vw,190px)]"><Photo photo={photos.rear} alt="Rear of the Vantor ONE, one line of red light from side to side" className="aspect-[16/11] w-full object-cover object-[50%_70%] md:aspect-[2.3/1]" /><div className="wrap mt-8 grid gap-4 md:grid-cols-2"><h3 className="t-big max-w-[14ch]">A body with nothing to hide</h3><div><p className="t-lead max-w-[42ch] md:pt-3">No fake vents, no badges, no chrome. Air goes in where it cools something and leaves where it helps.</p><p className="mt-5"><Link href="/design/" className="link">Walk through the design</Link></p></div></div></div>
    </section>
  );
}
