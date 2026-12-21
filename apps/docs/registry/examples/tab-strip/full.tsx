"use client"

import * as React from "react"

import { FileTextIcon, FolderIcon, PlusIcon, SparklesIcon } from "lucide-react"
import { Button } from "@paneui/ui/components/button"
import { TabStrip, TabStripItem } from "@paneui/ui/components/tab-strip"

const INITIAL = [
  { id: "library", label: "Library", icon: <FolderIcon /> },
  { id: "ai", label: "Notion AI", icon: <SparklesIcon /> },
  { id: "plans", label: "AI plans with ChatGPT", icon: <SparklesIcon /> },
  { id: "pages", label: "ui-pages", icon: <FileTextIcon /> },
]

export default function TabStripFull() {
  const [tabs, setTabs] = React.useState(INITIAL)
  const [value, setValue] = React.useState("pages")
  const next = React.useRef(1)

  const addTab = () => {
    const id = `tab-${next.current++}`
    setTabs((prev) => [...prev, { id, label: `Untitled ${id.slice(4)}`, icon: <FileTextIcon /> }])
    setValue(id)
  }

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-panel bg-shell shadow-border">
      <TabStrip
        variant="full"
        value={value}
        onValueChange={setValue}
        aria-label="Workspace tabs"
        actions={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="New tab"
            onClick={addTab}
            className="text-muted-foreground"
          >
            <PlusIcon />
          </Button>
        }
      >
        {tabs.map((tab) => (
          <TabStripItem key={tab.id} value={tab.id} icon={tab.icon}>
            {tab.label}
          </TabStripItem>
        ))}
      </TabStrip>
    </div>
  )
}
