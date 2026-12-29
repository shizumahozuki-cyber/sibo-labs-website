import type { Metadata } from "next";
import { ProjectIndex } from "@/components/project-index";

export const metadata: Metadata = { title: "Projects", description: "Houses, interiors and small public buildings by Atelier Form." };

export default function Projects() {
  return (
    <>
      <div className="wrap grid12 items-end gap-y-6 pt-16 md:pt-28">
        <h1 className="t-page col-span-12 md:col-span-7">Projects</h1>
        <p className="col-span-12 max-w-[42ch] text-stone md:col-span-5 md:pb-3">Houses, interiors and small public buildings. Point at a photograph to see the drawing it came from.</p>
      </div>
      <ProjectIndex />
    </>
  );
}
