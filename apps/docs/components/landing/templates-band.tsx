"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowRightIcon, ArrowUpRightIcon } from "kubai-icons-react/line"
import { Button } from "@paneui/ui/components/button"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { useT } from "@/lib/site-locale"

import { FRAME } from "./landing-chrome"

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const DESCRIPTION_ZH: Record<string, string> = {
  saas: "产品官网与后台仪表盘的一整套页面。",
  vscode: "在浏览器里编辑项目、查看终端的桌面布局。",
  "agent-workspace": "与编码智能体协作并审阅改动的双栏工作区。",
  docs: "带全局搜索、导航栏与目录大纲的文档站。",
  blog: "按年份归档文章的简洁博客模板。",
  "team-chat": "带频道、私信与话题串的团队协作聊天。",
  "muse-bot": "带持续对话、后台动态、目标追踪与权限审批的个人 AI 助手。",
}

/**
 * Interactive preview switcher for full-screen PaneUI templates using pre-rendered light/dark captures.
 */
export function TemplatesBand({ templates }: { templates: TemplateCard[] }) {
  const t = useT()
  const [selected, setSelected] = React.useState(templates[0]?.name ?? "saas")
  const active = templates.find((tpl) => tpl.name === selected) ?? templates[0]

  if (!active) return null

  const zhDesc = DESCRIPTION_ZH[active.name]
  const caption = typeof active.description === "string" && zhDesc
    ? t({ en: active.description, zh: zhDesc })
    : t(active.description)

  return (
    <section aria-labelledby="templates-title" className={`${FRAME} flex flex-col gap-6`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-1.5">
          <h2 id="templates-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t({ en: "Whole apps, ready to adapt", zh: "开箱即用的完整应用模板" })}
          </h2>
          <p className="text-ui-lg text-pretty text-muted-foreground">
            {t({
              en: "Install a full multi-route interface with one command and edit every file directly.",
              zh: "一条命令安装多页面应用框架，所有源码直接归你定制。",
            })}
          </p>
        </div>

        <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/docs/templates" />}>
          {t({ en: `View all ${templates.length} templates`, zh: `查看全部 ${templates.length} 个模板` })}
          <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
        </Button>
      </div>

      <div className="tile frame-p-2 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 py-0.5">
          <div className="max-w-full overflow-x-auto scrollbar-none">
            <SegmentedControl
              size="sm"
              value={active.name}
              onValueChange={(v) => setSelected(String(v))}
              aria-label={t({ en: "Template selector", zh: "选择模板" })}
            >
              {templates.map((tpl) => (
                <SegmentedControlItem key={tpl.name} value={tpl.name}>
                  {tpl.title}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="secondary"
              size="sm"
              nativeButton={false}
              render={<a href={`${BASE_PATH}/templates/${active.name}/`} target="_blank" rel="noreferrer" />}
            >
              {t({ en: "Live preview", zh: "在线预览" })}
              <ArrowUpRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
            </Button>
            <Button size="sm" nativeButton={false} render={<Link href={`/docs/${active.name}`} />}>
              {t({ en: "Details", zh: "详情" })}
            </Button>
          </div>
        </div>

        <Link
          href={`/docs/${active.name}`}
          aria-label={active.title}
          className="group/tpl block overflow-hidden rounded-inner bg-background shadow-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center justify-between border-b border-border bg-shell/60 px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
            </div>
            <span className="rounded-md bg-background px-2.5 py-0.5 font-mono text-ui-2xs text-muted-foreground shadow-border">
              /templates/{active.name}/
            </span>
            <span className="w-9" aria-hidden />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- static JPG captures rendered natively for CSS light/dark toggling */}
          <img
            src={`${BASE_PATH}/templates-shots/${active.name}-light.jpg`}
            alt={active.title}
            width={1440}
            height={900}
            className="media-outline block w-full dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- static JPG captures rendered natively for CSS light/dark toggling */}
          <img
            src={`${BASE_PATH}/templates-shots/${active.name}-dark.jpg`}
            alt={active.title}
            width={1440}
            height={900}
            className="media-outline hidden w-full dark:block"
          />
        </Link>

        <div className="flex flex-wrap items-baseline justify-between gap-2 px-2 py-1">
          <span className="text-ui font-semibold text-foreground">{active.title}</span>
          <span className="text-ui-sm text-pretty text-muted-foreground">{caption}</span>
        </div>
      </div>
    </section>
  )
}
