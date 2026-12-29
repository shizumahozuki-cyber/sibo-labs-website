import { indexHref } from "@showcases/shared/sites";

export default function NotFound() {
  return <section className="wrap py-40"><h1 className="text-[clamp(2.6rem,6vw,6rem)]">Nothing behind this door</h1><p className="mt-5 text-lg text-haze">The page has moved or never existed.</p><a href={indexHref()} className="btn mt-8">See the six showcases</a></section>;
}
