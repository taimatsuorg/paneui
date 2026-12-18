"use client"

import * as React from "react"

import { SquareTerminalIcon } from "lucide-react"
import { Terminal, createLocalShell, createMemoryFs } from "@paneui/ui/components/terminal"

const SEED = {
  "README.md": "# notes-app\n\nA tiny app to try the shell on.\n\nRun `help` to see the commands.\n",
  "package.json": '{\n  "name": "notes-app",\n  "version": "0.1.0",\n  "scripts": { "dev": "vite" }\n}\n',
  "src/index.ts": 'import { greet } from "./greet"\n\nconsole.log(greet("world"))\n',
  "src/greet.ts": "export function greet(name: string) {\n  return `Hello, ${name}!`\n}\n",
  "notes/todo.txt": "ship the terminal\nwrite docs\nfix the flaky test\nreview the layout\n",
}

export default function TerminalDemo() {
  const [shell] = React.useState(() => createLocalShell({ fs: createMemoryFs(SEED), user: "you", host: "notes-app" }))
  const [title, setTitle] = React.useState("")
  return (
    <div className="flex h-80 w-full max-w-xl flex-col gap-1 frame-2xl frame-p-1 overflow-hidden bg-surface-sunken shadow-border">
      <div className="flex h-7 shrink-0 items-center justify-between gap-2">
        <span className="inline-flex h-7 min-w-0 items-center gap-1.5 rounded-inner bg-card px-2.5 font-mono text-ui-xs font-medium text-foreground shadow-raised">
          <SquareTerminalIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate">{title || "Terminal"}</span>
        </span>
      </div>
      <Terminal transport={shell} onTitleChange={setTitle} className="min-h-0 flex-1" />
    </div>
  )
}
