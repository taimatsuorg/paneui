"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowRightIcon, ArrowUpRightIcon, BellIcon } from "kubai-icons-react/line"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { categorySlug } from "@/components/docs/category-icons"
import type { NavGroup } from "@/components/docs/docs-nav"
import { InstallCommand } from "@/components/docs/install-command"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { LazyDemo } from "@/components/docs/lazy-demo"
import { ThemeSegmentedControl } from "@/components/docs/theme-controls"
import { WIDE_DEMOS, type GalleryItem } from "@/lib/gallery-types"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { T, useT } from "@/lib/site-locale"
import { AvatarGroup, AvatarGroupCount } from "@paneui/ui/components/avatar"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Checkbox } from "@paneui/ui/components/checkbox"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Kbd } from "@paneui/ui/components/kbd"
import { Label } from "@paneui/ui/components/label"
import { Progress } from "@paneui/ui/components/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import { Slider } from "@paneui/ui/components/slider"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { useToast } from "@paneui/ui/components/toast"
import { cn } from "@paneui/ui/lib/utils"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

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

const MODELS = [
  { value: "balanced", label: "Balanced" },
  { value: "fast", label: "Fast" },
  { value: "deep", label: "Deep reasoning" },
]

const TEAM_SEEDS = ["aria", "leo", "maya", "sora"] as const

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
 * Pure sidebar-free Bento showcase: 3-band interactive matrix centered on PaneUI brand, CLI
 * install command and Get started CTA, followed by a downward-scrolling component Bento stream.
 */
export function LandingPage({
  gallery,
}: {
  groups: NavGroup[]
  gallery: { groups: { category: string; items: GalleryItem[] }[]; total: number }
  templates: TemplateCard[]
}) {
  const t = useT()
  const toast = useToast()
  const [sliderValue, setSliderValue] = React.useState(64)
  const [switchOn, setSwitchOn] = React.useState(true)
  const [checked, setChecked] = React.useState(true)

  const streamGroups = React.useMemo(
    () => gallery.groups.filter((g) => g.category !== "Templates"),
    [gallery.groups]
  )

  return (
    <div className="flex w-full flex-col gap-2 pb-8">
      {/* Above-the-fold 3-band Bento matrix */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
        {/* Band 1 */}
        <BentoTile href="/docs/select" label="Select" className="min-h-56 md:col-span-6 lg:col-span-5">
          <div className="flex w-full max-w-60 flex-col gap-2">
            <Label id="bento-model-label">
              <T en="Model" zh="模型" />
            </Label>
            <Select items={MODELS} defaultValue="balanced">
              <SelectTrigger aria-labelledby="bento-model-label">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MODELS.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </BentoTile>

        <BentoTile href="/docs/button" label="Button" className="min-h-56 md:col-span-6 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="sm">Primary</Button>
            <Button variant="outline" size="sm">Outline</Button>
            <Kbd size="sm">⌘K</Kbd>
          </div>
        </BentoTile>

        <div className="flex flex-col gap-2 md:col-span-12 lg:col-span-4">
          <BentoTile href="/docs/theme" label="Theme" className="min-h-27 flex-1 py-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <ThemeSegmentedControl />
              <LanguageToggle />
            </div>
          </BentoTile>

          <BentoTile href="/docs/badge" label="Badge" className="min-h-27 flex-1 py-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <Badge variant="primary" size="sm">Primary</Badge>
              <Badge variant="success" size="sm">Success</Badge>
              <Badge variant="warning" size="sm">Warning</Badge>
              <Badge variant="destructive" size="sm">Destructive</Badge>
            </div>
          </BentoTile>
        </div>

        {/* Band 2 */}
        <BentoTile href="/docs/slider" label="Slider" className="min-h-76 md:col-span-4 lg:col-span-3">
          <div className="flex w-full max-w-44 flex-col gap-3">
            <div className="flex items-center justify-between text-ui-xs text-muted-foreground tabular-nums">
              <span><T en="Density" zh="密度" /></span>
              <span>{sliderValue}%</span>
            </div>
            <Slider
              value={sliderValue}
              onValueChange={(v) => setSliderValue(Array.isArray(v) ? v[0] : v)}
              aria-label={t({ en: "Density", zh: "密度" })}
            />
            <Progress value={sliderValue} size="sm" aria-label={t({ en: "Progress", zh: "进度" })} />
          </div>
        </BentoTile>

        {/* Center Hero: icon + PaneUI + CLI install command + Get started CTA */}
        <BentoTile className="min-h-76 md:col-span-8 lg:col-span-6">
          <div className="flex w-full max-w-lg flex-col items-center gap-5">
            <div className="flex items-center justify-center gap-3">
              <PaneuiLogo size={36} className="text-foreground" />
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
                PaneUI
              </h1>
            </div>
            <InstallCommand args={`add @${REGISTRY_NAME}/theme @${REGISTRY_NAME}/button`} className="w-full" />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button nativeButton={false} render={<Link href="/docs" />}>
                <T en="Get started" zh="开始使用" />
                <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                nativeButton={false}
                render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
                aria-label="GitHub"
              >
                <GithubLogo className="size-4" />
              </Button>
            </div>
          </div>
        </BentoTile>

        <div className="flex flex-col gap-2 sm:flex-row md:col-span-12 lg:col-span-3 lg:flex-col">
          <BentoTile href="/docs/switch" label="Switch" className="min-h-28 flex-1 py-4 lg:flex-none">
            <div className="flex items-center gap-4">
              <Switch
                checked={switchOn}
                onCheckedChange={(v) => setSwitchOn(Boolean(v))}
                aria-label={t({ en: "Instant sync", zh: "实时同步" })}
              />
              <Checkbox
                checked={checked}
                onCheckedChange={(v) => setChecked(Boolean(v))}
                aria-label={t({ en: "Enable shortcuts", zh: "启用快捷键" })}
              />
            </div>
          </BentoTile>

          <BentoTile href="/docs/avatar" label="Avatar" className="min-h-46 flex-1">
            <AvatarGroup size="md">
              {TEAM_SEEDS.map((seed) => (
                <GeneratedAvatar key={seed} seed={seed} background="circle" />
              ))}
              <AvatarGroupCount>+5</AvatarGroupCount>
            </AvatarGroup>
          </BentoTile>
        </div>

        {/* Band 3 */}
        <BentoTile href="/docs/toast" label="Toast" className="min-h-56 md:col-span-4 lg:col-span-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast.add({
                title: t({ en: "Build succeeded", zh: "构建完成" }),
                description: t({ en: "All tokens and checks passed.", zh: "全部令牌与校验均已通过。" }),
                type: "success",
              })
            }
          >
            <BellIcon data-icon="inline-start" />
            <T en="Show toast" zh="触发提示" />
          </Button>
        </BentoTile>

        <BentoTile href="/docs/tabs" label="Tabs" className="min-h-56 md:col-span-8 lg:col-span-5">
          <div className="w-full max-w-xs">
            <Tabs defaultValue="tokens">
              <TabsList>
                <TabsTab value="tokens"><T en="Tokens" zh="变量" /></TabsTab>
                <TabsTab value="motion"><T en="Motion" zh="动效" /></TabsTab>
                <TabsTab value="a11y"><T en="A11y" zh="无障碍" /></TabsTab>
              </TabsList>
              <TabsPanel value="tokens" className="pt-2 text-ui text-muted-foreground">
                <T en="Semantic roles tuned for light and dark." zh="专为浅色与深色模式调校的语义变量。" />
              </TabsPanel>
              <TabsPanel value="motion" className="pt-2 text-ui text-muted-foreground">
                <T en="Bounce-free springs gated on reduced motion." zh="无回弹弹簧动效，适配减少动态效果偏好。" />
              </TabsPanel>
              <TabsPanel value="a11y" className="pt-2 text-ui text-muted-foreground">
                <T en="Keyboard focus, ARIA and 24px touch targets." zh="内置键盘焦点、ARIA 语义与 24px 触控热区。" />
              </TabsPanel>
            </Tabs>
          </div>
        </BentoTile>

        <BentoTile href="/docs/colors" label="Colors" className="min-h-56 md:col-span-12 lg:col-span-4">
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
