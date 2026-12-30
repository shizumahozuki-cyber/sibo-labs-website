import { getSiteDetails } from "@/lib/site/details";
import { pageMeta } from "@/lib/metadata";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Words } from "@/components/animations/words";
import { Pending } from "@/components/ui/pending";

export const metadata = pageMeta("Contact", "Tell Sibo Labs about your project. Share the problem, the timing and a rough budget.", "/contact");
const next = ["We read your inquiry and check whether we can help.", "We set up a discovery call to understand the details.", "You receive a scope, a price and a plan to decide on."];

export default async function Contact() {
  const { email, phone, address, hours } = await getSiteDetails();
  return (
    <section className="relative isolate bg-mist pb-24 md:pb-32">
      <div data-theme="dark" className="night absolute inset-x-0 top-0 -z-10 h-[34rem] rounded-b-[2rem] md:rounded-b-[3rem] lg:h-[31rem]" />
      <div className="wrap grid gap-12 pt-32 md:pt-40 lg:grid-cols-[1fr_1.45fr] lg:grid-rows-[23rem_1fr] lg:gap-x-16">
          <div className="text-white">
            <h1 className="text-[clamp(2.4rem,1.2rem+3.6vw,4rem)] leading-[1.03] font-extrabold tracking-[-0.04em]"><Words text="Let's build something useful." /></h1>
            <p className="rise lede mt-6 max-w-[42ch] text-[#d5e1f2]">Tell us what is slowing you down or what you want to create. Plain language is perfect.</p>
          </div>
        <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1"><InquiryForm contactEmail={email} /></div>
        <Aside />
      </div>
    </section>
  );

  function Aside() {
    return (
      <div className="grid content-start gap-12">
        <div><h2 className="text-xl font-extrabold">What happens next</h2><ol className="mt-5 grid gap-4">{next.map((n, i) => <li key={n} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-extrabold text-growth">{i + 1}</span><span className="pt-0.5 text-body">{n}</span></li>)}</ol></div>
        <div id="details"><h2 className="text-xl font-extrabold">Contact details</h2>
          <dl className="mt-4 grid gap-3">
            {([["Email", email && <a className="font-bold text-link underline underline-offset-4" href={`mailto:${email}`}>{email}</a>], ["Phone", phone && <a className="font-bold text-link underline underline-offset-4" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>], ["Address", address], ["Hours", hours]] as const).map(([k, v]) => <div key={k} className="flex items-center gap-4"><dt className="w-20 font-bold">{k}</dt><dd className="text-body">{v || <Pending>To be added</Pending>}</dd></div>)}
          </dl></div>
      </div>
    );
  }
}
