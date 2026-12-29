import Link from "next/link";

export default function NotFound() {
  return <div className="wrap py-28 text-center"><h1 className="h-page">We cannot find that page</h1><p className="lead mx-auto mt-4">It may have moved. The front desk is this way.</p><Link href="/" className="btn mt-8">Go to the home page</Link></div>;
}
