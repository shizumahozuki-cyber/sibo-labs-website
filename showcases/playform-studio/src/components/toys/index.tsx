import { MothToy } from "./moth";
import { OddToy } from "./odd";
import { PopToy } from "./pop";
import { RadioToy } from "./radio";
import { TangleToy } from "./tangle";
import { WeatherToy } from "./weather";

export function Toy({ slug }: { slug: string }) {
  switch (slug) {
    case "sunday-radio": return <RadioToy />;
    case "kiosko": return <PopToy />;
    case "bad-weather": return <WeatherToy />;
    case "moth": return <MothToy />;
    case "odd-jobs": return <OddToy />;
    case "tangle": return <TangleToy />;
    default: return null;
  }
}
