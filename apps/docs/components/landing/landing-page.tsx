"use client"

import * as React from "react"
import Link from "next/link"

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CircleCheckIcon,
  CircleDotIcon,
  CircleXIcon,
  InfoIcon,
  SparklesIcon,
  TriangleAlertIcon,
} from "kubai-icons-react/line"
import { categorySlug } from "@/components/docs/category-icons"
import type { NavGroup } from "@/components/docs/docs-nav"
import { LazyDemo } from "@/components/docs/lazy-demo"
import { WIDE_DEMOS, type GalleryItem } from "@/lib/gallery-types"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { T, useT } from "@/lib/site-locale"
import { AvatarGroup, AvatarGroupCount } from "@paneui/ui/components/avatar"
import { Button } from "@paneui/ui/components/button"
import { Checkbox } from "@paneui/ui/components/checkbox"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Input } from "@paneui/ui/components/input"
import { Label } from "@paneui/ui/components/label"
import { Switch } from "@paneui/ui/components/switch"
import { TextShimmer } from "@paneui/ui/components/text-shimmer"
import { cn } from "@paneui/ui/lib/utils"

const CATEGORY_EN: Record<string, string> = {
  Foundations: "Primitives",
}

const CATEGORY_ZH: Record<string, string> = {
  Foundations: "基础组件",
  Forms: "表单",
  Overlays: "浮层",
  Display: "展示",
  Navigation: "导航",
  Text: "文本",
  Motion: "动效",
  Data: "数据",
  Agents: "助手",
  Charts: "图表",
  Blocks: "组合组件",
}

type BentoSpan = 4 | 6 | 8 | 12

const COL_SPAN_CLASS: Record<BentoSpan, string> = {
  4: "sm:col-span-1 lg:col-span-4",
  6: "sm:col-span-1 lg:col-span-6",
  8: "sm:col-span-2 lg:col-span-8",
  12: "sm:col-span-2 lg:col-span-12",
}

const CHECKER_CELLS = [
  { key: "0-0", solid: false, outlined: true },
  { key: "0-1", solid: true, outlined: false },
  { key: "0-2", solid: false, outlined: false },
  { key: "0-3", solid: true, outlined: false },
  { key: "0-4", solid: true, outlined: false },
  { key: "0-5", solid: false, outlined: true },
  { key: "1-0", solid: true, outlined: false },
  { key: "1-1", solid: false, outlined: false },
  { key: "1-2", solid: true, outlined: false },
  { key: "1-3", solid: false, outlined: false },
  { key: "1-4", solid: true, outlined: false },
  { key: "1-5", solid: true, outlined: false },
  { key: "2-0", solid: false, outlined: false },
  { key: "2-1", solid: true, outlined: false },
  { key: "2-2", solid: false, outlined: false },
  { key: "2-3", solid: true, outlined: false },
  { key: "2-4", solid: false, outlined: true },
  { key: "2-5", solid: true, outlined: false },
  { key: "3-0", solid: true, outlined: false },
  { key: "3-1", solid: false, outlined: false },
  { key: "3-2", solid: true, outlined: false },
  { key: "3-3", solid: false, outlined: false },
  { key: "3-4", solid: true, outlined: false },
  { key: "3-5", solid: false, outlined: true },
] as const

const TEAM_SEEDS = ["aria", "leo", "maya", "sora"] as const

const MENU_VIEWS = [
  { id: "day", labelEn: "Day", labelZh: "日", shortcut: "D" },
  { id: "week", labelEn: "Week", labelZh: "周", shortcut: "W" },
  { id: "monthly", labelEn: "Monthly", labelZh: "月", shortcut: "M" },
] as const

const VERTICAL_STEPS = Array.from({ length: 9 }, (_, i) => i)

function computeBentoSpans(items: readonly GalleryItem[]): BentoSpan[] {
  const spans: BentoSpan[] = []
  let i = 0
  let row = 0

  while (i < items.length) {
    const remaining = items.length - i
    const curWide = WIDE_DEMOS.has(items[i].name)
    const nextWide = i + 1 < items.length && WIDE_DEMOS.has(items[i + 1].name)

    if (remaining === 1) {
      spans.push(12)
      i += 1
    } else if (curWide && nextWide) {
      spans.push(6, 6)
      i += 2
    } else if (curWide) {
      spans.push(8, 4)
      i += 2
    } else if (nextWide) {
      spans.push(4, 8)
      i += 2
    } else if (remaining === 2 || remaining === 4) {
      spans.push(6, 6)
      i += 2
    } else if (row % 2 === 1 && remaining >= 4) {
      spans.push(6, 6)
      i += 2
    } else {
      spans.push(4, 4, 4)
      i += 3
    }
    row += 1
  }

  return spans
}

/**
 * Clean Bento showcase card on bg-card with subtle hover elevation and optional corner docs link.
 */
function BentoTile({
  href,
  label,
  children,
  className = "",
}: {
  href?: string
  label?: React.ReactNode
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
      {href && (
        <Link
          href={href}
          aria-label={typeof label === "string" ? label : undefined}
          className="absolute top-3 end-3 z-10 inline-flex items-center gap-1 rounded-control-sm px-2 py-1 text-ui-xs font-medium text-muted-foreground opacity-0 transition-opacity duration-150 outline-none group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 pointer-coarse:opacity-100 hover:bg-fill-hover hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {label}
          <ArrowUpRightIcon className="size-3 rtl:-scale-x-100" />
        </Link>
      )}
      {children}
    </section>
  )
}

/**
 * Downward-scrolling Bento showcase: iconic 3-band design system matrix above the fold followed
 * by a categorized component Bento card stream on the unboxed bg-shell canvas.
 */
export function LandingPage({
  gallery,
}: {
  groups: NavGroup[]
  gallery: { groups: { category: string; items: GalleryItem[] }[]; total: number }
  templates: TemplateCard[]
}) {
  const t = useT()
  const [activeStep, setActiveStep] = React.useState(4)
  const [checkOne, setCheckOne] = React.useState(false)
  const [checkTwo, setCheckTwo] = React.useState(true)
  const [menuView, setMenuView] = React.useState<(typeof MENU_VIEWS)[number]["id"]>("monthly")
  const [showWeekends, setShowWeekends] = React.useState(false)
  const [showWeekNumbers, setShowWeekNumbers] = React.useState(false)

  const streamGroups = React.useMemo(
    () => gallery.groups.filter((g) => g.category !== "Templates"),
    [gallery.groups]
  )

  return (
    <div className="flex w-full flex-col gap-2 pb-8">
      {/* Above-the-fold 3-band Bento hero matrix */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
        {/* Band 1 */}
        <BentoTile href="/docs/input" label="Input" className="min-h-60 md:col-span-6 lg:col-span-5">
          <div className="flex w-full max-w-60 flex-col gap-2">
            <Label htmlFor="bento-workspace">
              <T en="Workspace name" zh="工作区名称" />
            </Label>
            <Input id="bento-workspace" placeholder="Acme Inc." />
          </div>
        </BentoTile>

        <BentoTile href="/docs/button" label="Button" className="min-h-60 md:col-span-6 lg:col-span-3">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/docs/button" />}>
            <T en="Button" zh="按钮" />
            <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
          </Button>
        </BentoTile>

        <div className="flex flex-col gap-2 md:col-span-12 lg:col-span-4">
          <BentoTile href="/docs/typography" label="Typography" className="min-h-29 flex-1 py-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="inline-flex items-center gap-1 rounded-control-sm bg-foreground px-2 py-0.5 text-ui-xs font-medium text-background">
                <T en="Font family Newsreader" zh="字体 Newsreader" />
              </span>
              <p className="font-serif text-ui-lg text-foreground text-pretty">
                <T
                  en={
                    <>
                      The quick brown fox{" "}
                      <mark className="rounded-xs bg-info-subtle px-0.5 text-foreground shadow-[inset_0_0_0_1px_var(--info-border)]">
                        jumps
                      </mark>{" "}
                      over the lazy dog
                    </>
                  }
                  zh={
                    <>
                      字体排版与
                      <mark className="rounded-xs bg-info-subtle px-0.5 text-foreground shadow-[inset_0_0_0_1px_var(--info-border)]">
                        高亮标注
                      </mark>
                      呈现
                    </>
                  }
                />
              </p>
            </div>
          </BentoTile>

          <BentoTile href="/docs/text-shimmer" label="Text Shimmer" className="min-h-29 flex-1 py-4">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-surface-recessed via-info-subtle/70 to-primary/10 px-4 py-1.5 shadow-raised">
              <span className="text-ui-xs font-medium">
                <TextShimmer duration={2.4}>
                  {t({ en: "Investigating the root cause", zh: "正在排查根本原因" })}
                </TextShimmer>
              </span>
              <span className="text-ui-xs text-muted-foreground tabular-nums">1m 36s</span>
            </div>
          </BentoTile>
        </div>

        {/* Band 2 */}
        <BentoTile href="/docs/slider" label="Slider" className="min-h-72 md:col-span-4 lg:col-span-3">
          <div role="group" aria-label={t({ en: "Progress steps", zh: "进度节点" })} className="flex flex-col items-center gap-2">
            {VERTICAL_STEPS.map((step) => {
              const selected = step === activeStep
              const endpoint = step === 0 || step === VERTICAL_STEPS.length - 1
              return (
                <button
                  key={step}
                  type="button"
                  aria-label={t({ en: `Step ${step + 1}`, zh: `步骤 ${step + 1}` })}
                  aria-pressed={selected}
                  onClick={() => setActiveStep(step)}
                  className="relative flex size-3.5 cursor-pointer items-center justify-center rounded-full outline-none after:absolute after:-inset-1.5 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {selected ? (
                    <span className="size-2.5 rounded-full bg-info ring-4 ring-info/20" />
                  ) : endpoint ? (
                    <span className="size-3 rounded-full bg-surface-recessed shadow-border flex items-center justify-center">
                      <span className="size-1 rounded-full bg-muted-foreground/60" />
                    </span>
                  ) : (
                    <span className="size-1 rounded-full bg-muted-foreground/45" />
                  )}
                </button>
              )
            })}
          </div>
        </BentoTile>

        <BentoTile className="min-h-72 md:col-span-8 lg:col-span-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-3"
          >
            <div className="h-6 w-full bg-linear-to-r from-transparent via-info-subtle/65 to-transparent" />
            <div className="h-6 w-full bg-linear-to-r from-transparent via-info-subtle/65 to-transparent" />
          </div>
          <h1 className="relative z-10 text-center font-heading text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            PaneUI
            <br />
            <T en="Design System" zh="设计系统" />
          </h1>
        </BentoTile>

        <div className="flex flex-col gap-2 sm:flex-row md:col-span-12 lg:col-span-3 lg:flex-col">
          <BentoTile href="/docs/checkbox" label="Checkbox" className="min-h-24 flex-1 py-4 lg:flex-none">
            <div className="flex items-center gap-3">
              <Checkbox
                aria-label={t({ en: "First option", zh: "第一项" })}
                checked={checkOne}
                onCheckedChange={(v) => setCheckOne(Boolean(v))}
              />
              <Checkbox
                aria-label={t({ en: "Second option", zh: "第二项" })}
                checked={checkTwo}
                onCheckedChange={(v) => setCheckTwo(Boolean(v))}
              />
            </div>
          </BentoTile>

          <BentoTile href="/docs/avatar" label="Avatar" className="min-h-44 flex-1">
            <AvatarGroup size="md">
              {TEAM_SEEDS.map((seed) => (
                <GeneratedAvatar key={seed} seed={seed} background="circle" />
              ))}
              <AvatarGroupCount>+5</AvatarGroupCount>
            </AvatarGroup>
          </BentoTile>
        </div>

        {/* Band 3 */}
        <BentoTile href="/docs/colors" label="Colors" className="min-h-60 md:col-span-4 lg:col-span-3">
          <div className="flex flex-col items-center gap-3">
            <SparklesIcon size={18} className="text-primary-text" />
            <InfoIcon size={18} className="text-info-text" />
            <CircleXIcon size={18} className="text-destructive-text" />
            <TriangleAlertIcon size={18} className="text-warning-text" />
            <CircleCheckIcon size={18} className="text-success-text" />
            <CircleDotIcon size={18} className="text-muted-foreground" />
          </div>
        </BentoTile>

        <BentoTile href="/docs/menu" label="Menu" className="min-h-60 md:col-span-8 lg:col-span-5">
          <div className="frame-xl frame-p-1 flex w-56 flex-col bg-popover text-popover-foreground shadow-surface">
            {MENU_VIEWS.map((view) => {
              const active = menuView === view.id
              return (
                <button
                  key={view.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMenuView(view.id)}
                  className={cn(
                    "flex h-7 w-full cursor-pointer items-center gap-2 rounded-inner px-2 text-ui transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-fill-hover font-medium text-foreground" : "text-foreground hover:bg-fill-hover"
                  )}
                >
                  <span className="flex size-3.5 items-center justify-center">
                    {active && <CheckIcon size={14} />}
                  </span>
                  <span className="flex-1 text-start">
                    <T en={view.labelEn} zh={view.labelZh} />
                  </span>
                  <span className="font-mono text-ui-xs text-muted-foreground">{view.shortcut}</span>
                </button>
              )
            })}
            <div role="separator" className="my-1 border-t border-border" />
            <label
              htmlFor="bento-menu-weekends"
              className="flex h-7 w-full cursor-pointer items-center justify-between gap-2 rounded-inner ps-7 pe-2 text-ui text-foreground hover:bg-fill-hover"
            >
              <span><T en="Weekends" zh="周末" /></span>
              <Switch
                id="bento-menu-weekends"
                size="sm"
                checked={showWeekends}
                onCheckedChange={(v) => setShowWeekends(Boolean(v))}
              />
            </label>
            <label
              htmlFor="bento-menu-numbers"
              className="flex h-7 w-full cursor-pointer items-center justify-between gap-2 rounded-inner ps-7 pe-2 text-ui text-foreground hover:bg-fill-hover"
            >
              <span><T en="Week numbers" zh="周数" /></span>
              <Switch
                id="bento-menu-numbers"
                size="sm"
                checked={showWeekNumbers}
                onCheckedChange={(v) => setShowWeekNumbers(Boolean(v))}
              />
            </label>
          </div>
        </BentoTile>

        <BentoTile href="/docs/radius" label="Radius" className="min-h-60 md:col-span-12 lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <div className="grid grid-cols-6 gap-0.5">
              {CHECKER_CELLS.map((cell) => (
                <span
                  key={cell.key}
                  className={cn(
                    "size-4",
                    cell.solid
                      ? "bg-foreground"
                      : cell.outlined
                        ? "bg-surface-recessed shadow-[inset_0_0_0_1px_var(--info-border)]"
                        : "bg-transparent"
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span aria-hidden className="h-4 w-px bg-info-border" />
              <span className="font-mono text-ui-2xs text-info-text tabular-nums">16px</span>
            </div>
          </div>
        </BentoTile>
      </div>

      {/* Downward-scrolling Bento card stream of PaneUI components */}
      {streamGroups.map((g, gi) => {
        const slug = categorySlug(g.category)
        const spans = computeBentoSpans(g.items)
        return (
          <section
            key={g.category}
            id={slug}
            aria-labelledby={`${slug}-stream-title`}
            className="flex scroll-mt-4 flex-col gap-2 pt-3"
          >
            <div className="flex items-baseline gap-2 px-2">
              <h2
                id={`${slug}-stream-title`}
                className="text-ui-xs font-medium text-fg-tertiary text-balance"
              >
                <T en={CATEGORY_EN[g.category] ?? g.category} zh={CATEGORY_ZH[g.category] ?? g.category} />
              </h2>
              <span className="text-ui-xs text-muted-foreground tabular-nums">{g.items.length}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
              {g.items.map((item, idx) => {
                const span = spans[idx]
                return (
                  <article
                    key={item.name}
                    className={cn(
                      "group/bento relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-card shadow-raised transition-shadow duration-150 hover:shadow-raised-hover",
                      COL_SPAN_CLASS[span]
                    )}
                  >
                    <LazyDemo
                      name={item.name}
                      fit={span >= 6 ? 760 : 420}
                      eager={gi === 0 && idx < 4}
                      className="h-64 w-full"
                    />
                    <div className="flex items-center justify-between gap-2 px-4 pt-1 pb-4">
                      <Link
                        href={`/docs/${item.name}`}
                        className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-control px-1.5 py-1 text-ui-sm font-medium text-muted-foreground transition-colors duration-150 outline-none group-hover/bento:text-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="truncate">{item.title}</span>
                        <ArrowUpRightIcon size={14} className="shrink-0 rtl:-scale-x-100" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
