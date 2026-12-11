"use client"

import {
  AgentContext,
  AgentContextBody,
  AgentContextContent,
  AgentContextHeader,
  AgentContextTrigger,
} from "@paneui/ui/components/agent-context"

const STATES = [
  {
    id: "healthy",
    usedTokens: 48_000,
    maxTokens: 200_000,
    usage: { inputTokens: 36_200, outputTokens: 11_800 },
  },
  {
    id: "warning",
    usedTokens: 162_000,
    maxTokens: 200_000,
    usage: { inputTokens: 118_400, outputTokens: 29_600, cachedInputTokens: 14_000 },
  },
  {
    id: "critical",
    usedTokens: 188_500,
    maxTokens: 200_000,
    usage: { inputTokens: 132_000, outputTokens: 38_500, reasoningTokens: 18_000 },
  },
] as const

export default function AgentContextThresholds() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {STATES.map((state) => (
        <AgentContext
          key={state.id}
          usedTokens={state.usedTokens}
          maxTokens={state.maxTokens}
          usage={state.usage}
        >
          <AgentContextTrigger variant="outline" />
          <AgentContextContent>
            <AgentContextHeader />
            <AgentContextBody />
          </AgentContextContent>
        </AgentContext>
      ))}
      <AgentContext usedTokens={162_000} maxTokens={200_000} usage={STATES[1].usage}>
        <AgentContextTrigger variant="outline" showPercent={false} />
        <AgentContextContent>
          <AgentContextHeader />
          <AgentContextBody />
        </AgentContextContent>
      </AgentContext>
    </div>
  )
}
