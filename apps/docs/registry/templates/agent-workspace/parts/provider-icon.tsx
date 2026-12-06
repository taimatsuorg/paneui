import { ClaudeAI, Gemini, OpenAIDark, OpenAILight } from "@ridemountainpig/svgl-react"

import { BotIcon, PaletteIcon, ShieldIcon, SquareTerminalIcon } from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import { BrandIcon, type BrandIconSource } from "@paneui/ui/components/brand-icon"

export type BotProvider = "claude" | "codex" | "gemini" | "custom"
export type CustomBotGlyph = "shield" | "palette" | "terminal" | "bot"

const MARKS: Partial<Record<BotProvider, BrandIconSource>> = {
  codex: { light: OpenAILight, dark: OpenAIDark },
  claude: ClaudeAI,
  gemini: Gemini,
}

/** Brand or specialized glyph for a pinned bot or model option. */
export function ProviderIcon({
  provider,
  glyph,
  className,
}: {
  provider: string | undefined
  glyph?: CustomBotGlyph
  className?: string
}) {
  const mark = MARKS[(provider ?? "custom") as BotProvider]
  if (mark) return <BrandIcon icon={mark} color="brand" className={className} />
  if (glyph === "shield") return <ShieldIcon className={cn("text-primary-text", className)} />
  if (glyph === "palette") return <PaletteIcon className={cn("text-chart-4", className)} />
  if (glyph === "terminal") return <SquareTerminalIcon className={cn("text-success-text", className)} />
  return <BotIcon className={cn("text-muted-foreground", className)} />
}

/** Derives a provider key from a model identifier or display label. */
export function modelProvider(model: string): BotProvider | undefined {
  const m = model.toLowerCase()
  if (/^(gpt|o\d|codex)/.test(m)) return "codex"
  if (/(claude|sonnet|opus|haiku)/.test(m)) return "claude"
  if (m.includes("gemini")) return "gemini"
  return undefined
}
