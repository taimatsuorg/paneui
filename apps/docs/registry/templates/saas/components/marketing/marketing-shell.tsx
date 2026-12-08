"use client"

import * as React from "react"

import { MenuIcon } from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from "@paneui/ui/components/drawer"
import { Kbd } from "@paneui/ui/components/kbd"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"

import { useSession } from "../../lib/auth"
import { brand, footerColumns, marketingNav } from "../../lib/data"
import { AppLink, routes, useRoute } from "../../lib/routes"
import { BrandMark, SaasProviders } from "../providers"

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>
}

/** Public pages: sticky nav, page content, footer. */
export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <SaasProviders>
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </SaasProviders>
  )
}

function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  const headerRef = React.useRef<HTMLElement>(null)
  const route = useRoute()
  const { signedIn } = useSession()

  React.useEffect(() => {
    if (signedIn) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const target = e.target as HTMLElement | null
      if (target && (target.closest("input, textarea, select") || target.isContentEditable)) return
      const k = e.key.toLowerCase()
      if (k === "l") {
        headerRef.current?.querySelector<HTMLAnchorElement>('[data-shortcut="login"]')?.click()
      } else if (k === "s") {
        headerRef.current?.querySelector<HTMLAnchorElement>('[data-shortcut="signup"]')?.click()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [signedIn])

  return (
    <header ref={headerRef} className="sticky top-0 z-40 h-16 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <Container className="grid h-full grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <BrandMark />
        </div>
        <nav aria-label="Main" className="flex items-center justify-center gap-1 max-md:hidden">
          {marketingNav.map((l) => {
            const active = l.href === route
            return (
              <Button
                key={l.href}
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<AppLink href={l.href} aria-current={active ? "page" : undefined} />}
                className={active ? "text-foreground" : "text-muted-foreground"}
              >
                {l.label}
              </Button>
            )
          })}
        </nav>
        <div className="flex items-center justify-end gap-2">
          {signedIn ? (
            <Button size="sm" nativeButton={false} render={<AppLink href={routes.dashboard} />}>
              Open dashboard
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<AppLink href={routes.login} data-shortcut="login" />}
                className="max-sm:hidden"
              >
                Log in
                <Kbd size="sm">L</Kbd>
              </Button>
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<AppLink href={routes.signup} data-shortcut="signup" />}
              >
                Sign up
                <Kbd size="sm">S</Kbd>
              </Button>
            </>
          )}
          <ThemeToggle variant="ghost" modes="tri" />
          <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </Button>
        </div>
      </Container>

      <Drawer side="right" open={open} onOpenChange={setOpen}>
        <DrawerContent className="w-72">
          <DrawerHeader>
            <DrawerTitle>{brand.name}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="flex flex-col gap-1">
            {marketingNav.map((l) => (
              <Button
                key={l.href}
                variant="ghost"
                className="justify-start"
                nativeButton={false}
                render={<AppLink href={l.href} onClick={() => setOpen(false)} />}
              >
                {l.label}
              </Button>
            ))}
          </DrawerBody>
          <DrawerFooter className="flex flex-col gap-2">
            <Button variant="secondary" className="w-full" nativeButton={false} render={<AppLink href={routes.login} />}>
              Log in
            </Button>
            <Button className="w-full" nativeButton={false} render={<AppLink href={routes.signup} />}>
              Sign up
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border bg-shell pt-14">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <h3 className="text-ui-sm font-medium text-foreground">{col.title}</h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <AppLink href={l.href} className="text-ui text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 flex items-start md:col-span-1 md:justify-end">
            <BrandMark showName={false} />
          </div>
        </div>

        <div className="mt-14 border-t border-border py-6 text-ui-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {brand.company} All rights reserved.
          </p>
        </div>

        <div aria-hidden className="pt-2 text-center select-none">
          <span className="block -mb-4 text-7xl leading-none font-semibold tracking-tight text-foreground/6 sm:-mb-6 sm:text-9xl">
            {brand.name}
          </span>
        </div>
      </Container>
    </footer>
  )
}

/** Title + lead, left-aligned, used by every marketing section. Pass `id` to label the section with it. */
export function SectionHeading({ id, title, body }: { id?: string; title: string; body?: string }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <h2 id={id} className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {body && <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{body}</p>}
    </div>
  )
}
