import { ArrowRight, Check, Globe, Headphones, Signal, Zap } from "lucide-react"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { brandCta, container, linkFocus } from "@/lib/styles"
import { cn } from "@/lib/utils"

const heroPoints = [
  { icon: Signal, label: "Award-winning network" },
  { icon: Globe, label: "EU roaming included" },
  { icon: Headphones, label: "Local, human support" },
]

const offerFeatures = [
  "Unlimited 5G data",
  "Unlimited calls and texts",
  "EU roaming at no extra cost",
  "Free student extras",
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-border/70 bg-muted/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/5 blur-3xl"
      />
      <div
        className={cn(
          container,
          "relative grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20"
        )}
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Zap className="size-3.5 text-brand" aria-hidden="true" />
            5G is here — and it's getting faster
          </p>

          <h1
            id="hero-title"
            className="mt-5 max-w-xl font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Fast, reliable connection for every day.
          </h1>

          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Mobile, broadband and TV built around how you live, work and
            unwind. Simple plans, clear pricing and support when you need it.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/mobile"
              className={cn(
                buttonVariants({ size: "lg" }),
                brandCta,
                "h-11 px-5 text-base"
              )}
            >
              Shop plans
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/broadband"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-5 text-base"
              )}
            >
              Check coverage
            </Link>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {heroPoints.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-2.5 text-sm font-medium text-foreground"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <point.icon className="size-4" aria-hidden="true" />
                </span>
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="border-b border-border bg-brand/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Limited time offer
            </p>
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Student mobile plan
            </h2>
            <CardDescription>
              Stay connected on campus and beyond with unlimited data.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="flex items-baseline gap-1.5">
              <span className="font-heading text-4xl font-semibold text-foreground">
                €20
              </span>
              <span className="text-sm text-muted-foreground">/month</span>
            </p>
            <p className="text-xs text-muted-foreground">
              For the first 6 months, then €30/month. 12-month contract applies.
            </p>

            <ul className="space-y-2.5">
              {offerFeatures.map((feature) => (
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

          <CardFooter className="flex-col items-stretch gap-2">
            <Link
              to="/mobile"
              className={cn(buttonVariants({ size: "lg" }), brandCta, "w-full")}
            >
              Get the offer
            </Link>
            <Link
              to="/mobile"
              className={cn(
                "text-center text-sm font-medium text-foreground underline-offset-4 hover:underline",
                linkFocus
              )}
            >
              See all mobile plans
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}
