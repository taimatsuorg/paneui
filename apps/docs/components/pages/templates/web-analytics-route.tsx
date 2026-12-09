"use client"

import WebAnalyticsPage from "@/registry/templates/web-analytics/page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function WebAnalyticsTemplateRoute({ site }: { site: SiteProps }) {
  return (
    <SiteRoot {...site}>
      <WebAnalyticsPage />
    </SiteRoot>
  )
}
