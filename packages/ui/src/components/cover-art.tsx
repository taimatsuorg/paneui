"use client"

import * as React from "react"

import { cn } from "@paneui/ui/lib/utils"
import { LocaleText } from "@paneui/ui/components/locale-provider"
import type { ShaderVariant } from "@paneui/ui/components/shader-background"
import { hashSeed, meshGradient, seedPalette } from "@paneui/ui/lib/seed-palette"

/* The shader runtime loads only when a cover actually draws one, so css, ascii and image covers ship none of it. */
const ShaderBackground = React.lazy(() =>
  import("@paneui/ui/components/shader-background").then((m) => ({ default: m.ShaderBackground })),
)

/*
 * Cover artwork: an image URL, CSS still mesh, ASCII density field, or a WebGL shader
 * in a custom or random palette. A seed (a post slug) keeps colours and pattern stable,
 * so the same post always gets the same cover and neighbouring posts look different.
 *
 *   <CoverArt image="/covers/palette-warm.jpg" className="aspect-video" />
 *   <CoverArt seed="post-slug" className="aspect-video rounded-xl" />
 *   <CoverArt palette={["#ff8a3d", "#ffd36e", "#8fd3ff"]} shader="grain-gradient" className="aspect-video" />
 *   <CoverArt seed="file-name" renderer="css" className="aspect-square" />   // galleries of many tiles
 *   <CoverArt seed="post-slug" renderer="ascii" className="aspect-video" />
 *
 * `renderer="css"` draws a still frame of the mesh gradient with CSS radial gradients in the same
 * seeded palette: no WebGL context, no client code, so a grid of dozens of tiles stays cheap.
 * `renderer="ascii"` draws a density field of monospace characters on a 2D canvas, pausing when
 * offscreen or under reduced motion.
 */

const tint = (amount: number) => `color-mix(in oklch, var(--primary), var(--background) ${amount}%)`
/* The theme colours for the CSS still when no palette or seed is given. */
const THEME_PALETTE = ["var(--background)", "var(--primary)", tint(55), tint(25)]
const ASCII_THEME_PALETTE = ["var(--border)", "var(--muted-foreground)", "var(--primary)", "var(--foreground)"]
const ASCII_CHARS = " .,:;+*?%S#@"

type CoverArtProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** An image URL drawn edge to edge. Wins over the shader. */
  image?: string
  /** Shader colours, or `"random"`. Defaults to random when `seed` is set, else the theme colours. */
  palette?: string[] | "random"
  /** Which shader to draw. Defaults to `"mesh-gradient"`. */
  shader?: ShaderVariant
  /** Keeps a random palette stable across renders, pages and `OgCoverArt`. */
  seed?: string
  /** `shader` animates with WebGL; `css` draws a still mesh gradient; `ascii` renders an animated ASCII character field. */
  renderer?: "shader" | "css" | "ascii"
}

function resolvePalette(palette: CoverArtProps["palette"], seed: string | undefined, layout: string, themeDefault: string[]) {
  if (Array.isArray(palette) && palette.length > 0) return palette
  if (palette === "random" || seed !== undefined) return seedPalette(layout)
  return themeDefault
}

function CoverArt({ seed, image, palette, shader = "mesh-gradient", renderer = "shader", className, ...props }: CoverArtProps) {
  const v = image !== undefined ? "image" : renderer === "css" ? "gradient" : renderer === "ascii" ? "ascii" : "shader"
  // The built-in name comes from the locale through a hidden element, so non-shader covers stay accessible cleanly.
  const labelId = React.useId()
  const layout = seed ?? labelId
  const named = props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined || props["aria-hidden"] !== undefined
  return (
    <div
      role="img"
      data-slot="cover-art"
      data-variant={v}
      className={cn("@container relative isolate overflow-hidden bg-muted", className)}
      {...props}
      aria-labelledby={props["aria-labelledby"] ?? (named ? undefined : labelId)}
    >
      {!named && (
        <span id={labelId} hidden>
          <LocaleText label="coverArt" />
        </span>
      )}
      {v === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element -- any URL, sized by the container
        <img src={image} alt="" draggable={false} className="media-outline absolute inset-0 size-full rounded-[inherit] object-cover" />
      ) : v === "gradient" ? (
        <CoverGradient colors={resolvePalette(palette, seed, layout, THEME_PALETTE)} seed={layout} />
      ) : v === "ascii" ? (
        <CoverAscii colors={resolvePalette(palette, seed, layout, ASCII_THEME_PALETTE)} seed={layout} />
      ) : (
        <React.Suspense
          fallback={Array.isArray(palette) && palette.length > 0 ? <CoverGradient colors={palette} seed={layout} />
            : seed !== undefined ? <CoverGradient colors={seedPalette(layout)} seed={layout} />
            : null}
        >
          <ShaderBackground
            aria-hidden
            variant={shader}
            colors={palette ?? (seed !== undefined ? "random" : undefined)}
            seed={seed}
            className="absolute inset-0"
          />
        </React.Suspense>
      )}
    </div>
  )
}

function CoverGradient({ colors, seed }: { colors: string[]; seed: string }) {
  return (
    <span
      aria-hidden
      data-slot="cover-art-gradient"
      className="absolute inset-0"
      style={{ backgroundColor: colors[0], backgroundImage: meshGradient(colors, seed) }}
    />
  )
}

type Rgb = [number, number, number]

function parseColorRgb(ctx: CanvasRenderingContext2D, probe: HTMLElement, value: string): Rgb {
  probe.style.color = ""
  probe.style.color = value
  const computed = getComputedStyle(probe).color
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = "#000"
  ctx.fillStyle = computed
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

function CoverAscii({ colors, seed }: { colors: string[]; seed: string }) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const colorKey = colors.join("|")

  React.useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const sampleCanvas = document.createElement("canvas")
    sampleCanvas.width = sampleCanvas.height = 1
    const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true })
    const probe = document.createElement("span")
    probe.style.display = "none"
    host.appendChild(probe)

    let stops: Rgb[] = [[120, 120, 120]]
    let bgColor = "#111"
    let monoFont = "ui-monospace, monospace"

    const resolveTheme = () => {
      if (!sampleCtx) return
      bgColor = (() => {
        probe.style.color = "var(--card)"
        return getComputedStyle(probe).color
      })()
      monoFont = getComputedStyle(host).getPropertyValue("--font-mono").trim() || "ui-monospace, monospace"
      stops = colorKey.split("|").map((c) => parseColorRgb(sampleCtx, probe, c))
    }
    resolveTheme()

    const hash = hashSeed(seed)
    const p1 = (hash % 360) * (Math.PI / 180)
    const p2 = ((hash >>> 8) % 360) * (Math.PI / 180)
    const fx = 0.16 + ((hash >>> 16) % 7) * 0.02
    const fy = 0.22 + ((hash >>> 20) % 7) * 0.02

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = mql.matches
    let visible = true
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0

    const draw = (t: number) => {
      if (width <= 0 || height <= 0) return
      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, width, height)

      const cellW = 10
      const cellH = 14
      const cols = Math.ceil(width / cellW)
      const rows = Math.ceil(height / cellH)
      const ox = (width - cols * cellW) / 2 + cellW / 2
      const oy = (height - rows * cellH) / 2 + cellH / 2
      ctx.font = `600 11px ${monoFont}`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      const phase = reduced ? 0 : t * 0.0008
      const stopMax = Math.max(stops.length - 1, 1)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v =
            Math.sin(c * fx + phase + p1) * 0.35 +
            Math.cos(r * fy - phase * 0.8 + p2) * 0.35 +
            Math.sin((c * 0.11 + r * 0.14) + phase * 0.55) * 0.3
          const norm = Math.max(0, Math.min(1, (v + 1) / 2))
          const ch = ASCII_CHARS[Math.min(ASCII_CHARS.length - 1, Math.floor(norm * ASCII_CHARS.length))]
          if (ch === " ") continue
          const scaled = norm * stopMax
          const i0 = Math.floor(scaled)
          const i1 = Math.min(stopMax, i0 + 1)
          const mix = scaled - i0
          const a = stops[i0]
          const b = stops[i1]
          const cr = Math.round(a[0] + (b[0] - a[0]) * mix)
          const cg = Math.round(a[1] + (b[1] - a[1]) * mix)
          const cb = Math.round(a[2] + (b[2] - a[2]) * mix)
          ctx.fillStyle = `rgb(${cr} ${cg} ${cb} / ${(0.25 + norm * 0.72).toFixed(2)})`
          ctx.fillText(ch, ox + c * cellW, oy + r * cellH)
        }
      }
      ctx.restore()
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      draw(performance.now())
    }

    const tick = (now: number) => {
      draw(now)
      if (visible && !reduced) raf = window.requestAnimationFrame(tick)
      else raf = 0
    }

    const syncLoop = () => {
      window.cancelAnimationFrame(raf)
      raf = 0
      if (visible && !reduced) raf = window.requestAnimationFrame(tick)
      else draw(0)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      syncLoop()
    })
    io.observe(host)
    const mo = new MutationObserver(() => {
      resolveTheme()
      draw(performance.now())
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-accent", "data-theme"] })
    const onMotion = () => {
      reduced = mql.matches
      syncLoop()
    }
    mql.addEventListener("change", onMotion)

    resize()
    syncLoop()

    return () => {
      window.cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      mql.removeEventListener("change", onMotion)
      probe.remove()
    }
  }, [colorKey, seed])

  return (
    <div ref={hostRef} aria-hidden data-slot="cover-art-ascii" className="absolute inset-0">
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  )
}

export { CoverArt }
export type { CoverArtProps }
