import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { go, toHash } from "./route";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean; scroll?: boolean; replace?: boolean };

/** Stands in for next/link: same markup, but pages live behind the hash so the site runs from any folder. */
export default function Link({ href, prefetch: _p, scroll: _s, replace: _r, onClick, ...rest }: Props) {
  void _p; void _s; void _r;
  if (/^[a-z]+:|^#|^\.\.?\//i.test(href)) return <a href={href} onClick={onClick} {...rest} />;
  const click = (e: MouseEvent<HTMLAnchorElement>) => { onClick?.(e); if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); go(href); };
  return <a href={toHash(href)} onClick={click} {...rest} />;
}
