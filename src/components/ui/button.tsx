import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "navy";

export function ButtonLink({ href, children, variant = "primary", arrow, small, className, onClick }: { href: string; children: React.ReactNode; variant?: Variant; arrow?: boolean; small?: boolean; className?: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={cn("btn", `btn-${variant}`, small && "btn-sm", className)}>
      {children}
      {arrow && <ArrowRight className="arrow" size={18} aria-hidden />}
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("link-arrow", className)}>
      {children}
      <ArrowRight className="arrow" size={18} aria-hidden />
    </Link>
  );
}
