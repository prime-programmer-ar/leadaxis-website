export const SITE = {
  name: "LeadAxis Media",
  tagline: "Performance Marketing & Programmatic Intelligence",
  email: "info@axisleadmedia.com",
  phone: "+1 332 322 4194",
  phoneHref: "tel:+13323224194",
  linkedin: "https://www.linkedin.com/company/leadaxis-media",
  hq: {
    line1: "8401 Mayland Dr Ste S",
    line2: "Richmond, VA 23294-4648",
    country: "USA",
  },
  url: "https://leadaxismedia.com",
} as const;

export const NAV_SOLUTIONS = [
  {
    href: "/advertisers",
    title: "For Advertisers",
    description: "Pay-per-call, CPL, and CPA campaigns with clear attribution.",
    icon: "Target",
  },
  {
    href: "/supply-partners",
    title: "Supply Partners (RTB)",
    description: "Monetize display, native, in-app, and CTV inventory.",
    icon: "Network",
  },
  {
    href: "/verticals",
    title: "Verticals",
    description: "Insurance and home services programs built for scale.",
    icon: "Layers",
  },
  {
    href: "/programmatic",
    title: "Programmatic Stack",
    description: "DSP/SSP capabilities, brand safety, and PMPs.",
    icon: "Cpu",
  },
] as const;

export const NAV_COMPANY = [
  {
    href: "/about",
    title: "About Us",
    description: "Mission, values, leadership, and USA-based operations.",
    icon: "Building2",
  },
  {
    href: "/case-studies",
    title: "Case Studies",
    description: "Illustrative outcomes across insurance and home services.",
    icon: "BarChart3",
  },
  {
    href: "/compliance",
    title: "Technology & Compliance",
    description: "TCPA-aware workflows, privacy, and quality controls.",
    icon: "ShieldCheck",
  },
  {
    href: "/contact",
    title: "Contact",
    description: "Talk with our team about your next growth engine.",
    icon: "Mail",
  },
] as const;

export const FOOTER_RESOURCES = [
  { href: "/compliance", label: "Technology & Compliance" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;
