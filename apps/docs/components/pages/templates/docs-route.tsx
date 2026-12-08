"use client"

import { DocsTemplate, type DocsLayout } from "@/registry/templates/docs/docs"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

/** `/templates/docs` is the inset docs layout; `/templates/docs/home` is the sidebar-free showcase home. */
export type DocsTemplateData = { layout: DocsLayout }

/** A docs block page in either its inset docs layout or showcase home layout. */
export default function DocsTemplateRoute({ site, data }: { site: SiteProps; data: DocsTemplateData }) {
  return (
    <SiteRoot {...site}>
      <DocsTemplate layout={data.layout} />
    </SiteRoot>
  )
}
