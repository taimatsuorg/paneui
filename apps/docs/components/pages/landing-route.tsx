"use client"

import type { ComponentsGalleryData } from "@/lib/gallery-types"
import { LandingPage } from "@/components/landing/landing-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function LandingRoute({
  site,
  gallery,
}: {
  site: SiteProps
  gallery: ComponentsGalleryData
}) {
  return (
    <SiteRoot {...site}>
      <LandingPage groups={site.groups} gallery={gallery} />
    </SiteRoot>
  )
}
