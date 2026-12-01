/**
 * Lead-forge brand & site configuration — edit here to update copy sitewide.
 */
export const siteConfig = {
  brand: {
    name: "Lead-forge",
    legalName: "Lead-forge",
    tagline: "Turn missed calls and slow replies into booked jobs",
    shortDescription:
      "AI-powered lead follow-up for HVAC and plumbing companies. Capture every inquiry, respond instantly, and hand your team qualified, ready-to-book leads.",
    founder: "Jerry Weng",
    location: "British Columbia, Canada",
    contactEmail: "hello@lead-forge.ca",
    demoCta: "Book a demo",
    earlyAccessCta: "Join early access",
    copyrightYear: 2026,
  },
  colors: {
    primary: "#0F4C5C",
    primaryLight: "#1A6B7C",
    primaryDark: "#0A3540",
    accent: "#E36414",
    accentLight: "#F48C42",
    surface: "#F7F9FA",
    surfaceAlt: "#EEF2F4",
    text: "#1A1F23",
    textMuted: "#5C6B73",
    white: "#FFFFFF",
    success: "#2D6A4F",
  },
  urls: {
    site: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lead-forge.ca",
  },
  trades: {
    live: [
      { id: "hvac", label: "HVAC", description: "Heating, cooling, and ventilation contractors" },
      {
        id: "plumbing",
        label: "Plumbing",
        description: "Residential and commercial plumbing services",
      },
    ],
    comingSoon: [
      { id: "construction", label: "Construction" },
      { id: "electrical", label: "Electrical" },
      { id: "roofing", label: "Roofing" },
    ],
  },
} as const;

export type TradeOption = (typeof siteConfig.trades.live)[number]["id"] | "other";