"use client"

import type { ComponentsGalleryData } from "@/components/pages/components-gallery-page"
import { LocaleProvider } from "@paneui/ui/components/locale-provider"
import { useSiteLocale, useT } from "@/lib/site-locale"

import { Hero } from "./hero"
import { LandingFooter, LandingHeader } from "./landing-chrome"
import { Faq } from "./sections"
import { Wall } from "./wall"

/** One band of the page. Bands are told apart by space and by their composition, not by rules. */
function Band({ children }: { children: React.ReactNode }) {
  return <div className="py-16 sm:py-20 lg:py-24">{children}</div>
}

/**
 * The homepage on one frame: the hero (headline, actions and install command), the full live
 * component gallery with accent controls, and questions beside their heading.
 */
export function LandingPage({ gallery }: { gallery: ComponentsGalleryData }) {
  const locale = useSiteLocale()
  const t = useT()
  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen overflow-x-clip bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:p-3 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t({ en: "Skip to content", zh: "跳转到内容" })}
        </a>
        <LandingHeader />
        <main id="main">
          <Hero />
          <Wall gallery={gallery} />
          <Band>
            <Faq />
          </Band>
        </main>
        <LandingFooter />
      </div>
    </LocaleProvider>
  )
}
