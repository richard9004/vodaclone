import { useRef } from "react"
import { Link, useLocation } from "react-router"
import { Menu, Search, ShoppingBag, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buttonVariants } from "@/components/ui/button-variants"
import { Wordmark } from "@/components/site/Wordmark"
import { primaryNav, utilityNav } from "@/data/site"
import { brandCta, container, linkFocus } from "@/lib/styles"
import { cn } from "@/lib/utils"

const navLinkBase =
  "inline-flex rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
const mobileNavLinkBase =
  "block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"

export function SiteHeader() {
  const { pathname, hash } = useLocation()
  const menuRef = useRef<HTMLDetailsElement>(null)

  const currentValue = (to: string) => {
    const [path, section] = to.split("#")
    if (pathname !== path) return undefined
    const isCurrent = section ? hash === `#${section}` : hash === ""
    if (!isCurrent) return undefined
    return section ? "location" : "page"
  }

  const closeMenu = () => menuRef.current?.removeAttribute("open")

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75"
    >
      <div className="hidden border-b border-border/60 bg-muted/40 md:block">
        <div
          className={cn(
            container,
            "flex h-9 items-center justify-between text-xs"
          )}
        >
          <p className="text-muted-foreground">Republic of Ireland</p>
          <nav aria-label="Utility">
            <ul className="flex items-center gap-5">
              {utilityNav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={cn(
                      "font-medium text-muted-foreground transition-colors hover:text-foreground",
                      linkFocus
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className={cn(container, "flex h-16 items-center gap-2 sm:h-20")}>
        <Link
          to="/"
          className={cn("flex shrink-0 items-center", linkFocus)}
          aria-label="Vodafone Ireland home"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const current = currentValue(item.to)
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={current}
                    className={cn(
                      navLinkBase,
                      current
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground",
                      linkFocus
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search aria-hidden="true" />
          </Button>

          <Link
            to="/support"
            className={cn(
              "hidden items-center gap-1.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:inline-flex",
              linkFocus
            )}
          >
            <User className="size-4" aria-hidden="true" />
            Sign in
          </Link>

          <Link
            to="/mobile"
            className={cn(
              buttonVariants({ size: "sm" }),
              brandCta,
              "hidden h-9 px-3.5 sm:inline-flex"
            )}
          >
            <ShoppingBag aria-hidden="true" />
            Shop
          </Link>

          <details
            ref={menuRef}
            className="relative lg:hidden"
            onKeyDown={(event) => {
              if (event.key === "Escape") closeMenu()
            }}
          >
            <summary
              className={cn(
                "inline-flex size-9 cursor-pointer list-none items-center justify-center rounded-lg border border-transparent text-foreground transition-colors hover:bg-muted [&::-webkit-details-marker]:hidden",
                linkFocus
              )}
            >
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Main menu</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-popover p-2 shadow-xl">
              <nav aria-label="Mobile primary">
                <ul>
                  {primaryNav.map((item) => {
                    const current = currentValue(item.to)
                    return (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          onClick={closeMenu}
                          aria-current={current}
                          className={cn(
                            mobileNavLinkBase,
                            current && "bg-muted",
                            linkFocus
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                  <li className="mt-1 border-t border-border pt-1">
                    <Link
                      to="/support"
                      onClick={closeMenu}
                      className={cn(mobileNavLinkBase, linkFocus)}
                    >
                      Sign in
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
