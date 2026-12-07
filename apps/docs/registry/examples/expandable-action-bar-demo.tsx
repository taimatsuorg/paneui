"use client"

import * as React from "react"

import { BookmarkIcon, MessageCircleIcon, HeartIcon, LinkIcon, SendIcon } from "kubai-icons-react/line"
import {
  ExpandableActionBar,
  type ExpandableActionBarItem,
} from "@paneui/ui/blocks/expandable-action-bar/expandable-action-bar"

const items: ExpandableActionBarItem[] = [
  { id: "like", label: "Like", icon: <HeartIcon />, shortcut: "L" },
  { id: "reply", label: "Reply", icon: <MessageCircleIcon />, badge: 3, shortcut: "R" },
  { id: "save", label: "Save", icon: <BookmarkIcon /> },
  { id: "share", label: "Share", icon: <SendIcon className="rtl:-scale-x-100" /> },
  { id: "copy", label: "Copy link", icon: <LinkIcon /> },
]

export default function ExpandableActionBarDemo() {
  const [active, setActive] = React.useState("reply")
  return (
    <div className="flex flex-col items-center gap-4">
      <ExpandableActionBar
        aria-label="Post actions"
        items={items}
        activeId={active}
        onAction={(item) => setActive(item.id)}
      />
      <p className="text-xs text-muted-foreground">Hover or tab into the bar to reveal labels.</p>
    </div>
  )
}
