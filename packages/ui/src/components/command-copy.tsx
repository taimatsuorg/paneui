"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { CheckIcon, CopyIcon } from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import { ActionSwapBlurIcon } from "@paneui/ui/components/action-swap-blur"
import { Button } from "@paneui/ui/components/button"
import { useLocale } from "@paneui/ui/components/locale-provider"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"

/*
 * One shell command on a bar with a copy button (`PromptCopy` below is the multi-line text version).
 * The command scrolls sideways when it does not fit; the prompt glyph is decoration and never ends up in the copy.
 */
const commandCopyVariants = cva("flex h-10 w-full min-w-0 items-center gap-2 ps-3 pe-1.5 text-ui text-card-foreground", {
  variants: {
    variant: {
      // The ghost button sits 6px from the bar's edge, so its corners follow the bar's.
      default: "frame-2xl frame-inset-1.5 bg-code shadow-raised",
      floating: "frame-2xl frame-inset-1.5 bg-card/80 shadow-xl backdrop-blur-xl",
      /** Inside a `CommandGroup`: the group owns the frame, the row is just the command line. */
      plain: "bg-transparent",
    },
  },
  defaultVariants: { variant: "default" },
})

function useCopied(timeout = 1600) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = React.useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard?.writeText(text)
      } catch {
        // Clipboard blocked: leave the button as it is.
        return false
      }
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), timeout)
      return true
    },
    [timeout]
  )
  return { copied, copy }
}

type CommandCopyProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof commandCopyVariants> & {
    /** The command, exactly as it is copied. */
    command: string
    /** Glyph before the command; `null` hides it. */
    prompt?: React.ReactNode
    /** Accessible name of the copy button. Defaults to the locale's "Copy command". */
    label?: string
    /** Called after the command reaches the clipboard. */
    onCopy?: (command: string) => void
  }

function CommandCopy({
  command,
  prompt = "$",
  label,
  onCopy,
  variant = "default",
  className,
  ...props
}: CommandCopyProps) {
  const { labels } = useLocale()
  const { copied, copy } = useCopied()
  return (
    <div
      data-slot="command-copy"
      data-variant={variant}
      className={cn(commandCopyVariants({ variant }), className)}
      {...props}
    >
      <code
        data-slot="command-copy-command"
        className="min-w-0 flex-1 overflow-x-auto text-start font-mono whitespace-nowrap scrollbar-none"
      >
        {prompt != null ? (
          <span aria-hidden className="text-muted-foreground select-none">
            {prompt}{" "}
          </span>
        ) : null}
        {command}
      </code>
      <Button
        data-slot="command-copy-button"
        variant="ghost"
        size="icon-sm"
        aria-label={copied ? labels.copied : (label ?? labels.copyCommand)}
        onClick={async () => {
          if (await copy(command)) onCopy?.(command)
        }}
        className="rounded-inner text-muted-foreground hover:text-foreground"
      >
        <ActionSwapBlurIcon value={copied ? "copied" : "copy"}>
          {/* Full strength: the glyph is the whole button. */}
          {copied ? <CheckIcon size={16} className="opacity-100" /> : <CopyIcon size={16} className="opacity-100" />}
        </ActionSwapBlurIcon>
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? labels.copied : ""}
      </span>
    </div>
  )
}

type CommandGroupItem = { value: string; command: string; label?: string }

type CommandGroupProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  /** One entry per variant of the command, in tab order. */
  items: readonly CommandGroupItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Remember the picked tab in localStorage under this key and keep groups with the same key in sync. */
  storageKey?: string
  /** Glyph before the command; `null` hides it. */
  prompt?: React.ReactNode
}

const STORAGE_EVENT = "command-group-change"
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

/** Same-tab broadcast so every group with one storageKey switches together. */
function readStored(key: string, values: readonly string[]) {
  try {
    const stored = localStorage.getItem(key)
    return stored && values.includes(stored) ? stored : undefined
  } catch {
    return undefined
  }
}

/**
 * Tabs and command in a concentric tray: the top row holds the tab chips and copy button,
 * and the inset raised card underneath holds the command.
 */
function CommandGroup({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  storageKey,
  prompt = "$",
  className,
  ...props
}: CommandGroupProps) {
  const { labels } = useLocale()
  const { copied, copy } = useCopied()
  const values = React.useMemo(() => items.map((i) => i.value), [items])
  const valuesKey = values.join("\u0000")
  const [internal, setInternal] = React.useState(defaultValue ?? values[0])
  const current = valueProp ?? (values.includes(internal ?? "") ? internal : values[0])
  const active = items.find((i) => i.value === current) ?? items[0]

  const select = React.useCallback(
    (next: string, broadcast = true) => {
      setInternal(next)
      onValueChange?.(next)
      if (!storageKey || !broadcast) return
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        // storage can be unavailable (private mode, sandboxed iframes)
      }
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { storageKey, value: next } }))
    },
    [onValueChange, storageKey]
  )

  // Restore the remembered tab synchronously before paint, then follow storage broadcasts.
  useIsomorphicLayoutEffect(() => {
    if (!storageKey || valueProp !== undefined) return
    const known = valuesKey.split("\u0000")
    const stored = readStored(storageKey, known)
    if (stored) setInternal(stored)
  }, [storageKey, valuesKey, valueProp])

  React.useEffect(() => {
    if (!storageKey || valueProp !== undefined) return
    const known = valuesKey.split("\u0000")
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ storageKey: string; value: string }>).detail
      if (detail?.storageKey === storageKey && known.includes(detail.value)) setInternal(detail.value)
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey && e.newValue && known.includes(e.newValue)) setInternal(e.newValue)
    }
    window.addEventListener(STORAGE_EVENT, onCustom)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener(STORAGE_EVENT, onCustom)
      window.removeEventListener("storage", onStorage)
    }
  }, [storageKey, valuesKey, valueProp])

  if (!active) return null

  return (
    <div
      data-slot="command-group"
      data-storage-key={storageKey}
      className={cn("frame-2xl frame-p-1 overflow-hidden bg-surface-sunken text-ui text-card-foreground shadow-border", className)}
      {...props}
    >
      <Tabs value={active.value} onValueChange={(v) => select(String(v))} className="gap-1">
        <div data-slot="command-group-header" className="flex h-7 items-center justify-between gap-2">
          <TabsList
            variant="ghost"
            size="sm"
            className="-mx-0.5 -my-0.5 min-w-0 shrink px-0.5 py-0.5 scrollbar-none [&_[data-slot=tabs-indicator]]:bg-card [&_[data-slot=tabs-indicator]]:shadow-raised [&:has(>[data-slot=tabs-indicator][hidden])>[data-slot=tabs-tab][data-active]]:bg-card [&:has(>[data-slot=tabs-indicator][hidden])>[data-slot=tabs-tab][data-active]]:shadow-raised"
          >
            {items.map((item) => (
              <TabsTab key={item.value} value={item.value} data-value={item.value} className="font-mono font-normal">
                {item.label ?? item.value}
              </TabsTab>
            ))}
          </TabsList>
          <Button
            data-slot="command-copy-button"
            variant="ghost"
            size="icon-sm"
            aria-label={copied ? labels.copied : labels.copyCommand}
            onClick={() => copy(active.command)}
            className="rounded-inner text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <ActionSwapBlurIcon value={copied ? "copied" : "copy"}>
              {copied ? <CheckIcon size={16} className="opacity-100" /> : <CopyIcon size={16} className="opacity-100" />}
            </ActionSwapBlurIcon>
          </Button>
          <span className="sr-only" aria-live="polite">
            {copied ? labels.copied : ""}
          </span>
        </div>
        {items.map((item) => (
          <TabsPanel key={item.value} value={item.value} data-value={item.value} keepMounted>
            <div className="flex min-h-11 items-center rounded-inner bg-card px-3.5 py-2 shadow-raised">
              <code
                data-slot="command-copy-command"
                className="min-w-0 flex-1 overflow-x-auto text-start font-mono whitespace-nowrap scrollbar-none"
              >
                {prompt != null ? (
                  <span aria-hidden className="text-muted-foreground select-none">
                    {prompt}{" "}
                  </span>
                ) : null}
                {item.command}
              </code>
            </div>
          </TabsPanel>
        ))}
      </Tabs>
    </div>
  )
}

type PromptCopyProps = Omit<React.ComponentProps<"div">, "children" | "title"> & {
  /** The prompt, exactly as it is copied. Line breaks are kept. */
  text: string
  /** Shown on the title bar, such as "Prompt" or what the prompt does. */
  title?: React.ReactNode
  /** Accessible name of the copy button. Defaults to the locale's "Copy prompt". */
  label?: string
  /** Called after the text reaches the clipboard. */
  onCopy?: (text: string) => void
}

/**
 * Multi-line text to copy, such as a prompt for an agent: a title bar with the copy button and the
 * text under it inside an inset raised card.
 */
function PromptCopy({ text, title, label, onCopy, className, ...props }: PromptCopyProps) {
  const { labels } = useLocale()
  const { copied, copy } = useCopied()
  return (
    <div
      data-slot="prompt-copy"
      className={cn("flex flex-col gap-1 frame-2xl frame-p-1 overflow-hidden bg-surface-sunken text-ui text-card-foreground shadow-border", className)}
      {...props}
    >
      <div data-slot="prompt-copy-header" className="flex h-7 items-center justify-between gap-2">
        {title ? (
          <div data-slot="prompt-copy-title" className="inline-flex h-7 min-w-0 items-center rounded-inner bg-card px-3 text-ui-sm font-medium text-foreground shadow-raised">
            <span className="truncate">{title}</span>
          </div>
        ) : (
          <span />
        )}
        <Button
          data-slot="prompt-copy-button"
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? labels.copied : (label ?? labels.copyPrompt)}
          onClick={async () => {
            if (await copy(text)) onCopy?.(text)
          }}
          className="rounded-inner text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <ActionSwapBlurIcon value={copied ? "copied" : "copy"}>
            {copied ? <CheckIcon size={16} className="opacity-100" /> : <CopyIcon size={16} className="opacity-100" />}
          </ActionSwapBlurIcon>
        </Button>
        <span className="sr-only" aria-live="polite">
          {copied ? labels.copied : ""}
        </span>
      </div>
      <div
        data-slot="prompt-copy-text"
        className="rounded-inner bg-card px-3.5 py-2.5 text-start leading-relaxed text-pretty break-words whitespace-pre-wrap shadow-raised"
      >
        {text}
      </div>
    </div>
  )
}

export {
  CommandCopy,
  CommandGroup,
  PromptCopy,
  commandCopyVariants,
  type CommandCopyProps,
  type CommandGroupItem,
  type CommandGroupProps,
  type PromptCopyProps,
}
