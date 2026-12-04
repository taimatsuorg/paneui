"use client"

import Link from "next/link"

import { ArrowRightIcon } from "@paneui/ui/icons"
import { Button } from "@paneui/ui/components/button"
import { CommandCopy } from "@paneui/ui/components/command-copy"
import { CLI_PACKAGE } from "@/components/docs/install-command"
import { useT } from "@/lib/site-locale"

import { FRAME } from "./landing-chrome"

const COMMAND = `npx ${CLI_PACKAGE}@latest init`

/**
 * The first screen is centred type on the clean canvas: headline, actions, and the install command.
 */
export function Hero() {
  const t = useT()
  return (
    <section aria-labelledby="hero-title" className={`${FRAME} pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pb-20`}>
      {/* Painted on the first frame: nothing on the first screen waits for the island to hydrate or animate in. */}
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h1 id="hero-title" className="font-heading text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
          {t({ en: "React components for app interfaces", zh: "为应用界面而做的 React 组件" })}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>
            {t({ en: "Get started", zh: "开始使用" })}
            <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
          </Button>
          <Button size="lg" variant="secondary" nativeButton={false} render={<a href="#components" />}>
            {t({ en: "Browse components", zh: "浏览组件" })}
          </Button>
        </div>
        <CommandCopy command={COMMAND} className="w-full max-w-md" />
      </div>
    </section>
  )
}
