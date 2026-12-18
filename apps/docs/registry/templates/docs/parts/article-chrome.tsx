"use client"

import * as React from "react"

import { ArrowLeftIcon, ArrowRightIcon, CodeIcon, ShieldIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Card } from "@paneui/ui/components/card"
import { CodeBlock } from "@paneui/ui/components/code-block"
import { CommandGroup } from "@paneui/ui/components/command-copy"
import { Switch } from "@paneui/ui/components/switch"
import { cn } from "@paneui/ui/lib/utils"

import { useDocsChrome } from "./chrome"
import { policy } from "./code"
import { ALL_PAGES, DEFAULT_PAGE_ID, INSTALL_COMMANDS, getPager } from "./site"

/** Header matching PaneUI's single-column docs page: eyebrow, H1, lede and tabbed CLI command. */
export function ArticleHeader() {
  const { activeId } = useDocsChrome()
  const page = ALL_PAGES.find((p) => p.id === activeId) ?? ALL_PAGES.find((p) => p.id === DEFAULT_PAGE_ID)!

  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-ui-sm font-medium text-muted-foreground">{page.section}</span>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          {page.title}
        </h1>
        <p className="max-w-reading text-base text-pretty text-muted-foreground">{page.description}</p>
      </div>
      <CommandGroup items={INSTALL_COMMANDS} storageKey="tessel-pm" />
    </header>
  )
}

/** Interactive policy preview card paired with a collapsible code drawer (mirrors PreviewCodeCard). */
export function ArticlePreviewCard() {
  const [showCode, setShowCode] = React.useState(false)
  const [askPr, setAskPr] = React.useState(true)

  return (
    <section aria-label="Interactive preview" className="frame-3xl bg-card shadow-raised">
      <div className="flex min-h-56 items-center justify-center p-6 sm:p-8">
        <div className="flex w-full max-w-md flex-col gap-3 rounded-panel bg-surface-recessed p-4 shadow-border">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-ui font-medium text-foreground">
              <ShieldIcon className="size-4 text-primary-text" />
              github.create_pull_request
            </span>
            <Badge variant={askPr ? "warning" : "success"} size="sm">
              {askPr ? "ask" : "allow"}
            </Badge>
          </div>
          <p className="text-ui-sm text-pretty text-muted-foreground">
            Prompt before opening a pull request targeting main.
          </p>
          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="text-ui-xs text-muted-foreground">Require confirmation</span>
            <Switch
              size="sm"
              checked={askPr}
              onCheckedChange={(v) => setAskPr(Boolean(v))}
              aria-label="Require confirmation"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-border px-4 py-2">
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={showCode}
          onClick={() => setShowCode((v) => !v)}
        >
          <CodeIcon data-icon="inline-start" />
          {showCode ? "Hide code" : "Show code"}
        </Button>
      </div>

      {showCode && (
        <div className="border-t border-border p-2">
          <CodeBlock title="tessel.toml" language="toml" html={policy} lineNumbers maxHeight={360} />
        </div>
      )}
    </section>
  )
}

/** Previous / Next pager and inline feedback footer. */
export function ArticleFooter() {
  const { activeId, selectPage } = useDocsChrome()
  const [helpful, setHelpful] = React.useState<boolean | null>(null)
  const { prev, next } = getPager(activeId)

  return (
    <footer className="flex flex-col gap-6 border-t border-border pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {helpful === null ? "Was this page helpful?" : "Thanks for the feedback."}
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" aria-pressed={helpful === true} onClick={() => setHelpful(true)}>
            <ThumbsUpIcon data-icon="inline-start" />
            Yes
          </Button>
          <Button variant="secondary" size="sm" aria-pressed={helpful === false} onClick={() => setHelpful(false)}>
            <ThumbsDownIcon data-icon="inline-start" />
            No
          </Button>
        </div>
      </div>

      <nav aria-label="Pagination" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {prev && (
          <Card
            interactive
            size="sm"
            render={<button type="button" onClick={() => selectPage(prev.id)} />}
            className="items-start gap-1 px-4 text-start"
          >
            <span className="flex items-center gap-1.5 text-ui-sm text-muted-foreground">
              <ArrowLeftIcon className="size-3.5 rtl:-scale-x-100" />
              Previous · {prev.section}
            </span>
            <span className="text-ui-lg font-medium">{prev.title}</span>
          </Card>
        )}
        {next && (
          <Card
            interactive
            size="sm"
            render={<button type="button" onClick={() => selectPage(next.id)} />}
            className={cn("items-end gap-1 px-4 text-end", !prev && "sm:col-start-2")}
          >
            <span className="flex items-center gap-1.5 text-ui-sm text-muted-foreground">
              Next · {next.section}
              <ArrowRightIcon className="size-3.5 rtl:-scale-x-100" />
            </span>
            <span className="text-ui-lg font-medium">{next.title}</span>
          </Card>
        )}
      </nav>
    </footer>
  )
}
