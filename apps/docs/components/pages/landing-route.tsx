"use client"

import type { ComponentsGalleryData } from "@/components/pages/components-gallery-page"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { LandingPage } from "@/components/landing/landing-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function LandingRoute({
  site,
  gallery,
  templates,
}: {
  site: SiteProps
  gallery: ComponentsGalleryData
  templates: TemplateCard[]
}) {
  return (
    <SiteRoot {...site}>
      <LandingPage groups={site.groups} gallery={gallery} templates={templates} />
    </SiteRoot>
  )
}
