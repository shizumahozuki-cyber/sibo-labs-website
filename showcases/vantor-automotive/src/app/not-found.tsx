import Link from "next/link";

export default function NotFound() {
  return <div className="wrap flex min-h-[86svh] flex-col justify-center"><h1 className="t-page max-w-[12ch]">This road ends here</h1><p className="t-lead mt-6">The page has moved or never existed.</p><p className="mt-8"><Link href="/" className="btn">Turn around</Link></p></div>;
}
