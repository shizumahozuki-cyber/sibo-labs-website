import { industries } from "./industries";
import { services } from "./services";
import { showcases } from "./showcases";
import { products } from "./products";

export type NavChild = { label: string; href: string; note?: string; object?: string };
export type NavItem = { label: string; href: string; /** homepage section that lights this item up */ section?: string; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", section: "top" },
  { label: "Solutions", href: "/solutions", section: "solutions", children: services.map((s) => ({ label: s.name, href: `/solutions/${s.slug}`, note: s.line, object: s.object })) },
  { label: "Products", href: "/products", section: "products", children: products.map((p) => ({ label: p.name, href: `/products/${p.slug}`, note: `${p.category} · ${p.status}` })) },
  { label: "Showcases", href: "/showcases/", section: "showcases", children: showcases.map((s) => ({ label: s.name, href: `/showcases/${s.slug}/`, note: `${s.style} · Demo website` })) },
  { label: "Industries", href: "/industries", section: "industries", children: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}`, note: i.line, object: i.object })) },
  {
    label: "Partners", href: "/partners", section: "partners",
    children: [
      { label: "The program", href: "/partners", note: "What it is and who it is for" },
      { label: "Partner roles", href: "/partners#roles", note: "Four ways to work with us" },
      { label: "Commission overview", href: "/partners#commission", note: "How it is structured" },
      { label: "Apply", href: "/partners#apply", note: "Tell us about your network" },
    ],
  },
  { label: "About", href: "/about", section: "about" },
];

export const footerNav = [
  { title: "Solutions", links: services.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })) },
  { title: "Industries", links: industries.map((i) => ({ label: i.short, href: `/industries/${i.slug}` })) },
  { title: "Partners", links: [{ label: "Partner Network", href: "/partners" }, { label: "Become a partner", href: "/partners#apply" }, { label: "Partner login", href: "/login?type=partner" }] },
  { title: "Company", links: [{ label: "Products", href: "/products" }, { label: "Showcases", href: "/showcases/" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Client login", href: "/login?type=client" }] },
];

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];
