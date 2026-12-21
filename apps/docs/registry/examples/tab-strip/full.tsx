"use client"

import * as React from "react"

import { FileTextIcon, FolderIcon, GlobeIcon, PlusIcon, SparklesIcon, SquareTerminalIcon } from "lucide-react"
import { Button } from "@paneui/ui/components/button"
import { TabStrip, TabStripItem } from "@paneui/ui/components/tab-strip"

const INITIAL = [
  { id: "library", label: "Library", icon: <FolderIcon /> },
  { id: "ai", label: "Notion AI", icon: <SparklesIcon /> },
  { id: "plans", label: "AI plans with ChatGPT", icon: <SparklesIcon /> },
  { id: "pages", label: "ui-pages", icon: <FileTextIcon /> },
  { id: "work", label: "Workspace", icon: <SquareTerminalIcon /> },
  { id: "web", label: "Website", icon: <GlobeIcon /> },
]

export default function TabStripFull() {
  const [value, setValue] = React.useState("pages")
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-panel bg-shell shadow-border">
      <TabStrip
        variant="full"
        value={value}
        onValueChange={setValue}
        aria-label="Workspace tabs"
        actions={
          <Button variant="ghost" size="icon-sm" aria-label="New tab" className="text-muted-foreground">
            <PlusIcon />
          </Button>
        }
      >
        {INITIAL.map((tab) => (
          <TabStripItem key={tab.id} value={tab.id} icon={tab.icon}>
            {tab.label}
          </TabStripItem>
        ))}
      </TabStrip>
    </div>
  )
}
