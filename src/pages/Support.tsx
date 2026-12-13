import { CircleHelp, Phone, Signal } from "lucide-react"
import { Link } from "react-router"
import { PageHero } from "@/components/common/PageHero"
import { SectionHeader } from "@/components/common/SectionHeader"
import { buttonVariants } from "@/components/ui/button-variants"
import { Card, CardContent } from "@/components/ui/card"
import { brandCta, container, linkFocus } from "@/lib/styles"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "How do I check coverage in my area?",
    answer:
      "Use our coverage checker with your Eircode to see the mobile and broadband speeds available at your address.",
  },
  {
    question: "Can I keep my current number?",
    answer:
      "Yes. When you join Vodafone, we'll move your existing number across at no extra cost. Most transfers complete within one working day.",
  },
  {
    question: "What is included with EU roaming?",
    answer:
      "Most pay monthly and pay as you go plans include roaming across the EU at no extra cost, with the same allowances you use at home.",
  },
  {
    question: "How do I pay my bill?",
    answer:
      "You can pay online through My Vodafone, set up a direct debit, or top up in a store. Bills are issued monthly on the same date each month.",
  },
]

export function Support() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="We're here when you need us."
        description="Call our team, find quick answers online, or check what's available at your address. Real people, ready to help."
      >
        <a
          href="tel:1907"
          className={cn(
            buttonVariants({ size: "lg" }),
            brandCta,
            "h-11 px-5 text-base"
          )}
        >
          Call 1907
        </a>
        <Link
          to="/support#faq"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 px-5 text-base"
          )}
        >
          Browse FAQs
        </Link>
      </PageHero>

      <section aria-labelledby="contact-title" className="py-14 sm:py-20">
        <div className={container}>
          <SectionHeader
            id="contact-title"
            eyebrow="Get in touch"
            title="Choose how to reach us"
            description="Whatever you need, there's a quick way to get it sorted."
          />

          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            <li>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <span className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-medium text-foreground">
                    Call us
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Talk to our team seven days a week.
                  </p>
                  <a
                    href="tel:1907"
                    className={cn(
                      "mt-auto pt-2 text-sm font-medium text-foreground underline-offset-4 hover:underline",
                      linkFocus
                    )}
                  >
                    1907 (within Ireland)
                  </a>
                </CardContent>
              </Card>
            </li>

            <li>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <span className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand">
                    <CircleHelp className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-medium text-foreground">
                    Browse FAQs
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Answers to the questions we hear most.
                  </p>
                  <Link
                    to="/support#faq"
                    className={cn(
                      "mt-auto pt-2 text-sm font-medium text-foreground underline-offset-4 hover:underline",
                      linkFocus
                    )}
                  >
                    Read the FAQs
                  </Link>
                </CardContent>
              </Card>
            </li>

            <li>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <span className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Signal className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-medium text-foreground">
                    Check coverage
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    See what's available at your address.
                  </p>
                  <Link
                    to="/broadband"
                    className={cn(
                      "mt-auto pt-2 text-sm font-medium text-foreground underline-offset-4 hover:underline",
                      linkFocus
                    )}
                  >
                    Check coverage
                  </Link>
                </CardContent>
              </Card>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="scroll-mt-24 border-t border-border/70 bg-muted/30 py-14 sm:py-20"
      >
        <div className={container}>
          <SectionHeader
            id="faq-title"
            eyebrow="FAQs"
            title="Quick answers"
            description="A few of the things people ask us most often."
          />

          <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-background">
            {faqs.map((faq) => (
              <details key={faq.question} className="group px-4 py-3 sm:px-5">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden",
                    linkFocus
                  )}
                >
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
