"use client"

import * as React from "react"

import { ArrowRightIcon, ArrowUpRightIcon, BellIcon, ShieldIcon } from "lucide-react"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Checkbox } from "@paneui/ui/components/checkbox"
import { CommandGroup } from "@paneui/ui/components/command-copy"
import { Kbd } from "@paneui/ui/components/kbd"
import { Label } from "@paneui/ui/components/label"
import { Progress } from "@paneui/ui/components/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import { Slider } from "@paneui/ui/components/slider"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { cn } from "@paneui/ui/lib/utils"

import { Article } from "./article"
import { ArticleFooter, ArticleHeader, ArticlePreviewCard } from "./article-chrome"
import {
  Brand,
  DocsThemeSwitch,
  GitHubLinkButton,
  MobileDocsBar,
  SearchTrigger,
  TesselLogo,
  useDocsChrome,
} from "./chrome"
import { DocsNav } from "./docs-nav"
import { BENTO_SHOWCASE_ITEMS, INSTALL_COMMANDS } from "./site"

const POLICY_PRESETS = [
  { value: "balanced", label: "Balanced" },
  { value: "strict", label: "Strict sandbox" },
  { value: "ci", label: "CI read-only" },
]

const COLOR_DOTS = [
  { name: "Shell", swatch: "bg-shell" },
  { name: "Recessed", swatch: "bg-surface-recessed" },
  { name: "Card", swatch: "bg-card" },
  { name: "Primary", swatch: "bg-primary" },
  { name: "Info", swatch: "bg-info" },
  { name: "Success", swatch: "bg-success" },
  { name: "Warning", swatch: "bg-warning" },
  { name: "Destructive", swatch: "bg-destructive" },
] as const

function BentoTile({
  label,
  onOpen,
  children,
  className = "",
}: {
  label?: string
  onOpen?: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "group/tile relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-3xl bg-card p-6 shadow-raised transition-shadow duration-150 hover:shadow-raised-hover",
        className
      )}
    >
      {label && onOpen && (
        <button
          type="button"
          onClick={onOpen}
          className="absolute top-3 end-3 z-10 inline-flex cursor-pointer items-center gap-1 rounded-control-sm px-2 py-1 text-ui-xs font-medium text-muted-foreground opacity-0 transition-opacity duration-150 outline-none group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 pointer-coarse:opacity-100 hover:bg-fill-hover hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{label}</span>
          <ArrowUpRightIcon className="size-3 rtl:-scale-x-100" />
        </button>
      )}
      {children}
    </section>
  )
}

/** Persistent bg-shell sidebar + inset rounded single-column content pane (matches PaneUI /docs/*). */
export function DocsPageLayout() {
  const { goHome } = useDocsChrome()

  return (
    <div className="flex min-h-dvh flex-col bg-shell text-foreground md:flex-row">
      <MobileDocsBar />

      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-2.5 bg-shell py-3 md:flex">
        <div className="flex items-center justify-between gap-2 px-3">
          <Brand onClick={goHome} />
          <GitHubLinkButton />
        </div>

        <div className="px-3">
          <SearchTrigger />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y">
          <DocsNav />
        </div>

        <div className="flex items-center justify-between gap-2 px-3 pt-1">
          <DocsThemeSwitch />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 overflow-x-clip bg-surface-recessed shadow-raised md:my-1.5 md:me-1.5 md:rounded-3xl">
          <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10 md:px-10 md:py-12">
            <ArticleHeader />
            <ArticlePreviewCard />
            <Article />
            <ArticleFooter />
          </article>
        </main>
      </div>
    </div>
  )
}

/** Pure sidebar-free Bento showcase matching PaneUI `/`: 3-band hero + downward Components/Blocks cards. */
export function ShowcaseHomeLayout() {
  const { selectPage } = useDocsChrome()
  const [sliderValue, setSliderValue] = React.useState(64)
  const [switchOn, setSwitchOn] = React.useState(true)
  const [checked, setChecked] = React.useState(true)
  const [alertAck, setAlertAck] = React.useState(false)

  return (
    <main className="min-h-dvh w-full bg-shell p-2 text-foreground md:p-3">
      <div className="flex w-full flex-col gap-2 pb-8">
        {/* 3-band Bento hero matrix centered on Brand + CLI install + Get started */}
        <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
          {/* Band 1 */}
          <BentoTile label="Policy Rule" onOpen={() => selectPage("policy-rule")} className="min-h-52 md:col-span-6 lg:col-span-5">
            <div className="flex w-full max-w-60 flex-col gap-2">
              <Label id="tessel-bento-preset">Policy preset</Label>
              <Select items={POLICY_PRESETS} defaultValue="balanced">
                <SelectTrigger aria-labelledby="tessel-bento-preset">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {POLICY_PRESETS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </BentoTile>

          <BentoTile label="Command Bar" onOpen={() => selectPage("command-bar")} className="min-h-52 md:col-span-6 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button size="sm" onClick={() => selectPage("approvals")}>
                Approve
              </Button>
              <Button variant="outline" size="sm" onClick={() => selectPage("installation")}>
                Inspect
              </Button>
              <Kbd size="sm">⌘K</Kbd>
            </div>
          </BentoTile>

          <div className="flex flex-col gap-2 md:col-span-12 lg:col-span-4">
            <BentoTile label="Colors" onOpen={() => selectPage("colors")} className="min-h-24 flex-1 py-4">
              <DocsThemeSwitch />
            </BentoTile>

            <BentoTile label="Audit log" onOpen={() => selectPage("audit")} className="min-h-24 flex-1 py-4">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <Badge variant="primary" size="sm">Ask</Badge>
                <Badge variant="success" size="sm">Allow</Badge>
                <Badge variant="warning" size="sm">Review</Badge>
                <Badge variant="destructive" size="sm">Deny</Badge>
              </div>
            </BentoTile>
          </div>

          {/* Band 2 */}
          <BentoTile label="Radius" onOpen={() => selectPage("radius")} className="min-h-72 md:col-span-4 lg:col-span-3">
            <div className="flex w-full max-w-44 flex-col gap-3">
              <div className="flex items-center justify-between text-ui-xs text-muted-foreground tabular-nums">
                <span>Threshold</span>
                <span>{sliderValue}%</span>
              </div>
              <Slider
                value={sliderValue}
                onValueChange={(v) => setSliderValue(Array.isArray(v) ? v[0] : v)}
                aria-label="Threshold"
              />
              <Progress value={sliderValue} size="sm" aria-label="Quota" />
            </div>
          </BentoTile>

          <BentoTile className="min-h-72 md:col-span-8 lg:col-span-6">
            <div className="flex w-full max-w-lg flex-col items-center gap-5">
              <div className="flex items-center justify-center gap-3">
                <TesselLogo size={36} className="text-foreground" />
                <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
                  Tessel
                </h1>
              </div>
              <CommandGroup items={INSTALL_COMMANDS} storageKey="tessel-pm" className="w-full" />
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button onClick={() => selectPage("approvals")}>
                  Get started
                  <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                </Button>
                <GitHubLinkButton />
              </div>
            </div>
          </BentoTile>

          <div className="flex flex-col gap-2 sm:flex-row md:col-span-12 lg:col-span-3 lg:flex-col">
            <BentoTile label="Secrets" onOpen={() => selectPage("secrets")} className="min-h-28 flex-1 py-4 lg:flex-none">
              <div className="flex items-center gap-4">
                <Switch
                  checked={switchOn}
                  onCheckedChange={(v) => setSwitchOn(Boolean(v))}
                  aria-label="Enforce sandbox"
                />
                <Checkbox
                  checked={checked}
                  onCheckedChange={(v) => setChecked(Boolean(v))}
                  aria-label="Audit decisions"
                />
              </div>
            </BentoTile>

            <BentoTile label="Approval Card" onOpen={() => selectPage("approval-card")} className="min-h-42 flex-1">
              <div className="flex items-center gap-2.5">
                <ShieldIcon className="size-5 text-primary-text" />
                <span className="text-ui font-medium text-foreground">Deterministic sandbox</span>
              </div>
            </BentoTile>
          </div>

          {/* Band 3 */}
          <BentoTile label="Audit log" onOpen={() => selectPage("audit")} className="min-h-52 md:col-span-4 lg:col-span-3">
            <Button variant="outline" size="sm" onClick={() => setAlertAck((v) => !v)}>
              <BellIcon data-icon="inline-start" />
              {alertAck ? "Policy checked" : "Check policy"}
            </Button>
          </BentoTile>

          <BentoTile label="Docs Layout" onOpen={() => selectPage("docs-shell")} className="min-h-52 md:col-span-8 lg:col-span-5">
            <div className="w-full max-w-xs">
              <Tabs defaultValue="rules">
                <TabsList>
                  <TabsTab value="rules">Rules</TabsTab>
                  <TabsTab value="secrets">Secrets</TabsTab>
                  <TabsTab value="audit">Audit</TabsTab>
                </TabsList>
                <TabsPanel value="rules" className="pt-2 text-ui text-muted-foreground">
                  Match tool names and arguments before network exit.
                </TabsPanel>
                <TabsPanel value="secrets" className="pt-2 text-ui text-muted-foreground">
                  Inject runtime keys outside prompt transcripts.
                </TabsPanel>
                <TabsPanel value="audit" className="pt-2 text-ui text-muted-foreground">
                  Record approvers and policy lines for every run.
                </TabsPanel>
              </Tabs>
            </div>
          </BentoTile>

          <BentoTile label="Colors" onOpen={() => selectPage("colors")} className="min-h-52 md:col-span-12 lg:col-span-4">
            <div className="grid grid-cols-4 gap-3">
              {COLOR_DOTS.map((dot) => (
                <span
                  key={dot.name}
                  title={dot.name}
                  aria-label={dot.name}
                  className={cn("size-7 rounded-full shadow-border", dot.swatch)}
                />
              ))}
            </div>
          </BentoTile>
        </div>

        {/* Downward Components / Blocks stream */}
        {BENTO_SHOWCASE_ITEMS.map((group) => (
          <section key={group.category} className="flex flex-col gap-2 pt-3">
            <div className="flex items-baseline gap-2 px-2">
              <h2 className="text-ui-xs font-medium text-fg-tertiary text-balance">{group.category}</h2>
              <span className="text-ui-xs text-muted-foreground tabular-nums">{group.items.length}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
              {group.items.map((item, idx) => (
                <article
                  key={item.id}
                  className={cn(
                    "group/bento relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-card shadow-raised transition-shadow duration-150 hover:shadow-raised-hover",
                    group.items.length === 2
                      ? "sm:col-span-1 lg:col-span-6"
                      : idx === 0
                        ? "sm:col-span-1 lg:col-span-4"
                        : "sm:col-span-1 lg:col-span-4"
                  )}
                >
                  <div className="flex h-36 items-center justify-center px-6">
                    <span className="font-mono text-ui-xs text-muted-foreground">{item.subtitle}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 pt-1 pb-4">
                    <button
                      type="button"
                      onClick={() => selectPage(item.targetPage)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-control px-1.5 py-1 text-ui-sm font-medium text-muted-foreground transition-colors duration-150 outline-none group-hover/bento:text-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="truncate">{item.title}</span>
                      <ArrowUpRightIcon className="size-3.5 shrink-0 rtl:-scale-x-100" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
