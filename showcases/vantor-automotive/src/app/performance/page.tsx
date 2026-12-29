import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { LapTool } from "@/components/tools/lap";
import { LaunchTool } from "@/components/tools/launch";

export const metadata: Metadata = { title: "Performance", description: "Hold to launch a Vantor on dry, wet or snowy ground, then watch three cars share one lap." };

export default function Performance() {
  return (
    <>
      <header className="wrap pt-40 pb-14 md:pt-52 md:pb-20"><h1 className="t-page max-w-[11ch]">Hold the button. Mean it.</h1><p className="t-lead mt-7 max-w-[46ch]">These are not recordings. Each run is calculated here from grip, power, weight and drag, so change the ground and the car changes with it.</p></header>
      <section className="wrap" aria-label="Launch simulator"><LaunchTool /></section>
      <section className="wrap py-[clamp(90px,13vw,220px)]" aria-labelledby="lap"><div className="mb-12 grid gap-4 md:grid-cols-2"><h2 id="lap" className="t-big">One lap, three cars</h2><p className="t-lead max-w-[44ch] md:pt-2">Red is where the car waits for grip. Blue is where the motors wait for nothing. Choose a car to see where it wins its time.</p></div><LapTool /></section>
      <Closing title="Feel it for real" text="We run open days on the test loop every spring. Tell us and we will keep a helmet for you." />
    </>
  );
}
