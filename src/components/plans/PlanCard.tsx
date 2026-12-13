import { Check } from "lucide-react"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import type { Plan } from "@/data/plans"
import { brandCta } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function PlanCard({
  plan,
  featured = false,
}: {
  plan: Plan
  featured?: boolean
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-medium text-foreground">
            {plan.name}
          </h3>
          <span className="shrink-0 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
            {plan.badge}
          </span>
        </div>
        <CardDescription>{plan.tagline}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="flex items-baseline gap-1.5">
          <span className="font-heading text-4xl font-semibold text-foreground">
            {plan.price}
          </span>
          <span className="text-sm text-muted-foreground">{plan.period}</span>
        </p>

        <ul className="space-y-2.5">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-foreground"
            >
              <Check
                className="mt-0.5 size-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Link
          to={plan.to}
          className={cn(
            buttonVariants({
              variant: featured ? "default" : "outline",
              size: "lg",
            }),
            featured && brandCta,
            "h-10 w-full"
          )}
        >
          {plan.cta}
        </Link>
      </CardFooter>
    </Card>
  )
}
