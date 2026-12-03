import type { BotProvider, CustomBotGlyph } from "./provider-icon"

export type RuntimeMode = "local" | "sandbox" | "cloud"
export type AccessMode = "guard" | "ask" | "auto"
export type PreviewKind = "overview" | "billing" | "directory" | "portal" | "docs" | "custom"

export type HostProfile = {
  id: string
  name: string
  role: string
}

export type CustomBot = {
  id: string
  name: string
  role: string
  avatarSeed: string
  provider: BotProvider
  glyph?: CustomBotGlyph
  defaultModel: string
  pinned: boolean
}

export type WorkspaceProject = {
  id: string
  name: string
  path: string
  branch: string
  branches: string[]
  defaultExpanded: boolean
}

export type AgentPreviewTab = {
  id: string
  title: string
  url: string
  kind: PreviewKind
  provider: BotProvider
  modelLabel: string
  status: "checking" | "ready" | "idle"
}

export type SubagentTask = {
  id: string
  title: string
  provider: BotProvider
  model: string
  previewTabId?: string
  status: "running" | "done"
}

export type EditedFile = {
  path: string
  oldText: string | null
  newText: string
}

export type WorkspaceOutput = {
  id: string
  title: string
  kind: "report" | "patch" | "note"
  updatedLabel: string
}

export type WorkspaceSource = {
  id: string
  label: string
  kind: "github" | "web" | "file"
  url?: string
  filePath?: string
}

export type TimelineEntry =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "snapshot"; tabId: string; title: string; url: string; previewKind: PreviewKind }
  | { id: string; kind: "step"; icon: "key" | "flag" | "panel" | "terminal"; text: string; accentText?: string }
  | { id: string; kind: "assistant"; text: string; at: number }
  | { id: string; kind: "subagents"; heading: string; tasks: SubagentTask[] }
  | { id: string; kind: "edits"; files: EditedFile[]; undone?: boolean; at: number }

export type WorkspaceThread = {
  id: string
  botId: string
  projectId: string | null
  parentId?: string
  title: string
  updatedLabel?: string
  updatedAtLabel?: string
  pinned?: boolean
  archived?: boolean
  running?: boolean
  unread?: boolean
  previewTabIds?: string[]
  outputs?: WorkspaceOutput[]
  sources?: WorkspaceSource[]
  entries: TimelineEntry[]
}

export type DemoTerminalTab = {
  id: string
  title: string
  output: string
  running?: boolean
}

export const HOSTS: HostProfile[] = [
  { id: "studio-local", name: "studio.local", role: "Primary local host" },
  { id: "build-01", name: "build-01.lan", role: "Remote build host" },
  { id: "sandbox-edge", name: "sandbox.local", role: "Ephemeral runner" },
]

export const INITIAL_BOTS: CustomBot[] = [
  { id: "architect", name: "Architect", role: "Specs & orchestration", avatarSeed: "bot-architect-01", provider: "claude", defaultModel: "claude-opus-4", pinned: false },
  { id: "builder", name: "Code Builder", role: "Edits & diffs", avatarSeed: "bot-builder-02", provider: "codex", defaultModel: "gpt-5.4", pinned: false },
  { id: "researcher", name: "Web Auditor", role: "Parallel web audit", avatarSeed: "bot-auditor-03", provider: "gemini", defaultModel: "gemini-2.5", pinned: false },
  { id: "reviewer", name: "Reviewer", role: "Security & guardrails", avatarSeed: "bot-reviewer-04", provider: "custom", glyph: "shield", defaultModel: "claude-sonnet-4", pinned: false },
  { id: "craft", name: "UI Craft", role: "Tokens & layout", avatarSeed: "bot-craft-05", provider: "custom", glyph: "palette", defaultModel: "gpt-5.4", pinned: false },
  { id: "runner", name: "Test Runner", role: "Tests & shell tasks", avatarSeed: "bot-runner-06", provider: "custom", glyph: "terminal", defaultModel: "claude-sonnet-4", pinned: false },
  { id: "docs-writer", name: "Docs Writer", role: "Release guides & API notes", avatarSeed: "bot-docs-07", provider: "claude", defaultModel: "claude-sonnet-4", pinned: false },
  { id: "schema-tuner", name: "Schema Tuner", role: "Registry & migrations", avatarSeed: "bot-schema-08", provider: "custom", glyph: "bot", defaultModel: "gpt-5.4", pinned: false },
  { id: "browser-probe", name: "Browser Probe", role: "Contrast & RTL checks", avatarSeed: "bot-probe-09", provider: "gemini", defaultModel: "gemini-2.5", pinned: false },
]

export const INITIAL_PROJECTS: WorkspaceProject[] = [
  { id: "proj-web", name: "paneui-web", path: "~/dev/paneui-web", branch: "dev", branches: ["dev", "main", "feat/app-shell"], defaultExpanded: true },
  { id: "proj-cli", name: "tokens-cli", path: "~/dev/tokens-cli", branch: "main", branches: ["main", "feat/init-css", "release/v1.4"], defaultExpanded: true },
  { id: "proj-docs", name: "docs-edge", path: "~/dev/docs-edge", branch: "dev", branches: ["dev", "main", "docs/tokens"], defaultExpanded: false },
]

export const MODELS = [
  { id: "gpt-5.4", name: "GPT-5.4", provider: "OpenAI", modelProvider: "codex" as const },
  { id: "claude-opus-4", name: "Opus 4", provider: "Anthropic", modelProvider: "claude" as const },
  { id: "claude-sonnet-4", name: "Sonnet 4", provider: "Anthropic", modelProvider: "claude" as const },
  { id: "gemini-2.5", name: "Gemini 2.5", provider: "Google", modelProvider: "gemini" as const },
]

export const EFFORT_LEVELS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
]

export const RUNTIMES: { id: RuntimeMode; label: string; description: string }[] = [
  { id: "local", label: "Local", description: "Run tools in local workspace" },
  { id: "sandbox", label: "Sandbox", description: "Isolated ephemeral runner" },
  { id: "cloud", label: "Cloud", description: "Remote preview container" },
]

export const ACCESS_MODES = [
  { id: "guard", name: "Guard", description: "Check approvals before mutating actions" },
  { id: "ask", name: "Ask", description: "Prompt before running shell or file edits" },
  { id: "auto", name: "Auto", description: "Apply edits automatically inside workspace" },
] as const

export const SLASH_COMMANDS = [
  { name: "audit", description: "Check contrast, radius and layout tokens", hint: "target" },
  { name: "preview", description: "Open a floating agent preview tab", hint: "url" },
  { name: "diff", description: "Inspect modified files in workspace", hint: "path" },
  { name: "test", description: "Run local verification checks" },
]

export const INITIAL_AGENT_TABS: AgentPreviewTab[] = [
  {
    id: "tab-billing",
    title: "Billing Console",
    url: "https://billing.staging.local/plans",
    kind: "billing",
    provider: "claude",
    modelLabel: "Opus 4",
    status: "checking",
  },
  {
    id: "tab-directory",
    title: "Manage Workspace Plan",
    url: "https://directory.staging.local/billing",
    kind: "directory",
    provider: "codex",
    modelLabel: "GPT-5.4",
    status: "ready",
  },
  {
    id: "tab-portal",
    title: "Release Storefront",
    url: "https://portal.staging.local/releases",
    kind: "portal",
    provider: "gemini",
    modelLabel: "Gemini 2.5",
    status: "checking",
  },
]

const SAMPLE_DIFF_OLD = [
  "export const surfaceRoles = {",
  "  panelBg: 'var(--background)',",
  "  pillRadius: 'var(--radius-lg)',",
  "  mutedContrast: 3.8,",
  "}",
].join("\n")

const SAMPLE_DIFF_NEW = [
  "export const surfaceRoles = {",
  "  panelBg: 'var(--card)',",
  "  pillRadius: 'var(--radius-xl)',",
  "  mutedContrast: 4.6,",
  "}",
].join("\n")

const SAMPLE_CSS_OLD = [
  ".workspace-preview {",
  "  border: 1px solid var(--border);",
  "  box-shadow: var(--shadow-lg);",
  "}",
].join("\n")

const SAMPLE_CSS_NEW = [
  ".workspace-preview {",
  "  background: var(--card);",
  "  box-shadow: var(--shadow-xl);",
  "}",
].join("\n")

// Deterministic seed clock so SSR HTML and client hydration match in every timezone.
const now = Date.UTC(2026, 10, 30, 14, 24)

export const INITIAL_THREADS: WorkspaceThread[] = [
  {
    id: "thread-contrast-audit",
    botId: "architect",
    projectId: "proj-web",
    title: "Audit staging routes and patch tokens",
    updatedLabel: "12m",
    updatedAtLabel: "Updated Dec 2, 16:04",
    previewTabIds: ["tab-billing", "tab-directory", "tab-portal"],
    outputs: [],
    sources: [
      {
        id: "src-pr-418",
        label: "github.com/paneui/paneui/pulls/418",
        kind: "github",
        url: "https://github.com/paneui/paneui/pulls/418",
      },
      {
        id: "src-web-search",
        label: "Web search",
        kind: "web",
        url: "https://billing.staging.local/plans",
      },
      {
        id: "src-surface-roles",
        label: "src/tokens/surface-roles.ts",
        kind: "file",
        filePath: "src/tokens/surface-roles.ts",
      },
      {
        id: "src-preview-css",
        label: "src/styles/preview-card.css",
        kind: "file",
        filePath: "src/styles/preview-card.css",
      },
    ],
    entries: [
      {
        id: "e-snap-1",
        kind: "snapshot",
        tabId: "tab-overview",
        title: "Staging Workspace Overview",
        url: "https://staging.local/overview",
        previewKind: "overview",
      },
      {
        id: "e-step-1",
        kind: "step",
        icon: "key",
        text: "Sign in to Staging with ",
        accentText: "Workspace Passkey",
      },
      {
        id: "e-step-2",
        kind: "step",
        icon: "flag",
        text: "Open last sprint's surface contrast audit report",
      },
      {
        id: "e-asst-1",
        kind: "assistant",
        text: "Three routes show contrast drift between dark surfaces and secondary badges: Billing Console, Manage Workspace Plan, and Release Storefront. Next, I'll check those routes in parallel and verify updated token roles.",
        at: now - 180_000,
      },
      {
        id: "e-step-3",
        kind: "step",
        icon: "panel",
        text: "Close Staging Overview",
      },
      {
        id: "e-sub-1",
        kind: "subagents",
        heading: "Spawning subagents in parallel",
        tasks: [
          {
            id: "sub-billing",
            title: "Check Billing Console contrast",
            provider: "claude",
            model: "Opus 4",
            previewTabId: "tab-billing",
            status: "done",
          },
          {
            id: "sub-directory",
            title: "Check Workspace Plan settings",
            provider: "codex",
            model: "GPT-5.4",
            previewTabId: "tab-directory",
            status: "done",
          },
          {
            id: "sub-portal",
            title: "Check Release Storefront banner",
            provider: "gemini",
            model: "Gemini 2.5",
            previewTabId: "tab-portal",
            status: "running",
          },
        ],
      },
      {
        id: "e-edits-1",
        kind: "edits",
        at: now - 90_000,
        files: [
          { path: "src/tokens/surface-roles.ts", oldText: SAMPLE_DIFF_OLD, newText: SAMPLE_DIFF_NEW },
          { path: "src/styles/preview-card.css", oldText: SAMPLE_CSS_OLD, newText: SAMPLE_CSS_NEW },
        ],
      },
    ],
  },
  {
    id: "thread-sub-billing",
    botId: "architect",
    projectId: "proj-web",
    parentId: "thread-contrast-audit",
    title: "Verify dark billing contrast",
    updatedLabel: "8m",
    updatedAtLabel: "Updated Dec 2, 16:08",
    previewTabIds: ["tab-billing"],
    sources: [
      {
        id: "src-billing-web",
        label: "billing.staging.local/plans",
        kind: "web",
        url: "https://billing.staging.local/plans",
      },
      {
        id: "src-billing-tokens",
        label: "src/tokens/surface-roles.ts",
        kind: "file",
        filePath: "src/tokens/surface-roles.ts",
      },
    ],
    entries: [
      {
        id: "e-sub-b-1",
        kind: "user",
        text: "Confirm dark-surface badge contrast on `billing.staging.local/plans`.",
      },
      {
        id: "e-sub-b-2",
        kind: "assistant",
        text: "Updated the mini modal surface to keep dark obsidian backgrounds across both light and dark workspace themes, maintaining crisp AA body contrast.",
        at: now - 120_000,
      },
    ],
  },
  {
    id: "thread-sub-shadows",
    botId: "craft",
    projectId: "proj-web",
    parentId: "thread-contrast-audit",
    title: "Patch preview card shadows",
    updatedLabel: "now",
    updatedAtLabel: "Updated just now",
    running: true,
    entries: [
      {
        id: "e-sub-s-1",
        kind: "user",
        text: "Ensure floating preview cards use inset shadow hairlines with zero border overlap.",
      },
      {
        id: "e-sub-s-2",
        kind: "step",
        icon: "panel",
        text: "Verifying shadow-xl elevation tokens in light and dark modes",
      },
    ],
  },
  {
    id: "thread-split-nav",
    botId: "builder",
    projectId: "proj-web",
    title: "Refactor split pane keyboard navigation",
    updatedLabel: "26m",
    updatedAtLabel: "Updated Dec 2, 15:50",
    running: true,
    sources: [
      {
        id: "src-split-stage",
        label: "src/components/chat-stage.tsx",
        kind: "file",
        filePath: "src/components/chat-stage.tsx",
      },
    ],
    entries: [
      {
        id: "e-u-2",
        kind: "user",
        text: "Keep focus inside the active pane when toggling floating previews with ⌘J.",
      },
      {
        id: "e-step-2-1",
        kind: "step",
        icon: "terminal",
        text: "Inspecting layout-direction.ts and focus handlers",
      },
      {
        id: "e-asst-2",
        kind: "assistant",
        text: "Updating the dock toggle handler so closing or opening the right panel preserves chat composer selection and focus.",
        at: now - 45_000,
      },
    ],
  },
  {
    id: "thread-token-notes",
    botId: "researcher",
    projectId: "proj-cli",
    title: "Prepare design token migration notes",
    updatedLabel: "1h",
    updatedAtLabel: "Updated Dec 2, 14:20",
    unread: true,
    sources: [
      {
        id: "src-notes-tokens",
        label: "src/tokens/surface-roles.ts",
        kind: "file",
        filePath: "src/tokens/surface-roles.ts",
      },
      {
        id: "src-notes-web",
        label: "Web search",
        kind: "web",
        url: "https://portal.staging.local/releases",
      },
    ],
    entries: [
      {
        id: "e-u-3",
        kind: "user",
        text: "Summarize the surface and shadow token updates for the v2.5 release checklist.",
      },
      {
        id: "e-asst-3",
        kind: "assistant",
        text: "Drafted migration notes covering `bg-shell`, `bg-card`, `shadow-raised`, and `shadow-xl` inset hairlines without double borders.",
        at: now - 420_000,
      },
    ],
  },
  {
    id: "thread-rtl-audit",
    botId: "reviewer",
    projectId: "proj-docs",
    title: "Add RTL logical padding audit",
    updatedLabel: "2d",
    updatedAtLabel: "Updated Nov 30, 18:10",
    sources: [
      {
        id: "src-rtl-sidebar",
        label: "src/components/workspace-sidebar.tsx",
        kind: "file",
        filePath: "src/components/workspace-sidebar.tsx",
      },
    ],
    entries: [
      {
        id: "e-u-4",
        kind: "user",
        text: "Verify all chevrons and padding utilities use logical properties.",
      },
      {
        id: "e-asst-4",
        kind: "assistant",
        text: "All sidebar rows and breadcrumb chevrons now use `ps-`/`pe-` and `rtl:-scale-x-100`.",
        at: now - 1_800_000,
      },
    ],
  },
  {
    id: "thread-chat-markdown",
    botId: "docs-writer",
    projectId: null,
    title: "Compare streaming markdown parsers",
    updatedLabel: "40m",
    updatedAtLabel: "Updated Dec 2, 15:35",
    sources: [
      {
        id: "src-md-web",
        label: "Web search",
        kind: "web",
        url: "https://directory.staging.local/billing",
      },
    ],
    entries: [
      {
        id: "e-u-5",
        kind: "user",
        text: "Evaluate incremental table and fenced code block buffering outside any project repo.",
      },
      {
        id: "e-asst-5",
        kind: "assistant",
        text: "Buffering incomplete fenced code blocks until the closing fence avoids layout jitter while streaming inline spans progressively.",
        at: now - 2_400_000,
      },
    ],
  },
  {
    id: "thread-chat-copy",
    botId: "craft",
    projectId: null,
    title: "Draft release changelog copy",
    updatedLabel: "1h",
    updatedAtLabel: "Updated Dec 2, 14:40",
    unread: true,
    sources: [
      {
        id: "src-copy-readme",
        label: "README.md",
        kind: "file",
        filePath: "README.md",
      },
    ],
    entries: [
      {
        id: "e-u-6",
        kind: "user",
        text: "Keep release highlights concise and scannable for the v2.8 registry update.",
      },
      {
        id: "e-asst-6",
        kind: "assistant",
        text: "Prepared crisp two-clause entries focusing on host switching, custom bot pinning and project sub-chats.",
        at: now - 3_600_000,
      },
    ],
  },
]

export const DEMO_FILES = [
  "src/tokens/surface-roles.ts",
  "src/styles/preview-card.css",
  "src/components/chat-stage.tsx",
  "src/components/floating-previews.tsx",
  "src/components/workspace-sidebar.tsx",
  "package.json",
  "README.md",
]

export const DEMO_FILE_CONTENTS: Record<string, string> = {
  "src/tokens/surface-roles.ts": `${SAMPLE_DIFF_NEW}\n`,
  "src/styles/preview-card.css": `${SAMPLE_CSS_NEW}\n`,
  "src/components/chat-stage.tsx": [
    'import * as React from "react"',
    'import { AgentComposer } from "@/components/agent-composer"',
    "",
    "export function ChatStage({ children }: { children: React.ReactNode }) {",
    '  return <div className="relative flex min-h-0 flex-1 flex-col bg-background">{children}</div>',
    "}",
  ].join("\n"),
  "src/components/floating-previews.tsx": [
    "export type FloatingCardState = {",
    "  id: string",
    "  title: string",
    "  status: 'checking' | 'ready'",
    "}",
  ].join("\n"),
  "src/components/workspace-sidebar.tsx": [
    "// Single workspace sidebar with 3x2 pinned bots, bookmarks, chats and agent tabs.",
    "export const PINNED_BOT_COLUMNS = 3",
  ].join("\n"),
  "package.json": [
    "{",
    '  "name": "agent-workspace",',
    '  "private": true,',
    '  "version": "1.0.0"',
    "}",
  ].join("\n"),
  "README.md": [
    "# Agent Workspace",
    "",
    "Pure frontend workspace template with pinned bots, floating previews, terminal and files.",
  ].join("\n"),
}

const E = "\u001b["

export const DEMO_TERMINAL_OUTPUT = [
  "",
  `${E}34mpaneui-workspace${E}0m ${E}2mv1.0.0 · local preview runner${E}0m`,
  "",
  `${E}7m❯ pnpm design:check${E}0m`,
  `${E}32m✓${E}0m 8 files checked · 0 errors · 0 warnings`,
  "",
  `${E}2mHint: try \`git status\`, \`ls\`, \`pnpm test\`, \`help\`, or \`clear\`.${E}0m`,
  "",
].join("\n")

export const DEMO_STATUS = `${E}34mGPT-5.4${E}0m  ${E}2mhigh · Guard${E}0m  ${E}2mlocal workspace${E}0m`

export function runDemoShell(command: string): string {
  const clean = command.trim()
  if (clean === "git status") {
    return [
      "On branch feat/floating-previews",
      "Changes not staged for commit:",
      `  ${E}31mmodified:   src/tokens/surface-roles.ts${E}0m`,
      `  ${E}31mmodified:   src/styles/preview-card.css${E}0m`,
      "",
    ].join("\n")
  }
  if (clean === "ls") {
    return `${E}34msrc${E}0m  package.json  README.md\n`
  }
  if (clean === "help") {
    return `${E}2mAvailable demo commands: git status, ls, pnpm test, clear${E}0m\n`
  }
  if (clean.startsWith("pnpm") || clean.startsWith("npm") || clean.startsWith("bun")) {
    return [
      `${E}2m$ vitest run src/tokens${E}0m`,
      ` ${E}32m✓${E}0m surface-roles.test.ts ${E}2m(14 tests)${E}0m`,
      ` ${E}32m✓${E}0m preview-card.test.ts ${E}2m(9 tests)${E}0m`,
      `Tests: 23 passed (23 total)\n`,
    ].join("\n")
  }
  return `${E}32m✓${E}0m Executed \`${clean}\` in local preview sandbox.\n`
}
