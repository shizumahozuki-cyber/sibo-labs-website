import Link from "next/link";

export default function NotFound() {
  return <div className="wrap py-32 text-center md:py-52"><h1 className="d-page mx-auto max-w-[12ch] text-champagne">The path ends here</h1><p className="mt-6 text-shade">This page does not exist, but the terrace does.</p><Link href="/" className="btn mt-10">Back to the terrace</Link></div>;
}
