"use client";
export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return <div role="alert"><h1 className="text-2xl font-extrabold">The dashboard could not load this page.</h1><p className="mt-2 max-w-[52ch] text-body">Your data is safe. The database may be starting up, which takes a few seconds.</p><button type="button" onClick={reset} className="btn btn-navy mt-6">Try again</button></div>;
}
