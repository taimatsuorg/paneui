import {
  BlocksIcon,
  FileTextIcon,
  HomeIcon,
  KeyIcon,
  LayersIcon,
  ServerIcon,
  ShieldIcon,
  SparklesIcon,
  SquareTerminalIcon,
} from "lucide-react"
import type { CommandPaletteItem } from "@paneui/ui/blocks/command-palette/command-palette"

export type DocPageMeta = {
  id: string
  title: string
  section: "Getting Started" | "Foundations" | "Components" | "Blocks"
  description: string
  badge?: string
}

export const SIDEBAR_GROUPS: readonly { label: DocPageMeta["section"]; pages: readonly DocPageMeta[] }[] = [
  {
    label: "Getting Started",
    pages: [
      { id: "introduction", title: "Introduction", section: "Getting Started", description: "How Tessel enforces deterministic sandbox rules across every coding session." },
      { id: "installation", title: "Installation", section: "Getting Started", description: "Install the CLI and initialise a workspace policy file." },
      { id: "approvals", title: "Approval policies", section: "Getting Started", description: "Decide which actions run automatically, which pause for approval, and which are blocked." },
      { id: "secrets", title: "Secrets", section: "Getting Started", description: "Inject scoped environment credentials without exposing tokens to prompts." },
      { id: "audit", title: "Audit log", section: "Getting Started", description: "Stream immutable tool execution traces to your team store.", badge: "New" },
    ],
  },
  {
    label: "Foundations",
    pages: [
      { id: "colors", title: "Colors", section: "Foundations", description: "Semantic surface, ink, hairline and status roles across modes." },
      { id: "typography", title: "Typography", section: "Foundations", description: "UI density scale, monospace code stack and readable measure." },
      { id: "radius", title: "Radius", section: "Foundations", description: "Concentric corner scale capped at 16px across nested panes." },
      { id: "shadows", title: "Shadows", section: "Foundations", description: "Four subtle elevation steps with inset border hairlines." },
    ],
  },
  {
    label: "Components",
    pages: [
      { id: "policy-rule", title: "Policy Rule", section: "Components", description: "Declarative rule editor for allow, ask and deny tool matchers." },
      { id: "approval-card", title: "Approval Card", section: "Components", description: "Review pending shell commands and grant scoped permission." },
      { id: "command-bar", title: "Command Bar", section: "Components", description: "Copyable multi-runtime install commands with remembered package manager." },
    ],
  },
  {
    label: "Blocks",
    pages: [
      { id: "showcase-home", title: "Showcase Home", section: "Blocks", description: "Sidebar-free Bento hero canvas surrounded by live interactive tiles." },
      { id: "docs-shell", title: "Docs Layout", section: "Blocks", description: "Persistent shell sidebar with an inset rounded single-column reading pane." },
    ],
  },
]

export const ALL_PAGES: readonly DocPageMeta[] = SIDEBAR_GROUPS.flatMap((g) => g.pages)

export const DEFAULT_PAGE_ID = "approvals"

export const INSTALL_COMMANDS = [
  { value: "pnpm", label: "pnpm", command: "pnpm add -D @tessel/cli" },
  { value: "npm", label: "npm", command: "npm install -D @tessel/cli" },
  { value: "yarn", label: "yarn", command: "yarn add -D @tessel/cli" },
  { value: "bun", label: "bun", command: "bun add -d @tessel/cli" },
]

export const BENTO_SHOWCASE_ITEMS: readonly {
  category: "Components" | "Blocks"
  items: readonly { id: string; title: string; subtitle: string; targetPage: string }[]
}[] = [
  {
    category: "Components",
    items: [
      { id: "policy-rule", title: "Policy Rule", subtitle: "allow | ask | deny rules", targetPage: "policy-rule" },
      { id: "approval-card", title: "Approval Card", subtitle: "Human-in-the-loop gate", targetPage: "approval-card" },
      { id: "command-bar", title: "Command Bar", subtitle: "Remembered CLI switcher", targetPage: "command-bar" },
    ],
  },
  {
    category: "Blocks",
    items: [
      { id: "showcase-home", title: "Showcase Home", subtitle: "3-band Bento hero canvas", targetPage: "showcase-home" },
      { id: "docs-shell", title: "Docs Layout", subtitle: "Shell sidebar + inset pane", targetPage: "docs-shell" },
    ],
  },
]

export function getPager(pageId: string) {
  const index = ALL_PAGES.findIndex((p) => p.id === pageId)
  const current = index >= 0 ? index : 0
  return {
    prev: current > 0 ? ALL_PAGES[current - 1] : undefined,
    next: current < ALL_PAGES.length - 1 ? ALL_PAGES[current + 1] : undefined,
  }
}

export function buildSearchItems(
  goHome: () => void,
  selectPage: (id: string) => void
): CommandPaletteItem[] {
  const iconFor = (section: DocPageMeta["section"]) => {
    if (section === "Getting Started") return FileTextIcon
    if (section === "Foundations") return LayersIcon
    if (section === "Components") return ServerIcon
    return BlocksIcon
  }

  return [
    {
      id: "overview",
      label: "Overview",
      group: "Getting Started",
      icon: HomeIcon,
      keywords: ["home", "bento", "showcase", "hero"],
      onSelect: goHome,
    },
    {
      id: "quick-approvals",
      label: "Approval policies",
      group: "Popular",
      icon: ShieldIcon,
      keywords: ["policy", "allow", "ask", "deny", "tessel.toml"],
      onSelect: () => selectPage("approvals"),
    },
    {
      id: "quick-secrets",
      label: "Secrets",
      group: "Popular",
      icon: KeyIcon,
      keywords: ["env", "tokens", "credentials"],
      onSelect: () => selectPage("secrets"),
    },
    {
      id: "quick-cli",
      label: "Installation",
      group: "Popular",
      icon: SquareTerminalIcon,
      keywords: ["cli", "pnpm", "npm", "bun"],
      onSelect: () => selectPage("installation"),
    },
    ...ALL_PAGES.map((p) => ({
      id: p.id,
      label: p.title,
      group: p.section,
      icon: p.id === "introduction" ? SparklesIcon : iconFor(p.section),
      keywords: [p.section, p.description],
      onSelect: () => selectPage(p.id),
    })),
  ]
}
