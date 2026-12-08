import { ClaudeAI, Gemini, OpenAIDark, OpenAILight } from "@ridemountainpig/svgl-react"

import { SparklesIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { BrandIcon, type BrandIconSource } from "@paneui/ui/components/brand-icon"

export type ModelProvider = "claude" | "codex" | "gemini" | "custom"

const MARKS: Partial<Record<ModelProvider, BrandIconSource>> = {
  codex: { light: OpenAILight, dark: OpenAIDark },
  claude: ClaudeAI,
  gemini: Gemini,
}

/** Brand or fallback glyph for a model provider option or session. */
export function ProviderIcon({
  provider,
  className,
}: {
  provider: string | undefined
  className?: string
}) {
  const mark = MARKS[(provider ?? "custom") as ModelProvider]
  if (mark) return <BrandIcon icon={mark} color="brand" className={className} />
  return <SparklesIcon className={cn("text-muted-foreground", className)} />
}

/** Derives a provider key from a model identifier or display label. */
export function modelProvider(model: string): ModelProvider | undefined {
  const m = model.toLowerCase()
  if (/^(gpt|o\d|codex)/.test(m)) return "codex"
  if (/(claude|sonnet|opus|haiku)/.test(m)) return "claude"
  if (m.includes("gemini")) return "gemini"
  return undefined
}
