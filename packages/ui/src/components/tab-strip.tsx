"use client"

import * as React from "react"
import { useLocale } from "@paneui/ui/components/locale-provider"
import { Reorder, useReducedMotion } from "motion/react"

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { OverflowHintText } from "@paneui/ui/components/overflow-hint"

type TabStripVariant = "default" | "pill" | "full"

type TabStripContextValue = {
  value: string | null
  select: (value: string) => void
  close?: (value: string) => void
  variant: TabStripVariant
  reorderable: boolean
}

const TabStripContext = React.createContext<TabStripContextValue | null>(null)

function useTabStrip() {
  const ctx = React.useContext(TabStripContext)
  if (!ctx) throw new Error("TabStripItem must be used inside <TabStrip>")
  return ctx
}

const COARSE_QUERY = "(pointer: coarse)"

function useCoarsePointer() {
  return React.useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(COARSE_QUERY)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia(COARSE_QUERY).matches,
    () => false
  )
}

type TabStripProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  /** Selected tab. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string) => void
  /**
   * Tab order, by value. Pass it with `onReorder` to let people drag tabs
   * sideways (fine pointers only: on touch screens a swipe scrolls the strip);
   * children must be rendered in this order.
   */
  order?: string[]
  onReorder?: (order: string[]) => void
  /** Called by a tab's close button, middle click, or ⌫ / Delete on a focused tab. */
  onClose?: (value: string) => void
  /** `default`: flat tabs on the window band (thread tabs). `pill`: raised pill for the selected tab (panel tabs). `full`: full-height tabs that fill the bar and divide with hairlines. */
  variant?: TabStripVariant
  /** Content pinned after the scrolling tabs (a new-tab button, panel actions). */
  actions?: React.ReactNode
  "aria-label"?: string
}

/**
 * Horizontal tab bar for documents and panels: closable, drag to reorder,
 * scrolls sideways with faded edges when it overflows. Arrow keys move
 * between tabs; Home / End jump to the ends.
 */
function TabStrip({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  order,
  onReorder,
  onClose,
  variant = "default",
  actions,
  className,
  children,
  ...props
}: TabStripProps) {
  const { labels } = useLocale()
  const reduce = useReducedMotion()
  const [valueState, setValueState] = React.useState<string | null>(defaultValue)
  const value = valueProp !== undefined ? valueProp : valueState
  const listRef = React.useRef<HTMLDivElement>(null)
  // On touch screens a sideways swipe scrolls the strip, so drag-to-reorder is off there.
  const coarse = useCoarsePointer()
  const reorderable = !!(order && onReorder) && !coarse

  const select = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setValueState(next)
      onValueChange?.(next)
    },
    [valueProp, onValueChange]
  )

  // Fade an edge only while there is more to scroll to on that side.
  const [edges, setEdges] = React.useState({ start: false, end: false, rtl: false })
  React.useEffect(() => {
    const el = listRef.current
    if (!el) return
    const measure = () => {
      const max = Math.max(0, el.scrollWidth - el.clientWidth)
      const pos = Math.min(max, Math.abs(el.scrollLeft))
      const start = pos > 1
      const end = pos < max - 1
      const rtl = getComputedStyle(el).direction === "rtl"
      setEdges((e) => (e.start === start && e.end === end && e.rtl === rtl ? e : { start, end, rtl }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    el.addEventListener("scroll", measure, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener("scroll", measure)
    }
  }, [])

  // Map logical scroll edges to the visual sides for mask and arrows.
  const canLeft = edges.rtl ? edges.end : edges.start
  const canRight = edges.rtl ? edges.start : edges.end
  const overflow = edges.start || edges.end
  const leftHidden = edges.rtl ? edges.end : edges.start
  const rightHidden = edges.rtl ? edges.start : edges.end
  const mask =
    overflow && (leftHidden || rightHidden)
      ? `linear-gradient(to right, ${leftHidden ? "transparent" : "black"}, black 16px, black calc(100% - 16px), ${rightHidden ? "transparent" : "black"})`
      : undefined

  // Mouse wheel over the strip scrolls it sideways when it overflows.
  React.useEffect(() => {
    const el = listRef.current
    if (!el) return
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      if (el.scrollWidth <= el.clientWidth + 1) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientWidth : 1
      const delta = event.deltaY * unit
      if (!delta) return
      event.preventDefault()
      const rtl = getComputedStyle(el).direction === "rtl"
      el.scrollLeft += rtl ? -delta : delta
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  // Keep the selected tab in view without moving ancestors (scrollIntoView would).
  React.useEffect(() => {
    const list = listRef.current
    const el = list?.querySelector<HTMLElement>('[data-slot="tab-strip-item"][data-selected]')
    if (!list || !el) return
    const view = list.getBoundingClientRect()
    const tab = el.getBoundingClientRect()
    if (tab.left < view.left) list.scrollBy({ left: tab.left - view.left - 8 })
    else if (tab.right > view.right) list.scrollBy({ left: tab.right - view.right + 8 })
  }, [value, overflow])

  const scrollTabs = (direction: -1 | 1) => {
    const el = listRef.current
    if (!el) return
    const amount = Math.max(120, Math.round(el.clientWidth * 0.75))
    el.scrollBy({
      left: direction * amount,
      behavior: reduce ? "auto" : "smooth",
    })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const tabs = [...(listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])]
    const i = tabs.indexOf(document.activeElement as HTMLElement)
    if (i < 0) return
    let next = -1
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = tabs.length - 1
    if (next >= 0) {
      e.preventDefault()
      tabs[next].focus()
      const v = tabs[next].dataset.value
      if (v) select(v)
    }
  }

  const ctx = React.useMemo(() => ({ value, select, close: onClose, variant, reorderable }), [value, select, onClose, variant, reorderable])
  // `w-max`: the list wraps every tab, so the scroller's 1px padding sits after the last one and
  // its ring isn't clipped at the scroll end (a list sized to the scroller lets tabs overflow it).
  const full = variant === "full"
  const listClass = cn(
    "flex w-max items-center",
    full ? "h-full items-stretch gap-0" : variant === "pill" ? "gap-1" : "gap-0.5"
  )

  return (
    <TabStripContext.Provider value={ctx}>
      <div
        data-slot="tab-strip"
        data-variant={variant}
        className={cn(
          "flex min-w-0 items-center",
          full
            ? "relative h-9 items-stretch gap-0 bg-shell after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border"
            : "gap-1",
          className
        )}
        {...props}
      >
        {overflow && (
          <div
            data-slot="tab-strip-scroll-buttons"
            className={cn(
              "flex shrink-0 items-center",
              full ? "h-full border-e border-border" : "gap-0.5"
            )}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={labels.scrollTabsBackward}
              disabled={!canLeft}
              onClick={() => scrollTabs(-1)}
              className={cn("text-muted-foreground", full && "h-full w-7 rounded-none")}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={labels.scrollTabsForward}
              disabled={!canRight}
              onClick={() => scrollTabs(1)}
              className={cn("text-muted-foreground", full && "h-full w-7 rounded-none")}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        )}
        <div
          ref={listRef}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
          className={cn(
            "min-w-0 overflow-x-auto overscroll-x-contain scrollbar-none",
            full ? (overflow ? "h-full flex-1" : "h-full shrink") : "flex-1 p-px"
          )}
        >
          {reorderable ? (
            <Reorder.Group
              as="div"
              axis="x"
              values={order!}
              onReorder={onReorder!}
              role="tablist"
              aria-label={props["aria-label"]}
              onKeyDown={onKeyDown}
              className={listClass}
            >
              {children}
            </Reorder.Group>
          ) : (
            <div role="tablist" aria-label={props["aria-label"]} onKeyDown={onKeyDown} className={listClass}>
              {children}
            </div>
          )}
        </div>
        {actions && (
          <div
            data-slot="tab-strip-actions"
            className={cn(
              "flex shrink-0 items-center",
              full
                ? "h-full gap-0 border-s border-border [&>[data-slot=button]]:h-full [&>[data-slot=button]]:w-9 [&>[data-slot=button]]:rounded-none [&>[data-slot=button]+[data-slot=button]]:border-s [&>[data-slot=button]+[data-slot=button]]:border-border"
                : "gap-0.5 [&>[data-slot=button]]:rounded-inner"
            )}
          >
            {actions}
          </div>
        )}
      </div>
    </TabStripContext.Provider>
  )
}

type TabStripItemProps = Omit<React.ComponentProps<"div">, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> & {
  value: string
  /** Leading glyph (provider icon, terminal icon). */
  icon?: React.ReactNode
  /** Show the close button (on hover, always on the selected tab). Defaults to whether `onClose` is set on the strip. */
  closable?: boolean
  /** Dot after the label: unsaved changes or new activity. */
  indicator?: boolean
  disabled?: boolean
  /** Full text shown on hover while the label is truncated. Defaults to the label; `false` turns it off. */
  hint?: React.ReactNode
}

function TabStripItem({ value, icon, closable, indicator, disabled, hint, className, children, ...props }: TabStripItemProps) {
  const l10n = useLocale().labels

  const ctx = useTabStrip()
  const reduce = useReducedMotion()
  const selected = ctx.value === value
  const canClose = (closable ?? !!ctx.close) && !!ctx.close
  const tab = (
    <>
      <span
        role="tab"
        tabIndex={selected ? 0 : -1}
        aria-selected={selected}
        aria-disabled={disabled || undefined}
        data-value={value}
        className="flex min-w-0 flex-1 items-center gap-1.5 outline-none"
        onKeyDown={(e) => {
          if ((e.key === "Delete" || e.key === "Backspace") && canClose) {
            e.preventDefault()
            ctx.close?.(value)
          } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            ctx.select(value)
          }
        }}
      >
        {icon && (
          <span
            className={cn(
              "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5",
              ctx.variant === "full" && "group-data-[selected]/tab:text-foreground"
            )}
          >
            {icon}
          </span>
        )}
        {hint === false ? (
          <span className="min-w-0 flex-1 truncate">{children}</span>
        ) : (
          <OverflowHintText hint={hint} side="bottom" align="start" alignOffset={-8} className="flex-1">
            {children}
          </OverflowHintText>
        )}
        {indicator && <span aria-label={l10n.hasChanges} className="size-1.5 shrink-0 rounded-full bg-primary" />}
      </span>
      {canClose && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={l10n.closeTab}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            ctx.close?.(value)
          }}
          className={cn(
            "relative -mr-1 flex size-4.5 shrink-0 cursor-pointer pointer-coarse:size-6 after:absolute after:-inset-[3px] items-center justify-center rounded-inner-or-sm text-muted-foreground opacity-0 transition-[opacity,background-color,color] duration-150 group-hover/tab:opacity-100 group-focus-within/tab:opacity-100 hover:bg-foreground/8 hover:text-foreground",
            selected && "opacity-100"
          )}
        >
          <XIcon className="size-3" />
        </button>
      )}
    </>
  )
  const shared = {
    "data-slot": "tab-strip-item",
    "data-selected": selected || undefined,
    "data-disabled": disabled || undefined,
    onClick: () => !disabled && ctx.select(value),
    onAuxClick: (e: React.MouseEvent) => {
      if (e.button === 1 && canClose) {
        e.preventDefault()
        ctx.close?.(value)
      }
    },
    className: cn(
      "group/tab relative flex max-w-44 min-w-0 shrink-0 cursor-default items-center gap-1.5 text-ui text-muted-foreground transition-[background-color,color,box-shadow] duration-150 select-none hover:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring data-disabled:pointer-events-none data-disabled:opacity-64",
      ctx.variant === "default"
        ? "h-7 pointer-coarse:h-8 frame-inner frame-inset-1 px-2 hover:bg-foreground/5 data-selected:bg-card data-selected:text-foreground data-selected:shadow-raised"
        : ctx.variant === "pill"
          ? "h-7 pointer-coarse:h-8 frame-inner frame-inset-1 px-2 hover:bg-secondary data-selected:bg-foreground/6 data-selected:text-foreground"
          : "h-full max-w-52 border-s border-border px-3 first:border-s-0 has-focus-visible:ring-inset hover:bg-fill-hover data-selected:bg-card data-selected:text-foreground",
      className
    ),
  }
  if (ctx.reorderable)
    return (
      <Reorder.Item
        as="div"
        value={value}
        layout="position"
        whileDrag={{ zIndex: 20 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 40, mass: 0.6 }}
        {...shared}
        {...(props as object)}
      >
        {tab}
      </Reorder.Item>
    )
  return (
    <div {...shared} {...props}>
      {tab}
    </div>
  )
}

export { TabStrip, TabStripItem, type TabStripProps, type TabStripItemProps, type TabStripVariant }
