"use client"

import MuseBotPage from "@/registry/templates/muse-bot/page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function MuseBotTemplateRoute({ site }: { site: SiteProps }) {
  return (
    <SiteRoot {...site}>
      <MuseBotPage />
    </SiteRoot>
  )
}
