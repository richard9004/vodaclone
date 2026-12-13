import type { ReactNode } from "react"

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <section className="border-b border-border/70 bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            {description}
          </p>
          {children ? (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
