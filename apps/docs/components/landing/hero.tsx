"use client"

import Link from "next/link"

import { ArrowRightIcon } from "kubai-icons-react/line"
import { Button } from "@paneui/ui/components/button"
import { CommandCopy } from "@paneui/ui/components/command-copy"
import { CLI_PACKAGE } from "@/components/docs/install-command"
import { useT } from "@/lib/site-locale"

import { FRAME } from "./landing-chrome"

const COMMAND = `npx ${CLI_PACKAGE}@latest init`

/**
 * The first screen is centred type on the clean canvas: eyebrow badge, headline, one-line subtitle, actions, and the install command.
 */
export function Hero({ total }: { total: number }) {
  const t = useT()
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-border/60 bg-linear-to-b from-shell/60 to-background"
    >
      <div className={`${FRAME} pt-14 pb-12 sm:pt-22 sm:pb-16`}>
        {/* Painted on the first frame: nothing on the first screen waits for the island to hydrate or animate in. */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <Link
            href="/docs/skill"
            className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-ui-xs font-medium text-muted-foreground shadow-border transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden className="signal-lamp" />
            <span>{t({ en: "Design skill · 29 rules + CLI", zh: "设计技能 · 29 条规则与 CLI" })}</span>
            <ArrowRightIcon size={13} className="rtl:-scale-x-100" />
          </Link>

          <h1 id="hero-title" className="font-heading text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
            {t({ en: "React components for app interfaces", zh: "为应用界面而做的 React 组件" })}
          </h1>

          <p className="max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            {t({
              en: "Source-owned desktop UI, agent blocks, and a verifiable design skill.",
              zh: "源码交付的桌面级组件、智能体交互块与可校验的设计规范。",
            })}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>
              {t({ en: "Get started", zh: "开始使用" })}
              <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
            </Button>
            <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/docs/components" />}>
              <span>{t({ en: "Browse all", zh: "浏览全部" })}</span>
              <span className="text-muted-foreground tabular-nums">{total}</span>
            </Button>
          </div>

          <CommandCopy command={COMMAND} className="w-full max-w-md pt-1" />

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pt-2 text-ui-sm text-muted-foreground">
            <span>{t({ en: "Copy-paste source", zh: "源码直接交付" })}</span>
            <span aria-hidden className="text-border-strong">·</span>
            <span>{t({ en: "Light, dark & 6 accents", zh: "浅/深色与 6 套强调色" })}</span>
            <span aria-hidden className="text-border-strong">·</span>
            <span>{t({ en: "WCAG AA verified", zh: "全量 AA 对比度校验" })}</span>
            <span aria-hidden className="text-border-strong">·</span>
            <span>{t({ en: "CLI + Icons MCP", zh: "CLI 与图标 MCP" })}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
