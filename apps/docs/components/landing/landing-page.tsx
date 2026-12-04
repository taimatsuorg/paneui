"use client"

import type { NavGroup } from "@/components/docs/docs-nav"
import type { ComponentsGalleryData } from "@/components/pages/components-gallery-page"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { LocaleProvider } from "@paneui/ui/components/locale-provider"
import { useSiteLocale, useT } from "@/lib/site-locale"

import { AgentBand } from "./agent-band"
import { Hero } from "./hero"
import { LandingFooter, LandingHeader } from "./landing-chrome"
import { Faq } from "./sections"
import { TemplatesBand } from "./templates-band"
import { Wall } from "./wall"
import { WorkspaceStage } from "./workspace-stage"

/** One band of the page. Bands are told apart by space and by their composition, not by rules. */
function Band({ children }: { children: React.ReactNode }) {
  return <div className="py-12 sm:py-16 lg:py-20">{children}</div>
}

/**
 * PaneUI homepage: unified header with global ⌘K, hero, interactive workspace stage,
 * curated tabbed components, agent tooling band, full-screen templates showcase, FAQ and footer.
 */
export function LandingPage({
  groups,
  gallery,
  templates,
}: {
  groups: NavGroup[]
  gallery: ComponentsGalleryData
  templates: TemplateCard[]
}) {
  const locale = useSiteLocale()
  const t = useT()
  const componentTotal = gallery.total - (gallery.groups.find((g) => g.category === "Templates")?.items.length ?? 0)

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen overflow-x-clip bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:p-3 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t({ en: "Skip to content", zh: "跳转到内容" })}
        </a>
        <LandingHeader groups={groups} />
        <main id="main">
          <Hero total={componentTotal} />
          <WorkspaceStage />
          <Band>
            <Wall gallery={gallery} componentTotal={componentTotal} />
          </Band>
          <Band>
            <AgentBand />
          </Band>
          <Band>
            <TemplatesBand templates={templates} />
          </Band>
          <Band>
            <Faq />
          </Band>
        </main>
        <LandingFooter />
      </div>
    </LocaleProvider>
  )
}
