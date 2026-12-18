"use client"

import * as React from "react"

import { Volume1Icon, VolumeXIcon } from "lucide-react"
import { Slider } from "@paneui/ui/components/slider"

const usd = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider
        label="Budget"
        defaultValue={[2000, 8000]}
        min={0}
        max={10000}
        step={100}
        minStepsBetweenThumbs={5}
        format={usd}
        thumbLabels={["Minimum budget", "Maximum budget"]}
      />
      <Slider
        label="Volume"
        defaultValue={60}
        min={0}
        max={100}
        step={1}
        format={(value) => `${value}%`}
        marks={[
          { value: 0, label: "0%" },
          { value: 25, label: "25%" },
          { value: 50, label: "50%" },
          { value: 75, label: "75%" },
          { value: 100, label: "100%" },
        ]}
        start={<VolumeXIcon aria-hidden className="size-4 text-muted-foreground" />}
        end={<Volume1Icon aria-hidden className="size-4 text-muted-foreground" />}
      />
    </div>
  )
}
