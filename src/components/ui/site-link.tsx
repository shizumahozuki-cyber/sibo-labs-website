import Link from "next/link";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** The showcases are separate websites, so links to them need a full page load instead of client navigation. */
export function SiteLink(props: Props) {
  return props.href.startsWith("/showcases") ? <a {...props} /> : <Link {...props} />;
}
