"use client"

import * as React from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"

import { ArrowUpIcon, ChevronDownIcon, ListTreeIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { useLocale } from "@paneui/ui/components/locale-provider"
import { Popover, PopoverContent, PopoverTrigger } from "@paneui/ui/components/popover"
import { ScrollArea } from "@paneui/ui/components/scroll-area"

/*
 * The page outline: a stepped node rail beside the page headings where dots
 * and segments fill to reflect your reading position without extraneous chrome.
 *
 *   <Outline items={[{ id: "usage", title: "Usage", depth: 2 }, …]} />
 *   <OutlinePopover items={items} />
 *   const active = useActiveHeading(["usage", "api"], { line: 112 })
 */

type OutlineItem = { id: string; title: React.ReactNode; depth: 2 | 3 }

type OutlineLinkProps = React.ComponentPropsWithRef<"a"> & { "data-outline-id": string; "data-depth": 2 | 3 }

/** Swap the `<a>` (a router link, a button that scrolls a container): spread `props` onto your element. */
type OutlineRenderLink = (props: OutlineLinkProps, item: OutlineItem) => React.ReactElement

/** Track center x per heading depth and node geometry. */
const TRACK_X = { 2: 5, 3: 19 } as const
const NODE_GAP = 5
const DEFAULT_LINE = 112
const EST_ROW_HEIGHT = 32
const RAIL_SPRING = { stiffness: 220, damping: 32, mass: 0.5 } as const
const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Px a heading has to travel past the line before the current section changes back. */
const HYSTERESIS = 8
/** Quiet time after a click before scrolling picks the section again. */
const SETTLE_MS = 180

function useActiveHeadingState(
  ids: readonly string[],
  line = DEFAULT_LINE,
  trackSegment = false,
  containerRef?: React.RefObject<HTMLElement | null>
) {
  const [active, setActiveState] = React.useState<string | undefined>(ids[0])
  const activeRef = React.useRef(active)
  const [lastVisible, setLastVisible] = React.useState<string | undefined>(ids[0])
  const lastVisibleRef = React.useRef(lastVisible)
  const [segmentProgress, setSegmentProgress] = React.useState(0)
  const progressRef = React.useRef(0)

  const locked = React.useRef(false)
  const settle = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const onSettled = React.useRef<() => void>(() => {})

  const unlockSoon = React.useCallback(() => {
    clearTimeout(settle.current)
    settle.current = setTimeout(() => {
      locked.current = false
      onSettled.current()
    }, SETTLE_MS)
  }, [])

  const select = React.useCallback(
    (id: string | undefined) => {
      activeRef.current = id
      setActiveState(id)
      progressRef.current = 0
      setSegmentProgress(0)
      locked.current = true
      unlockSoon()
    },
    [unlockSoon]
  )

  const key = ids.join("\u0000")

  React.useEffect(() => {
    const scrollerEl = containerRef?.current ?? null
    const els = key
      .split("\u0000")
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((e): e is HTMLElement => !!e)

    let frame = 0

    const update = () => {
      frame = 0
      if (!els.length) return
      const root = document.documentElement
      const view = scrollerEl ? scrollerEl.clientHeight : root.clientHeight
      const maxScroll = Math.max(0, (scrollerEl ? scrollerEl.scrollHeight : root.scrollHeight) - view)
      const scrollTop = Math.min(Math.max(scrollerEl ? scrollerEl.scrollTop : window.scrollY, 0), maxScroll)
      const originTop = scrollerEl ? scrollerEl.getBoundingClientRect().top : 0
      const remaining = maxScroll - scrollTop

      // Over the last screen of scroll the reading line sweeps down so short trailing sections light in turn.
      const range = Math.min(view, maxScroll)
      const tailProgress = range > 0 && remaining < range ? 1 - remaining / range : 0
      const at = line + Math.max(0, view - line) * tailProgress

      const tops = els.map((el) => el.getBoundingClientRect().top - originTop)
      const indexAt = (y: number) => tops.reduce((found, top, i) => (top <= y ? i : found), 0)
      let next = indexAt(at)

      const current = els.findIndex((el) => el.id === activeRef.current)
      if (current >= 0 && next !== current && indexAt(at - HYSTERESIS) <= current && current <= indexAt(at + HYSTERESIS)) {
        next = current
      }

      const id = els[next].id
      if (id !== activeRef.current) {
        activeRef.current = id
        setActiveState(id)
      }

      let shown = next
      for (let i = 0; i < tops.length; i++) if (tops[i] < view) shown = i
      const lastId = els[Math.max(shown, next)].id
      if (lastId !== lastVisibleRef.current) {
        lastVisibleRef.current = lastId
        setLastVisible(lastId)
      }

      if (trackSegment) {
        let seg = 0
        if (!locked.current && next < tops.length - 1) {
          const span = tops[next + 1] - tops[next]
          if (span > 0) seg = Math.min(1, Math.max(0, (at - tops[next]) / span))
        }
        const rounded = Math.round(seg * 1000) / 1000
        if (rounded !== progressRef.current) {
          progressRef.current = rounded
          setSegmentProgress(rounded)
        }
      }
    }

    onSettled.current = () => {
      const originTop = scrollerEl ? scrollerEl.getBoundingClientRect().top : 0
      const view = scrollerEl ? scrollerEl.clientHeight : document.documentElement.clientHeight
      const top = activeRef.current ? document.getElementById(activeRef.current)?.getBoundingClientRect().top : undefined
      if (top === undefined || top - originTop < 0 || top - originTop > view) update()
    }

    const onScroll = () => {
      if (locked.current) return unlockSoon()
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    const target: EventTarget = scrollerEl ?? window
    target.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      target.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [key, line, unlockSoon, trackSegment, containerRef])

  React.useEffect(() => () => clearTimeout(settle.current), [])

  return [active, select, lastVisible, segmentProgress] as const
}

/**
 * The id of the section being read: the last heading whose top is above `line` (px from the top
 * of the viewport). Over the last screen of scroll the line moves down to the bottom edge, so the
 * sections at the end of the page each become current in turn.
 */
function useActiveHeading(
  ids: readonly string[],
  { line = DEFAULT_LINE, containerRef }: { line?: number; containerRef?: React.RefObject<HTMLElement | null> } = {}
) {
  return useActiveHeadingState(ids, line, false, containerRef)[0]
}

function useScrolledPast(threshold: number, containerRef?: React.RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const scroller = containerRef?.current
    const onScroll = () => setScrolled((scroller ? scroller.scrollTop : window.scrollY) > threshold)
    onScroll()
    const target: EventTarget = scroller ?? window
    target.addEventListener("scroll", onScroll, { passive: true })
    return () => target.removeEventListener("scroll", onScroll)
  }, [threshold, containerRef])
  return scrolled
}

type OutlineVariant = "section" | "range" | "progress"

type TrackMode = OutlineVariant

type NodePoint = { id: string; x: number; y: number }

type Track = {
  nodes: NodePoint[]
  leadInD: string
  leadInEndY: number
  segmentsD: string
  height: number
  width: number
  activeIndex: number
  lastVisibleIndex: number
  /** Top/bottom bounds along the segments path revealed by `clipPath`. */
  active?: { top: number; bottom: number }
}

/** Builds disconnected node-to-node rail segments with clean circular node gaps. */
function compileTrack(
  nodes: NodePoint[],
  height: number,
  mode: TrackMode,
  activeId: string | undefined,
  lastVisibleId: string | undefined,
  segmentProgress: number
): Track | null {
  if (nodes.length === 0) return null

  const leadInEndY = Math.max(0, nodes[0].y - NODE_GAP)
  const leadInD = leadInEndY > 1 ? `M${nodes[0].x} 0 L${nodes[0].x} ${leadInEndY}` : ""

  const segParts: string[] = []
  for (let i = 1; i < nodes.length; i++) {
    const from = nodes[i - 1]
    const to = nodes[i]
    const yStart = from.y + NODE_GAP
    const yEnd = to.y - NODE_GAP
    if (yEnd <= yStart) continue
    segParts.push(`M${from.x} ${yStart}`)
    if (from.x !== to.x) {
      const bend = Math.max(2, (yEnd - yStart) * 0.3)
      segParts.push(`L${from.x} ${yStart + bend}`, `L${to.x} ${yEnd - bend}`)
    }
    segParts.push(`L${to.x} ${yEnd}`)
  }

  const foundActive = nodes.findIndex((n) => n.id === activeId)
  const activeIndex = foundActive >= 0 ? foundActive : 0
  const foundLast = nodes.findIndex((n) => n.id === lastVisibleId)
  const lastVisibleIndex = foundLast >= 0 ? Math.max(foundLast, activeIndex) : activeIndex

  let active: { top: number; bottom: number } | undefined
  if (mode === "progress" && nodes.length > 1) {
    const firstY = nodes[0].y
    const cur = nodes[activeIndex]
    const next = nodes[activeIndex + 1]
    const currentY = next ? cur.y + (next.y - cur.y) * segmentProgress : cur.y
    if (currentY > firstY + 0.5) active = { top: firstY, bottom: currentY }
  } else if (mode === "range" && lastVisibleIndex > activeIndex) {
    active = { top: nodes[activeIndex].y, bottom: nodes[lastVisibleIndex].y }
  }

  return {
    nodes,
    leadInD,
    leadInEndY,
    segmentsD: segParts.join(" "),
    height,
    width: Math.max(...nodes.map((n) => n.x)) + NODE_GAP + 2,
    activeIndex,
    lastVisibleIndex,
    active,
  }
}

/** Deterministic SSR geometry so the rail and dots paint before client layout measurement. */
function buildEstimatedTrack(items: readonly OutlineItem[], mode: TrackMode): Track | null {
  if (items.length === 0) return null
  const nodes: NodePoint[] = items.map((item, i) => ({
    id: item.id,
    x: TRACK_X[item.depth],
    y: i * EST_ROW_HEIGHT + EST_ROW_HEIGHT / 2,
  }))
  return compileTrack(nodes, items.length * EST_ROW_HEIGHT, mode, items[0].id, items[0].id, 0)
}

function buildTrack(
  list: HTMLElement,
  mode: TrackMode,
  activeId: string | undefined,
  lastVisibleId: string | undefined,
  segmentProgress: number
): Track | null {
  const links = [...list.querySelectorAll<HTMLElement>("[data-outline-id]")]
  if (links.length === 0) return null

  const nodes: NodePoint[] = links.map((link) => ({
    id: link.dataset.outlineId ?? "",
    x: TRACK_X[link.dataset.depth === "3" ? 3 : 2],
    y: link.offsetTop + link.offsetHeight / 2,
  }))

  return compileTrack(nodes, list.scrollHeight, mode, activeId, lastVisibleId, segmentProgress)
}

function OutlineList({
  items,
  mode,
  active,
  lastVisible,
  segmentProgress,
  activeLine,
  containerRef,
  onSelect,
  listRef,
  renderLink,
}: {
  items: readonly OutlineItem[]
  mode: TrackMode
  active: string | undefined
  lastVisible: string | undefined
  segmentProgress: number
  activeLine: number
  containerRef?: React.RefObject<HTMLElement | null>
  onSelect: (id: string) => void
  listRef: React.RefObject<HTMLUListElement | null>
  renderLink?: OutlineRenderLink
}) {
  const gradId = `outline-fade-${React.useId().replace(/[^\w-]/g, "")}`
  const estimatedTrack = React.useMemo(() => buildEstimatedTrack(items, mode), [items, mode])
  const [track, setTrack] = React.useState<Track | null>(null)
  const renderedTrack = track ?? estimatedTrack
  const reduce = useReducedMotion()
  const top = useSpring(0, RAIL_SPRING)
  const bottom = useSpring(0, RAIL_SPRING)
  const height = useMotionValue(0)
  const bottomInset = useTransform(() => Math.max(0, height.get() - bottom.get()))
  const clipPath = useMotionTemplate`inset(${top}px -4px ${bottomInset}px -4px)`
  const placed = React.useRef(false)

  useIsoLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const place = () => setTrack(buildTrack(list, mode, active, lastVisible, segmentProgress))
    place()
    const ro = new ResizeObserver(place)
    ro.observe(list)
    document.fonts?.ready.then(place).catch(() => {})
    return () => ro.disconnect()
  }, [mode, active, lastVisible, segmentProgress, items, listRef])

  useIsoLayoutEffect(() => {
    if (!track) return
    height.set(track.height)
    if (!track.active) return
    if (!placed.current || reduce) {
      top.jump(track.active.top)
      bottom.jump(track.active.bottom)
      placed.current = true
    } else {
      top.set(track.active.top)
      bottom.set(track.active.bottom)
    }
  }, [track, reduce, top, bottom, height])

  const scrollTarget = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    onSelect(id)
    if (renderLink || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.button !== 0) return
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const scroller = containerRef?.current
    const scrollTop = scroller
      ? el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
      : el.getBoundingClientRect().top + window.scrollY
    const targetTop = Math.max(0, scrollTop - Math.max(0, activeLine - 16))
    ;(scroller ?? window).scrollTo({ top: targetTop, behavior: reducedMotion() ? "auto" : "smooth" })
    if (!scroller) {
      const url = new URL(window.location.href)
      url.hash = id
      window.history.replaceState(window.history.state, "", url)
    }
  }

  return (
    <ul ref={listRef} data-slot="outline-list" className="relative flex flex-col">
      {renderedTrack && (
        <li aria-hidden className="pointer-events-none absolute start-0 top-0 rtl:-scale-x-100">
          <svg width={renderedTrack.width} height={renderedTrack.height} viewBox={`0 0 ${renderedTrack.width} ${renderedTrack.height}`} fill="none" className="overflow-visible">
            {renderedTrack.leadInD && (
              <defs>
                <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1={renderedTrack.nodes[0].x} y1={0} x2={renderedTrack.nodes[0].x} y2={renderedTrack.leadInEndY}>
                  <stop offset="0" stopColor="currentColor" stopOpacity={0} />
                  <stop offset="1" stopColor="currentColor" stopOpacity={1} />
                </linearGradient>
              </defs>
            )}

            {renderedTrack.leadInD && (
              <g className={mode === "progress" ? "text-foreground/55" : "text-foreground/25"}>
                <path d={renderedTrack.leadInD} stroke={`url(#${gradId})`} strokeWidth={1.25} strokeLinecap="round" />
              </g>
            )}

            <path
              d={renderedTrack.segmentsD}
              className="stroke-foreground/25"
              strokeWidth={1.25}
              strokeDasharray="2 5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={renderedTrack.segmentsD}
              data-slot="outline-indicator"
              className="stroke-foreground/60 transition-opacity duration-200 motion-reduce:transition-none"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ clipPath, opacity: renderedTrack.active ? 1 : 0 }}
            />

            {renderedTrack.nodes.map((node, i) => {
              const isCurrent = i === renderedTrack.activeIndex
              const isReached =
                mode === "progress"
                  ? i <= renderedTrack.activeIndex
                  : mode === "range"
                    ? i >= renderedTrack.activeIndex && i <= renderedTrack.lastVisibleIndex
                    : isCurrent

              return (
                <circle
                  key={node.id || i}
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? 3.25 : 3}
                  strokeWidth={1.25}
                  className={cn(
                    "transition-[fill,stroke] duration-200 motion-reduce:transition-none",
                    isCurrent
                      ? "fill-foreground stroke-foreground"
                      : isReached
                        ? "fill-foreground/65 stroke-foreground/65"
                        : "fill-transparent stroke-foreground/30"
                  )}
                />
              )
            })}
          </svg>
        </li>
      )}
      {items.map((item) => {
        const props: OutlineLinkProps = {
          href: `#${item.id}`,
          "data-outline-id": item.id,
          "data-depth": item.depth,
          "aria-current": active === item.id ? "location" : undefined,
          onClick: (e) => scrollTarget(e, item.id),
          className: cn(
            "block rounded-control-sm py-1.5 ps-6 pe-2 text-start text-ui leading-5 text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=location]:font-medium aria-[current=location]:text-foreground",
            item.depth === 3 && "ps-9.5 text-ui-sm"
          ),
          children: <span className="block break-words">{item.title}</span>,
        }
        return <li key={item.id}>{renderLink ? renderLink(props, item) : <a {...props} />}</li>
      })}
    </ul>
  )
}

/**
 * Keeps the current entry inside the scroll viewport. It moves the list only as far as the entry
 * needs and without animation: a smooth scroll restarted on every section change while the page
 * is still scrolling makes the list lurch.
 */
function useKeepInView(
  viewportRef: React.RefObject<HTMLDivElement | null>,
  listRef: React.RefObject<HTMLUListElement | null>,
  active: string | undefined,
  enabled = true
) {
  useIsoLayoutEffect(() => {
    const vp = viewportRef.current
    const link = listRef.current?.querySelector<HTMLElement>(`[data-outline-id="${CSS.escape(active ?? "")}"]`)
    if (!enabled || !vp || !link) return
    const pad = 24
    const top = link.offsetTop
    const bottom = top + link.offsetHeight
    if (top - pad < vp.scrollTop) vp.scrollTop = Math.max(0, top - pad)
    else if (bottom + pad > vp.scrollTop + vp.clientHeight) vp.scrollTop = bottom + pad - vp.clientHeight
  }, [active, enabled, listRef, viewportRef])
}

function scrollToTop(e: React.MouseEvent, containerRef?: React.RefObject<HTMLElement | null>) {
  e.preventDefault()
  ;(containerRef?.current ?? window).scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" })
}

function BackToTop({ visible, onClick, className }: { visible: boolean; onClick: (e: React.MouseEvent) => void; className?: string }) {
  const { labels } = useLocale()
  return (
    <a
      href="#top"
      data-slot="outline-back-to-top"
      inert={!visible}
      aria-hidden={!visible}
      onClick={onClick}
      className={cn(
        "flex w-fit items-center gap-1 rounded-control-sm text-ui-sm text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {labels.backToTop}
      <ArrowUpIcon className="size-3" />
    </a>
  )
}

type OutlineProps = Omit<React.ComponentProps<"nav">, "title" | "children"> & {
  items: readonly OutlineItem[]
  /** Heading above the list. Defaults to the locale's "On this page"; `null` leaves it out (the nav keeps that as its name). */
  title?: React.ReactNode
  /** A heading is current once its top passes this many px from the top of the viewport. */
  activeLine?: number
  /** Show the locale's "Back to top" link under the list once the page has scrolled 320px. */
  backToTop?: boolean
  /** Cap for the whole outline; the list scrolls inside it. Defaults to the viewport minus a sticky offset. */
  maxHeight?: string
  /** Optional scroll container ref when tracking headings inside a scrollable pane instead of window. */
  containerRef?: React.RefObject<HTMLElement | null>
  /**
   * What the node rail highlights. `progress` fills nodes and segments up to your reading position,
   * `range` lights entries visible on screen, `section` lights only the active node.
   */
  variant?: OutlineVariant
  renderLink?: OutlineRenderLink
}

/**
 * Sticky-rail node outline. Displays circular section nodes along a dashed track that fills
 * solidly as you read down the page, never growing past `maxHeight`.
 */
function Outline({
  items,
  title: titleProp,
  activeLine = DEFAULT_LINE,
  backToTop = true,
  maxHeight = "calc(100svh - 6.5rem)",
  containerRef,
  variant = "progress",
  renderLink,
  className,
  style,
  ...props
}: OutlineProps) {
  const { labels } = useLocale()
  const title = titleProp === undefined ? labels.onThisPage : titleProp
  const ids = React.useMemo(() => items.map((i) => i.id), [items])
  const [active, setActive, lastVisible, segmentProgress] = useActiveHeadingState(ids, activeLine, variant === "progress", containerRef)
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)
  const scrolled = useScrolledPast(320, containerRef)
  useKeepInView(viewportRef, listRef, active)

  return (
    <nav
      data-slot="outline"
      data-variant={variant}
      style={{ maxHeight, ...style }}
      className={cn("flex min-h-0 flex-col gap-2.5 text-ui", className)}
      {...props}
      aria-label={props["aria-label"] ?? (typeof title === "string" ? title : labels.onThisPage)}
    >
      {title !== null && (
        <p className="flex shrink-0 items-center gap-1.5 text-ui-sm font-medium text-muted-foreground">
          <ListTreeIcon className="size-3.5 shrink-0" />
          <span>{title}</span>
        </p>
      )}
      <ScrollArea fade viewportRef={viewportRef} className="-ms-1 flex min-h-0 flex-1 flex-col" viewportClassName="min-h-0 flex-1 ps-1 pe-3">
        <OutlineList
          items={items}
          mode={variant}
          active={active}
          lastVisible={lastVisible}
          segmentProgress={segmentProgress}
          activeLine={activeLine}
          containerRef={containerRef}
          onSelect={setActive}
          listRef={listRef}
          renderLink={renderLink}
        />
      </ScrollArea>
      {backToTop && (
        <div
          data-slot="outline-footer"
          data-visible={scrolled ? "" : undefined}
          className={cn(
            "shrink-0 border-t border-border pt-3 transition-opacity duration-200 motion-reduce:transition-none",
            !scrolled && "opacity-0"
          )}
        >
          <BackToTop visible={scrolled} onClick={(e) => scrollToTop(e, containerRef)} />
        </div>
      )}
    </nav>
  )
}

/** The trigger fills the nav, so size it with `className`. */
type OutlinePopoverProps = Omit<OutlineProps, "maxHeight" | "style">

/**
 * The outline folded into one button for narrow screens: the title plus the current section once
 * the page has scrolled, opening the same node rail in a popover as wide as the button.
 */
function OutlinePopover({
  items,
  title: titleProp,
  activeLine = DEFAULT_LINE,
  backToTop = true,
  containerRef,
  variant = "progress",
  renderLink,
  className,
  ...props
}: OutlinePopoverProps) {
  const { labels } = useLocale()
  const title = titleProp === undefined ? labels.onThisPage : titleProp
  const ids = React.useMemo(() => items.map((i) => i.id), [items])
  const [active, setActive, lastVisible, segmentProgress] = useActiveHeadingState(ids, activeLine, variant === "progress", containerRef)
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)
  const scrolled = useScrolledPast(320, containerRef)
  React.useEffect(() => setMounted(open), [open])
  useKeepInView(viewportRef, listRef, active, mounted)
  const current = items.find((i) => i.id === active)

  return (
    <nav data-slot="outline-popover" className={className} {...props} aria-label={props["aria-label"] ?? (typeof title === "string" ? title : labels.onThisPage)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" className="w-full" />}>
          <span className="flex min-w-0 flex-1 items-center gap-2 text-start">
            <span className="shrink-0 text-foreground">{title ?? labels.onThisPage}</span>
            {scrolled && current && (
              <>
                <span aria-hidden className="shrink-0 text-muted-foreground">
                  ·
                </span>
                <span className="min-w-0 truncate font-normal text-muted-foreground">{current.title}</span>
              </>
            )}
          </span>
          <ChevronDownIcon data-icon="inline-end" className="size-3.5 text-muted-foreground transition-transform duration-200 group-aria-expanded/button:rotate-180 motion-reduce:transition-none" />
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={6} className="w-(--anchor-width) gap-2 p-2">
          <ScrollArea
            fade
            viewportRef={viewportRef}
            className="flex min-h-0 flex-col"
            viewportClassName="ps-1 pe-3 text-ui"
            viewportProps={{ style: { maxHeight: "min(24rem, 60svh)" } }}
          >
            <OutlineList
              items={items}
              mode={variant}
              active={active}
              lastVisible={lastVisible}
              segmentProgress={segmentProgress}
              activeLine={activeLine}
              containerRef={containerRef}
              listRef={listRef}
              renderLink={renderLink}
              onSelect={(id) => {
                setActive(id)
                setOpen(false)
              }}
            />
          </ScrollArea>
          {backToTop && scrolled && (
            <div className="border-t border-border px-1 pt-2">
              <BackToTop
                visible
                onClick={(e) => {
                  setOpen(false)
                  scrollToTop(e, containerRef)
                }}
              />
            </div>
          )}
        </PopoverContent>
      </Popover>
    </nav>
  )
}

export { Outline, OutlinePopover, useActiveHeading }
export type { OutlineItem, OutlineProps, OutlinePopoverProps, OutlineRenderLink, OutlineLinkProps, OutlineVariant }
