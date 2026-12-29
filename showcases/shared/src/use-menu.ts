"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** State of a phone menu. It closes on a new page and on Escape, holds the page behind it still, and gives the focus back to its button, the one with aria-controls="menu". */
export function useMenu(hold = true) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState(path);
  if (from !== path) { setFrom(path); setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.querySelector<HTMLElement>('[aria-controls="menu"]')?.focus();
    };
    const page = document.documentElement;
    if (hold) page.style.overflow = "hidden";
    addEventListener("keydown", key);
    return () => { page.style.overflow = ""; removeEventListener("keydown", key); };
  }, [open, hold]);

  return { path, open, setOpen };
}
