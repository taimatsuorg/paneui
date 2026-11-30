"use client"

import * as React from "react"

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Columns2Icon,
  ExternalLinkIcon,
  FolderIcon,
  GlobeIcon,
  PanelRightIcon,
  PlusIcon,
  RefreshIcon,
  Rows2Icon,
  TerminalSquareIcon,
  TrashIcon,
  XIcon,
} from "@paneui/ui/icons"
import { AgentCodeBlock } from "@paneui/ui/components/agent-code-block"
import { Button } from "@paneui/ui/components/button"
import { FileTree, type FileTreeNode } from "@paneui/ui/components/file-tree"
import { Input } from "@paneui/ui/components/input"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@paneui/ui/components/resizable"
import { ScrollArea } from "@paneui/ui/components/scroll-area"
import { TabStrip, TabStripItem } from "@paneui/ui/components/tab-strip"
import { Terminal, TerminalInput, TerminalOutput, TerminalStatusLine } from "@paneui/ui/components/terminal-view"
import { Tooltip, TooltipContent, TooltipKbd, TooltipTrigger } from "@paneui/ui/components/tooltip"

import { PreviewCardArtwork } from "./floating-previews"
import { DEMO_STATUS, type AgentPreviewTab, type DemoTerminalTab } from "./workspace-store"

export type DockTab = "terminal" | "explorer" | "browser" | "previews"

const TAB_META: Record<DockTab, { label: string; icon: React.ReactNode }> = {
  terminal: { label: "Terminal", icon: <TerminalSquareIcon /> },
  explorer: { label: "Files", icon: <FolderIcon /> },
  browser: { label: "Browser", icon: <GlobeIcon /> },
  previews: { label: "Previews", icon: <PanelRightIcon /> },
}

function DockIconButton({
  label,
  shortcut,
  pressed,
  onClick,
  children,
}: {
  label: string
  shortcut?: string
  pressed?: boolean
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            aria-pressed={pressed}
            onClick={onClick}
            className="text-muted-foreground"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {label}
        {shortcut && <TooltipKbd>{shortcut}</TooltipKbd>}
      </TooltipContent>
    </Tooltip>
  )
}

function TerminalPane({
  tab,
  onRunCommand,
}: {
  tab: DemoTerminalTab
  onRunCommand: (tabId: string, command: string) => void
}) {
  return (
    <Terminal className="h-full">
      <TerminalOutput text={tab.output} />
      <TerminalInput
        onSubmit={(cmd) => {
          const clean = cmd.trim()
          if (clean) onRunCommand(tab.id, clean)
        }}
      />
      <TerminalStatusLine text={DEMO_STATUS} />
    </Terminal>
  )
}

function TerminalDock({
  terminals,
  onRunCommand,
  onAddTerminal,
  onCloseTerminal,
  onClearTerminal,
  compact = false,
}: {
  terminals: DemoTerminalTab[]
  onRunCommand: (tabId: string, command: string) => void
  onAddTerminal: () => void
  onCloseTerminal: (tabId: string) => void
  onClearTerminal: (tabId: string) => void
  compact?: boolean
}) {
  const [activeId, setActiveId] = React.useState(terminals[0]?.id ?? "term-1")
  const [split, setSplit] = React.useState<"none" | "horizontal" | "vertical">("none")
  const order = terminals.map((t) => t.id)
  const current = terminals.find((t) => t.id === activeId) ?? terminals[0]
  const secondary = terminals.find((t) => t.id !== current?.id)

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-9 shrink-0 items-center gap-1 px-2">
        <TabStrip
          variant="pill"
          value={current?.id ?? null}
          onValueChange={setActiveId}
          onClose={onCloseTerminal}
          order={order}
          aria-label="Terminals"
          className="min-w-0 flex-1"
          actions={
            <DockIconButton label="New terminal" onClick={onAddTerminal}>
              <PlusIcon />
            </DockIconButton>
          }
        >
          {terminals.map((term) => (
            <TabStripItem key={term.id} value={term.id} icon={<TerminalSquareIcon />} closable={terminals.length > 1}>
              {term.title}
            </TabStripItem>
          ))}
        </TabStrip>
        {!compact && (
          <>
            <DockIconButton
              label="Split right"
              pressed={split === "horizontal"}
              onClick={() => setSplit((s) => (s === "horizontal" ? "none" : "horizontal"))}
            >
              <Columns2Icon />
            </DockIconButton>
            <DockIconButton
              label="Split down"
              pressed={split === "vertical"}
              onClick={() => setSplit((s) => (s === "vertical" ? "none" : "vertical"))}
            >
              <Rows2Icon />
            </DockIconButton>
          </>
        )}
        {current && (
          <DockIconButton label="Clear terminal" onClick={() => onClearTerminal(current.id)}>
            <TrashIcon />
          </DockIconButton>
        )}
      </div>

      <div className="min-h-0 flex-1">
        {split !== "none" && current && secondary && !compact ? (
          <ResizablePanelGroup direction={split} autoSaveId={`agent-workspace-term-${split}`}>
            <ResizablePanel id="term-a" minSize={20}>
              <TerminalPane tab={current} onRunCommand={onRunCommand} />
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel id="term-b" minSize={20}>
              <TerminalPane tab={secondary} onRunCommand={onRunCommand} />
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : current ? (
          <TerminalPane tab={current} onRunCommand={onRunCommand} />
        ) : null}
      </div>
    </div>
  )
}

function buildFileTree(paths: string[]): FileTreeNode[] {
  const root: FileTreeNode[] = []
  for (const p of [...paths].sort()) {
    const parts = p.split("/")
    let level = root
    parts.forEach((name, i) => {
      const value = parts.slice(0, i + 1).join("/")
      const isFile = i === parts.length - 1
      let node = level.find((n) => n.value === value)
      if (!node) {
        node = { value, name, type: isFile ? "file" : "folder", children: isFile ? undefined : [] }
        level.push(node)
      }
      level = node.children ?? []
    })
  }
  const sort = (nodes: FileTreeNode[]): FileTreeNode[] =>
    nodes
      .sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === "folder" ? -1 : 1))
      .map((n) => (n.children ? { ...n, children: sort(n.children) } : n))
  return sort(root)
}

function FilesDock({
  files,
  fileContents,
  selectedFile,
  onSelectFile,
}: {
  files: string[]
  fileContents: Record<string, string>
  selectedFile: string | null
  onSelectFile: (path: string) => void
}) {
  const tree = React.useMemo(() => buildFileTree(files), [files])
  const [expanded, setExpanded] = React.useState<string[]>(["src", "src/tokens", "src/styles", "src/components"])
  const activeCode = selectedFile ? fileContents[selectedFile] ?? `// ${selectedFile}\n` : null

  return (
    <ResizablePanelGroup direction="vertical" autoSaveId="agent-workspace-files-v2">
      <ResizablePanel id="file-tree" defaultSize={selectedFile ? 42 : 100} minSize={18}>
        <div className="flex h-full flex-col">
          <div className="flex h-8 shrink-0 items-center justify-between px-3 text-ui-sm text-muted-foreground">
            <span className="truncate font-mono">workspace</span>
            <span className="font-mono text-ui-xs tabular-nums">{files.length} files</span>
          </div>
          <ScrollArea className="min-h-0 flex-1" viewportClassName="px-2 pb-2">
            <FileTree
              items={tree}
              value={selectedFile}
              onValueChange={(v, node) => {
                if (node.type === "file") onSelectFile(v)
              }}
              expanded={expanded}
              onExpandedChange={setExpanded}
              label="Workspace files"
            />
          </ScrollArea>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel id="file-code" minSize={20} collapsible>
        {selectedFile ? (
          <ScrollArea className="h-full" viewportClassName="p-2">
            <AgentCodeBlock code={activeCode ?? ""} filename={selectedFile} maxHeight={2000} />
          </ScrollArea>
        ) : (
          <p className="p-6 text-center text-ui text-pretty text-muted-foreground">Select a file to inspect source.</p>
        )}
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

function BrowserDock({ initialUrl }: { initialUrl: string }) {
  const [url, setUrl] = React.useState("")
  const [draft, setDraft] = React.useState(initialUrl)
  const frameRef = React.useRef<HTMLIFrameElement>(null)

  React.useEffect(() => {
    setDraft(initialUrl)
  }, [initialUrl])

  return (
    <div className="flex h-full flex-col">
      <form
        className="flex h-10 shrink-0 items-center gap-1 px-2"
        onSubmit={(e) => {
          e.preventDefault()
          setUrl(/^https?:\/\//.test(draft) ? draft : `https://${draft}`)
        }}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Back"
          onClick={() => frameRef.current?.contentWindow?.history.back()}
          className="text-muted-foreground"
        >
          <ArrowLeftIcon className="rtl:-scale-x-100" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Forward"
          onClick={() => frameRef.current?.contentWindow?.history.forward()}
          className="text-muted-foreground"
        >
          <ArrowRightIcon className="rtl:-scale-x-100" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Reload preview"
          onClick={() => setUrl((u) => (u ? `${u.split("#")[0]}#${Date.now()}` : u))}
          className="text-muted-foreground"
        >
          <RefreshIcon />
        </Button>
        <Input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Address" className="h-7 flex-1" />
        {url && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Open in new tab"
            onClick={() => window.open(url, "_blank", "noopener")}
            className="text-muted-foreground"
          >
            <ExternalLinkIcon className="rtl:-scale-x-100" />
          </Button>
        )}
      </form>
      <div className="min-h-0 flex-1 border-t border-border">
        {url ? (
          <iframe
            ref={frameRef}
            title="Live browser preview"
            src={url}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            className="size-full bg-background"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
            <GlobeIcon className="size-6 text-muted-foreground" />
            <p className="text-ui text-pretty text-muted-foreground">Enter a dev server URL and press Enter to preview.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function WorkspaceDock({
  tab,
  onTabChange,
  tabs,
  onTabsChange,
  onCollapse,
  terminals,
  onRunCommand,
  onAddTerminal,
  onCloseTerminal,
  onClearTerminal,
  files,
  fileContents,
  selectedFile,
  onSelectFile,
  browserUrl,
  agentTabs,
  onExpandAgentTab,
  compact = false,
}: {
  tab: DockTab
  onTabChange: (tab: DockTab) => void
  tabs: DockTab[]
  onTabsChange: (tabs: DockTab[]) => void
  onCollapse: () => void
  terminals: DemoTerminalTab[]
  onRunCommand: (tabId: string, command: string) => void
  onAddTerminal: () => void
  onCloseTerminal: (tabId: string) => void
  onClearTerminal: (tabId: string) => void
  files: string[]
  fileContents: Record<string, string>
  selectedFile: string | null
  onSelectFile: (path: string) => void
  browserUrl: string
  agentTabs: AgentPreviewTab[]
  onExpandAgentTab: (tab: AgentPreviewTab) => void
  compact?: boolean
}) {
  const availableTabs: DockTab[] = ["terminal", "explorer", "browser", "previews"]
  const missing = availableTabs.filter((t) => !tabs.includes(t))

  return (
    <div data-slot="workspace-dock" className="flex h-full min-w-0 flex-col bg-background">
      <div className="flex h-11 shrink-0 items-center gap-1 border-b border-border px-2">
        <TabStrip
          variant="pill"
          value={tab}
          onValueChange={(v) => onTabChange(v as DockTab)}
          order={tabs}
          onReorder={(o) => onTabsChange(o as DockTab[])}
          onClose={(v) => {
            const next = tabs.filter((t) => t !== v)
            onTabsChange(next)
            if (!next.length) onCollapse()
            else if (v === tab) onTabChange(next[0])
          }}
          aria-label="Workspace panels"
          className="min-w-0 flex-1"
        >
          {tabs.map((t) => (
            <TabStripItem key={t} value={t} icon={TAB_META[t].icon}>
              {TAB_META[t].label}
            </TabStripItem>
          ))}
        </TabStrip>
        {missing.length > 0 && (
          <DockIconButton
            label={`Open ${TAB_META[missing[0]].label}`}
            onClick={() => {
              onTabsChange([...tabs, missing[0]])
              onTabChange(missing[0])
            }}
          >
            <PlusIcon />
          </DockIconButton>
        )}
        <DockIconButton label={compact ? "Close drawer" : "Hide panel"} shortcut={compact ? undefined : "⌘J"} onClick={onCollapse}>
          {compact ? <XIcon /> : <PanelRightIcon />}
        </DockIconButton>
      </div>

      <div className="min-h-0 flex-1">
        {tab === "terminal" && (
          <TerminalDock
            terminals={terminals}
            onRunCommand={onRunCommand}
            onAddTerminal={onAddTerminal}
            onCloseTerminal={onCloseTerminal}
            onClearTerminal={onClearTerminal}
            compact={compact}
          />
        )}
        {tab === "explorer" && (
          <FilesDock files={files} fileContents={fileContents} selectedFile={selectedFile} onSelectFile={onSelectFile} />
        )}
        {tab === "browser" && <BrowserDock initialUrl={browserUrl} />}
        {tab === "previews" && (
          <ScrollArea className="h-full" viewportClassName="p-3">
            <div className="flex flex-col gap-3">
              {agentTabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onExpandAgentTab(item)}
                  className="overflow-hidden rounded-2xl bg-card text-start shadow-raised outline-none hover:shadow-raised-hover focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex h-8 items-center gap-2 border-b border-border bg-muted/45 px-2.5 text-ui-xs font-medium">
                    <span className="truncate">{item.title}</span>
                  </div>
                  <div className="h-32 overflow-hidden">
                    <PreviewCardArtwork kind={item.kind} title={item.title} url={item.url} />
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  )
}
