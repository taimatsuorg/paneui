"use client"

import * as React from "react"
import Link from "next/link"

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BellIcon,
  ZapIcon,
  BookmarkIcon,
  BotIcon,
  CalendarIcon,
  ChartBarIcon,
  MessageCircleIcon,
  CircleCheckIcon,
  ClockIcon,
  CodeIcon,
  CopyIcon,
  FileIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  ServerIcon,
  SettingsIcon,
  ShapesIcon,
  SparklesIcon,
  StarIcon,
  SquareTerminalIcon,
  CircleXIcon,
} from "kubai-icons-react/line"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@paneui/ui/components/input-group"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { cn } from "@paneui/ui/lib/utils"
import { ICONS_HREF } from "@/components/docs/docs-pages"
import { CommandPill } from "@/components/docs/install-command"
import { SKILL_EXAMPLES } from "@/components/docs/skill-examples"
import { useT, type Localized } from "@/lib/site-locale"

import { FRAME } from "./landing-chrome"

type AgentTab = "skill" | "docs" | "icons"

const SKILL_RULES: readonly {
  id: string
  title: Localized
  why: Localized
  goodCode: string
  badCode: string
}[] = [
  {
    id: "colour-with-theme-tokens",
    title: { en: "Colour with theme tokens", zh: "颜色使用主题变量" },
    why: { en: "Tokens adapt across light, dark, and accent presets.", zh: "变量会跟随主题色预设和深浅模式自动变化。" },
    goodCode: "bg-success-subtle text-success-text",
    badCode: ["bg-emerald", "-100 text-emerald", "-700"].join(""),
  },
  {
    id: "elevate-with-shadow-tokens-not-borders-plus-shadows",
    title: { en: "Elevate with shadow tokens", zh: "用阴影变量提升层级" },
    why: { en: "Each elevation token already carries a uniform hairline.", zh: "阴影变量自带均匀细线，叠加边框会让边缘变粗。" },
    goodCode: "bg-card shadow-raised",
    badCode: ["bg-card ", "border ", "shadow-md"].join(""),
  },
  {
    id: "keep-nested-radii-concentric",
    title: { en: "Keep nested radii concentric", zh: "嵌套圆角保持同心" },
    why: { en: "Inner radius tracks the outer frame padding automatically.", zh: "内层圆角跟随外层内边距同心缩放。" },
    goodCode: "frame-xl frame-p-2 → rounded-inner",
    badCode: "rounded-xl p-2 → rounded-xl",
  },
]

const SAMPLE_ICONS = [
  { name: "home", Icon: HomeIcon },
  { name: "search", Icon: SearchIcon },
  { name: "settings", Icon: SettingsIcon },
  { name: "terminal", Icon: SquareTerminalIcon },
  { name: "folder", Icon: FolderIcon },
  { name: "chat", Icon: MessageCircleIcon },
  { name: "sparkles", Icon: SparklesIcon },
  { name: "chart", Icon: ChartBarIcon },
  { name: "bell", Icon: BellIcon },
  { name: "inbox", Icon: InboxIcon },
  { name: "calendar", Icon: CalendarIcon },
  { name: "clock", Icon: ClockIcon },
  { name: "bot", Icon: BotIcon },
  { name: "server", Icon: ServerIcon },
  { name: "code", Icon: CodeIcon },
  { name: "copy", Icon: CopyIcon },
  { name: "bookmark", Icon: BookmarkIcon },
  { name: "bolt", Icon: ZapIcon },
  { name: "star", Icon: StarIcon },
  { name: "shapes", Icon: ShapesIcon },
] as const

const LLMS_SAMPLE = `# PaneUI

> Source-owned React components for desktop-class app interfaces.

## Guides
- Introduction: https://paneui.dev/docs.md
- Installation: https://paneui.dev/docs/installation.md
- Theming tokens: https://paneui.dev/docs/theming.md
- Design skill: https://paneui.dev/docs/skill.md

## Registry items (194)
- app-shell: https://paneui.dev/docs/app-shell.md
- agent-composer: https://paneui.dev/docs/agent-composer.md
- command-palette: https://paneui.dev/docs/command-palette.md
- data-table: https://paneui.dev/docs/data-table.md`

/**
 * Showcases PaneUI's built-in agent tooling: verifiable design skill rules, static /docs/*.md + /llms.txt, and the Icons MCP.
 */
export function AgentBand() {
  const t = useT()
  const [tab, setTab] = React.useState<AgentTab>("skill")
  const [ruleId, setRuleId] = React.useState<string>(SKILL_RULES[0].id)
  const [iconQuery, setIconQuery] = React.useState("")

  const example = SKILL_EXAMPLES[ruleId]
  const iq = iconQuery.trim().toLowerCase()
  const icons = iq ? SAMPLE_ICONS.filter((i) => i.name.includes(iq)) : SAMPLE_ICONS

  return (
    <section aria-labelledby="agent-title" className={`${FRAME} flex flex-col gap-6`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-1.5">
          <h2 id="agent-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t({ en: "Give your coding agent your design taste", zh: "让编码智能体遵循同一套设计品味" })}
          </h2>
          <p className="text-ui-lg text-pretty text-muted-foreground">
            {t({
              en: "Verifiable design rules, static Markdown twins, and an MCP icon catalog.",
              zh: "可校验的设计规则、静态 Markdown 文档镜像，以及 MCP 图标目录。",
            })}
          </p>
        </div>

        <div className="max-w-full overflow-x-auto pb-1 scrollbar-none">
          <SegmentedControl
            size="sm"
            value={tab}
            onValueChange={(v) => setTab(v as AgentTab)}
            aria-label={t({ en: "Agent tools", zh: "智能体能力" })}
          >
            <SegmentedControlItem value="skill">
              <SparklesIcon data-icon="inline-start" />
              {t({ en: "Design skill", zh: "设计技能" })}
            </SegmentedControlItem>
            <SegmentedControlItem value="docs">
              <FileIcon data-icon="inline-start" />
              {t({ en: "Docs & /llms.txt", zh: "文档与 /llms.txt" })}
            </SegmentedControlItem>
            <SegmentedControlItem value="icons">
              <ShapesIcon data-icon="inline-start" />
              {t({ en: "Icons MCP", zh: "图标 MCP" })}
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="tile frame-p-2">
        {tab === "skill" && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 rounded-inner bg-background p-4 shadow-border sm:p-5 lg:col-span-5">
              <div className="flex flex-col gap-1.5" role="radiogroup" aria-label={t({ en: "Skill rules", zh: "设计规则" })}>
                {SKILL_RULES.map((rule) => {
                  const selected = rule.id === ruleId
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setRuleId(rule.id)}
                      className={cn(
                        "flex cursor-pointer flex-col gap-0.5 rounded-lg p-3 text-start transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected ? "bg-shell shadow-border" : "hover:bg-fill-hover"
                      )}
                    >
                      <span className="text-ui font-semibold text-foreground">{t(rule.title)}</span>
                      <span className="text-ui-sm text-pretty text-muted-foreground">{t(rule.why)}</span>
                    </button>
                  )
                })}
              </div>

              <div className="flex flex-col gap-2.5">
                <CommandPill command="npx skills add taimatsuorg/paneui --skill paneui-design" className="text-ui-xs" />
                <div>
                  <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/docs/skill" />}>
                    {t({ en: "Explore all 29 rules", zh: "查看全部 29 条规则" })}
                    <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {example && example.kind === "live" && (() => {
                const activeRule = SKILL_RULES.find((r) => r.id === ruleId) ?? SKILL_RULES[0]
                return (
                  <>
                    <div className="frame-lg frame-p-3 flex flex-col gap-3 bg-background shadow-border">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-ui-sm font-medium text-success-text">
                          <CircleCheckIcon size={15} />
                          {t({ en: "Recommended", zh: "推荐" })}
                        </span>
                        <span className="rounded-full bg-success-subtle px-2 py-0.5 text-ui-2xs font-medium text-success-text">
                          {t({ en: "Pass", zh: "通过" })}
                        </span>
                      </div>
                      <div className="flex min-h-44 flex-1 items-center justify-center rounded-inner bg-shell/70 p-6 shadow-border">
                        {example.good}
                      </div>
                      <code className="truncate rounded-md bg-code px-2.5 py-1.5 font-mono text-ui-xs text-foreground shadow-border">
                        {activeRule.goodCode}
                      </code>
                    </div>
                    <div className="frame-lg frame-p-3 flex flex-col gap-3 bg-background shadow-border">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-ui-sm font-medium text-destructive-text">
                          <CircleXIcon size={15} />
                          {t({ en: "Avoid", zh: "避免" })}
                        </span>
                        <span className="rounded-full bg-destructive-subtle px-2 py-0.5 text-ui-2xs font-medium text-destructive-text">
                          {t({ en: "Flagged", zh: "告警" })}
                        </span>
                      </div>
                      <div className="flex min-h-44 flex-1 items-center justify-center rounded-inner bg-shell/70 p-6 shadow-border">
                        {example.bad}
                      </div>
                      <code className="truncate rounded-md bg-code px-2.5 py-1.5 font-mono text-ui-xs text-muted-foreground shadow-border">
                        {activeRule.badCode}
                      </code>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        )}

        {tab === "docs" && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 rounded-inner bg-background p-5 shadow-border lg:col-span-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="sm" className="tabular-nums">
                    200 .md
                  </Badge>
                  <Badge variant="success" size="sm" className="tabular-nums">
                    {t({ en: "0 audit findings", zh: "0 条审计问题" })}
                  </Badge>
                </div>
                <h3 className="font-heading text-lg font-semibold text-balance">
                  {t({ en: "Clean Markdown on every route", zh: "每个路由都有纯净 Markdown 镜像" })}
                </h3>
                <p className="text-ui text-pretty text-muted-foreground">
                  {t({
                    en: "Every guide and component page publishes a plain .md file alongside /llms.txt so agents read exact props without scraping HTML.",
                    zh: "每篇指南与组件页都同步输出 .md 文件和 /llms.txt 索引，智能体无需解析网页即可读取完整 API。",
                  })}
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <CommandPill command="curl -s https://paneui.dev/llms.txt" />
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" nativeButton={false} render={<a href="/llms.txt" target="_blank" rel="noreferrer" />}>
                    llms.txt
                    <ArrowUpRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                  </Button>
                  <Button variant="secondary" size="sm" nativeButton={false} render={<Link href="/docs/cli" />}>
                    {t({ en: "CLI & registry", zh: "CLI 与组件库" })}
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-inner bg-code p-5 shadow-border lg:col-span-7">
              <div className="mb-3 flex items-center justify-between text-ui-xs text-muted-foreground">
                <span className="font-mono">/llms.txt</span>
                <span className="tabular-nums">194 items</span>
              </div>
              <pre className="overflow-x-auto font-mono text-ui-xs leading-relaxed text-foreground/90">{LLMS_SAMPLE}</pre>
            </div>
          </div>
        )}

        {tab === "icons" && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 rounded-inner bg-background p-5 shadow-border lg:col-span-5">
              <div className="flex flex-col gap-2">
                <Badge variant="chip" size="sm" className="w-fit tabular-nums">
                  {t({ en: "3,100+ icons · MIT", zh: "3,100+ 图标 · MIT" })}
                </Badge>
                <h3 className="font-heading text-lg font-semibold text-balance">
                  {t({ en: "Kubai Icons line set", zh: "Kubai Icons 线性图标集" })}
                </h3>
                <p className="text-ui text-pretty text-muted-foreground">
                  {t({
                    en: "All PaneUI components and templates import icons from kubai-icons-react/line for uniform stroke weight and hover motion.",
                    zh: "所有 PaneUI 组件与模板统一从 kubai-icons-react/line 引入线性图标，保持一致的描边粗细与悬停微动效。",
                  })}
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <CommandPill command="pnpm add kubai-icons-react" />
                <div>
                  <Button variant="outline" size="sm" nativeButton={false} render={<a href={ICONS_HREF} target="_blank" rel="noreferrer" />}>
                    {t({ en: "Open Kubai Icons", zh: "打开 Kubai Icons" })}
                    <ArrowUpRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-inner bg-background p-4 shadow-border sm:p-5 lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <InputGroup size="sm" className="w-full max-w-xs">
                  <InputGroupAddon>
                    <SearchIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    value={iconQuery}
                    onChange={(e) => setIconQuery(e.target.value)}
                    placeholder={t({ en: "Filter sample icons…", zh: "筛选示例图标…" })}
                    aria-label={t({ en: "Filter sample icons", zh: "筛选示例图标" })}
                  />
                </InputGroup>
                <span className="shrink-0 text-ui-xs text-muted-foreground tabular-nums">
                  {t({ en: `${icons.length} shown`, zh: `${icons.length} 个` })}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {icons.map(({ name, Icon }) => (
                  <div
                    key={name}
                    title={name}
                    className="flex aspect-square items-center justify-center rounded-lg bg-shell text-foreground/85 shadow-border"
                  >
                    <Icon size={18} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
