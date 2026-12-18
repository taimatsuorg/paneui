"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { Button } from "@paneui/ui/components/button"
import { useLocale } from "@paneui/ui/components/locale-provider"

type StepperProps = NumberFieldPrimitive.Root.Props & {
  /** Accessible label for the value input. */
  "aria-label"?: string
  /** Text after the number, e.g. "guests". Visual only. */
  unit?: React.ReactNode
  size?: "sm" | "default"
  /** Accessible name of the − button. */
  decrementLabel?: string
  /** Accessible name of the + button. */
  incrementLabel?: string
}

/**
 * Numeric stepper: left-aligned value with − and + buttons grouped on the right. Digits roll
 * up or down as the value changes and the buttons switch off at min / max. Typing, arrow keys
 * and wheel scrub come from the NumberField primitive.
 */
function Stepper({
  className,
  value,
  defaultValue,
  onValueChange,
  format,
  locale,
  unit,
  size = "default",
  decrementLabel: decrementLabelProp,
  incrementLabel: incrementLabelProp,
  "aria-label": ariaLabel,
  ...props
}: StepperProps) {
  const { labels } = useLocale()
  const incrementLabel = incrementLabelProp ?? labels.increase
  const decrementLabel = decrementLabelProp ?? labels.decrease
  const [current, setCurrent] = React.useState<number | null>(value ?? defaultValue ?? null)
  const [direction, setDirection] = React.useState<1 | -1>(1)
  const [editing, setEditing] = React.useState(false)
  const reduce = useReducedMotion()
  const currentRef = React.useRef(current)
  currentRef.current = current

  React.useEffect(() => {
    if (value !== undefined) setCurrent(value)
  }, [value])

  const formatter = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format])
  const text = current == null ? "–" : formatter.format(current)
  const chars = Array.from(text)
  const sm = size === "sm"

  return (
    <NumberFieldPrimitive.Root
      data-slot="stepper"
      value={value}
      defaultValue={defaultValue}
      format={format}
      locale={locale}
      onValueChange={(next, details) => {
        const prev = currentRef.current
        if (prev != null && next != null && next !== prev) setDirection(next > prev ? 1 : -1)
        setCurrent(next)
        onValueChange?.(next, details)
      }}
      className={cn("inline-flex", className)}
      {...props}
    >
      <NumberFieldPrimitive.Group
        data-slot="stepper-group"
        className={cn(
          "group/stepper inline-flex w-full items-center gap-1 frame-control frame-p-1 shadow-well transition-[box-shadow,background-color] focus-within:ring-2 focus-within:ring-ring data-disabled:opacity-50",
          sm ? "h-8 min-w-36" : "h-10 min-w-44"
        )}
      >
        <div className={cn("relative flex h-full min-w-0 flex-1 items-center", sm ? "ps-2 pe-0.5" : "ps-2.5 pe-1")}>
          <NumberFieldPrimitive.Input
            data-slot="stepper-input"
            aria-label={ariaLabel}
            onFocus={() => setEditing(true)}
            onBlur={() => setEditing(false)}
            className={cn(
              "absolute inset-0 w-full bg-transparent text-start font-medium tabular-nums outline-none selection:bg-primary/25",
              sm ? "ps-2 pe-0.5 text-ui" : "ps-2.5 pe-1 text-base",
              editing ? "text-foreground" : "text-transparent caret-transparent"
            )}
          />
          {/* Rolling display; hidden while the field is being typed into. */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none flex items-center justify-start overflow-hidden font-medium tabular-nums text-foreground transition-opacity duration-150",
              sm ? "h-6 text-ui" : "h-7 text-base",
              editing && "opacity-0"
            )}
          >
            {chars.map((char, i) => {
              const slot = chars.length - i
              return (
                <span key={slot} className="relative inline-flex h-full items-center justify-center">
                  <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.span
                      key={char}
                      custom={direction}
                      variants={{
                        enter: (d: number) => (reduce ? { opacity: 0 } : { y: d * 14, opacity: 0, filter: "blur(2px)" }),
                        center: { y: 0, opacity: 1, filter: "blur(0px)" },
                        exit: (d: number) => (reduce ? { opacity: 0 } : { y: d * -14, opacity: 0, filter: "blur(2px)" }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={reduce ? { duration: 0.12 } : { type: "spring", stiffness: 520, damping: 34, mass: 0.6 }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  </AnimatePresence>
                </span>
              )
            })}
            {unit ? <span className="ms-1 text-muted-foreground">{unit}</span> : null}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <NumberFieldPrimitive.Decrement
            data-slot="stepper-decrement"
            render={<Button variant="outline" size={sm ? "icon-xs" : "icon"} className="data-disabled:pointer-events-none data-disabled:opacity-64" />}
            aria-label={decrementLabel}
          >
            <MinusIcon />
          </NumberFieldPrimitive.Decrement>
          <NumberFieldPrimitive.Increment
            data-slot="stepper-increment"
            render={<Button variant="outline" size={sm ? "icon-xs" : "icon"} className="data-disabled:pointer-events-none data-disabled:opacity-64" />}
            aria-label={incrementLabel}
          >
            <PlusIcon />
          </NumberFieldPrimitive.Increment>
        </div>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { Stepper }
export type { StepperProps }
