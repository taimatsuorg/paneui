"use client"

import * as React from "react"

import {
  AgentContext,
  AgentContextBody,
  AgentContextContent,
  AgentContextFooter,
  AgentContextHeader,
  AgentContextRow,
  AgentContextTrigger,
} from "@paneui/ui/components/agent-context"
import { Button } from "@paneui/ui/components/button"

export default function AgentContextCustomRows() {
  const [compacted, setCompacted] = React.useState(false)
  const usedTokens = compacted ? 34_200 : 158_400

  return (
    <AgentContext usedTokens={usedTokens} maxTokens={200_000}>
      <AgentContextTrigger variant="outline" />
      <AgentContextContent>
        <AgentContextHeader label="Session context" />
        <AgentContextBody>
          <AgentContextRow
            label="System prompt"
            tokens={4_200}
            indicator={<span className="size-2 shrink-0 rounded-full bg-chart-1" aria-hidden="true" />}
          />
          <AgentContextRow
            label="Attached files"
            tokens={compacted ? 12_000 : 68_500}
            indicator={<span className="size-2 shrink-0 rounded-full bg-chart-2" aria-hidden="true" />}
          />
          <AgentContextRow
            label="Tool outputs"
            tokens={compacted ? 6_400 : 49_200}
            indicator={<span className="size-2 shrink-0 rounded-full bg-chart-3" aria-hidden="true" />}
          />
          <AgentContextRow
            label="Conversation"
            tokens={compacted ? 11_600 : 36_500}
            indicator={<span className="size-2 shrink-0 rounded-full bg-chart-4" aria-hidden="true" />}
          />
        </AgentContextBody>
        <AgentContextFooter>
          <span className="text-muted-foreground">
            {compacted ? "History compacted" : "Near 80% threshold"}
          </span>
          <Button
            variant="secondary"
            size="xs"
            onClick={() => setCompacted((prev) => !prev)}
          >
            {compacted ? "Restore" : "Compact"}
          </Button>
        </AgentContextFooter>
      </AgentContextContent>
    </AgentContext>
  )
}
