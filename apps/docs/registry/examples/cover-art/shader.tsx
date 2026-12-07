"use client"

import * as React from "react"

import { Button } from "@paneui/ui/components/button"
import { CoverArt } from "@paneui/ui/components/cover-art"
import { RotateCwIcon } from "kubai-icons-react/line"

export default function CoverArtShader() {
  const [seed, setSeed] = React.useState("summer-reading")
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="frame-hairline overflow-hidden rounded-xl shadow-raised">
          <CoverArt palette="random" seed={seed} aria-label="Random palette" className="aspect-video" />
        </div>
        <div className="frame-hairline overflow-hidden rounded-xl shadow-raised">
          <CoverArt shader="grain-gradient" palette={["#ff8a3d", "#ffd36e", "#8fd3ff"]} aria-label="Custom palette" className="aspect-video" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setSeed(Math.random().toString(36).slice(2))}>
        <RotateCwIcon data-icon="inline-start" />
        Shuffle
      </Button>
    </div>
  )
}
