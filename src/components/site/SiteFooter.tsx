import { MapPin, Phone } from "lucide-react"
import { Link } from "react-router"
import { Wordmark } from "@/components/site/Wordmark"
import { footerColumns, legalLinks, socialLinks } from "@/data/site"
import { container, linkFocus } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className={cn(container, "py-12 lg:py-16")}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2.4fr]">
          <div>
            <Link
              to="/"
              className={cn("inline-flex", linkFocus)}
              aria-label="Vodafone Ireland home"
            >
              <Wordmark />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Connecting people and businesses across Ireland with mobile,
              broadband and TV.
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <a
                href="tel:1907"
                className={cn(
                  "flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground",
                  linkFocus
                )}
              >
                <Phone className="size-4" aria-hidden="true" />
                1907 (within Ireland)
              </a>
              <Link
                to="/support"
                className={cn(
                  "flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground",
                  linkFocus
                )}
              >
                <MapPin className="size-4" aria-hidden="true" />
                Find your nearest store
              </Link>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
                Follow us
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        "text-sm text-muted-foreground transition-colors hover:text-foreground",
                        linkFocus
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <nav key={column.id} aria-labelledby={column.id}>
                <h3
                  id={column.id}
                  className="text-sm font-semibold text-foreground"
                >
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className={cn(
                          "text-sm text-muted-foreground transition-colors hover:text-foreground",
                          linkFocus
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © 2026 Vodafone Ireland Limited. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={cn(
                      "text-xs text-muted-foreground transition-colors hover:text-foreground",
                      linkFocus
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
