export type NavItem = { label: string; to: string }

export type FooterColumn = {
  id: string
  title: string
  links: NavItem[]
}

export const primaryNav: NavItem[] = [
  { label: "Mobile", to: "/mobile" },
  { label: "Broadband", to: "/broadband" },
  { label: "TV", to: "/broadband#tv" },
  { label: "Pay as you go", to: "/mobile#payg" },
  { label: "Support", to: "/support" },
]

export const utilityNav: NavItem[] = [
  { label: "Personal", to: "/" },
  { label: "Business", to: "/" },
  { label: "My Vodafone", to: "/support" },
]

export const footerColumns: FooterColumn[] = [
  {
    id: "footer-mobile",
    title: "Mobile",
    links: [
      { label: "Pay monthly", to: "/mobile" },
      { label: "Pay as you go", to: "/mobile#payg" },
      { label: "Mobile phones", to: "/mobile" },
      { label: "SIM only", to: "/mobile" },
      { label: "Roaming", to: "/mobile" },
    ],
  },
  {
    id: "footer-home",
    title: "Broadband & TV",
    links: [
      { label: "Fibre broadband", to: "/broadband" },
      { label: "Broadband only", to: "/broadband" },
      { label: "TV packages", to: "/broadband#tv" },
      { label: "Add-ons", to: "/broadband" },
      { label: "Moving home", to: "/support" },
    ],
  },
  {
    id: "footer-support",
    title: "Support",
    links: [
      { label: "Help centre", to: "/support" },
      { label: "Track an order", to: "/support" },
      { label: "Coverage checker", to: "/broadband" },
      { label: "Store locator", to: "/support" },
      { label: "Contact us", to: "/support" },
    ],
  },
  {
    id: "footer-about",
    title: "About",
    links: [
      { label: "About Vodafone", to: "/" },
      { label: "Careers", to: "/" },
      { label: "News", to: "/" },
      { label: "Sustainability", to: "/" },
      { label: "Investor relations", to: "/" },
    ],
  },
]

export const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "LinkedIn", href: "#" },
]

export const legalLinks = [
  { label: "Privacy", href: "#" },
  { label: "Cookies", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Accessibility", href: "#" },
  { label: "Sitemap", href: "#" },
]
