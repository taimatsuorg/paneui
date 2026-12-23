"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { PromptCopy } from "@paneui/ui/components/command-copy"
import { cn } from "@paneui/ui/lib/utils"
import { AGENT_ONBOARDING_PROMPT } from "@/lib/agent-onboarding"
import { useT } from "@/lib/site-locale"

export function AgentOnboardButton({ className }: { className?: string }) {
  const t = useT()
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_ONBOARDING_PROMPT)
      setCopied(true)
    } catch {
      window.location.href = "/docs#onboard-your-agent"
    }
  }

  return (
    <button
      type="button"
      onClick={copyPrompt}
      aria-live="polite"
      aria-label={t({ en: "Copy the agent onboarding prompt", zh: "复制 Agent 接入提示词" })}
      className={cn(
        "inline-flex h-11 cursor-pointer items-center gap-3 rounded-full bg-card/85 px-5 text-ui-lg font-medium text-card-foreground shadow-raised backdrop-blur-xl transition-[background-color,box-shadow] outline-none hover:bg-card focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="whitespace-nowrap">
        {t(copied ? { en: "Copied", zh: "已复制" } : { en: "Onboard your agent", zh: "接入你的 Agent" })}
      </span>
      {copied ? (
        <CheckIcon className="size-4 text-success-text" />
      ) : (
        <CopyIcon className="size-4 opacity-50" />
      )}
    </button>
  )
}

/** The full prompt in the command-copy-5 multi-line style. */
export function AgentOnboardingPrompt() {
  const t = useT()
  return (
    <PromptCopy
      text={AGENT_ONBOARDING_PROMPT}
      title={t({ en: "Onboard your agent", zh: "接入你的 Agent" })}
    />
  )
}
