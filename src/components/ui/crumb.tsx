import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const Crumb = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} className="mb-5 inline-flex min-h-11 items-center gap-2 font-semibold text-haze transition-colors hover:text-white"><ArrowLeft size={18} aria-hidden />{label}</Link>
);
