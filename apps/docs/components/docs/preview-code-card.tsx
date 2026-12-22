"use client"

import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"

import * as React from "react"

import { CheckIcon, CopyIcon, ExternalLinkIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { ActionSwapBlurButton, type ActionSwapItem } from "@paneui/ui/components/action-swap-blur"
import { Button } from "@paneui/ui/components/button"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { addCommand, usePackageManager } from "@/components/docs/install-command"
import { StaticCode } from "@/components/site/static-code"
import { REGISTRY_NAME } from "@/lib/site-constants"

/** Preview and code swap in place; separate actions copy the variant command and the visible code. */

const COPY_ITEMS = [
  { value: "copy", label: "Copy code", icon: <CopyIcon />, ariaLabel: "Copy code" },
  { value: "copied", label: "Copied", icon: <CheckIcon className="text-success-text" />, ariaLabel: "Copied" },
] satisfies ActionSwapItem[]

const INSTALL_ITEMS = [
  { value: "copy", label: "Copy command", icon: <CopyIcon />, ariaLabel: "Copy command" },
  { value: "copied", label: "Copied", icon: <CheckIcon className="text-success-text" />, ariaLabel: "Copied" },
] satisfies ActionSwapItem[]

function plainCodeText(html: string) {
  if (typeof document === "undefined") return ""
  const template = document.createElement("template")
  template.innerHTML = html
  return (template.content.textContent ?? "").replace(/\n$/, "")
}
export function PreviewCodeCard({
  id,
  preview,
  codeHtml,
  loadCodeHtml,
  previewClassName,
  defaultOpen = false,
  lazy = false,
  templateHref,
  installItem,
}: {
  id?: string
  preview: React.ReactNode
  codeHtml?: string
  loadCodeHtml?: () => Promise<string>
  previewClassName?: string
  defaultOpen?: boolean
  lazy?: boolean
  templateHref?: string
  /** Hidden registry variant to expose as a one-command install chip. */
  installItem?: string
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const [open, setOpen] = React.useState(defaultOpen)
  const [loadedHtml, setLoadedHtml] = React.useState<string | undefined>(codeHtml)
  const [copyState, setCopyState] = React.useState("copy")
  const [installCopyState, setInstallCopyState] = React.useState("copy")
  const [previewVisible, setPreviewVisible] = React.useState(!lazy)
  const pm = usePackageManager()
  const previewRef = React.useRef<HTMLDivElement>(null)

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
    () => COPY_ITEMS.map((item) => ({ ...item, label: label(item.label), ariaLabel: label(item.ariaLabel) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  )
  const installItems = React.useMemo(
    () => INSTALL_ITEMS.map((item) => ({ ...item, label: label(item.label), ariaLabel: label(item.ariaLabel) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  )

  return (
    <div
      id={id}
      data-slot="preview-code-card"
      className="frame-3xl frame-p-1 flex min-w-0 scroll-mt-16 flex-col bg-card shadow-raised"
    >
      <Tabs value={open ? "code" : "preview"} onValueChange={(value) => setOpen(value === "code")} className="gap-0">
        <div data-md-skip className="flex min-h-10 items-center justify-between gap-2 px-2 py-1.5">
          <div className="flex min-w-0 items-center gap-0.5">
            <code className="min-w-0 truncate px-1 font-mono text-ui-xs text-muted-foreground">
              {installItem ?? label("Preview")}
            </code>
            {installItem && (
              <ActionSwapBlurButton
                items={installItems}
                value={installCopyState}
                onValueChange={setInstallCopyState}
                cycle={false}
                resetAfter={1600}
                variant="ghost"
                size="icon-xs"
                className="shrink-0 text-muted-foreground hover:text-foreground"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(addCommand(pm, REGISTRY_NAME, installItem))
                    setInstallCopyState("copied")
                  } catch {
                    // clipboard blocked
                  }
                }}
              />
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {templateHref && (
              <div className="[&>[data-slot=button]]:rounded-inner">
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
              </div>
            )}
            <TabsList size="sm" aria-label={label("Preview or code")}>
              <TabsTab value="preview">{label("Preview")}</TabsTab>
              <TabsTab value="code" onMouseEnter={prefetchCode} onFocus={prefetchCode}>
                {label("Code")}
              </TabsTab>
            </TabsList>
          </div>
        </div>

        <TabsPanel value="preview" keepMounted data-md-skip>
          <div
            ref={previewRef}
            className={cn(
              "flex min-h-48 w-full items-center justify-center overflow-x-auto rounded-inner bg-background p-6 md:p-10",
              previewClassName
            )}
          >
            {previewVisible ? preview : null}
          </div>
        </TabsPanel>

        <TabsPanel value="code">
          <div className="relative min-h-48 rounded-inner bg-code">
            <ActionSwapBlurButton
              items={copyItems}
              value={copyState}
              onValueChange={setCopyState}
              cycle={false}
              resetAfter={1600}
              variant="ghost"
              size="icon-xs"
              aria-label={label("Copy code")}
              className="absolute top-2 right-2 z-10 text-muted-foreground hover:text-foreground"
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
            {html ? (
              <StaticCode html={html} lineNumbers={false} copyable={false} maxHeight={420} />
            ) : (
              <div className="h-48 rounded-inner bg-surface-recessed/60" />
            )}
          </div>
        </TabsPanel>

      </Tabs>
    </div>
  )
}
