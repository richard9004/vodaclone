import { Link } from "react-router"
import { PageHero } from "@/components/common/PageHero"
import { buttonVariants } from "@/components/ui/button-variants"
import { brandCta } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="We can't find that page."
      description="The link may be out of date, or the page may have moved. Let's get you back on track."
    >
      <Link
        to="/"
        className={cn(
          buttonVariants({ size: "lg" }),
          brandCta,
          "h-11 px-5 text-base"
        )}
      >
        Back to home
      </Link>
      <Link
        to="/support"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-11 px-5 text-base"
        )}
      >
        Get help
      </Link>
    </PageHero>
  )
}
