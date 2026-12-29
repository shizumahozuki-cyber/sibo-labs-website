import Link from "next/link";
import { Pit } from "@/components/pit";

export default function NotFound() {
  return <section className="relative overflow-hidden bg-orange text-ink"><div className="wrap pointer-events-none relative z-10 pt-40 md:pt-48"><h1 className="mega">We dropped that page</h1><p className="mt-6 text-2xl font-bold">It is probably in here somewhere.</p><Link href="/" className="btn btn-ink pointer-events-auto mt-7">Back to the start</Link></div><Pit letters="404" className="-mt-20 block h-[460px] w-full" /></section>;
}
