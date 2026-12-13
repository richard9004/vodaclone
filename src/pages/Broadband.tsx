import { Link } from "react-router"
import { PageHero } from "@/components/common/PageHero"
import { SectionHeader } from "@/components/common/SectionHeader"
import { SupportCta } from "@/components/home/SupportCta"
import { PlanCard } from "@/components/plans/PlanCard"
import { buttonVariants } from "@/components/ui/button-variants"
import { broadbandPlans, tvPlans } from "@/data/plans"
import { brandCta, container } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function Broadband() {
  return (
    <>
      <PageHero
        eyebrow="Broadband & TV"
        title="Wi-Fi that keeps up with everyone."
        description="Fibre broadband for streaming, working and gaming, with TV bundles that bring the whole household together."
      >
        <Link
          to="/broadband#plans"
          className={cn(
            buttonVariants({ size: "lg" }),
            brandCta,
            "h-11 px-5 text-base"
          )}
        >
          Compare broadband
        </Link>
        <Link
          to="/support"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 px-5 text-base"
          )}
        >
          Check availability
        </Link>
      </PageHero>

      <section
        id="plans"
        aria-labelledby="broadband-plans-title"
        className="scroll-mt-24 py-14 sm:py-20"
      >
        <div className={container}>
          <SectionHeader
            id="broadband-plans-title"
            eyebrow="Fibre plans"
            title="Pick your speed"
            description="All plans include a free Wi-Fi hub, free standard installation and no line rental fees."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {broadbandPlans.map((plan, index) => (
              <li key={plan.id} className="h-full">
                <PlanCard plan={plan} featured={index === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="tv"
        aria-labelledby="tv-title"
        className="scroll-mt-24 border-y border-border/70 bg-muted/30 py-14 sm:py-20"
      >
        <div className={container}>
          <SectionHeader
            id="tv-title"
            eyebrow="TV"
            title="Entertainment, all in one bill."
            description="Add TV to your broadband and keep your favourite channels, sport and movies in one place."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {tvPlans.map((plan) => (
              <li key={plan.id} className="h-full">
                <PlanCard plan={plan} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SupportCta />
    </>
  )
}
