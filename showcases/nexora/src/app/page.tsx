import Link from "next/link";
import { Bench } from "@/components/bench";
import { Hero } from "@/components/hero";
import { ProductTabs } from "@/components/product-tabs";
import { Savings } from "@/components/savings";
import { SolutionCard } from "@/components/solution-card";
import { StackStory } from "@/components/stack-story";
import { solutions } from "@/data/content";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section wrap" aria-labelledby="bench">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end"><h2 id="bench" className="h-sec max-w-[13ch]">Give it a job and watch</h2><p className="lead max-w-[46ch]">Three small jobs you can run here. Notice where it stops and asks. That is the part we care about most.</p></div>
        <div className="mt-12"><Bench /></div>
        <p className="mt-4 text-[0.9375rem] text-fog">Runs in your browser with sample data. No AI service is contacted.</p>
      </section>

      <section className="wrap" aria-labelledby="solutions">
        <h2 id="solutions" className="h-sec max-w-[14ch]">Six kinds of work it takes off the pile</h2>
        <ul className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, i) => <li key={s.id} className={i === 0 || i === 5 ? "sm:col-span-2" : ""}><SolutionCard s={s} wide={i === 0 || i === 5} /></li>)}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="products"><h2 id="products" className="h-sec">Three products, one platform</h2><ProductTabs /></section>

      <section className="border-t border-line bg-[linear-gradient(180deg,#060a19,#04060f)]" aria-labelledby="inside">
        <div className="wrap pt-24 md:pt-36"><h2 id="inside" className="h-sec max-w-[13ch]">What happens inside</h2><p className="lead mt-5 max-w-[46ch]">Five floors, each with one responsibility. Work enters at the top and leaves with a paper trail.</p></div>
        <StackStory level={3} />
      </section>

      <section className="bg-electric text-white" aria-labelledby="hours">
        <div className="section wrap"><h2 id="hours" className="h-sec mb-14 max-w-[15ch]">Try it with your own numbers</h2><Savings /></div>
      </section>

      <section className="section wrap text-center"><h2 className="h-page mx-auto max-w-[11ch]">Start with one task you dislike</h2><p className="lead mx-auto mt-6 max-w-[42ch]">Show us how it is done today. In two weeks you will see an agent do it, on your data, with you in charge.</p><Link href="/contact/" className="btn mt-9">Get started</Link></section>
    </>
  );
}
