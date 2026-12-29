import type { Metadata } from "next";
import { Talk } from "@/components/talk";
import { WorkWall } from "@/components/work-wall";

export const metadata: Metadata = { title: "Work", description: "Six projects by Playform Studio: a radio station, ice pops, a festival, a lamp, toy tools and hair care." };

export default function Work() {
  return <><header className="wrap pt-40 pb-12 md:pt-52 md:pb-16"><h1 className="mega">Things <span className="brush inline-block -rotate-3 text-[1.12em] tracking-[-0.02em] text-lime">we</span> made</h1></header><WorkWall /><Talk /></>;
}
