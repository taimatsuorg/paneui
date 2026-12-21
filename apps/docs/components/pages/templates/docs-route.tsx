"use client"

import { DocsTemplate } from "@/registry/templates/docs/docs"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

/** `/templates/docs` is the inset documentation layout. */
export default function DocsTemplateRoute({ site }: { site: SiteProps }) {
  return (
    <SiteRoot {...site}>
      <DocsTemplate />
    </SiteRoot>
  )
}
