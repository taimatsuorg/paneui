import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@paneui/ui/lib/utils"

/*
 * Joins buttons (and inputs, selects) into one control: inner corners go square and
 * outline groups share one soft outer surface with a single hairline divider between cells.
 * Nest groups with a gap to space clusters apart.
 */
const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 " +
    "has-[>[data-variant=outline]]:relative has-[>[data-variant=outline]]:rounded-control has-[>[data-variant=outline]]:bg-card has-[>[data-variant=outline]]:shadow-raised " +
    "has-[>[data-size=sm]]:rounded-control-md has-[>[data-size=xs]]:rounded-control-sm has-[>[data-size=icon-sm]]:rounded-control-md has-[>[data-size=icon-xs]]:rounded-control-sm " +
    "has-[>[data-variant=outline]]:after:pointer-events-none has-[>[data-variant=outline]]:after:absolute has-[>[data-variant=outline]]:after:inset-0 has-[>[data-variant=outline]]:after:rounded-[inherit] has-[>[data-variant=outline]]:after:shadow-border " +
    "has-[>[data-variant=outline]]:[&>[data-variant=outline]]:bg-transparent has-[>[data-variant=outline]]:[&>[data-variant=outline]]:shadow-none has-[>[data-variant=outline]]:[&>[data-variant=outline]]:hover:bg-secondary has-[>[data-variant=outline]]:[&>[data-variant=outline]]:aria-expanded:bg-secondary " +
    "has-[>[data-variant=outline]]:[&>[data-slot=input]]:bg-transparent has-[>[data-variant=outline]]:[&>[data-slot=input]]:shadow-none",
  {
    variants: {
      orientation: {
        // Siblings are matched by data-slot, not :first/:last-child: an open menu or popover inserts
        // focus-guard spans beside its trigger, which would otherwise square the trigger's outer corners.
        horizontal:
          "[&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]:has(~[data-slot])]:rounded-e-none " +
          "has-[>[data-variant=outline]]:[&>[data-slot]:not([data-slot=button-group-separator])+[data-slot]:not([data-slot=button-group-separator])]:border-s " +
          "has-[>[data-variant=outline]]:[&>[data-slot]:not([data-slot=button-group-separator])+[data-slot]:not([data-slot=button-group-separator])]:border-border/50",
        vertical:
          "flex-col [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]:has(~[data-slot])]:rounded-b-none " +
          "has-[>[data-variant=outline]]:[&>[data-slot]:not([data-slot=button-group-separator])+[data-slot]:not([data-slot=button-group-separator])]:border-t " +
          "has-[>[data-variant=outline]]:[&>[data-slot]:not([data-slot=button-group-separator])+[data-slot]:not([data-slot=button-group-separator])]:border-border/50",
      },
    },
    defaultVariants: { orientation: "horizontal" },
  }
)

function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

/** Static text or an icon in the row, on the same well as an input. */
function ButtonGroupText({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="button-group-text"
      className={cn(
        "flex items-center gap-1.5 rounded-control bg-secondary px-2.5 text-ui font-medium text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** A hairline between filled buttons that would otherwise touch. */
function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="button-group-separator"
      className={cn("shrink-0 self-stretch bg-border/50", orientation === "vertical" ? "w-px" : "h-px", className)}
      {...props}
    />
  )
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants }
