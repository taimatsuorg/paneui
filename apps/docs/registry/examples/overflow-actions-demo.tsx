"use client"

import * as React from "react"

import { CopyIcon, DownloadIcon, SquarePenIcon, FlagIcon, PinIcon, SendIcon, TrashIcon } from "kubai-icons-react/line"
import { OverflowActions } from "@paneui/ui/blocks/overflow-actions/overflow-actions"

export default function OverflowActionsDemo() {
  const [last, setLast] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col items-center gap-4">
      <OverflowActions
        aria-label="Document actions"
        primaryActions={[
          { id: "edit", label: "Edit", icon: <SquarePenIcon /> },
          { id: "share", label: "Share", icon: <SendIcon className="rtl:-scale-x-100" /> },
        ]}
        overflowActions={[
          { id: "copy", label: "Duplicate", icon: <CopyIcon />, iconOnly: true, ariaLabel: "Duplicate" },
          { id: "pin", label: "Pin", icon: <PinIcon />, iconOnly: true, ariaLabel: "Pin" },
          { id: "export", label: "Export", icon: <DownloadIcon />, iconOnly: true, ariaLabel: "Export" },
          { id: "report", label: "Report", icon: <FlagIcon />, iconOnly: true, ariaLabel: "Report" },
          { id: "delete", label: "Delete", icon: <TrashIcon />, iconOnly: true, ariaLabel: "Delete", destructive: true },
        ]}
        onAction={(item) => setLast(item.ariaLabel ?? String(item.label))}
      />
      <p className="h-4 text-xs text-muted-foreground" aria-live="polite">
        {last ? `${last} clicked` : "Open the rail for more"}
      </p>
    </div>
  )
}
