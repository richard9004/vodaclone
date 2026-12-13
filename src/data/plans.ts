export type Plan = {
  id: string
  name: string
  tagline: string
  price: string
  period: string
  badge: string
  features: string[]
  cta: string
  to: string
}

export const homePlans: Plan[] = [
  {
    id: "pay-monthly",
    name: "Pay monthly",
    tagline: "Unlimited data, calls and texts on our 5G network.",
    price: "€25",
    period: "/month",
    badge: "Most popular",
    features: [
      "Unlimited 5G data",
      "Unlimited calls and texts",
      "EU roaming included",
      "Flexible, contract-free options",
    ],
    cta: "Shop mobile plans",
    to: "/mobile",
  },
  {
    id: "fibre-broadband",
    name: "Fibre broadband",
    tagline: "Reliable home Wi-Fi for streaming, working and gaming.",
    price: "€35",
    period: "/month",
    badge: "12-month contract",
    features: [
      "Speeds up to 500 Mbps",
      "Free Wi-Fi 6 hub",
      "Free standard installation",
      "No line rental fees",
    ],
    cta: "Check availability",
    to: "/broadband",
  },
  {
    id: "pay-as-you-go",
    name: "Pay as you go",
    tagline: "Top up when you need to — no contract, no commitment.",
    price: "€10",
    period: "top-up",
    badge: "No contract",
    features: [
      "Unlimited weekend data",
      "Keep your number",
      "Top up online in seconds",
      "Add EU roaming anytime",
    ],
    cta: "Get a SIM",
    to: "/mobile#payg",
  },
]

export const mobilePlans: Plan[] = [
  {
    id: "mobile-pay-monthly",
    name: "Pay monthly",
    tagline: "Unlimited data, calls and texts with a phone of your choice.",
    price: "€25",
    period: "/month",
    badge: "Most popular",
    features: [
      "Unlimited 5G data",
      "Unlimited calls and texts",
      "EU roaming included",
      "Upgrade any time",
    ],
    cta: "Shop pay monthly",
    to: "/mobile",
  },
  {
    id: "sim-only",
    name: "SIM only",
    tagline: "Keep your phone and get a flexible plan on our 5G network.",
    price: "€15",
    period: "/month",
    badge: "12-month contract",
    features: [
      "30GB of 5G data",
      "Unlimited calls and texts",
      "EU roaming included",
      "No phone upgrade needed",
    ],
    cta: "Get a SIM",
    to: "/mobile",
  },
]

export const paygPlan: Plan = {
  id: "payg-plan",
  name: "Pay as you go",
  tagline: "Top up when you need to — no contract, no commitment.",
  price: "€10",
  period: "top-up",
  badge: "No contract",
  features: [
    "Unlimited weekend data",
    "Keep your number",
    "Top up online in seconds",
    "Add EU roaming anytime",
  ],
  cta: "Get a SIM",
  to: "/support",
}

export const broadbandPlans: Plan[] = [
  {
    id: "fibre-500",
    name: "Fibre 500",
    tagline: "Plenty of speed for busy homes and streaming in every room.",
    price: "€35",
    period: "/month",
    badge: "Most popular",
    features: [
      "Speeds up to 500 Mbps",
      "Free Wi-Fi 6 hub",
      "Free standard installation",
      "No line rental fees",
    ],
    cta: "Check availability",
    to: "/support",
  },
  {
    id: "fibre-1gb",
    name: "Fibre 1 Gig",
    tagline: "Our fastest fibre for gaming, working and big households.",
    price: "€45",
    period: "/month",
    badge: "Fastest",
    features: [
      "Speeds up to 1 Gbps",
      "Free Wi-Fi 6E hub",
      "Free standard installation",
      "Priority support",
    ],
    cta: "Check availability",
    to: "/support",
  },
  {
    id: "broadband-tv",
    name: "Broadband & TV",
    tagline: "Fibre broadband bundled with TV for one simple bill.",
    price: "€55",
    period: "/month",
    badge: "Bundle",
    features: [
      "Fibre 500 broadband",
      "TV box and channels included",
      "Free standard installation",
      "Add streaming apps anytime",
    ],
    cta: "Explore bundles",
    to: "/support",
  },
]

export const tvPlans: Plan[] = [
  {
    id: "tv-essentials",
    name: "TV Essentials",
    tagline: "The channels you watch most, all in one place.",
    price: "€15",
    period: "/month",
    badge: "Add-on",
    features: [
      "50+ channels",
      "Live and on-demand",
      "Watch on your TV box",
      "Cancel anytime",
    ],
    cta: "Add TV Essentials",
    to: "/support",
  },
  {
    id: "tv-max",
    name: "TV Max",
    tagline: "Sport, movies and more for the whole household.",
    price: "€30",
    period: "/month",
    badge: "Full lineup",
    features: [
      "100+ channels",
      "Sport and movies included",
      "Watch on two screens",
      "Cancel anytime",
    ],
    cta: "Add TV Max",
    to: "/support",
  },
]
