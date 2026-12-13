import {
  ArrowUpRight,
  Globe,
  LifeBuoy,
  ReceiptText,
  Router,
  Signal,
  Smartphone,
  Store,
  Wallet,
} from "lucide-react"
import { Link } from "react-router"
import { SectionHeader } from "@/components/common/SectionHeader"
import { container, linkFocus } from "@/lib/styles"
import { cn } from "@/lib/utils"

const services = [
  {
    label: "Pay your bill",
    description: "View and settle your account",
    to: "/support",
    icon: ReceiptText,
  },
  {
    label: "Top up",
    description: "Add credit in seconds",
    to: "/mobile#payg",
    icon: Wallet,
  },
  {
    label: "Check coverage",
    description: "See what's available near you",
    to: "/broadband",
    icon: Signal,
  },
  {
    label: "Roaming",
    description: "Keep connected while abroad",
    to: "/mobile",
    icon: Globe,
  },
  {
    label: "Find a store",
    description: "Get help face to face",
    to: "/support",
    icon: Store,
  },
  {
    label: "Get support",
    description: "Answers and live help",
    to: "/support",
    icon: LifeBuoy,
  },
  {
    label: "Upgrade",
    description: "Move to a new device",
    to: "/mobile",
    icon: Smartphone,
  },
  {
    label: "Home broadband",
    description: "Check availability at your address",
    to: "/broadband",
    icon: Router,
  },
]

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-24 border-y border-border/70 bg-muted/30 py-14 sm:py-20"
    >
      <div className={container}>
        <SectionHeader
          id="services-title"
          eyebrow="Quick links"
          title="Everything in one place"
          description="Manage your account, check coverage or find help — all in a few taps."
        />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <li key={service.label}>
                <Link
                  to={service.to}
                  className={cn(
                    "group flex h-full flex-col gap-3 rounded-xl border border-border/70 bg-background p-4 transition-colors hover:border-brand/40 hover:bg-brand/5",
                    linkFocus
                  )}
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                      {service.label}
                      <ArrowUpRight
                        className="size-3.5 text-muted-foreground transition-colors group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {service.description}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
