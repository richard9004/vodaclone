import { SectionHeader } from "@/components/common/SectionHeader"
import { PlanCard } from "@/components/plans/PlanCard"
import { homePlans } from "@/data/plans"
import { container } from "@/lib/styles"

export function PlanCards() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="scroll-mt-24 py-14 sm:py-20"
    >
      <div className={container}>
        <SectionHeader
          id="plans-title"
          eyebrow="Mobile & broadband"
          title="Plans that fit how you connect"
          description="Pick a plan and change it when life does. No hidden fees, no surprises."
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {homePlans.map((plan, index) => (
            <li key={plan.id} className="h-full">
              <PlanCard plan={plan} featured={index === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
