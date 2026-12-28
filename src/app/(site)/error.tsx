"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section data-theme="dark" className="night grid min-h-dvh items-center text-white"><div className="wrap"><h1 className="display-2 font-extrabold">Something went wrong.</h1><p className="lede mt-5 text-[#d5e1f2]">The page could not load. Trying again usually fixes it.</p><button type="button" onClick={reset} className="btn btn-primary mt-9">Try again</button></div></section>
  );
}
