"use client"

import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react"
import { Toolbar, ToolbarToggle } from "@paneui/ui/components/toolbar"

export default function ToolbarInset() {
  return (
    <Toolbar variant="inset" aria-label="Alignment">
      <ToolbarToggle aria-label="Align left" defaultPressed>
        <AlignLeftIcon />
      </ToolbarToggle>
      <ToolbarToggle aria-label="Align centre">
        <AlignCenterIcon />
      </ToolbarToggle>
      <ToolbarToggle aria-label="Align right">
        <AlignRightIcon />
      </ToolbarToggle>
    </Toolbar>
  )
}
