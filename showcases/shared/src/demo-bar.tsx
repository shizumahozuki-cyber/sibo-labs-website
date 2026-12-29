import { indexHref, showcases, siteHref } from "./sites";

/** Slim strip above each showcase: says it is a demonstration and leads back to the collection. */
export function DemoBar({ slug }: { slug: string }) {
  const i = showcases.findIndex((s) => s.slug === slug);
  const site = showcases[i];
  const next = showcases[(i + 1) % showcases.length];
  return (
    <div className="demo-bar" role="region" aria-label="Sibo Labs showcase">
      <a href={indexHref()} className="demo-bar-back">
        <svg viewBox="40 40 680 725" aria-hidden="true"><path fill="#4fd940" d="M700 62 450 72C300 85 205 160 175 260 150 345 165 420 230 470c35 27 70 40 115 38 55-8 95-33 120-58l-65-25c-30-10-55-13-80 10-10 5-20 0-18-35 6-60 28-100 73-130l225-30c60-50 95-110 100-178Z" /><path fill="#2f8df5" d="M355 370c10-45 45-65 95-67 150 2 250 97 252 207 0 130-102 235-262 235H95c-20-15-35-45-33-80 13-75 88-120 188-122l95 19c-25 13-45 38-65 78 120 10 270-40 275-140 0-70-95-105-200-130Z" /></svg>
        <span>All six showcases</span>
      </a>
      <p>{site.collection} collection. {site.name} is a fictional brand by Sibo Labs.</p>
      <a href={siteHref(next.slug)} className="demo-bar-next"><span className="demo-bar-word">Next:</span> {next.name}<span aria-hidden="true"> →</span></a>
    </div>
  );
}
