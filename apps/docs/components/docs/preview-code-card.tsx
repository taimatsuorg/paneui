"use client"

import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"

import * as React from "react"

import { CheckIcon, CodeIcon, CopyIcon, ExternalLinkIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { ActionSwapBlurButton, type ActionSwapItem } from "@paneui/ui/components/action-swap-blur"
import { Button } from "@paneui/ui/components/button"
import { StaticCode } from "@/components/site/static-code"

const COPY_ITEMS = [
  {
    value: "copy",
    label: "Copy code",
    icon: <CopyIcon />,
    ariaLabel: "Copy code",
  },
  {
    value: "copied",
    label: "Copied",
    icon: <CheckIcon className="text-success-text" />,
    ariaLabel: "Copied",
  },
] satisfies ActionSwapItem[]

function plainCodeText(html: string) {
  if (typeof document === "undefined") return ""
  const template = document.createElement("template")
  template.innerHTML = html
  return (template.content.textContent ?? "").replace(/\n$/, "")
}

/**
 * Concentric single-column component/example card: live preview inside an inset card,
 * bottom toolbar with collapsible "Show code" / "Hide code" drawer and copy button.
 * Supports on-demand highlighted HTML loading (`loadCodeHtml`) and viewport-lazy preview mounting (`lazy`).
 */
export function PreviewCodeCard({
  id,
  preview,
  codeHtml,
  loadCodeHtml,
  previewClassName,
  defaultOpen = false,
  lazy = false,
  templateHref,
}: {
  id?: string
  preview: React.ReactNode
  codeHtml?: string
  loadCodeHtml?: () => Promise<string>
  previewClassName?: string
  defaultOpen?: boolean
  lazy?: boolean
  templateHref?: string
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const [open, setOpen] = React.useState(defaultOpen)
  const [loadedHtml, setLoadedHtml] = React.useState<string | undefined>(codeHtml)
  const [copyState, setCopyState] = React.useState("copy")
  const [previewVisible, setPreviewVisible] = React.useState(!lazy)
  const previewRef = React.useRef<HTMLDivElement>(null)
  const codeId = React.useId()

  const html = codeHtml ?? loadedHtml

  React.useEffect(() => {
    if (!lazy || previewVisible) return
    const el = previewRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setPreviewVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPreviewVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: "300px 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [lazy, previewVisible])

  const ensureHtml = React.useCallback(async () => {
    if (html) return html
    if (!loadCodeHtml) return ""
    const fetched = await loadCodeHtml()
    if (fetched) setLoadedHtml(fetched)
    return fetched
  }, [html, loadCodeHtml])

  React.useEffect(() => {
    if (open && !html && loadCodeHtml) {
      void ensureHtml()
    }
  }, [open, html, loadCodeHtml, ensureHtml])

  const prefetchCode = React.useCallback(() => {
    if (!html && loadCodeHtml) void ensureHtml()
  }, [html, loadCodeHtml, ensureHtml])

  const copyItems = React.useMemo(
    () =>
      COPY_ITEMS.map((item) => ({
        ...item,
        label: label(item.label),
        ariaLabel: label(item.ariaLabel ?? "Copy code"),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  )

  return (
    <div
      id={id}
      data-slot="preview-code-card"
      className="frame-3xl frame-p-1 flex min-w-0 scroll-mt-16 flex-col bg-card shadow-raised"
    >
      <div
        ref={previewRef}
        data-md-skip
        className={cn(
          "flex min-h-48 w-full items-center justify-center overflow-x-auto rounded-inner bg-background p-6 md:p-10",
          previewClassName
        )}
      >
        {previewVisible ? preview : null}
      </div>

      <div className="flex items-center justify-between gap-2 p-2">
        <Button
          variant="ghost"
          size="xs"
          aria-expanded={open}
          aria-controls={codeId}
          onMouseEnter={prefetchCode}
          onFocus={prefetchCode}
          onClick={() => setOpen((v) => !v)}
          className="text-muted-foreground hover:text-foreground"
        >
          <CodeIcon data-icon="inline-start" />
          {label(open ? "Hide code" : "Show code")}
        </Button>

        <div className="flex items-center gap-1">
          {templateHref && (
            <Button
              variant="ghost"
              size="xs"
              nativeButton={false}
              render={<a href={templateHref} target="_blank" rel="noreferrer" />}
              className="text-muted-foreground hover:text-foreground"
            >
              <span className="hidden sm:inline">{label("Open in a new tab")}</span>
              <ExternalLinkIcon className="rtl:-scale-x-100" data-icon="inline-end" />
            </Button>
          )}
          <ActionSwapBlurButton
            items={copyItems}
            value={copyState}
            onValueChange={setCopyState}
            cycle={false}
            resetAfter={1600}
            variant="ghost"
            size="icon-xs"
            className="text-muted-foreground hover:text-foreground"
            onMouseEnter={prefetchCode}
            onFocus={prefetchCode}
            onClick={async () => {
              try {
                const resolved = await ensureHtml()
                if (!resolved) return
                await navigator.clipboard.writeText(plainCodeText(resolved))
                setCopyState("copied")
              } catch {
                // clipboard blocked
              }
            }}
          />
        </div>
      </div>

      {open && (
        <div id={codeId} className="mt-1">
          {html ? (
            <StaticCode
              html={html}
              lineNumbers={false}
              copyable={false}
              maxHeight={420}
            />
          ) : (
            <div className="h-28 rounded-inner bg-surface-recessed/60" />
          )}
        </div>
      )}
    </div>
  )
}
