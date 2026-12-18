"use client"

import * as React from "react"

import { Slider } from "@paneui/ui/components/slider"

export default function SliderControlled() {
  const [volume, setVolume] = React.useState(60)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Slider label="Volume" value={volume} onValueChange={(value) => setVolume(value as number)} format={(value) => `${value}%`} />
    </div>
  )
}
