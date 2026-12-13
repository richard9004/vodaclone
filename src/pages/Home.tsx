import { Hero } from "@/components/home/Hero"
import { PlanCards } from "@/components/home/PlanCards"
import { ServicesGrid } from "@/components/home/ServicesGrid"
import { SupportCta } from "@/components/home/SupportCta"

export function Home() {
  return (
    <>
      <Hero />
      <PlanCards />
      <ServicesGrid />
      <SupportCta />
    </>
  )
}
