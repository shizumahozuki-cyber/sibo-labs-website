import { cn } from "@/lib/utils";

/** Clearly marked placeholder for information Sibo Labs still needs to supply. */
export function Pending({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-block rounded-lg border border-dashed border-current px-2.5 py-1 text-sm font-medium", className)}>{children}</span>;
}
