"use client"

import * as React from "react"
import { useLocale } from "@paneui/ui/components/locale-provider"
import { AnimatePresence, motion } from "motion/react"

import { ArrowUpIcon, PaperclipIcon, MicIcon, SquareIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { Input } from "@paneui/ui/components/input"
import { Textarea } from "@paneui/ui/components/textarea"

export function PromptBar({
  placeholder,
  busy = false,
  variant = "default",
  onSubmit,
  onStop,
  className,
}: {
  placeholder?: string
  busy?: boolean
  variant?: "default" | "compact"
  onSubmit?: (value: string) => void
  onStop?: () => void
  className?: string
}) {
  const l10n = useLocale().labels
  if (placeholder === undefined) placeholder = l10n.askAnything

  const [value, setValue] = React.useState("")
  const canSend = value.trim().length > 0

  function submit() {
    if (!canSend || busy) return
    onSubmit?.(value.trim())
    setValue("")
  }

  if (variant === "compact") {
    return (
      <form
        data-slot="prompt-bar"
        data-variant="compact"
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className={cn(
          "frame-xl frame-p-1.5 flex w-full items-center gap-1.5 bg-card shadow-raised transition-shadow focus-within:ring-2 focus-within:ring-ring",
          className
        )}
      >
        <Input
          data-slot="prompt-bar-input"
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          className="h-8 min-w-0 flex-1 rounded-inner bg-transparent ps-2.5 pe-1 text-ui shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          {busy ? (
            <motion.span key="stop" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <Button type="button" variant="secondary" size="icon-sm" className="rounded-inner" aria-label={l10n.stop} onClick={onStop}>
                <SquareIcon size={14} />
              </Button>
            </motion.span>
          ) : (
            <motion.span key="send" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <Button type="submit" size="icon-sm" className="rounded-inner" aria-label={l10n.send} disabled={!canSend}>
                <ArrowUpIcon />
              </Button>
            </motion.span>
          )}
        </AnimatePresence>
      </form>
    )
  }

  return (
    <form
      data-slot="prompt-bar"
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      className={cn(
        "flex w-full flex-col gap-2 rounded-shell bg-card p-2 shadow-raised transition-shadow focus-within:ring-2 focus-within:ring-ring",
        className
      )}
    >
      <Textarea
        data-slot="prompt-bar-input"
        rows={1}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            submit()
          }
        }}
        className="max-h-48 min-h-10 resize-none rounded-control bg-transparent px-3 pt-2 text-ui-lg shadow-none focus-visible:ring-0 dark:bg-transparent"
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Button type="button" variant="ghost" size="icon-sm" className="rounded-full" aria-label={l10n.attach}>
            <PaperclipIcon />
          </Button>
          <Button type="button" variant="ghost" size="icon-sm" className="rounded-full" aria-label={l10n.voice}>
            <MicIcon />
          </Button>
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          {busy ? (
            <motion.span key="stop" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <Button type="button" variant="secondary" size="icon-sm" className="rounded-full" aria-label={l10n.stop} onClick={onStop}>
                <SquareIcon size={14} />
              </Button>
            </motion.span>
          ) : (
            <motion.span key="send" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <Button type="submit" size="icon-sm" className="rounded-full" aria-label={l10n.send} disabled={!canSend}>
                <ArrowUpIcon />
              </Button>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
