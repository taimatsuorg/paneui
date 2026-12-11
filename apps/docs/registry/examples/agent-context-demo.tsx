"use client"

import {
  AgentContext,
  AgentContextBody,
  AgentContextContent,
  AgentContextFooter,
  AgentContextHeader,
  AgentContextTrigger,
} from "@paneui/ui/components/agent-context"

export default function AgentContextDemo() {
  return (
    <AgentContext
      usedTokens={84_600}
      maxTokens={200_000}
      usage={{
        inputTokens: 52_400,
        outputTokens: 14_200,
        reasoningTokens: 6_800,
        cachedInputTokens: 11_200,
      }}
      cost={{
        input: 0.157,
        output: 0.213,
        reasoning: 0.102,
        cached: 0.003,
      }}
    >
      <AgentContextTrigger variant="outline" />
      <AgentContextContent>
        <AgentContextHeader />
        <AgentContextBody />
        <AgentContextFooter />
      </AgentContextContent>
    </AgentContext>
  )
}
