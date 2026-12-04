"use client"

import type { ComponentsGalleryData } from "@/components/pages/components-gallery-page"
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
      <LandingPage gallery={gallery} />
    </SiteRoot>
  )
}
