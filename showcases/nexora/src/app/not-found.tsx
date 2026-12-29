import Link from "next/link";

export default function NotFound() {
  return <div className="wrap pt-52 pb-40"><h1 className="h-page max-w-[12ch]">No route to this page</h1><p className="lead mt-6">It moved, or it never existed.</p><Link href="/" className="btn mt-9">Go home</Link></div>;
}
