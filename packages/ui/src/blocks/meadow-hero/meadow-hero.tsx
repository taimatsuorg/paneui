"use client"

import * as React from "react"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"

import { Button } from "@paneui/ui/components/button"
import { cn } from "@paneui/ui/lib/utils"

import { Meadow, useMeadowMode } from "./meadow"

/** Atmosphere for the quiet upper half, which the bottom-positioned terrain canvas does not cover. */
function SkyAtmosphere({ mode }: { mode: "day" | "night" }) {
  if (mode === "day") {
    return (
      <div
        aria-hidden
        data-slot="meadow-day-sky"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 18% 24%, rgba(255,229,174,0.26), transparent 42%), radial-gradient(ellipse at 82% 22%, rgba(171,211,249,0.3), transparent 46%), linear-gradient(to bottom, rgba(255,255,255,0.86), rgba(235,245,253,0.36) 52%, transparent 82%)",
        }}
      >
        <span className="absolute top-[12%] left-[6%] h-24 w-[42%] rounded-full bg-white/45 blur-3xl" />
        <span
          className="absolute top-[22%] right-[4%] h-28 w-[38%] rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(217,235,250,0.35)" }}
        />
      </div>
    )
  }
  return (
    <div
      aria-hidden
      data-slot="meadow-night-sky"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 18%, rgba(86,109,181,0.24), transparent 64%), linear-gradient(to bottom, rgba(7,18,41,0.98) 0%, rgba(10,26,55,0.88) 45%, rgba(16,43,67,0.28) 82%, rgba(16,43,67,0) 100%)",
        maskImage: "linear-gradient(to bottom, black 64%, transparent 100%)",
      }}
    >
      <svg
        data-slot="meadow-moon"
        viewBox="0 0 64 64"
        style={{
          position: "absolute",
          top: "14%",
          right: "12%",
          width: 48,
          height: 48,
          transform: "rotate(-12deg)",
          filter: "drop-shadow(0 0 14px rgba(229,250,255,0.58))",
        }}
      >
        <path d="M38 4a26 26 0 1 0 18 46A22 22 0 0 1 38 4Z" style={{ fill: "#fff8d9" }} />
      </svg>
    </div>
  )
}

export type MeadowHeroProps = Omit<React.ComponentPropsWithoutRef<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  /** `auto` follows the document's `.dark` class. */
  mode?: "day" | "night" | "auto"
  seed?: number
  animated?: boolean
  butterflies?: boolean
  fireflies?: boolean
  contentClassName?: string
}

/** A full-width hero over a living meadow, with moonlight and fireflies after dark. */
export function MeadowHero({
  title = "The Foundation for your Design System",
  description = "Composable, accessible components with thoughtful defaults. Copy the source into your app and make it your own.",
  primaryAction,
  secondaryAction,
  mode = "auto",
  seed = 28,
  animated = true,
  butterflies = true,
  fireflies = true,
  contentClassName,
  className,
  style,
  children,
  ...props
}: MeadowHeroProps) {
  const resolvedMode = useMeadowMode(mode)
  return (
    <section
      data-slot="meadow-hero"
      className={cn(
        "relative isolate min-h-170 w-full overflow-hidden bg-white text-black dark:bg-background dark:text-white",
        className,
      )}
      style={{ ...style, ...(resolvedMode === "night" ? { backgroundColor: "#071229" } : {}) }}
      {...props}
    >
      <Meadow
        mode={mode}
        seed={seed}
        animated={animated}
        butterflies={butterflies}
        fireflies={fireflies}
        className="absolute inset-x-0 bottom-0 z-0 h-[76%] w-full"
      />
      <SkyAtmosphere mode={resolvedMode} />
      <div
        data-slot="meadow-hero-content"
        className={cn(
          "relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 pt-[clamp(140px,20vh,220px)] text-center",
          contentClassName,
        )}
      >
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description && <p className="max-w-2xl text-ui-lg text-pretty text-black/60 dark:text-white/65">{description}</p>}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
          {primaryAction ?? (
            <Button size="xl" className="rounded-full px-6 shadow-none">
              Get Started
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
          {secondaryAction ?? (
            <Button
              variant="secondary"
              size="xl"
              className="rounded-full border border-black/10 bg-white/85 px-5 text-black shadow-none backdrop-blur-xl hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              <SparklesIcon data-icon="inline-start" />
              Onboard your agent
            </Button>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}

export { Meadow } from "./meadow"
export type { MeadowProps } from "./meadow"
