import { Link } from "react-router"
import { PageHero } from "@/components/common/PageHero"
import { SectionHeader } from "@/components/common/SectionHeader"
import { SupportCta } from "@/components/home/SupportCta"
import { PlanCard } from "@/components/plans/PlanCard"
import { buttonVariants } from "@/components/ui/button-variants"
import { mobilePlans, paygPlan } from "@/data/plans"
import { brandCta, container } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function Mobile() {
  return (
    <>
      <PageHero
        eyebrow="Mobile"
        title="Plans and phones built around you."
        description="Unlimited data on our 5G network, flexible ways to pay, and EU roaming included. Find the plan that fits your day."
      >
        <Link
          to="/mobile#payg"
          className={cn(
            buttonVariants({ size: "lg" }),
            brandCta,
            "h-11 px-5 text-base"
          )}
        >
          Shop pay as you go
        </Link>
        <Link
          to="/support"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 px-5 text-base"
          )}
        >
          Talk to us
        </Link>
      </PageHero>

      <section
        aria-labelledby="mobile-plans-title"
        className="scroll-mt-24 py-14 sm:py-20"
      >
        <div className={container}>
          <SectionHeader
            id="mobile-plans-title"
            eyebrow="Pay monthly & SIM"
            title="Choose how you pay"
            description="Take a new phone or keep the one you love. Both come with unlimited calls, texts and plenty of data."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {mobilePlans.map((plan, index) => (
              <li key={plan.id} className="h-full">
                <PlanCard plan={plan} featured={index === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="payg"
        aria-labelledby="payg-title"
        className="scroll-mt-24 border-y border-border/70 bg-muted/30 py-14 sm:py-20"
      >
        <div
          className={cn(
            container,
            "grid gap-10 lg:grid-cols-2 lg:items-center"
          )}
        >
          <div>
            <SectionHeader
              id="payg-title"
              eyebrow="Pay as you go"
              title="Top up. Stay in control."
              description="No contract and no credit checks. Add credit when you need it and keep the number you already have."
            />
            <Link
              to="/support"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "mt-7 h-11 px-5 text-base"
              )}
            >
              Get a SIM
            </Link>
          </div>

          <PlanCard plan={paygPlan} featured />
        </div>
      </section>

      <SupportCta />
    </>
  )
}
