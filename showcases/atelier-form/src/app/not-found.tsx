import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 md:py-48">
      <h1 className="t-page max-w-[12ch]">This room was never built.</h1>
      <p className="mt-6 text-stone">The page you asked for does not exist.</p>
      <Link href="/projects/" className="btn mt-9">See what we did build</Link>
    </div>
  );
}
