"use client"

import { LandingPage } from "@/components/landing/landing-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function LandingRoute({
  site,
  categories,
}: {
  site: SiteProps
  categories: { category: string; count: number }[]
}) {
  return (
    <SiteRoot {...site}>
      <LandingPage categories={categories} />
    </SiteRoot>
  )
}
