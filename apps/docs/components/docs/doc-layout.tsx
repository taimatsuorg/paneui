"use client"

import { LocalizedDate, LocalizedText } from "./localized"
import type { Localized } from "@/lib/site-locale"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { ArrowLeftIcon, ArrowRightIcon } from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import type { DocsPageRef } from "@/lib/docs"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@paneui/ui/components/page-header"

import { PageActions } from "./page-actions"

/** The page's Markdown twin, written by scripts/gen-docs-md.mjs: `/docs` → `/docs/index.md`, `/docs/button` → `/docs/button.md`. */
export function markdownPath(href: string) {
  return href === "/docs" ? "/docs/index.md" : `${href}.md`
}

/**
 * Single-column page header: title + copy/share actions on one row, 1-line description below,
 * optional install command or action slot, closed by a crisp hairline divider.
 */
export function DocHeader({
  href,
  eyebrow,
  eyebrowHref,
  title,
  lede,
  children,
}: {
  href: string
  eyebrow?: string
  eyebrowHref?: string
  title: string
  lede?: React.ReactNode | Localized
  children?: React.ReactNode
}) {
  void eyebrow
  void eyebrowHref
  return (
    <div data-slot="doc-header" className="flex flex-col gap-5 border-b border-border pb-7">
      <PageHeader size="lg">
        <PageHeaderContent>
          <PageHeaderTitle className="sm:group-data-[size=lg]/page-header:text-3xl">
            <LocalizedText text={title} />
          </PageHeaderTitle>
        </PageHeaderContent>
        <PageHeaderActions>
          <PageActions
            markdownPath={markdownPath(href)}
            pagePath={href === "/docs" ? "/docs/" : `${href}/`}
            title={title}
          />
        </PageHeaderActions>
        {lede && (
          <PageHeaderDescription>
            <span className="block max-w-xl">
              {typeof lede === "object" && "en" in lede ? (
                <LocalizedText text={lede} />
              ) : typeof lede === "string" ? (
                <LocalizedText text={lede} />
              ) : (
                lede
              )}
            </span>
          </PageHeaderDescription>
        )}
      </PageHeader>
      {children && <div className="flex flex-col gap-3">{children}</div>}
    </div>
  )
}

function PageCard({ page, dir }: { page: DocsPageRef; dir: "prev" | "next" }) {
  const Arrow = dir === "prev" ? ArrowLeftIcon : ArrowRightIcon
  return (
    <Link
      href={page.href}
      rel={dir}
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 rounded-3xl bg-card px-5 py-4 shadow-raised transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring",
        dir === "next" && "items-end text-end"
      )}
    >
      <span className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
        {dir === "prev" && <Arrow className="size-3.5 rtl:-scale-x-100" />}
        <LocalizedText text={dir === "prev" ? "Previous" : "Next"} />
        {dir === "next" && <Arrow className="size-3.5 rtl:-scale-x-100" />}
      </span>
      <span className="w-full truncate text-ui-lg font-medium text-foreground">
        <LocalizedText text={page.title} />
      </span>
      <span className="w-full truncate text-ui-xs text-muted-foreground">
        <LocalizedText text={page.section} />
      </span>
    </Link>
  )
}

/** Previous and next page cards in sidebar order (with J/K shortcuts), plus optional last-updated date. */
export function DocFooter({ prev, next, updated }: { prev?: DocsPageRef; next?: DocsPageRef; updated?: string }) {
  const router = useRouter()

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
        return
      }
      if (e.key === "j" && next) router.push(next.href)
      else if (e.key === "k" && prev) router.push(prev.href)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [prev, next, router])

  return (
    <footer data-md-skip className="mt-4 flex flex-col gap-4 border-t border-border pt-8">
      <nav aria-label="Pagination" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {prev ? <PageCard page={prev} dir="prev" /> : <span className="hidden sm:block" />}
        {next ? <PageCard page={next} dir="next" /> : <span className="hidden sm:block" />}
      </nav>
      {updated && (
        <p className="text-ui-xs text-muted-foreground">
          <LocalizedText text="Last updated" /> <LocalizedDate iso={updated} />
        </p>
      )}
    </footer>
  )
}

const PROSE_MEASURE = "[&_:is(p,ul,ol):not([data-slot],article_[data-slot]_*)]:max-w-xl"

/**
 * Centered single-column container for docs, foundation, and component pages inside SiteShell's
 * inset surface-recessed panel. Defaults to 48rem (max-w-3xl); `wide` opens to max-w-4xl.
 */
export function DocLayout({ wide, children }: { wide?: boolean; children: React.ReactNode }) {
  return (
    <article
      className={cn(
        "mx-auto flex w-full min-w-0 flex-col gap-10 px-5 py-8 md:px-8 md:py-12",
        wide ? "max-w-4xl" : "max-w-3xl",
        PROSE_MEASURE
      )}
    >
      {children}
    </article>
  )
}
