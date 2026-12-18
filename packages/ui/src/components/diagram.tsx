"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { MaximizeIcon, MinusIcon, PlusIcon, XIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { useLocale } from "@paneui/ui/components/locale-provider"

/* ───────────────────────── Pan and zoom ───────────────────────── */

type ZoomView = { scale: number; x: number; y: number }

const ZOOM_IDENTITY: ZoomView = { scale: 1, x: 0, y: 0 }

type ZoomInternals = {
  setView: (v: ZoomView) => void
  scaled: (from: ZoomView, scale: number, p: { x: number; y: number }, q?: { x: number; y: number }) => ZoomView
  setGesture: (on: boolean) => void
  viewRef: React.RefObject<ZoomView>
}

type ZoomPanController = {
  surfaceRef: React.RefObject<HTMLDivElement | null>
  view: ZoomView
  gesture: boolean
  maxZoom: number
  zoomBy: (factor: number, clientX?: number, clientY?: number) => void
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
  internals: ZoomInternals
}

function useZoomPan({ maxZoom = 4 }: { maxZoom?: number } = {}): ZoomPanController {
  const surfaceRef = React.useRef<HTMLDivElement | null>(null)
  const [view, setViewState] = React.useState<ZoomView>(ZOOM_IDENTITY)
  const viewRef = React.useRef(view)
  const [gesture, setGesture] = React.useState(false)

  const clamp = React.useCallback(
    (v: ZoomView): ZoomView => {
      const el = surfaceRef.current
      const scale = Math.min(maxZoom, Math.max(1, v.scale))
      if (!el || scale <= 1.001) return ZOOM_IDENTITY
      const r = el.getBoundingClientRect()
      const axis = (t: number, lo: number, hi: number, center: number, size: number) => {
        const half = (size * scale) / 2
        const a = hi - center - half
        const c = lo - center + half
        return Math.min(Math.max(t, Math.min(a, c)), Math.max(a, c))
      }
      return {
        scale,
        x: axis(v.x, r.left, r.right, r.left + r.width / 2, r.width),
        y: axis(v.y, r.top, r.bottom, r.top + r.height / 2, r.height),
      }
    },
    [maxZoom]
  )

  const setView = React.useCallback(
    (v: ZoomView) => {
      const next = clamp(v)
      viewRef.current = next
      setViewState(next)
    },
    [clamp]
  )

  const scaled = React.useCallback(
    (from: ZoomView, scale: number, p: { x: number; y: number }, q = p): ZoomView => {
      const el = surfaceRef.current
      if (!el) return from
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const s = Math.min(maxZoom, Math.max(1, scale))
      const k = s / from.scale
      return { scale: s, x: q.x - cx - k * (p.x - cx - from.x), y: q.y - cy - k * (p.y - cy - from.y) }
    },
    [maxZoom]
  )

  const zoomBy = React.useCallback(
    (factor: number, clientX?: number, clientY?: number) => {
      const el = surfaceRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = { x: clientX ?? r.left + r.width / 2, y: clientY ?? r.top + r.height / 2 }
      const from = viewRef.current
      setView(scaled(from, from.scale * factor, p))
    },
    [scaled, setView]
  )

  React.useEffect(() => {
    const el = surfaceRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1
      const rate = e.ctrlKey ? 0.01 : 0.0015
      zoomBy(Math.exp(-e.deltaY * unit * rate), e.clientX, e.clientY)
    }
    let gestureStart = 1
    const onGestureStart = (e: Event) => {
      e.preventDefault()
      gestureStart = viewRef.current.scale
    }
    const onGestureChange = (e: Event) => {
      e.preventDefault()
      const g = e as Event & { scale: number; clientX: number; clientY: number }
      const from = viewRef.current
      setView(scaled(from, gestureStart * g.scale, { x: g.clientX, y: g.clientY }))
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("gesturestart", onGestureStart)
    el.addEventListener("gesturechange", onGestureChange)
    return () => {
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("gesturestart", onGestureStart)
      el.removeEventListener("gesturechange", onGestureChange)
    }
  })

  return {
    surfaceRef,
    view,
    gesture,
    maxZoom,
    zoomBy,
    zoomIn: () => zoomBy(1.5),
    zoomOut: () => zoomBy(1 / 1.5),
    reset: () => setView(ZOOM_IDENTITY),
    internals: { setView, scaled, setGesture, viewRef },
  }
}

type ZoomPanProps = Omit<React.ComponentProps<"div">, "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel"> & {
  zoom: ZoomPanController
  contentClassName?: string
}

function ZoomPan({ zoom, className, contentClassName, children, onKeyDown, ...props }: ZoomPanProps) {
  const z = { ...zoom.internals, reset: zoom.reset, zoomIn: zoom.zoomIn, zoomOut: zoom.zoomOut }
  const pointers = React.useRef(new Map<number, { x: number; y: number }>())
  const start = React.useRef<{ view: ZoomView; x: number; y: number; dist: number; moved: boolean } | null>(null)

  const snapshot = () => {
    const pts = [...pointers.current.values()]
    const mid = pts.reduce((a, p) => ({ x: a.x + p.x / pts.length, y: a.y + p.y / pts.length }), { x: 0, y: 0 })
    const dist = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0
    return { mid, dist }
  }

  const begin = (moved: boolean) => {
    const { mid, dist } = snapshot()
    start.current = { view: z.viewRef.current, x: mid.x, y: mid.y, dist, moved }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    begin(pointers.current.size > 1)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId) || !start.current) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const s = start.current
    const { mid, dist } = snapshot()
    if (!s.moved && Math.hypot(mid.x - s.x, mid.y - s.y) < 4 && pointers.current.size < 2) return
    if (!s.moved) {
      s.moved = true
      z.setGesture(true)
    }
    if (pointers.current.size > 1 && s.dist > 0) {
      z.setView(z.scaled(s.view, s.view.scale * (dist / s.dist), { x: s.x, y: s.y }, mid))
    } else if (s.view.scale > 1) {
      z.setView({ ...s.view, x: s.view.x + mid.x - s.x, y: s.view.y + mid.y - s.y })
    }
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.delete(e.pointerId)
    const s = start.current
    if (pointers.current.size > 0) {
      begin(true)
      return
    }
    start.current = null
    z.setGesture(false)
    if (!s || s.moved || e.type === "pointercancel") return
    if (z.viewRef.current.scale > 1) z.reset()
    else z.setView(z.scaled(z.viewRef.current, 2, { x: e.clientX, y: e.clientY }))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
    const v = z.viewRef.current
    const step = 48
    const pan: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    }
    if (e.key === "+" || e.key === "=") z.zoomIn()
    else if (e.key === "-" || e.key === "_") z.zoomOut()
    else if (e.key === "0") z.reset()
    else if (pan[e.key] && v.scale > 1) z.setView({ ...v, x: v.x + pan[e.key][0], y: v.y + pan[e.key][1] })
    else return
    e.preventDefault()
  }

  const zoomed = zoom.view.scale > 1
  return (
    <div
      ref={zoom.surfaceRef}
      data-slot="zoom-pan"
      data-zoomed={zoomed ? "" : undefined}
      data-gesture={zoom.gesture ? "" : undefined}
      role="group"
      tabIndex={0}
      className={cn(
        "relative cursor-zoom-in touch-none outline-none select-none focus-visible:ring-2 focus-visible:ring-ring data-gesture:cursor-grabbing data-zoomed:cursor-grab",
        className
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <div
        data-slot="zoom-pan-content"
        className={cn(
          "size-full origin-center",
          !zoom.gesture && "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          contentClassName
        )}
        style={{ transform: `translate3d(${zoom.view.x}px, ${zoom.view.y}px, 0) scale(${zoom.view.scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

function ZoomToolbar({ zoom, className, ...props }: React.ComponentProps<"div"> & { zoom: ZoomPanController }) {
  const { labels } = useLocale()
  return (
    <div data-slot="zoom-toolbar" className={cn("flex items-center gap-1", className)} {...props}>
      <Button variant="glass" size="icon-sm" aria-label={labels.zoomOut} disabled={zoom.view.scale <= 1} onClick={zoom.zoomOut}>
        <MinusIcon />
      </Button>
      <Button variant="glass" size="icon-sm" aria-label={labels.zoomIn} disabled={zoom.view.scale >= zoom.maxZoom} onClick={zoom.zoomIn}>
        <PlusIcon />
      </Button>
      <DialogPrimitive.Close render={<Button variant="glass" size="icon-sm" aria-label={labels.close} />}>
        <XIcon />
      </DialogPrimitive.Close>
    </div>
  )
}

/*
 * A frame for SVG diagrams drawn in the browser. It is renderer-agnostic: pass `source` and an
 * async `render(source, theme)` that returns SVG markup, or pass drawio XML as `source`
 * (drawn built in when `render` is omitted), or pass an already drawn diagram as children.
 * It shows a skeleton while the renderer runs, the source with the error when it
 * throws, and opens full screen with pan and zoom on click. It re-renders when the theme on
 * <html> changes (dark class, accent, style), handing the renderer the theme as hex colours,
 * since renderers can't read oklch or translucent tokens.
 */

/* ───────────────────────── Theme colours ───────────────────────── */

type ResolveThemeColorsOptions = {
  /** Where to read the tokens, for themes scoped below <html>. Defaults to <body>. */
  element?: Element
  /** The token translucent colours are flattened over. Defaults to `background`. */
  background?: string
}

/** `primary` → `var(--primary)`, `--primary` → `var(--primary)`, anything else is used as written. */
function tokenValue(name: string) {
  if (name.startsWith("--")) return `var(${name})`
  if (/^[a-z][a-z0-9-]*$/i.test(name) && !CSS_KEYWORDS.has(name.toLowerCase())) return `var(--${name})`
  return name
}

const CSS_KEYWORDS = new Set(["transparent", "currentcolor", "black", "white", "inherit", "canvas", "canvastext"])

let paintCanvas: HTMLCanvasElement | null = null

/**
 * Theme tokens as `#rrggbb`. Each token is read through the cascade, so oklch, color-mix and
 * accent presets all resolve, then painted over the background so alpha is flattened. Returns an
 * empty record during server rendering.
 */
function resolveThemeColors<T extends string>(names: readonly T[], options: ResolveThemeColorsOptions = {}): Record<T, string> {
  const out = {} as Record<T, string>
  if (typeof document === "undefined") return out
  const host = options.element ?? document.body
  const probe = document.createElement("span")
  probe.style.display = "none"
  host.append(probe)
  const read = (name: string) => {
    probe.style.color = ""
    probe.style.color = tokenValue(name)
    return getComputedStyle(probe).color
  }
  paintCanvas ??= document.createElement("canvas")
  paintCanvas.width = paintCanvas.height = 1
  const ctx = paintCanvas.getContext("2d", { willReadFrequently: true })
  try {
    const background = read(options.background ?? "background")
    for (const name of names) {
      const value = read(name)
      if (!ctx) {
        out[name] = value
        continue
      }
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, 1, 1)
      ctx.fillStyle = background
      ctx.fillRect(0, 0, 1, 1)
      ctx.fillStyle = value
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
      out[name] = `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`
    }
  } finally {
    probe.remove()
  }
  return out
}

/** The tokens `Diagram` resolves for its renderer unless `colors` says otherwise. */
const DIAGRAM_COLORS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "muted",
  "muted-foreground",
  "border",
  "primary",
  "primary-foreground",
  "primary-subtle",
  "secondary",
  "accent",
  "destructive",
  "success",
  "warning",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "chart-6",
  "chart-7",
  "chart-8",
] as const

/* ───────────────────────── Theme changes ───────────────────────── */

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] })
  return () => observer.disconnect()
}

function themeSnapshot() {
  const root = document.documentElement
  return [root.className, root.getAttribute("style")].join("|")
}

/* ───────────────────────── Drawio ───────────────────────── */

type DrawioRenderOptions = {
  /** Theme tokens used when a cell does not set its own colour. */
  colors?: Record<string, string>
  fontFamily?: string
}

type DrawioStyle = Record<string, string>
type DrawioPoint = { x: number; y: number }
type DrawioRect = { x: number; y: number; width: number; height: number }
type DrawioGeometry = {
  x: number
  y: number
  width: number
  height: number
  relative: boolean
  sourcePoint?: DrawioPoint
  targetPoint?: DrawioPoint
  offset?: DrawioPoint
  points: DrawioPoint[]
}

type DrawioCell = {
  id: string
  parent?: string
  value: string
  style: DrawioStyle
  vertex: boolean
  edge: boolean
  source?: string
  target?: string
  geometry?: DrawioGeometry
  order: number
}

type DrawioPreparedLabel = {
  lines: string[]
  fontSize: number
  lineHeight: number
  fontFamily: string
  bold: boolean
  italic: boolean
  underline: boolean
  color: string
  align: string
  verticalAlign: string
  spacingLeft: number
  spacingRight: number
  spacingTop: number
  spacingBottom: number
}

const XML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (c) => XML_ESCAPES[c] ?? c)
}

function num(value: string | undefined, fallback: number) {
  const n = Number.parseFloat(value ?? "")
  return Number.isFinite(n) ? n : fallback
}

function svgColor(value: string | undefined, fallback: string) {
  if (!value || value === "default") return fallback
  if (value === "none" || value === "transparent") return "none"
  const v = value.trim()
  return v && /^[#(),.%\w\s-]+$/.test(v) ? v : fallback
}

function parseDrawioStyle(raw: string): DrawioStyle {
  const out: DrawioStyle = {}
  for (const part of raw.split(";")) {
    const token = part.trim()
    if (!token) continue
    const i = token.indexOf("=")
    if (i < 0) out[token] = "1"
    else out[token.slice(0, i).trim()] = token.slice(i + 1).trim()
  }
  return out
}

function parseDrawioPoint(el: Element): DrawioPoint {
  return { x: num(el.getAttribute("x") ?? undefined, 0), y: num(el.getAttribute("y") ?? undefined, 0) }
}

function parseDrawioGeometry(cellEl: Element): DrawioGeometry | undefined {
  const g = Array.from(cellEl.children).find((c) => c.localName === "mxGeometry")
  if (!g) return undefined
  const geometry: DrawioGeometry = {
    x: num(g.getAttribute("x") ?? undefined, 0),
    y: num(g.getAttribute("y") ?? undefined, 0),
    width: num(g.getAttribute("width") ?? undefined, 0),
    height: num(g.getAttribute("height") ?? undefined, 0),
    relative: g.getAttribute("relative") === "1",
    points: [],
  }
  for (const child of Array.from(g.children)) {
    if (child.localName === "mxPoint") {
      const as = child.getAttribute("as")
      if (as === "sourcePoint") geometry.sourcePoint = parseDrawioPoint(child)
      else if (as === "targetPoint") geometry.targetPoint = parseDrawioPoint(child)
      else if (as === "offset") geometry.offset = parseDrawioPoint(child)
    } else if (child.localName === "Array" && child.getAttribute("as") === "points") {
      for (const p of Array.from(child.children)) if (p.localName === "mxPoint") geometry.points.push(parseDrawioPoint(p))
    }
  }
  return geometry
}

function readDrawioCells(model: Element): DrawioCell[] {
  const root = Array.from(model.children).find((c) => c.localName === "root") ?? model.getElementsByTagName("root")[0]
  if (!root) return []
  const cells: DrawioCell[] = []
  let order = 0
  for (const node of Array.from(root.children)) {
    let cellEl: Element | undefined
    let id = ""
    let label = ""
    if (node.localName === "mxCell") {
      cellEl = node
      id = node.getAttribute("id") ?? `cell-${order}`
      label = node.getAttribute("value") ?? ""
    } else {
      const inner = Array.from(node.children).find((c) => c.localName === "mxCell")
      if (!inner) continue
      cellEl = inner
      id = node.getAttribute("id") ?? inner.getAttribute("id") ?? `cell-${order}`
      label = node.getAttribute("label") ?? inner.getAttribute("value") ?? ""
    }
    if (id === "0" || id === "1") {
      order++
      continue
    }
    const styleRaw = cellEl.getAttribute("style") ?? ""
    cells.push({
      id,
      parent: cellEl.getAttribute("parent") ?? undefined,
      value: label,
      style: parseDrawioStyle(styleRaw),
      vertex: cellEl.getAttribute("vertex") === "1",
      edge: cellEl.getAttribute("edge") === "1",
      source: cellEl.getAttribute("source") ?? undefined,
      target: cellEl.getAttribute("target") ?? undefined,
      geometry: parseDrawioGeometry(cellEl),
      order,
    })
    order++
  }
  return cells
}

function parseDrawioDocument(xml: string) {
  const doc = new DOMParser().parseFromString(xml, "application/xml")
  if (doc.getElementsByTagName("parsererror").length) throw new Error("Invalid drawio XML.")
  return doc
}

async function inflateDrawio(encoded: string) {
  let binary: string
  try {
    binary = atob(encoded.replace(/\s+/g, ""))
  } catch {
    throw new Error("Could not decode compressed drawio diagram.")
  }
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  if (typeof DecompressionStream === "undefined") {
    throw new Error("This browser can't decompress drawio files; save the diagram uncompressed.")
  }
  let lastError: unknown
  for (const format of ["deflate-raw", "deflate"] as const) {
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format))
      const text = await new Response(stream).text()
      return /%[0-9a-f]{2}/i.test(text) ? decodeURIComponent(text) : text
    } catch (error) {
      lastError = error
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Could not decompress drawio diagram.")
}

const drawioUrlCache = new Map<string, Promise<string>>()

function drawioSourceUrl(source: string) {
  const value = source.trim()
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith("/") || value.startsWith("./") || value.startsWith("../") || value.startsWith("data:")) {
    return value
  }
  return undefined
}

async function loadDrawioSource(source: string) {
  const url = drawioSourceUrl(source)
  if (!url) return source
  let pending = drawioUrlCache.get(url)
  if (!pending) {
    pending = (async () => {
      let response: Response
      try {
        response = await fetch(url, { headers: { Accept: "application/xml, text/xml, text/plain, */*" } })
      } catch (error) {
        throw new Error(`Could not fetch drawio URL: ${error instanceof Error ? error.message : String(error)}`)
      }
      if (!response.ok) throw new Error(`Could not load drawio file (${response.status}).`)
      return response.text()
    })()
    drawioUrlCache.set(url, pending)
    pending.catch(() => {
      if (drawioUrlCache.get(url) === pending) drawioUrlCache.delete(url)
    })
  }
  return pending
}

async function resolveDrawioModel(source: string) {
  const doc = parseDrawioDocument((await loadDrawioSource(source)).trim())
  const root = doc.documentElement
  const findModel = (el: Element) =>
    el.localName === "mxGraphModel" ? el : (el.getElementsByTagName("mxGraphModel")[0] as Element | undefined)
  if (root.localName === "mxGraphModel") return root
  const diagram = root.localName === "diagram" ? root : (root.getElementsByTagName("diagram")[0] as Element | undefined)
  if (!diagram) {
    const model = findModel(root)
    if (model) return model
    throw new Error("No diagram found in drawio source.")
  }
  const embedded = Array.from(diagram.children).find((c) => c.localName === "mxGraphModel")
  if (embedded) return embedded
  const encoded = (diagram.textContent ?? "").trim()
  if (!encoded) throw new Error("Empty drawio diagram.")
  const decoded = parseDrawioDocument(await inflateDrawio(encoded))
  const model = findModel(decoded.documentElement)
  if (!model) throw new Error("Could not read compressed drawio diagram.")
  return model
}

function decodeLabelEntities(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&")
}

function plainLabel(value: string, html: boolean) {
  let text = value
  if (html) {
    text = text
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(?:div|p|li|tr)>/gi, "\n")
      .replace(/<li[^>]*>/gi, "• ")
      .replace(/<[^>]*>/g, "")
  }
  return decodeLabelEntities(text).replace(/\r\n?/g, "\n").trim()
}

function unitCount(text: string) {
  let n = 0
  for (const ch of text) n += ch.charCodeAt(0) > 255 ? 1.8 : 1
  return n
}

function wrapLabelLine(line: string, maxUnits: number) {
  if (!line || !Number.isFinite(maxUnits) || maxUnits <= 0) return [line]
  const out: string[] = []
  let current = ""
  let units = 0
  const flush = () => {
    out.push(current.replace(/\s+$/, ""))
    current = ""
    units = 0
  }
  for (const token of line.split(/(\s+)/).filter(Boolean)) {
    const tokenUnits = unitCount(token)
    if (units + tokenUnits <= maxUnits) {
      current += token
      units += tokenUnits
      continue
    }
    if (current.trim()) flush()
    if (tokenUnits <= maxUnits) {
      current = token.replace(/^\s+/, "")
      units = unitCount(current)
      continue
    }
    for (const ch of token.trim()) {
      const u = ch.charCodeAt(0) > 255 ? 1.8 : 1
      if (units + u > maxUnits && current) flush()
      current += ch
      units += u
    }
  }
  if (current || out.length === 0) out.push(current.replace(/\s+$/, ""))
  return out
}

function prepareDrawioLabel(
  value: string,
  style: DrawioStyle,
  maxWidth: number,
  defaultColor: string,
  defaultFontFamily: string,
  defaultAlign: string,
  defaultVerticalAlign: string
): DrawioPreparedLabel | null {
  const text = plainLabel(value, style.html === "1")
  if (!text.trim()) return null
  const fontSize = Math.max(6, num(style.fontSize, 12))
  const wrap = style.whiteSpace === "wrap"
  const maxUnits = wrap && maxWidth > 0 ? maxWidth / (fontSize * 0.56) : Infinity
  const lines = text.split("\n").flatMap((line) => (Number.isFinite(maxUnits) ? wrapLabelLine(line, maxUnits) : [line]))
  const fontStyle = Math.trunc(num(style.fontStyle, 0))
  const spacing = num(style.spacing, 3)
  return {
    lines,
    fontSize,
    lineHeight: fontSize * 1.2,
    fontFamily: style.fontFamily || defaultFontFamily,
    bold: Boolean(fontStyle & 1),
    italic: Boolean(fontStyle & 2),
    underline: Boolean(fontStyle & 4),
    color: svgColor(style.fontColor, defaultColor),
    align: style.align ?? defaultAlign,
    verticalAlign: style.verticalAlign ?? defaultVerticalAlign,
    spacingLeft: num(style.spacingLeft, spacing),
    spacingRight: num(style.spacingRight, spacing),
    spacingTop: num(style.spacingTop, spacing),
    spacingBottom: num(style.spacingBottom, spacing),
  }
}

function renderDrawioLabel(prep: DrawioPreparedLabel, box: DrawioRect) {
  const contentHeight = prep.lines.length * prep.lineHeight
  const top =
    prep.verticalAlign === "top"
      ? box.y + prep.spacingTop
      : prep.verticalAlign === "bottom"
        ? box.y + box.height - prep.spacingBottom - contentHeight
        : box.y + (box.height - contentHeight) / 2
  const left = prep.align === "left" ? box.x + prep.spacingLeft : box.x + box.width - prep.spacingRight
  const x = prep.align === "left" ? left : prep.align === "right" ? left : box.x + box.width / 2
  const anchor = prep.align === "left" ? "start" : prep.align === "right" ? "end" : "middle"
  const attrs = [
    `font-family="${escapeXml(prep.fontFamily)}"`,
    `font-size="${prep.fontSize}"`,
    `font-weight="${prep.bold ? 700 : 400}"`,
    prep.italic ? 'font-style="italic"' : "",
    prep.underline ? 'text-decoration="underline"' : "",
    `fill="${escapeXml(prep.color)}"`,
    `text-anchor="${anchor}"`,
    'xml:space="preserve"',
  ]
    .filter(Boolean)
    .join(" ")
  const firstBaseline = top + (prep.lineHeight - prep.fontSize) / 2 + prep.fontSize * 0.85
  const spans = prep.lines
    .map(
      (line, i) =>
        `<tspan x="${escapeXml(String(x))}" y="${escapeXml(String(firstBaseline + i * prep.lineHeight))}">${escapeXml(line)}</tspan>`
    )
    .join("")
  return `<text ${attrs}>${spans}</text>`
}

function drawioDash(style: DrawioStyle) {
  const pattern = style.dashPattern
  if (pattern && /^[\d\s,.]+$/.test(pattern)) return ` stroke-dasharray="${escapeXml(pattern.replace(/,/g, " "))}"`
  if (style.dashed === "1") return ' stroke-dasharray="4 4"'
  return ""
}

function drawioPaint(fill: string, stroke: string, strokeWidth: number, dash: string) {
  return `${fill === "none" ? 'fill="none"' : `fill="${escapeXml(fill)}"`} ${
    stroke === "none"
      ? 'stroke="none"'
      : `stroke="${escapeXml(stroke)}" stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round"${dash}`
  }`
}

type DrawioSide = "left" | "right" | "top" | "bottom"

function drawioSideFromFractions(fx?: number, fy?: number): DrawioSide {
  if (fx !== undefined && (fx <= 0 || fx >= 1)) return fx <= 0 ? "left" : "right"
  if (fy !== undefined && (fy <= 0 || fy >= 1)) return fy <= 0 ? "top" : "bottom"
  if (fx !== undefined && fy !== undefined) {
    return Math.abs(fx - 0.5) > Math.abs(fy - 0.5)
      ? fx < 0.5
        ? "left"
        : "right"
      : fy < 0.5
        ? "top"
        : "bottom"
  }
  return "right"
}

function drawioTerminal(
  role: "source" | "target",
  rect: DrawioRect | undefined,
  other: DrawioPoint,
  style: DrawioStyle,
  point: DrawioPoint | undefined
): { point: DrawioPoint; side: DrawioSide } | undefined {
  if (rect) {
    const prefix = role === "source" ? "exit" : "entry"
    const rawX = style[`${prefix}X`]
    const rawY = style[`${prefix}Y`]
    const fx = rawX !== undefined ? num(rawX, 0.5) : undefined
    const fy = rawY !== undefined ? num(rawY, 0.5) : undefined
    if (fx !== undefined || fy !== undefined) {
      return {
        point: { x: rect.x + (fx ?? 0.5) * rect.width, y: rect.y + (fy ?? 0.5) * rect.height },
        side: drawioSideFromFractions(fx, fy),
      }
    }
    const cx = rect.x + rect.width / 2
    const cy = rect.y + rect.height / 2
    const dx = other.x - cx
    const dy = other.y - cy
    if (Math.abs(dx) >= Math.abs(dy)) {
      return { point: { x: dx >= 0 ? rect.x + rect.width : rect.x, y: cy }, side: dx >= 0 ? "right" : "left" }
    }
    return { point: { x: cx, y: dy >= 0 ? rect.y + rect.height : rect.y }, side: dy >= 0 ? "bottom" : "top" }
  }
  return point ? { point, side: "right" } : undefined
}

function drawioPoints(points: DrawioPoint[]) {
  const out: DrawioPoint[] = []
  for (const point of points) {
    const last = out[out.length - 1]
    if (!last || Math.hypot(last.x - point.x, last.y - point.y) > 0.01) out.push(point)
  }
  return out
}

function drawioRoute(
  source: { point: DrawioPoint; side: DrawioSide },
  target: { point: DrawioPoint; side: DrawioSide },
  waypoints: DrawioPoint[],
  style: DrawioStyle
) {
  if (waypoints.length) return drawioPoints([source.point, ...waypoints, target.point])
  const orthogonal = /orthogonal|elbow|entityRelation/i.test(style.edgeStyle ?? "")
  if (!orthogonal) return drawioPoints([source.point, target.point])
  const srcH = source.side === "left" || source.side === "right"
  const tgtH = target.side === "left" || target.side === "right"
  if (srcH && tgtH) {
    const mx = Math.abs(target.point.x - source.point.x) < 1 ? source.point.x + (source.side === "right" ? 24 : -24) : (source.point.x + target.point.x) / 2
    return drawioPoints([source.point, { x: mx, y: source.point.y }, { x: mx, y: target.point.y }, target.point])
  }
  if (!srcH && !tgtH) {
    const my = Math.abs(target.point.y - source.point.y) < 1 ? source.point.y + (source.side === "bottom" ? 24 : -24) : (source.point.y + target.point.y) / 2
    return drawioPoints([source.point, { x: source.point.x, y: my }, { x: target.point.x, y: my }, target.point])
  }
  if (srcH) return drawioPoints([source.point, { x: target.point.x, y: source.point.y }, target.point])
  return drawioPoints([source.point, { x: source.point.x, y: target.point.y }, target.point])
}

function drawioPath(points: DrawioPoint[], rounded: boolean) {
  if (points.length < 2) return ""
  if (!rounded || points.length === 2) {
    return `M${points.map((p) => `${p.x} ${p.y}`).join(" L")}`
  }
  let d = `M${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const next = points[i + 1]
    const l1 = Math.hypot(prev.x - curr.x, prev.y - curr.y)
    const l2 = Math.hypot(next.x - curr.x, next.y - curr.y)
    if (l1 < 0.01 || l2 < 0.01) continue
    const r = Math.min(8, l1 / 2, l2 / 2)
    const p1 = { x: curr.x + ((prev.x - curr.x) / l1) * r, y: curr.y + ((prev.y - curr.y) / l1) * r }
    const p2 = { x: curr.x + ((next.x - curr.x) / l2) * r, y: curr.y + ((next.y - curr.y) / l2) * r }
    d += ` L${p1.x} ${p1.y} Q${curr.x} ${curr.y} ${p2.x} ${p2.y}`
  }
  const last = points[points.length - 1]
  return `${d} L${last.x} ${last.y}`
}

function drawioMidpoint(points: DrawioPoint[]) {
  let total = 0
  for (let i = 1; i < points.length; i++) total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y)
  let remaining = total / 2
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    if (remaining <= len || i === points.length - 1) {
      const t = len > 0 ? remaining / len : 0
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }
    remaining -= len
  }
  return points[0] ?? { x: 0, y: 0 }
}

function drawioArrow(
  type: string | undefined,
  tip: DrawioPoint,
  from: DrawioPoint,
  size: number,
  fill: string,
  stroke: string
) {
  if (!type || type === "none") return ""
  const angle = (Math.atan2(tip.y - from.y, tip.x - from.x) * 180) / Math.PI
  const s = size
  const paint =
    type === "open"
      ? `fill="none" stroke="${escapeXml(stroke)}" stroke-width="${Math.max(1, size / 5)}" stroke-linecap="round" stroke-linejoin="round"`
      : `${fill} stroke="${escapeXml(stroke)}" stroke-width="${Math.max(1, size / 6)}" stroke-linejoin="round"`
  let shape = ""
  if (type === "open") shape = `<path d="M${-s} ${-s * 0.5} L0 0 L${-s} ${s * 0.5}" ${paint} />`
  else if (type === "oval") shape = `<ellipse cx="${-s * 0.5}" cy="0" rx="${s * 0.5}" ry="${s * 0.4}" ${paint} />`
  else if (type === "diamond" || type === "diamondThin")
    shape = `<path d="M0 0 L${-s * 0.5} ${-s * 0.42} L${-s} 0 L${-s * 0.5} ${s * 0.42} Z" ${paint} />`
  else shape = `<path d="M0 0 L${-s} ${-s * 0.5} L${-s * 0.72} 0 L${-s} ${s * 0.5} Z" ${paint} />`
  return `<g transform="translate(${tip.x} ${tip.y}) rotate(${angle})">${shape}</g>`
}

function drawioShapePath(shape: string, rect: DrawioRect, rounded: boolean, arcSize: number) {
  const { x, y, width: w, height: h } = rect
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = rounded ? (Math.min(w, h) * Math.min(Math.max(arcSize, 0), 50)) / 100 : 0
  if (shape === "ellipse" || shape === "cloud") return { tag: "ellipse", attrs: `cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}"` }
  if (shape === "circle") return { tag: "ellipse", attrs: `cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}"` }
  if (shape === "rhombus") return { tag: "polygon", attrs: `points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}"` }
  if (shape === "triangle") return { tag: "polygon", attrs: `points="${x},${y + h} ${cx},${y} ${x + w},${y + h}"` }
  if (shape === "hexagon") {
    const inset = Math.min(w * 0.2, h * 0.5)
    return {
      tag: "polygon",
      attrs: `points="${x + inset},${y} ${x + w - inset},${y} ${x + w},${cy} ${x + w - inset},${y + h} ${x + inset},${y + h} ${x},${cy}"`,
    }
  }
  if (shape === "parallelogram") {
    const skew = Math.min(w * 0.2, h * 0.5)
    return {
      tag: "polygon",
      attrs: `points="${x + skew},${y} ${x + w},${y} ${x + w - skew},${y + h} ${x},${y + h}"`,
    }
  }
  if (shape === "cylinder" || shape === "cylinder3") {
    const ry = Math.min(h * 0.16, w * 0.12, 18)
    return {
      tag: "path",
      attrs: `d="M${x} ${y + ry} A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry} L${x + w} ${y + h - ry} A${w / 2} ${ry} 0 0 1 ${x} ${y + h - ry} Z M${x} ${y + ry} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + ry}"`,
    }
  }
  if (shape === "note") {
    const fold = Math.min(w, h) * 0.18
    return {
      tag: "path",
      attrs: `d="M${x} ${y} H${x + w - fold} L${x + w} ${y + fold} V${y + h} H${x} Z M${x + w - fold} ${y} V${y + fold} H${x + w}"`,
    }
  }
  if (shape === "trapezoid") {
    const inset = Math.min(w * 0.15, h * 0.4)
    return {
      tag: "polygon",
      attrs: `points="${x + inset},${y} ${x + w - inset},${y} ${x + w},${y + h} ${x},${y + h}"`,
    }
  }
  const rectAttrs = `x="${x}" y="${y}" width="${w}" height="${h}"${rx > 0 ? ` rx="${rx}" ry="${rx}"` : ""}`
  return { tag: "rect", attrs: rectAttrs }
}

/**
 * Renders drawio XML (`mxfile` or `mxGraphModel`, uncompressed or deflate-compressed)
 * to themed SVG markup without a runtime drawio dependency. Supports common shapes,
 * containers, swimlanes, labels, dashed and rounded edges, orthogonal routing, waypoints
 * and arrowheads; colours omitted in the file follow PaneUI's theme tokens.
 */
async function renderDrawioDiagram(source: string, options: DrawioRenderOptions = {}): Promise<string> {
  const colors = options.colors ?? {}
  const defaultFont = options.fontFamily ?? "system-ui, sans-serif"
  const card = colors.card ?? "#ffffff"
  const foreground = colors.foreground ?? "#111111"
  const border = colors.border ?? "#b3b3b3"
  const muted = colors["muted-foreground"] ?? "#6b6b6b"
  const model = await resolveDrawioModel(source)
  const cells = readDrawioCells(model)
  const byId = new Map(cells.map((c) => [c.id, c]))
  const originOf = (cell: DrawioCell) => {
    let x = 0
    let y = 0
    let parent = cell.parent
    const seen = new Set<string>()
    while (parent && !seen.has(parent)) {
      seen.add(parent)
      const p = byId.get(parent)
      if (!p) break
      if (p.vertex && p.geometry) {
        x += p.geometry.x
        y += p.geometry.y
      }
      parent = p.parent
    }
    return { x, y }
  }
  const depthOf = (cell: DrawioCell) => {
    let depth = 0
    let parent = cell.parent
    const seen = new Set<string>()
    while (parent && !seen.has(parent)) {
      seen.add(parent)
      const p = byId.get(parent)
      if (!p) break
      if (p.vertex) depth++
      parent = p.parent
    }
    return depth
  }

  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const include = (point: DrawioPoint) => {
    minX = Math.min(minX, point.x)
    minY = Math.min(minY, point.y)
    maxX = Math.max(maxX, point.x)
    maxY = Math.max(maxY, point.y)
  }
  const includeRect = (rect: DrawioRect) => {
    include({ x: rect.x, y: rect.y })
    include({ x: rect.x + rect.width, y: rect.y + rect.height })
  }

  const rects = new Map<string, DrawioRect>()
  for (const cell of cells) {
    if (!cell.vertex || !cell.geometry) continue
    const origin = originOf(cell)
    const rect = { x: origin.x + cell.geometry.x, y: origin.y + cell.geometry.y, width: cell.geometry.width, height: cell.geometry.height }
    rects.set(cell.id, rect)
    includeRect(rect)
  }

  const vertexMarkup: string[] = []
  const vertices = cells
    .filter((c) => c.vertex && rects.has(c.id))
    .sort((a, b) => depthOf(a) - depthOf(b) || a.order - b.order)
  for (const cell of vertices) {
    const rect = rects.get(cell.id)!
    const style = cell.style
    const shape =
      style.shape ??
      (style.rhombus === "1"
        ? "rhombus"
        : style.ellipse === "1"
          ? "ellipse"
          : style.triangle === "1"
            ? "triangle"
            : style.hexagon === "1"
              ? "hexagon"
              : style.cylinder === "1"
                ? "cylinder"
                : "")
    const isGroup = style.group === "1" || shape === "group"
    if (isGroup) continue
    const isSwimlane = style.swimlane === "1"
    const isText = style.text === "1" || shape === "text"
    const hasExplicitFill = Boolean(style.fillColor && style.fillColor !== "default")
    const fill = svgColor(style.fillColor, card)
    const stroke = svgColor(style.strokeColor, hasExplicitFill ? "#111111" : border)
    const strokeWidth = Math.max(0, num(style.strokeWidth, 1))
    const opacity = Math.min(1, Math.max(0, num(style.opacity, 100) / 100))
    const rotation = num(style.rotation, 0)
    const cx = rect.x + rect.width / 2
    const cy = rect.y + rect.height / 2
    const transform = `${opacity < 1 ? ` opacity="${opacity}"` : ""}${rotation ? ` transform="rotate(${rotation} ${cx} ${cy})"` : ""}`
    const dash = drawioDash(style)
    let shapeSvg = ""
    if (!isText && !(fill === "none" && stroke === "none")) {
      const path = drawioShapePath(shape, rect, style.rounded === "1", num(style.arcSize, 15))
      const paint = drawioPaint(isSwimlane && style.swimlaneFillColor ? svgColor(style.swimlaneFillColor, card) : fill, stroke, strokeWidth, dash)
      shapeSvg = `<${path.tag} ${path.attrs} ${paint} />`
      if (isSwimlane) {
        const header = Math.min(rect.height, num(style.startSize, 23))
        const headerFill = fill === "none" ? card : fill
        const rx = style.rounded === "1" ? (Math.min(rect.width, rect.height) * Math.min(num(style.arcSize, 15), 50)) / 100 : 0
        const headerPath = rx > 0
          ? `M${rect.x + rx} ${rect.y} H${rect.x + rect.width - rx} Q${rect.x + rect.width} ${rect.y} ${rect.x + rect.width} ${rect.y + rx} V${rect.y + header} H${rect.x} V${rect.y + rx} Q${rect.x} ${rect.y} ${rect.x + rx} ${rect.y} Z`
          : `M${rect.x} ${rect.y} H${rect.x + rect.width} V${rect.y + header} H${rect.x} Z`
        shapeSvg = `<rect x="${rect.x}" y="${rect.y}" width="${rect.width}" height="${rect.height}" rx="${rx}" ${drawioPaint(svgColor(style.swimlaneFillColor, card), stroke, strokeWidth, dash)} /><path d="${headerPath}" ${drawioPaint(headerFill, stroke, strokeWidth, dash)} />`
      }
    }
    const stage = isSwimlane
      ? { ...rect, height: Math.min(rect.height, num(style.startSize, 23)) }
      : rect
    const prep = prepareDrawioLabel(cell.value, style, rect.width, hasExplicitFill ? "#111111" : foreground, defaultFont, "center", "middle")
    const labelSvg = prep ? renderDrawioLabel(prep, stage) : ""
    vertexMarkup.push(`<g${transform}>${shapeSvg}${labelSvg}</g>`)
  }

  const edgeMarkup: string[] = []
  for (const cell of cells) {
    if (!cell.edge) continue
    const style = cell.style
    const geometry = cell.geometry
    const origin = originOf(cell)
    const sourceCell = cell.source ? byId.get(cell.source) : undefined
    const targetCell = cell.target ? byId.get(cell.target) : undefined
    const sourceRect = sourceCell ? rects.get(sourceCell.id) : undefined
    const targetRect = targetCell ? rects.get(targetCell.id) : undefined
    const rawSource = geometry?.sourcePoint
      ? { x: geometry.sourcePoint.x + origin.x, y: geometry.sourcePoint.y + origin.y }
      : undefined
    const rawTarget = geometry?.targetPoint
      ? { x: geometry.targetPoint.x + origin.x, y: geometry.targetPoint.y + origin.y }
      : undefined
    const waypoints = (geometry?.points ?? []).map((p) => ({ x: p.x + origin.x, y: p.y + origin.y }))
    const centerOfRect = (rect: DrawioRect | undefined) =>
      rect ? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 } : undefined
    const sourceCenter = centerOfRect(sourceRect) ?? rawSource ?? waypoints[0] ?? centerOfRect(targetRect)
    const targetCenter = centerOfRect(targetRect) ?? rawTarget ?? waypoints[waypoints.length - 1] ?? sourceCenter
    if (!sourceCenter || !targetCenter) continue
    const source = drawioTerminal("source", sourceRect, targetCenter, style, rawSource)
    const target = drawioTerminal("target", targetRect, sourceCenter, style, rawTarget)
    if (!source || !target) continue
    const points = drawioRoute(source, target, waypoints, style)
    if (points.length < 2) continue
    for (const point of points) include(point)
    const stroke = svgColor(style.strokeColor, muted)
    if (stroke === "none") continue
    const strokeWidth = Math.max(0.5, num(style.strokeWidth, 1))
    const opacity = Math.min(1, Math.max(0, num(style.opacity, 100) / 100))
    const dash = drawioDash(style)
    const rounded = style.rounded === "1" || style.curved === "1"
    const path = drawioPath(points, rounded)
    const endType = style.endArrow ?? "classic"
    const startType = style.startArrow ?? "none"
    const endSize = Math.max(4, num(style.endSize, 6))
    const startSize = Math.max(4, num(style.startSize, 6))
    const endFill = style.endFill === "0" ? 'fill="none"' : `fill="${escapeXml(stroke)}"`
    const startFill = style.startFill === "0" ? 'fill="none"' : `fill="${escapeXml(stroke)}"`
    const arrows = `${drawioArrow(startType, points[0], points[1], startSize, startFill, stroke)}${drawioArrow(
      endType,
      points[points.length - 1],
      points[points.length - 2],
      endSize,
      endFill,
      stroke
    )}`
    let edgeSvg = `<g${opacity < 1 ? ` opacity="${opacity}"` : ""}><path d="${path}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${dash} />${arrows}</g>`
    if (cell.value.trim()) {
      const prep = prepareDrawioLabel(cell.value, style, 220, foreground, defaultFont, "center", "middle")
      if (prep) {
        const point = drawioMidpoint(points)
        const dx = (geometry?.x ?? 0) + (geometry?.offset?.x ?? 0)
        const dy = (geometry?.y ?? 0) + (geometry?.offset?.y ?? 0)
        const maxUnits = Math.max(...prep.lines.map(unitCount), 1)
        const labelWidth = maxUnits * prep.fontSize * 0.58 + prep.spacingLeft + prep.spacingRight
        const labelHeight = prep.lines.length * prep.lineHeight + prep.spacingTop + prep.spacingBottom
        const labelBox = { x: point.x + dx - labelWidth / 2, y: point.y + dy - labelHeight / 2, width: labelWidth, height: labelHeight }
        includeRect(labelBox)
        const bg = svgColor(style.labelBackgroundColor, card)
        const background =
          bg === "none"
            ? ""
            : `<rect x="${labelBox.x}" y="${labelBox.y}" width="${labelBox.width}" height="${labelBox.height}" rx="3" fill="${escapeXml(bg)}" />`
        edgeSvg += `<g>${background}${renderDrawioLabel(prep, labelBox)}</g>`
      }
    }
    edgeMarkup.push(edgeSvg)
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) throw new Error("Drawio diagram has nothing to draw.")
  const pad = 20
  const width = Math.max(1, maxX - minX) + pad * 2
  const height = Math.max(1, maxY - minY) + pad * 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX - pad} ${minY - pad} ${width} ${height}" width="${width}" height="${height}" font-family="${escapeXml(defaultFont)}" role="img">${vertexMarkup.join("")}${edgeMarkup.join("")}</svg>`
}

/* ───────────────────────── Diagram ───────────────────────── */

type DiagramTheme = {
  dark: boolean
  /** The resolved tokens, keyed by the names asked for. */
  colors: Record<string, string>
  /** The body font stack of the frame. */
  fontFamily: string
}

type DiagramRenderer = (source: string, theme: DiagramTheme) => Promise<string> | string

type DiagramFrameProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** Diagram text handed to `render`. Also shown when rendering fails. */
  source?: string
  /** Turns `source` into SVG markup. Read when the source or the theme changes. */
  render?: DiagramRenderer
  /** An already drawn diagram, used instead of `source` and `render`. */
  children?: React.ReactNode
  caption?: React.ReactNode
  /** Tokens resolved to hex for the renderer. */
  colors?: readonly string[]
  /** Opens full screen with pan and zoom on click. */
  expandable?: boolean
  /** Extra dependency value that re-runs `render` when options outside `source` change. */
  renderKey?: string | number
  /** Accessible name of the figure and the full-screen view. */
  label?: string
  /** Largest zoom in the full-screen view. */
  maxZoom?: number
}

type DiagramProps = Omit<DiagramFrameProps, "source" | "render" | "children" | "colors" | "renderKey"> & {
  /** Drawio XML (`mxfile` or `mxGraphModel`, uncompressed or deflate-compressed) or a URL to a `.drawio` file. */
  source: string
}

type DiagramState = { status: "loading" } | { status: "ready"; svg: string } | { status: "error"; message: string }

/** Internal frame shared with renderer components such as Mermaid. */
function DiagramFrame({
  source = "",
  render,
  children,
  caption,
  colors = DIAGRAM_COLORS,
  expandable = true,
  renderKey,
  label,
  maxZoom = 6,
  className,
  ...props
}: DiagramFrameProps) {
  const { labels } = useLocale()
  const name = label ?? labels.diagram
  const dir = useDirection() === "rtl" ? "rtl" : undefined
  const figureRef = React.useRef<HTMLElement>(null)
  const renderRef = React.useRef(render)
  const colorsRef = React.useRef(colors)
  React.useLayoutEffect(() => {
    renderRef.current = render
    colorsRef.current = colors
  })
  const theme = React.useSyncExternalStore(subscribeTheme, themeSnapshot, () => "")
  const [state, setState] = React.useState<DiagramState>({ status: "loading" })
  const drawn = children != null
  const zoom = useZoomPan({ maxZoom })

  React.useEffect(() => {
    const draw = renderRef.current
    if (drawn || !draw || !theme) return
    let alive = true
    setState({ status: "loading" })
    const el = figureRef.current ?? document.body
    const t: DiagramTheme = {
      dark: document.documentElement.classList.contains("dark"),
      colors: resolveThemeColors(colorsRef.current, { element: el }),
      fontFamily: getComputedStyle(el).fontFamily,
    }
    Promise.resolve()
      .then(() => draw(source, t))
      .then(
        (svg) => alive && setState({ status: "ready", svg }),
        (error: unknown) => alive && setState({ status: "error", message: error instanceof Error ? error.message : String(error) })
      )
    return () => {
      alive = false
    }
  }, [source, theme, drawn, renderKey])

  const status = drawn ? "ready" : !render ? "error" : state.status
  const art = drawn ? children : state.status === "ready" ? <div className="contents" dangerouslySetInnerHTML={{ __html: state.svg }} /> : null
  const canExpand = expandable && status === "ready"

  const body =
    status === "loading" ? (
      <div data-slot="diagram-skeleton" aria-hidden className="min-h-40 animate-pulse rounded-inner bg-foreground/6 motion-reduce:animate-none" />
    ) : status === "error" ? (
      <div data-slot="diagram-error" className="flex flex-col gap-2 rounded-inner p-3 text-start">
        <p className="m-0 text-ui text-destructive-text">{labels.diagramError}</p>
        {state.status === "error" && state.message && <p className="m-0 text-ui-sm text-muted-foreground">{state.message}</p>}
        {source && (
          <pre className="m-0 max-h-60 overflow-auto font-mono text-ui-xs whitespace-pre text-muted-foreground">
            <code>{source}</code>
          </pre>
        )}
      </div>
    ) : canExpand ? (
      <DialogPrimitive.Trigger
        data-slot="diagram-trigger"
        aria-label={labels.openDiagram}
        className="group/diagram relative flex w-full cursor-zoom-in items-center justify-center rounded-inner p-4 outline-none transition-colors duration-150 hover:bg-foreground/3 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:h-auto [&_svg]:max-w-full"
      >
        {art}
        <span
          aria-hidden
          className="absolute end-2 top-2 inline-flex size-6 items-center justify-center rounded-control-sm bg-card/80 text-muted-foreground opacity-0 shadow-chip backdrop-blur-sm transition-opacity duration-150 group-hover/diagram:opacity-100 group-focus-visible/diagram:opacity-100 pointer-coarse:opacity-100"
        >
          <MaximizeIcon size={14} />
        </span>
      </DialogPrimitive.Trigger>
    ) : (
      <div data-slot="diagram-body" className="flex items-center justify-center p-4 [&_svg]:h-auto [&_svg]:max-w-full">
        {art}
      </div>
    )

  const figure = (
    <figure
      ref={figureRef}
      data-slot="diagram"
      data-status={status}
      aria-label={name}
      aria-busy={status === "loading" || undefined}
      className={cn("frame-2xl frame-p-1.5 m-0 flex flex-col bg-card text-card-foreground shadow-raised", className)}
      {...props}
    >
      {body}
      {caption != null && (
        <figcaption data-slot="diagram-caption" className="px-3 pt-1.5 pb-2 text-center text-ui-sm text-pretty text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )

  if (!canExpand) return figure

  return (
    <DialogPrimitive.Root onOpenChange={(open) => !open && zoom.reset()}>
      {figure}
      <DialogPrimitive.Portal dir={dir}>
        <DialogPrimitive.Backdrop
          data-slot="diagram-backdrop"
          className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        />
        <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <DialogPrimitive.Popup
            data-slot="diagram-popup"
            initialFocus={zoom.surfaceRef}
            className="frame-3xl frame-p-1.5 relative flex size-full flex-col bg-popover text-popover-foreground shadow-xl transition-[opacity,scale] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
          >
            <DialogPrimitive.Title className="sr-only">{name}</DialogPrimitive.Title>
            <ZoomPan
              zoom={zoom}
              aria-label={name}
              className="min-h-0 flex-1 overflow-hidden rounded-inner"
              contentClassName="flex items-center justify-center p-8 [&_svg]:size-full [&_svg]:max-w-none"
            >
              {art}
            </ZoomPan>
            {caption != null && (
              <p className="m-0 px-3 pt-1.5 pb-2 text-center text-ui-sm text-pretty text-muted-foreground">{caption}</p>
            )}
            <ZoomToolbar zoom={zoom} className="absolute end-3 top-3" />
          </DialogPrimitive.Popup>
        </DialogPrimitive.Viewport>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

/** Renders drawio XML in the diagram frame, with full-screen pan and zoom. */
function Diagram({ source, ...props }: DiagramProps) {
  return (
    <DiagramFrame
      {...props}
      source={source}
      render={(xml, theme) => renderDrawioDiagram(xml, { colors: theme.colors, fontFamily: theme.fontFamily })}
    />
  )
}

export {
  Diagram,
  DiagramFrame,
  renderDrawioDiagram,
  type DiagramFrameProps,
  type DiagramProps,
  type DiagramRenderer,
  type DiagramTheme,
  type DrawioRenderOptions,
}
