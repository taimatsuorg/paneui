"use client"

import * as React from "react"
import { SparklesIcon, XIcon } from "lucide-react"
import { PromptBar } from "@paneui/ui/blocks/prompt-bar/prompt-bar"
import { Button } from "@paneui/ui/components/button"
import { Card, CardContent } from "@paneui/ui/components/card"

export function AssistantDock({
  placeholder,
  answer,
  onClearAnswer,
  onSubmit,
}: {
  placeholder: string
  answer: { query: string; text: string } | null
  onClearAnswer: () => void
  onSubmit: (value: string) => void
}) {
  return (
    <div className="pointer-events-none sticky bottom-4 z-30 mt-auto flex justify-center px-4">
      <div className="pointer-events-auto flex w-full max-w-sm flex-col gap-2">
        {answer && (
          <Card size="sm">
            <CardContent className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
                  <SparklesIcon className="size-3.5 shrink-0 text-primary-text" />
                  <span className="truncate">{answer.query}</span>
                </span>
                <Button variant="ghost" size="icon-xs" aria-label="Dismiss answer" onClick={onClearAnswer}>
                  <XIcon />
                </Button>
              </div>
              <p className="text-ui leading-snug text-pretty text-foreground">{answer.text}</p>
            </CardContent>
          </Card>
        )}
        <PromptBar variant="compact" placeholder={placeholder} onSubmit={onSubmit} />
      </div>
    </div>
  )
}
