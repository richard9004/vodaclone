import { LifeBuoy, Phone } from "lucide-react"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button-variants"
import { container } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function SupportCta() {
  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="scroll-mt-24 bg-brand text-brand-foreground"
    >
      <div
        className={cn(
          container,
          "flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between"
        )}
      >
        <div className="max-w-xl">
          <h2
            id="support-title"
            className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Need a hand? We're here to help.
          </h2>
          <p className="mt-2 text-sm text-brand-foreground/90 sm:text-base">
            Talk to our team, manage your account online, or drop into a store
            — whatever works for you.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/support"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 border-brand-foreground/60 bg-transparent px-5 text-base text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground focus-visible:ring-brand-foreground"
            )}
          >
            <LifeBuoy aria-hidden="true" />
            Visit support
          </Link>
          <a
            href="tel:1907"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-background px-5 text-base text-foreground hover:bg-background/90 focus-visible:ring-brand-foreground"
            )}
          >
            <Phone aria-hidden="true" />
            Call 1907
          </a>
        </div>
      </div>
    </section>
  )
}
