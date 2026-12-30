/**
 * Company-wide settings. Everything here is safe to edit without touching a component.
 *
 * `null` means "Sibo Labs has not supplied this yet". The site then shows a clearly
 * marked placeholder (or hides the item) instead of inventing a value.
 */
export const site = {
  name: "Sibo Labs",
  tagline: "Build. Automate. Grow.",
  /** Your domain. Netlify provides its own address as URL during the build, used until you set one. */
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000",
  description:
    "Sibo Labs builds AI solutions, custom software, websites, automation and business systems that help companies run better and grow.",
  shortDescription:
    "We build AI, software and automation for businesses in the Philippines and beyond.",
  locale: "en_PH",

  /** Starting values. What is saved in the admin dashboard under "Website details" replaces them. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },

  social: [
    { id: "facebook", label: "Facebook", href: null as string | null },
    { id: "linkedin", label: "LinkedIn", href: null as string | null },
    { id: "youtube", label: "YouTube", href: null as string | null },
    { id: "instagram", label: "Instagram", href: null as string | null },
  ],

  /** Shown on service pages. Replace a value to publish a price guide for that service. */
  pricing: {
    default: "Quoted per project after a discovery call, with scope and price agreed before work starts.",
    websites: null as string | null,
    software: null as string | null,
    ai: null as string | null,
    automation: null as string | null,
    systems: null as string | null,
    operations: null as string | null,
  },
} as const;

/** Budget ranges in the inquiry form. Edit freely; ids are what gets submitted. */
export const budgets = [
  { id: "under-50k", label: "Under PHP 50,000" },
  { id: "50k-150k", label: "PHP 50,000 to 150,000" },
  { id: "150k-500k", label: "PHP 150,000 to 500,000" },
  { id: "500k-1m", label: "PHP 500,000 to 1,000,000" },
  { id: "over-1m", label: "Over PHP 1,000,000" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export const serviceChoices = [
  { id: "website", label: "Website" },
  { id: "app", label: "App development" },
  { id: "ai", label: "AI solution" },
  { id: "automation", label: "Automation" },
  { id: "system", label: "Business system" },
  { id: "support", label: "Maintenance and support" },
  { id: "other", label: "Other" },
] as const;

export const contactMethods = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone call" },
  { id: "messaging", label: "Text or messaging app" },
] as const;
