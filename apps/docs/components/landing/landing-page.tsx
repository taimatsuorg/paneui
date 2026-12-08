"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { categoryIcons, categorySlug } from "@/components/docs/category-icons"
import { InstallCommand } from "@/components/docs/install-command"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { ThemeSegmentedControl } from "@/components/docs/theme-controls"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { T } from "@/lib/site-locale"
import { Button } from "@paneui/ui/components/button"
import { cn } from "@paneui/ui/lib/utils"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

const CATEGORY_ZH: Record<string, string> = {
  Components: "基础组件",
  Blocks: "组合组件",
  Screens: "页面",
}

function CategoryVignette({ category }: { category: string }) {
  if (category === "Components") {
    return (
      <div aria-hidden className="flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-control bg-primary px-2.5 text-ui-xs font-medium text-primary-foreground shadow-primary">
            Button
          </span>
          <span className="inline-flex h-6 items-center rounded-control bg-background px-2.5 text-ui-xs font-medium text-muted-foreground shadow-raised">
            Outline
          </span>
          <span className="inline-flex h-5 w-9 items-center rounded-full bg-primary p-0.5 shadow-well">
            <span className="ms-auto size-4 rounded-full bg-primary-foreground shadow-raised" />
          </span>
        </div>
        <div className="inline-flex items-center gap-1 rounded-control bg-muted p-0.5 shadow-border">
          <span className="rounded-control-md bg-card px-2 py-0.5 text-ui-2xs font-medium text-foreground shadow-raised">
            Tokens
          </span>
          <span className="px-2 py-0.5 text-ui-2xs text-muted-foreground">Motion</span>
          <span className="px-2 py-0.5 text-ui-2xs text-muted-foreground">A11y</span>
        </div>
      </div>
    )
  }

  if (category === "Blocks") {
    return (
      <div aria-hidden className="w-full max-w-56 rounded-2xl bg-surface-recessed p-4 shadow-border">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-info" />
            <span className="h-2 w-24 rounded-full bg-foreground/20" />
            <span className="ms-auto h-4 w-9 rounded-full bg-info-subtle shadow-border" />
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-success" />
            <span className="h-2 w-16 rounded-full bg-foreground/15" />
            <span className="ms-auto h-4 w-11 rounded-full bg-success-subtle shadow-border" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div aria-hidden className="flex h-20 w-full max-w-56 gap-2 rounded-2xl bg-shell p-4 shadow-border">
      <div className="flex w-10 shrink-0 flex-col gap-1.5">
        <span className="h-2 w-full rounded-full bg-foreground/20" />
        <span className="h-1.5 w-8 rounded-full bg-foreground/12" />
        <span className="h-1.5 w-7 rounded-full bg-foreground/10" />
      </div>
      <div className="flex-1 rounded-inner bg-background p-2 shadow-raised">
        <div className="flex flex-col gap-1.5">
          <span className="h-2 w-16 rounded-full bg-foreground/20" />
          <span className="h-1.5 w-full rounded-full bg-foreground/10" />
          <span className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
        </div>
      </div>
    </div>
  )
}

/**
 * Focused full-viewport landing view: a 2/3-height Hero showcase card on top
 * followed by three equal cards linking to Components, Blocks, and Screens.
 */
export function LandingPage({
  categories,
}: {
  categories: { category: string; count: number }[]
}) {
  return (
    <div className="flex min-h-[calc(100svh-1rem)] w-full flex-col gap-2 md:grid md:min-h-[calc(100dvh-1.5rem)] md:grid-rows-[minmax(28rem,2fr)_minmax(14rem,1fr)] md:gap-3">
      {/* Top 2/3 enlarged hero card */}
      <section className="relative flex min-h-[58svh] flex-col items-center justify-center overflow-hidden rounded-3xl bg-card p-6 shadow-raised md:min-h-0 md:p-12">
        <div className="absolute top-4 end-4 z-10 flex items-center gap-1.5">
          <ThemeSegmentedControl />
          <LanguageToggle />
        </div>

        <div className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
          <div className="flex items-center justify-center gap-3.5">
            <PaneuiLogo size={48} className="text-foreground" />
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl">
              PaneUI
            </h1>
          </div>

          <p className="max-w-md text-sm text-pretty text-muted-foreground sm:text-base">
            <T en="Desktop-density React components you own." zh="面向桌面密度的开源 React 组件库。" />
          </p>

          <InstallCommand
            args={`add @${REGISTRY_NAME}/theme @${REGISTRY_NAME}/button`}
            className="w-full max-w-lg text-start"
          />

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>
              <T en="Get started" zh="开始使用" />
              <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
              aria-label="GitHub"
            >
              <GithubLogo className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom 1/3 three category entry cards */}
      <nav aria-label="Catalog" className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3">
        {categories.map((entry) => {
          const Icon = categoryIcons[entry.category]
          const href = `/${categorySlug(entry.category)}`
          return (
            <Link
              key={entry.category}
              href={href}
              data-slot="home-category-card"
              className={cn(
                "group/card relative flex min-h-48 min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-card p-6 shadow-raised transition-shadow duration-150 outline-none hover:shadow-raised-hover focus-visible:ring-2 focus-visible:ring-ring"
              )}
            >
              <div className="flex flex-1 items-center justify-center py-2">
                <CategoryVignette category={entry.category} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-3">
                <span className="flex min-w-0 items-center gap-2 text-ui-lg font-medium text-foreground">
                  {Icon && <Icon size={16} className="shrink-0 text-muted-foreground transition-colors group-hover/card:text-foreground" />}
                  <span className="truncate">
                    <T en={entry.category} zh={CATEGORY_ZH[entry.category] ?? entry.category} />
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-ui-xs text-muted-foreground tabular-nums transition-colors group-hover/card:text-foreground">
                  <span>{entry.count}</span>
                  <ArrowUpRightIcon size={14} className="rtl:-scale-x-100" />
                </span>
              </div>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
