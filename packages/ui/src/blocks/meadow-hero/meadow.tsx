"use client"

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react"

import { cn } from "@paneui/ui/lib/utils"

export type MeadowProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  animated?: boolean
  seed?: number
  /** `auto` follows the `.dark` class on the document element. */
  mode?: "day" | "night" | "auto"
  fireflies?: boolean
  butterflies?: boolean
}

function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

const { sin, cos, PI, exp } = Math
const clamp = (v: number) => Math.max(0, Math.min(1, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// Render the terrain once. All measurements use a 1800 × 760 landscape.
function paint(ctx: CanvasRenderingContext2D, seed: number, night: boolean) {
  const rand = randomSource(seed)
  const lattice = Float32Array.from({ length: 65536 }, () => rand() - 0.5)
  function noise(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y)
    const u = x - i,
      v = y - j,
      k = (i + 256 * j) & 65535
    const a = u * u * (3 - 2 * u)
    return mix(
      mix(lattice[k], lattice[(k + 1) & 65535], a),
      mix(lattice[(k + 256) & 65535], lattice[(k + 257) & 65535], a),
      v * v * (3 - 2 * v),
    )
  }
  const w = 1800,
    h = 760
  const pixels = ctx.createImageData(w, h)
  const data = pixels.data
  for (let x = 0; x < w; x++) {
    const far = 144 + 34 * ((x - 900) / 900) ** 2 + 4 * noise(x / 160, 0)
    const left =
      170 + (455 * (1 - cos((PI * x) / 1380))) / 2 + 8 * noise(x / 130, 1)
    const right =
      200 +
      (400 * (1 - cos((PI * (1800 - x)) / 1200))) / 2 +
      8 * noise(x / 140, 2)
    const moonlight = exp(-(((x - 1320) / 365) ** 2))
    for (let y = 0; y < h; y++) {
      const grain = rand() - 0.5
      const cloud = noise(x / 390, y / 75)
      const sky = clamp((y + cloud * 35) / 96) * clamp((235 - y) / 115)
      let r = 255 - 57 * sky,
        g = 255 - 35 * sky,
        b = 255 - 15 * sky
      const edge =
        Math.min(left, right) -
        48 * clamp(1 - Math.abs(left - right) / 192) ** 2
      if (night) {
        const horizon = clamp(y / 180) ** 1.6
        const haze = horizon * (1 + 0.18 * cloud)
        r = 7 + 64 * haze + grain * 2 + moonlight * 9
        g = 14 + 85 * haze + grain * 2 + moonlight * 14
        b = 36 + 127 * haze + grain * 3 + moonlight * 22
      }
      if (y >= far || y >= edge - 3) {
        const near = y > edge + grain * 6
        const z = near ? y - edge : y - far
        const slant = near ? (x < 900 ? -0.36 : 0.32) : 0
        const t = y + slant * x
        const patch =
          noise(x / 240, t / 98) * 43 +
          noise(x / 84, t / 36) * 23 +
          noise(x / 28, t / 7) * 15 +
          noise(x / 5, t / 3) * 16
        const streak = noise(x / 135, t / 2 + 8 * sin(x / 250)) * 8
        const texture = patch + grain * (near ? 45 : 29) + streak
        let light = 0
        if (near) {
          light = clamp(
            0.155 +
              0.44 * exp(-(((x - 795) / 400) ** 2)) +
              0.35 * exp(-(((y - 630 - 0.18 * x) / 133) ** 2)) -
              0.2 * exp(-(((x - 1540) / 420) ** 2)) +
              0.125 * cos(z / 50) +
              texture / 170,
          )
        } else {
          light = clamp(
            0.45 +
              0.21 * sin(x / 185 + 1) +
              0.2 * sin(t / 65 + x / 320) +
              texture / 170,
          )
        }
        const blend = clamp(
          (y - edge + grain * 6) / (3 + 85 * exp(-(((x - 910) / 420) ** 2))),
        )
        if (near)
          light = mix(
            clamp(
              0.45 +
                0.21 * sin(x / 185 + 1) +
                0.2 * sin(y / 65 + x / 320) +
                texture / 170,
            ),
            light,
            blend,
          )
        const mist = near ? 0 : 0.96 * exp(-Math.max(0, z) / 62)
        const shade = texture * 0.54
        r = mix(23 + 147 * light + shade, r, mist)
        g = mix(52 + 146 * light + shade, g, mist)
        b = mix(16 + 57 * light + shade * 0.8, b, mist)
        if (night) {
          const fog = mist * 0.84
          const silver = moonlight * exp(-Math.max(0, y - 160) / 230)
          const lum = light * (0.85 + 0.3 * silver)
          r = mix(4 + 18 * lum + shade * 0.28, 61, fog)
          g = mix(17 + 69 * lum + shade * 0.57 + silver * 15, 106, fog)
          b = mix(26 + 53 * lum + shade * 0.55 + silver * 32, 158, fog)
        }
      }
      const k = (y * w + x) * 4
      data[k] = r
      data[k + 1] = g
      data[k + 2] = b
      data[k + 3] = 255
    }
  }
  ctx.putImageData(pixels, 0, 0)
  // Fine directional grass strokes.
  for (let i = 0; i < 155000; i++) {
    const x = rand() * w,
      y = 185 + rand() * 575
    const len = rand() * (2 + (7 * y) / h)
    ctx.fillStyle = night
      ? rand() < 0.5
        ? "#99e7d112"
        : "#02092525"
      : rand() < 0.5
        ? "rgba(240,255,149,.14)"
        : "rgba(13,47,6,.16)"
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 1.3, y)
    ctx.lineTo(x + len * (0.95 - rand() * 1.5), y - len)
    ctx.fill()
  }
  const flowersList: { x: number; y: number; s: number; index: number }[] = []
  const atlas = document.createElement("canvas")
  atlas.width = 640
  atlas.height = 64
  const brush = atlas.getContext("2d")!
  for (let i = 0; i < 10; i++) {
    const x = i * 64 + 32
    brush.fillStyle = night
      ? [
          "#986747",
          "#bc865e",
          "#cb9a65",
          "#c8aa7d",
          "#b87d5a",
          "#34438a",
          "#405ba1",
          "#5971b3",
          "#7888c6",
          "#405199",
        ][i]
      : [
          "#ec922c",
          "#ffbd51",
          "#ffd86e",
          "#ffec96",
          "#ffa333",
          "#4153aa",
          "#526ddd",
          "#657eee",
          "#8a9bf7",
          "#394fbc",
        ][i]
    brush.globalAlpha = 0.1
    brush.beginPath()
    brush.arc(x, 32, 28, 0, 2 * PI)
    brush.fill()
    brush.globalAlpha = night ? 0.54 : 0.74
    for (let j = 0; j < 5; j++) {
      const a = j * PI * 0.4 + i
      brush.beginPath()
      brush.ellipse(x + cos(a) * 10, 32 + sin(a) * 7, 12, 7, a, 0, 2 * PI)
      brush.fill()
    }
    brush.fillStyle = night ? "#b2c6e844" : i < 5 ? "#fff5b8" : "#b1d3ff"
    brush.beginPath()
    brush.ellipse(x - 1, 29, 6, 4, 0, 0, 2 * PI)
    brush.fill()
  }
  function bed(
    x0: number,
    x1: number,
    curve: (x: number) => number,
    spread: number,
    count: number,
    size: number,
    blue = false,
  ) {
    const flowers = Array.from({ length: count }, () => {
      const x = mix(x0, x1, rand()) + (rand() - 0.5) * size * 8
      return {
        x,
        y: curve(x) + (rand() + rand() - 1) * spread + noise(x / 40, 8) * 24,
        s: size * (0.35 + rand() * 0.85),
      }
    }).sort((a, b) => a.y - b.y)
    for (const { x, y, s } of flowers) {
      flowersList.push({
        x,
        y,
        s,
        index: Math.floor(rand() * 5) + (blue ? 5 : 0),
      })
    }
  }
  bed(-45, 540, (x) => 255 + 0.2 * x + 0.00023 * x * x, 69, 620, 5)
  bed(1330, 1840, (x) => 245 + 0.23 * (1820 - x), 55, 580, 6, true)
  bed(490, 1290, (x) => 519 - ((x - 900) / 95) ** 2, 22, 310, 8)
  bed(338, 1430, (x) => 596 - ((x - 900) / 94) ** 2, 43, 980, 8)
  bed(-50, 370, (x) => 685 + 0.04 * x, 40, 145, 10, true)
  bed(1420, 1840, (x) => 685 - 0.04 * (x - 1420), 38, 165, 10, true)
  const grass = Array.from({ length: 8000 }, () => {
    const x = rand() * w,
      y = 206 + Math.sqrt(rand()) * 560
    return { x, y, len: (0.3 + rand()) * (y - 105) * 0.042, lean: rand() - 0.6 }
  })
  const fade = ctx.createLinearGradient(0, 675, 0, h)
  if (!night) {
    fade.addColorStop(0, "#ffffff00")
    fade.addColorStop(0.65, "#ffffff40")
    fade.addColorStop(1, "#ffffffef")
  }
  if (night) {
    fade.addColorStop(0, "#06102300")
    fade.addColorStop(0.64, "#06102377")
    fade.addColorStop(1, "#061023")
  }
  return { grass, flowersList, atlas, fade }
}

// Soft, grainy pigment on a transparent wing, drawn once per butterfly.
function wingTexture(color: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 112
  canvas.height = 112
  const b = canvas.getContext("2d")!
  b.scale(2, 2)
  b.translate(6, 28)
  const wash = b.createLinearGradient(0, 6, 42, -13)
  wash.addColorStop(0, "#fff7c4")
  wash.addColorStop(0.45, color)
  wash.addColorStop(1, color + "c8")
  b.fillStyle = wash
  b.shadowBlur = 6
  b.shadowColor = color + "80"
  b.beginPath()
  b.moveTo(-1, -2)
  b.bezierCurveTo(9, -14, 34, -30, 41, -18)
  b.bezierCurveTo(47, -7, 36, 0, 23, 2)
  b.bezierCurveTo(35, 6, 28, 19, 18, 18)
  b.bezierCurveTo(9, 18, 4, 11, -1, 3)
  b.closePath()
  b.fill()
  b.clip()
  b.shadowBlur = 0
  b.strokeStyle = "#fffbe653"
  b.lineWidth = 0.7
  for (const [x, y] of [
    [35, -16],
    [38, -8],
    [23, 2],
    [23, 13],
  ]) {
    b.beginPath()
    b.moveTo(0, 1)
    b.quadraticCurveTo(9, y * 0.48, x, y)
    b.stroke()
  }
  for (let i = 0; i < 700; i++) {
    b.fillStyle = Math.random() < 0.55 ? "#fffde92e" : "#8a614414"
    b.fillRect(Math.random() * 44, Math.random() * 40 - 22, 1, 1.4)
  }
  return canvas
}

function flight(age = 0) {
  const r = Math.random
  const color = [
    "#ffe8a2",
    "#ffca9c",
    "#a6caff",
    "#ffedab",
    "#efbdae",
    "#c2bfee",
  ][Math.floor(r() * 6)]
  return {
    age,
    duration: 24 + r() * 13,
    base: 218 + r() * 198,
    phase: r() * PI * 2,
    size: 0.66 + r() * 0.4,
    wing: wingTexture(color),
    period: 2.4 + r() * 1.25,
    beats: 2 + Math.floor(r() * 3),
  }
}
function smooth(v: number) {
  const a = clamp(v)
  return a * a * (3 - 2 * a)
}

function butterfly(c: CanvasRenderingContext2D, b: ReturnType<typeof flight>) {
  const { age: u, duration, phase: p, base, size, wing, period, beats } = b
  const t = u * duration
  // A few strokes lift the body. Hold the wings open for the descent.
  const cycle = (t / period + p / (2 * PI)) % 1
  const burst = 0.43
  const stroke = clamp(cycle / burst)
  const glide = clamp((cycle - burst) / (1 - burst))
  const lift = smooth(stroke) - smooth(glide)
  const beat = sin(PI * beats * stroke) ** 2
  const angle = 0.24 + 0.96 * beat + 0.08 * sin(t * 1.9 + p)
  const x = u * 1840 - 20 + 8 * sin(0.9 * t + p) - 3 * sin(cycle * 2 * PI)
  const y =
    base +
    24 * sin(0.64 * t + p) +
    9 * sin(1.19 * t + p) -
    17 * lift +
    1.5 * beat
  const scale = size * (1 + 0.08 * sin(0.65 * t + p))
  c.save()
  c.globalAlpha = 0.94 * smooth(u * 10) * smooth((1 - u) * 10)
  c.translate(x, y)
  c.rotate(0.24 + 0.15 * sin(0.98 * t + p) - 0.09 * lift)
  c.scale(scale, scale)
  // Each 56 x 56 wing has its hinge at (6, 28) in local coordinates.
  for (const side of [-1, 1]) {
    c.save()
    const a = angle + side * 0.045 * sin(t * 2 + p)
    c.transform(
      side * cos(a) * 0.94 + 0.06 * sin(a),
      -sin(a) * 0.88,
      -0.1,
      0.72 + 0.08 * side,
      0,
      0,
    )
    c.drawImage(wing, -6, -28, 56, 56)
    c.restore()
  }
  c.fillStyle = "#ffeab3"
  c.beginPath()
  c.ellipse(0, 1, 1.65, 7, 0.14, 0, PI * 2)
  c.fill()
  c.strokeStyle = "#fff4cfbc"
  c.lineWidth = 0.8
  for (const side of [-1, 1]) {
    c.beginPath()
    c.moveTo(0.6, -4)
    c.quadraticCurveTo(1 + side * 2, -10, 2 + side * 5, -11)
    c.stroke()
  }
  c.restore()
}

/** Resolve an explicit scene mode or follow the document theme without an SSR mismatch. */
export function useMeadowMode(mode: "day" | "night" | "auto") {
  const [resolvedMode, setResolvedMode] = useState<"day" | "night">(mode === "night" ? "night" : "day")

  useEffect(() => {
    if (mode !== "auto") {
      setResolvedMode(mode)
      return
    }
    const root = document.documentElement
    const sync = () => setResolvedMode(root.classList.contains("dark") ? "night" : "day")
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    sync()
    return () => observer.disconnect()
  }, [mode])

  return resolvedMode
}

export function Meadow({
  seed = 28,
  animated = true,
  mode = "day",
  fireflies = true,
  butterflies = true,
  className,
  style,
  ...props
}: MeadowProps) {
  const ground = useRef<HTMLCanvasElement>(null)
  const air = useRef<HTMLCanvasElement>(null)
  const resolvedMode = useMeadowMode(mode)

  useEffect(() => {
    const night = resolvedMode === "night"
    const terrain = paint(ground.current!.getContext("2d")!, seed, night)
    const layer = air.current!
    const c = layer.getContext("2d")
    if (!c) return
    const rand = randomSource(seed + 1)
    const stars = Array.from({ length: 880 }, () => {
      const x = rand() * 1800
      return {
        x,
        y: 305 + 166 * sin((x * PI) / 1800) + rand() * 225,
        r: 0.75 + rand() ** 4 * 2.3,
        phase: rand() * PI * 2,
      }
    })
    const bugs = Array.from({ length: night && fireflies ? 128 : 0 }, () => {
      const depth = rand()
      return {
        x: rand() * 1800,
        y: 172 + depth * 405 + rand() * 105,
        r: 1.15 + depth ** 2 * 2.55,
        phase: rand() * 2 * PI,
        rate: 0.38 + rand() * 0.48,
        pulse: 1.25 + rand() * 1.35,
        range: 20 + rand() * 58,
      }
    })
    const ember = document.createElement("canvas")
    ember.width = ember.height = 128
    const lightBrush = ember.getContext("2d")!
    const bloom = lightBrush.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [stop, color] of [
      [0, "#ffffea"],
      [0.062, "#ffffbc"],
      [0.09, "#edff6ede"],
      [0.18, "#dbff4c66"],
      [0.42, "#dafe421e"],
      [1, "#baff1400"],
    ] as const)
      bloom.addColorStop(stop, color)
    lightBrush.fillStyle = bloom
    lightBrush.fillRect(0, 0, 128, 128)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0,
      visible = true,
      last = -1,
      t = 0,
      next = 3
    let flock = Array.from(
      { length: night ? 0 : 2 + Math.floor(Math.random() * 4) },
      (_, i) => flight(0.12 + i * 0.17 + Math.random() * 0.09),
    )
    let px = 0,
      py = 0,
      tx = 0,
      ty = 0,
      strength = 0,
      target = 0
    const moving = () => animated && !motion.matches
    function move(e: PointerEvent) {
      const box = layer.getBoundingClientRect()
      tx = ((e.clientX - box.left) * 1800) / box.width
      ty = ((e.clientY - box.top) * 760) / box.height
      target = ty > 146 + 33 * ((tx - 900) / 900) ** 2 ? 1 : 0
      if (strength < 0.02) {
        px = tx
        py = ty
      }
      if (!moving()) restart()
    }
    function leave() {
      target = 0
      if (!moving()) restart()
    }
    function up(e: PointerEvent) {
      if (e.pointerType !== "mouse") leave()
    }
    layer.addEventListener("pointermove", move)
    layer.addEventListener("pointerdown", move)
    layer.addEventListener("pointerleave", leave)
    layer.addEventListener("pointercancel", leave)
    layer.addEventListener("pointerup", up)
    const glow = document.createElement("canvas")
    glow.width = glow.height = 32
    const brush = glow.getContext("2d")!
    const halo = brush.createRadialGradient(16, 16, 0, 16, 16, 16)
    halo.addColorStop(0, "#fff")
    halo.addColorStop(0.21, "#fffedc")
    halo.addColorStop(0.28, "#ffffaa55")
    halo.addColorStop(1, "#fff6ab00")
    brush.fillStyle = halo
    brush.fillRect(0, 0, 32, 32)
    function wind(x: number, y: number) {
      const gust =
        sin(x * 0.011 + y * 0.014 - t * 2.6) +
        0.45 * sin(x * 0.027 - y * 0.031 - t * 3.7)
      const touch = clamp(1 - ((x - px) ** 2 + (y - py) ** 2) / 27000)
      return gust * 0.21 + strength * touch * touch * (x - px) * 0.024
    }
    function draw(ms: number) {
      if (!c) return
      const active = moving()
      if (active && visible) frame = requestAnimationFrame(draw)
      if (last >= 0 && ms - last < 25) return
      const dt = active && last >= 0 ? Math.min(0.1, (ms - last) / 1000) : 0
      last = ms
      t += dt
      const ease = active ? 1 - exp(-dt * 18) : 1
      px = mix(px, tx, ease)
      py = mix(py, ty, ease)
      strength = mix(
        strength,
        target,
        active ? 1 - exp(-dt * (target ? 12 : 5)) : 1,
      )
      c.clearRect(0, 0, 1800, 760)
      const { grass, flowersList, atlas, fade } = terrain
      for (let i = 0; i < grass.length; i++) {
        if (i % 500 === 0) {
          c.beginPath()
          c.fillStyle = night
            ? ["#93d1c128", "#020c2047", "#45999038", "#86c6ea23"][
                (i / 500) % 4
              ]
            : ["#f5ff944a", "#17361547", "#a6d74845", "#fff5ad30"][
                (i / 500) % 4
              ]
        }
        const { x, y, len, lean } = grass[i]
        const dx = (lean + wind(x, y)) * len
        c.moveTo(x, y)
        c.quadraticCurveTo(
          x + dx * 0.22,
          y - len * 0.62,
          x + dx,
          y - len + Math.abs(dx) * 0.23,
        )
        c.lineTo(x + 1.9, y)
        if (i % 500 === 499) c.fill()
      }
      c.strokeStyle = night ? "#225952aa" : "#5b8129aa"
      c.lineWidth = 2
      c.beginPath()
      for (const { x, y, s } of flowersList) {
        const dx = wind(x, y) * s * 2.3
        c.moveTo(x - 2, y + s * 3.5)
        c.quadraticCurveTo(x - 2, y + s * 1.6, x + dx, y + Math.abs(dx) * 0.19)
      }
      c.stroke()
      for (const { x, y, s, index } of flowersList) {
        const dx = wind(x, y) * s * 2.3
        const d = s * 3
        c.drawImage(
          atlas,
          index * 64,
          0,
          64,
          64,
          x + dx - d / 2,
          y + Math.abs(dx) * 0.19 - d / 2,
          d,
          d,
        )
      }
      if (strength > 0.002) {
        c.save()
        c.beginPath()
        c.moveTo(0, 178)
        c.quadraticCurveTo(900, 110, 1800, 178)
        c.lineTo(1800, 760)
        c.lineTo(0, 760)
        c.clip()
        c.globalCompositeOperation = "screen"
        c.globalAlpha = strength * (night ? 0.13 : 0.22)
        const light = c.createRadialGradient(px, py, 0, px, py, 210)
        light.addColorStop(0, "#fff9ac99")
        light.addColorStop(0.45, "#ffea6e55")
        light.addColorStop(1, "#ffee7000")
        c.fillStyle = light
        c.fillRect(px - 210, py - 210, 420, 420)
        c.restore()
      }
      c.fillStyle = fade
      c.fillRect(0, 675, 1800, 85)
      if (night) {
        c.save()
        c.globalCompositeOperation = "lighter"
        for (const bug of bugs) {
          const { phase: p, rate, range, pulse, r } = bug
          const a = t * rate + p
          const x = bug.x + range * sin(a) + 12 * sin(a * 2.35 + p)
          const y = bug.y + range * 0.46 * cos(a * 1.4 + p) + 10 * sin(2.8 * a)
          const near =
            clamp(1 - ((x - px) ** 2 + (y - py) ** 2) / 40000) * strength
          const flash = (0.5 + 0.5 * cos(pulse * t + p + 0.65 * sin(a))) ** 2.8
          c.globalAlpha = clamp(0.045 + 0.94 * flash + 0.32 * near)
          const radius = r * (9 + 4 * flash + 2 * near)
          c.drawImage(ember, x - radius, y - radius, 2 * radius, 2 * radius)
        }
        c.restore()
        return
      }
      for (const { x, y, r, phase } of stars) {
        c.globalAlpha = 0.13 + 0.61 * (0.5 + 0.5 * sin(t * 2 + phase)) ** 2
        c.drawImage(
          glow,
          x - r * 5,
          y + 6 * sin(t + phase) - r * 5,
          10 * r,
          10 * r,
        )
      }
      c.globalAlpha = 1
      if (butterflies) {
        if (t >= next) {
          const count = Math.min(
            5 - flock.length,
            1 + Math.floor(Math.random() * 2),
          )
          for (let i = 0; i < count; i++) flock.push(flight(-i * 0.04))
          next = t + 6 + Math.random() * 6
        }
        for (const b of flock) {
          b.age += dt / b.duration
          if (b.age > 0 && b.age < 1) butterfly(c, b)
        }
        flock = flock.filter((b) => b.age < 1)
      }
    }
    function restart() {
      cancelAnimationFrame(frame)
      last = -1
      if (visible) draw(performance.now())
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })
    observer.observe(layer)
    motion.addEventListener("change", restart)
    restart()
    return () => {
      layer.removeEventListener("pointermove", move)
      layer.removeEventListener("pointerdown", move)
      layer.removeEventListener("pointerleave", leave)
      layer.removeEventListener("pointercancel", leave)
      layer.removeEventListener("pointerup", up)
      observer.disconnect()
      cancelAnimationFrame(frame)
      motion.removeEventListener("change", restart)
    }
  }, [seed, animated, butterflies, resolvedMode, fireflies])
  const fill = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
  } as const
  return (
    <div
      aria-hidden="true"
      data-slot="meadow"
      data-mode={resolvedMode}
      {...props}
      className={cn("relative overflow-hidden", className)}
      style={style}
    >
      <div style={{ paddingTop: "42.22222%" }} />
      <canvas ref={ground} width={1800} height={760} style={fill} />
      <canvas ref={air} width={1800} height={760} style={fill} />
    </div>
  )
}
export default Meadow
