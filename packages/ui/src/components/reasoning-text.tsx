"use client"

import { useLocale, localeLabels, type LocaleLabels } from "@paneui/ui/components/locale-provider"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@paneui/ui/lib/utils"

const SHIMMER_CSS =
  "@keyframes qy-text-shimmer{from{background-position:100% 0}to{background-position:0% 0}}" +
  "@media (prefers-reduced-motion: reduce){[data-slot=shimmer-text]{animation:none!important;background-position:50% 0!important}}"

function ShimmerText({ duration = 1.8, className, style, ...props }: React.HTMLAttributes<HTMLSpanElement> & { duration?: number }) {
  return (
    <>
      <style href="qy-text-shimmer" precedence="default">
        {SHIMMER_CSS}
      </style>
      <span
        data-slot="shimmer-text"
        className={cn(
          "inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text]",
          "[--shimmer-base:color-mix(in_oklch,var(--muted-foreground)_78%,transparent)] [--shimmer-highlight:var(--foreground)]",
          className
        )}
        style={{
          backgroundImage:
            "linear-gradient(100deg, var(--shimmer-base) 40.91%, var(--shimmer-highlight) 46.82%, var(--shimmer-highlight) 53.18%, var(--shimmer-base) 59.09%)",
          backgroundSize: "256.7% 100%",
          animation: `qy-text-shimmer ${duration}s cubic-bezier(0.4,0.1,0.6,0.9) infinite`,
          ...style,
        }}
        {...props}
      />
    </>
  )
}

/** Terminal frame sets, the spinners CLI agents tick through. */
const SPINNER_FRAMES = {
  braille: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  dots: ["⣾", "⣽", "⣻", "⢿", "⡿", "⣟", "⣯", "⣷"],
  line: ["|", "/", "-", "\\"],
  star: ["✶", "✸", "✹", "✺", "✹", "✸"],
} as const

type AsciiSpinnerKind = keyof typeof SPINNER_FRAMES

type AsciiSpinnerProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Which frame set to cycle. */
  kind?: AsciiSpinnerKind
  /** Milliseconds per frame. */
  interval?: number
}

/** A monospace glyph that ticks through terminal spinner frames. Decorative. */
function AsciiSpinner({ kind = "braille", interval = 80, className, ...props }: AsciiSpinnerProps) {
  const reduce = useReducedMotion()
  const frames = SPINNER_FRAMES[kind]
  const [frame, setFrame] = React.useState(0)

  React.useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setFrame((f) => (f + 1) % frames.length), interval)
    return () => window.clearInterval(id)
  }, [frames.length, interval, reduce])

  return (
    <span
      aria-hidden
      data-slot="ascii-spinner"
      className={cn(
        "inline-grid w-[1.1em] shrink-0 place-items-center font-mono leading-none text-primary-text",
        reduce && "animate-pulse",
        className
      )}
      {...props}
    >
      {frames[reduce ? 0 : frame]}
    </span>
  )
}

function getDefaultPhrases(l10n: LocaleLabels = localeLabels.en) {
  return ([l10n.thinking, l10n.readingTheContext, l10n.weighingTheOptions, l10n.draftingAReply])
}


type ReasoningTextProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Phrases cycled while the agent works. A single phrase never changes. */
  phrases?: string[]
  /** Milliseconds each phrase stays up. */
  interval?: number
  /** Controlled phrase index; when set, the component stops cycling on its own. */
  index?: number
  /** Seconds per shimmer sweep. */
  shimmerDuration?: number
  /** Leading glyph. Defaults to a braille ASCII spinner; pass `null` to hide. */
  indicator?: React.ReactNode
  /** Spinner frame set used by the default indicator. */
  spinner?: AsciiSpinnerKind
  /** Append an ellipsis to every phrase. */
  ellipsis?: boolean
}

const SWAP_TRANSITION = { type: "spring", stiffness: 460, damping: 34, mass: 0.6 } as const

/**
 * Shimmering "the agent is reasoning" copy: an ASCII spinner and a phrase that
 * swaps smoothly as each step advances.
 */
function ReasoningText({
  phrases,
  interval = 2400,
  index,
  shimmerDuration = 1.8,
  indicator,
  spinner = "braille",
  ellipsis = true,
  className,
  ...props
}: ReasoningTextProps) {
  const l10n = useLocale().labels
  if (phrases === undefined) phrases = getDefaultPhrases(l10n)

  const reduce = useReducedMotion()
  const [internal, setInternal] = React.useState(0)
  const controlled = index !== undefined
  const count = phrases.length

  React.useEffect(() => {
    if (controlled || count < 2) return
    const id = window.setInterval(() => setInternal((i) => (i + 1) % count), interval)
    return () => window.clearInterval(id)
  }, [controlled, count, interval])

  const active = count ? ((controlled ? index! : internal) % count + count) % count : 0
  const phrase = (phrases[active] ?? "") + (ellipsis ? "…" : "")

  const body = (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence initial={false} mode="popLayout">
        {/* design-check-ignore exit-subtle -- the status line rolls up out of its one-line slot; the travel is the effect */}
        <motion.span
          key={phrase}
          className="col-start-1 row-start-1 whitespace-pre"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "70%", filter: "blur(4px)" }}
          animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-70%", filter: "blur(4px)" }}
          transition={reduce ? { duration: 0.15 } : SWAP_TRANSITION}
        >
          <ShimmerText duration={shimmerDuration}>{phrase}</ShimmerText>
        </motion.span>
      </AnimatePresence>
    </span>
  )

  return (
    <span
      role="status"
      aria-live="polite"
      data-slot="reasoning-text"
      className={cn("inline-flex items-center gap-2 text-ui font-medium text-muted-foreground", className)}
      {...props}
    >
      {indicator === undefined ? <AsciiSpinner kind={spinner} /> : indicator}
      <span className="sr-only">{phrase}</span>
      <span aria-hidden className="min-w-0">
        {body}
      </span>
    </span>
  )
}

export { ReasoningText, AsciiSpinner, type ReasoningTextProps, type AsciiSpinnerProps, type AsciiSpinnerKind }
