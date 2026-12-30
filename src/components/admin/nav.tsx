"use client";
import { Building2, FolderKanban, Handshake, Inbox, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/app/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/app/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/app/admin/clients", label: "Clients", icon: Building2 },
  { href: "/app/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/app/admin/partners", label: "Partners", icon: Handshake },
  { href: "/app/admin/website", label: "Website details", icon: Settings },
];

/** Pages are not loaded in advance: each one asks the database, and that uses up the allowance of the Netlify plan. */
export function AdminNav({ fresh }: { /** Number of new inquiries. */ fresh: number }) {
  const path = usePathname(), list = useRef<HTMLUListElement>(null);
  // On a phone the menu is one scrolling row: bring the current section into view.
  useEffect(() => {
    const ul = list.current, on = ul?.querySelector<HTMLElement>('[aria-current="page"]');
    if (ul && on) ul.scrollLeft = on.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft - 16;
  }, [path]);
  return (
    <nav aria-label="Dashboard">
      <ul ref={list} className="no-scrollbar flex gap-1 overflow-x-auto lg:grid">
        {items.map(({ href, label, icon: Icon }) => {
          const on = href === "/app/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="shrink-0">
              <Link prefetch={false} href={href} aria-current={on ? "page" : undefined} className={cn("flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-150", on ? "bg-white/12 text-white" : "text-haze hover:bg-white/7 hover:text-white")}>
                <Icon size={18} aria-hidden className={cn(on && "text-growth")} />{label}
                {href.endsWith("/inquiries") && fresh > 0 && <span className="ml-auto rounded-full bg-growth px-2 py-0.5 text-xs font-extrabold text-navy tabular-nums">{fresh}<span className="sr-only"> new</span></span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
