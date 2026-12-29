import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { ChargeTool } from "@/components/tools/charge";
import { PowerView } from "@/components/power-view";
import { SensorTool } from "@/components/tools/sensors";

export const metadata: Metadata = { title: "Technology", description: "Battery, motors, charging and sensors of the Vantor ONE, all of them things you can try." };

export default function Technology() {
  return (
    <>
      <PowerView />
      <section className="wrap pt-[clamp(90px,12vw,200px)]" aria-labelledby="charge"><div className="mb-12 grid gap-4 md:grid-cols-2"><h2 id="charge" className="t-big">Stops that stay short</h2><p className="t-lead max-w-[44ch] md:pt-2">Batteries like to be filled quickly when they are empty and gently when they are nearly full. Plan around that and you wait less.</p></div><ChargeTool /></section>
      <section className="wrap py-[clamp(90px,12vw,200px)]" aria-labelledby="sense"><div className="mb-12 grid gap-4 md:grid-cols-2"><h2 id="sense" className="t-big">Move the cyclist</h2><p className="t-lead max-w-[44ch] md:pt-2">Drag them around the car. The sensors that can see them light up, and the door on their side stays shut when they are close.</p></div><SensorTool /></section>
      <Closing />
    </>
  );
}
