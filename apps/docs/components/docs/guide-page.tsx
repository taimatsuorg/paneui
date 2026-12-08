import type { Localized } from "@/lib/site-locale"

import type * as React from "react"

import type { DocNav } from "@/lib/doc-types"
import type { OutlineItem } from "@paneui/ui/components/outline"
import { cn } from "@paneui/ui/lib/utils"

import { DocHeading } from "./doc-heading"
import { codeContent, INLINE_CODE_CLS } from "./doc-inline"
import { DocFooter, DocHeader, DocLayout } from "./doc-layout"
import { FOUNDATION_PAGES, GUIDE_PAGES } from "./docs-pages"
import { LocalizedText } from "./localized"
import { TextLink } from "./text-link"

export { TextLink }

/** Section heading with a copy-link anchor. */
export function GuideH2({ id, children }: { id: string; children: React.ReactNode }) {
  return <DocHeading id={id}>{children}</DocHeading>
}
;(GuideH2 as { __outlineKind?: "h2" }).__outlineKind = "h2"

export function GuideH3({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <DocHeading as="h3" id={id}>
      {children}
    </DocHeading>
  )
}
;(GuideH3 as { __outlineKind?: "h3" }).__outlineKind = "h3"

/**
 * Two-part row: a label column on the left from `sm` and reading content beside it.
 */
export function GuideRow({ label, children, className }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8", className)}>
      <div className="flex min-w-0 flex-col gap-1">{label}</div>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </div>
  )
}

/**
 * Numbered step with hanging gutter number on `sm+` screens.
 */
export function GuideStep({
  n,
  id,
  title,
  as = "h3",
  children,
}: {
  n: number
  id: string
  title: React.ReactNode
  as?: "h2" | "h3"
  children?: React.ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-x-4 sm:grid-cols-[1.5rem_minmax(0,1fr)]">
      <span data-md-skip aria-hidden className={cn("hidden font-heading leading-7 font-semibold text-muted-foreground tabular-nums sm:block", as === "h2" ? "text-xl" : "text-lg")}>
        {n}
      </span>
      <div className="flex min-w-0 flex-col gap-4">
        <DocHeading as={as} id={id} className="text-balance">
          <span data-md-skip className="me-2 text-muted-foreground tabular-nums sm:hidden">
            {n}
          </span>
          {typeof title === "string" ? <LocalizedText text={title} /> : title}
        </DocHeading>
        {children}
      </div>
    </section>
  )
}
;(GuideStep as { __outlineKind?: "step" }).__outlineKind = "step"

/** Inline code in reading copy. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className={INLINE_CODE_CLS}>{codeContent(children)}</code>
}

/**
 * Unified single-column layout for Getting Started and Foundations pages.
 */
export function GuidePage({
  href,
  nav,
  lede,
  eyebrow,
  outline,
  children,
}: {
  href: string
  nav: DocNav
  lede?: React.ReactNode | Localized
  eyebrow?: string
  outline?: readonly OutlineItem[]
  children: React.ReactNode
}) {
  const page = [...GUIDE_PAGES, ...FOUNDATION_PAGES].find((p) => p.href === href)!
  const isFoundation = FOUNDATION_PAGES.some((p) => p.href === href)

  return (
    <DocLayout outline={outline}>
      <DocHeader
        href={href}
        eyebrow={eyebrow ?? (isFoundation ? "Foundations" : "Getting started")}
        eyebrowHref={isFoundation ? "/docs/colors" : "/docs"}
        title={page.title}
        lede={lede ?? page.description}
      />
      {children}
      <DocFooter prev={nav.prev} next={nav.next} updated={nav.updated} />
    </DocLayout>
  )
}
