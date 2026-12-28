import type { Metadata } from "next";

/** Private platform area. Kept apart from the public site shell. */
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function AppLayout({ children }: LayoutProps<"/app">) { return <main>{children}</main>; }
