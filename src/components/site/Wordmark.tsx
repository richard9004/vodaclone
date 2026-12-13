import { cn } from "@/lib/utils"

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-full bg-brand text-brand-foreground"
      >
        <span className="-mt-1.5 font-heading text-2xl leading-none">“</span>
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
        vodafone
      </span>
    </span>
  )
}
