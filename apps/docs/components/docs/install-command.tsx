"use client"

import { useT } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"

import { CheckIcon, CopyIcon } from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { ActionSwapBlurButton, type ActionSwapItem } from "@paneui/ui/components/action-swap-blur"
import { CommandCopy, CommandGroup } from "@paneui/ui/components/command-copy"
import cliPackage from "@paneui/cli-metadata/package.json"
import { PM_KEY } from "./package-manager-script"

const MANAGERS = {
  pnpm: "pnpm dlx shadcn@latest",
  npm: "npx shadcn@latest",
  yarn: "yarn dlx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
} as const
type Manager = keyof typeof MANAGERS

/** The library's own CLI (packages/cli); its npm name is the one field to change when it is renamed. */
/** The npm package (for npx) and the command it installs. */
export const CLI_PACKAGE = cliPackage.name
export const CLI_NAME = Object.keys(cliPackage.bin ?? {})[0] ?? cliPackage.name
const RUNNERS = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx",
} as const satisfies Record<Manager, string>
const isManager = (v: unknown): v is Manager => typeof v === "string" && v in MANAGERS
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

/* One package-manager choice shared by every command block on the page (and remembered). */
const listeners = new Set<() => void>()
let current: Manager = "pnpm"
function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
function setManager(pm: Manager) {
  current = pm
  if (typeof document !== "undefined") document.documentElement.dataset.pm = pm
  try {
    localStorage.setItem(PM_KEY, pm)
  } catch {}
  listeners.forEach((fn) => fn())
}
export function usePackageManager() {
  useIsomorphicLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(PM_KEY) ?? document.documentElement.dataset.pm
      if (isManager(stored) && stored !== current) setManager(stored)
    } catch {}
  }, [])
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === PM_KEY && isManager(e.newValue) && e.newValue !== current) setManager(e.newValue)
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])
  return React.useSyncExternalStore(
    subscribe,
    () => current,
    () => "pnpm" as Manager,
  )
}

const COPY_ITEMS = [
  {
    value: "copy",
    label: "Copy",
    icon: <CopyIcon />,
    ariaLabel: "Copy command",
  },
  {
    value: "copied",
    label: "Copied",
    icon: <CheckIcon className="text-success-text" />,
    ariaLabel: "Copied",
  },
] satisfies ActionSwapItem[]

/** A raised pill holding one shell command, with a blur-swap copy button. */
export function CommandPill({ command, className }: { command: string; className?: string }) {
  const t = useT()
  const items = React.useMemo(() => COPY_ITEMS.map((item) => ({ ...item, label: t(siteCopy(item.label)), ariaLabel: t(siteCopy(item.ariaLabel ?? "Copy command")) })), [t])
  const [state, setState] = React.useState("copy")
  return (
    <div
      data-slot="command-pill"
      className={cn(
        "flex h-10 min-w-0 items-center gap-2 frame-lg frame-inset-1 bg-card ps-3 pe-1 font-mono text-ui text-card-foreground shadow-raised [&>[data-slot=action-swap-button]]:rounded-inner",
        className,
      )}
    >
      <span aria-hidden className="text-muted-foreground select-none">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">{command}</code>
      <ActionSwapBlurButton
        items={items}
        value={state}
        onValueChange={setState}
        cycle={false}
        resetAfter={1600}
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:text-foreground"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command)
            setState("copied")
          } catch {
            // clipboard blocked: leave the button as is
          }
        }}
      />
    </div>
  )
}

/**
 * CLI command with pnpm / npm / yarn / bun tabs. `args` is everything after the CLI, e.g. "add @x/button".
 * `cli="paneui"` runs the library's own CLI instead of shadcn.
 */
export function InstallCommand({ args, cli = "shadcn", className }: { args: string; cli?: "shadcn" | "paneui"; className?: string }) {
  const pm = usePackageManager()
  const runner = (m: Manager) => (cli === "shadcn" ? MANAGERS[m] : `${RUNNERS[m]} ${CLI_PACKAGE}@latest`)
  const items = React.useMemo(
    () => (Object.keys(MANAGERS) as Manager[]).map((m) => ({ value: m, command: `${runner(m)} ${args}` })),
    // runner closes over args and cli only
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [args, cli]
  )
  return <CommandGroup items={items} value={pm} onValueChange={(v) => isManager(v) && setManager(v)} storageKey={PM_KEY} className={className} />
}

const ADD = {
  pnpm: "pnpm add",
  npm: "npm install",
  yarn: "yarn add",
  bun: "bun add",
} as const satisfies Record<Manager, string>

/** `pnpm add <packages>` with the same remembered package-manager tabs. */
export function PackageInstall({ packages, className }: { packages: string[]; className?: string }) {
  const pm = usePackageManager()
  const key = packages.join("\u0000")
  const items = React.useMemo(
    () => (Object.keys(ADD) as Manager[]).map((m) => ({ value: m, command: `${ADD[m]} ${key.split("\u0000").join(" ")}` })),
    [key]
  )
  return <CommandGroup items={items} value={pm} onValueChange={(v) => isManager(v) && setManager(v)} storageKey={PM_KEY} className={className} />
}

/** The shadcn add command for one registry item with the given package manager. */
export function addCommand(pm: Manager, registry: string, item: string) {
  return `${MANAGERS[pm]} add @${registry}/${item}`
}

/** The variant's full add command in the default command-copy bar, using the page's package manager. */
export function InstallChip({
  item,
  registry,
  ...props
}: Omit<React.ComponentProps<typeof CommandCopy>, "command"> & { item: string; registry: string }) {
  const pm = usePackageManager()
  return <CommandCopy command={addCommand(pm, registry, item)} {...props} />
}
