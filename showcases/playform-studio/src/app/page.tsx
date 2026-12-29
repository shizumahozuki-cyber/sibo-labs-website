import { Bands } from "@/components/bands";
import { Beliefs } from "@/components/beliefs";
import { Belt } from "@/components/belt";
import { Hero } from "@/components/hero";
import { Table } from "@/components/table";
import { Talk } from "@/components/talk";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-20 h-0"><div className="absolute inset-x-0 -top-9 overflow-x-clip"><Belt tilt={-1.4} bg="#b9ff2c" fg="#0c0a12" items={["Names", "Faces", "Posters", "Lamps", "Ice pops", "Jingles", "Tiny hammers", "Websites"]} /></div></div>
      <Table />
      <Beliefs />
      <section aria-labelledby="do" className="bg-plaster pt-20 text-ink md:pt-28"><div className="wrap pb-16 md:pb-24"><h2 id="do" className="big max-w-[11ch]">What we do all day</h2></div><Bands /></section>
      <Talk />
    </>
  );
}
