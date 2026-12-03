"use client"

import * as React from "react"
import {
  AnthropicDark,
  AnthropicLight,
  Chrome,
  DeepSeek,
  Figma,
  Gemini,
  GitHubDark,
  GitHubLight,
  Gmail,
  Google,
  GoogleSheets,
  Groq,
  Kimi,
  Linear,
  MistralAI,
  Notion,
  OllamaDark,
  OllamaLight,
  OpenAIDark,
  OpenAILight,
  OpenRouterDark,
  OpenRouterLight,
  QwenDark,
  QwenLight,
  Slack,
  XAIDark,
  XAILight,
  YouTube,
} from "@ridemountainpig/svgl-react"

import {
  ArrowLeftIcon,
  BlocksIcon,
  ChartIcon,
  ChevronDownIcon,
  CodeIcon,
  Columns2Icon,
  FileIcon,
  FolderIcon,
  InboxIcon,
  KeyIcon,
  LockIcon,
  MessageSquareIcon,
  MoonIcon,
  PaletteIcon,
  PanelBottomIcon,
  PlugIcon,
  PlusIcon,
  ScrollTextIcon,
  SearchIcon,
  ServerIcon,
  SettingsIcon,
  ShieldIcon,
  SidebarIcon,
  SlidersIcon,
  SparklesIcon,
  SunIcon,
  TableIcon,
  TerminalSquareIcon,
  TrashIcon,
  UsersIcon,
  Volume2Icon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import { Badge } from "@paneui/ui/components/badge"
import { BarList } from "@paneui/ui/components/bar-list"
import { BrandIcon, type BrandIconSource } from "@paneui/ui/components/brand-icon"
import { Button } from "@paneui/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@paneui/ui/components/dialog"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Input } from "@paneui/ui/components/input"
import { Kbd } from "@paneui/ui/components/kbd"
import { Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuTrigger } from "@paneui/ui/components/menu"
import { ScrollArea } from "@paneui/ui/components/scroll-area"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@paneui/ui/components/select"
import {
  SettingsGroup,
  SettingsRow,
  SettingsRowControl,
  SettingsRowDescription,
  SettingsRowText,
  SettingsRowTitle,
  SettingsSection,
} from "@paneui/ui/components/settings-section"
import {
  StatCard,
  StatCardDelta,
  StatCardFooter,
  StatCardHeader,
  StatCardHint,
  StatCardLabel,
  StatCardSparkline,
  StatCardValue,
} from "@paneui/ui/components/stat-card"
import { Switch } from "@paneui/ui/components/switch"
import { Tooltip, TooltipContent, TooltipKbd, TooltipTrigger } from "@paneui/ui/components/tooltip"
import { TrendChart } from "@paneui/ui/components/trend-chart"
import { UsageMeter } from "@paneui/ui/components/usage-meter"

import { ProviderIcon } from "./provider-icon"

import {
  ACCESS_MODES,
  EFFORT_LEVELS,
  MODELS,
  RUNTIMES,
  type AccessMode,
  type CustomBot,
  type HostProfile,
  type RuntimeMode,
  type WorkspaceProject,
} from "./workspace-store"

export type SettingsSectionId =
  | "general"
  | "appearance"
  | "usage"
  | "agents"
  | "projects"
  | "models"
  | "plugins"
  | "passwords"
  | "channels"
  | "mini-popup"
  | "archived"

type SettingsNavItem = {
  id: SettingsSectionId
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const SETTINGS_GROUPS: { label: string; items: SettingsNavItem[] }[] = [
  {
    label: "Personal",
    items: [
      { id: "general", label: "General", icon: SettingsIcon },
      { id: "appearance", label: "Appearance", icon: PaletteIcon },
      { id: "usage", label: "Usage", icon: ChartIcon },
    ],
  },
  {
    label: "Agent",
    items: [
      { id: "agents", label: "Agents", icon: SparklesIcon },
      { id: "projects", label: "Projects", icon: FolderIcon },
      { id: "models", label: "Models", icon: BlocksIcon },
      { id: "plugins", label: "Plugins & MCPs", icon: PlugIcon },
    ],
  },
  {
    label: "Features",
    items: [
      { id: "passwords", label: "Passwords", icon: KeyIcon },
      { id: "channels", label: "Channels", icon: Columns2Icon },
      { id: "mini-popup", label: "Mini popup", icon: PanelBottomIcon },
    ],
  },
  {
    label: "Archived",
    items: [{ id: "archived", label: "Archived chats", icon: InboxIcon }],
  },
]

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
]

const ZOOM_OPTIONS = [
  { value: "90%", label: "90%" },
  { value: "100%", label: "100%" },
  { value: "110%", label: "110%" },
  { value: "125%", label: "125%" },
]

const CHAT_POSITION_OPTIONS = [
  { value: "top", label: "At top" },
  { value: "bottom", label: "At bottom" },
]

const SIDEBAR_SECTION_OPTIONS = [
  { value: "bots-projects", label: "Bots, Projects" },
  { value: "projects-only", label: "Projects only" },
  { value: "all", label: "All sections" },
]

const RECENT_CHATS_OPTIONS = [
  { value: "3", label: "3 chats" },
  { value: "5", label: "5 chats" },
  { value: "10", label: "10 chats" },
]

const PREVIEW_ORDER_OPTIONS = [
  { value: "recent", label: "Recently used" },
  { value: "created", label: "Creation order" },
]

const INACTIVE_PREVIEW_OPTIONS = [
  { value: "never", label: "Never (default)" },
  { value: "15m", label: "After 15 min" },
  { value: "1h", label: "After 1 hour" },
]

const TASK_NOTIFICATION_OPTIONS = [
  { value: "everything", label: "Everything" },
  { value: "failures", label: "Failures only" },
  { value: "muted", label: "Muted" },
]

const FOLLOWUP_OPTIONS = [
  { value: "queue", label: "Queue" },
  { value: "steer", label: "Steer" },
]

const PROJECT_SWITCH_OPTIONS = [
  { value: "new", label: "New chat per project" },
  { value: "keep", label: "Keep current" },
]

const CLEANUP_PREVIEW_OPTIONS = [
  { value: "15m", label: "After 15 min" },
  { value: "1h", label: "After 1 hour" },
  { value: "never", label: "Never" },
]

const LANGUAGE_PRESETS = ["English, 中文（简体）", "English, 日本語", "English (US)"]
const SOUND_TONES = ["Change", "Chime", "Soft ping", "Glass"]

type UsageRange = "7d" | "30d" | "90d"

const USAGE_SERIES = [
  { id: "input", label: "Input" },
  { id: "output", label: "Output" },
  { id: "cached", label: "Cached" },
]

const USAGE_DATA: Record<
  UsageRange,
  {
    hint: string
    tokensValue: string
    tokensDelta: number
    tokensSeries: number[]
    runsValue: string
    runsDelta: number
    runsSeries: number[]
    cacheValue: string
    cacheDelta: number
    cacheSeries: number[]
    trend: { label: string; values: Record<string, number> }[]
    byModel: { id: string; provider: "codex" | "claude" | "gemini"; name: string; value: number }[]
    byProject: { id: string; name: string; value: number }[]
  }
> = {
  "7d": {
    hint: "vs. prior 7d",
    tokensValue: "118k",
    tokensDelta: 9.2,
    tokensSeries: [14, 18, 15, 22, 19, 16, 14],
    runsValue: "54",
    runsDelta: 6.4,
    runsSeries: [6, 8, 7, 10, 9, 8, 6],
    cacheValue: "71.2%",
    cacheDelta: 3.1,
    cacheSeries: [66, 68, 69, 71, 70, 72, 71],
    trend: [
      { label: "Mon", values: { input: 6, output: 3, cached: 5 } },
      { label: "Tue", values: { input: 8, output: 4, cached: 6 } },
      { label: "Wed", values: { input: 7, output: 3, cached: 5 } },
      { label: "Thu", values: { input: 9, output: 5, cached: 8 } },
      { label: "Fri", values: { input: 8, output: 4, cached: 7 } },
      { label: "Sat", values: { input: 6, output: 3, cached: 7 } },
      { label: "Sun", values: { input: 5, output: 3, cached: 6 } },
    ],
    byModel: [
      { id: "gpt-5.4", provider: "codex", name: "GPT-5.4", value: 48 },
      { id: "claude-sonnet-4", provider: "claude", name: "Sonnet 4", value: 36 },
      { id: "claude-opus-4", provider: "claude", name: "Opus 4", value: 21 },
      { id: "gemini-2.5", provider: "gemini", name: "Gemini 2.5", value: 13 },
    ],
    byProject: [
      { id: "proj-web", name: "paneui-web", value: 28 },
      { id: "proj-cli", name: "tokens-cli", value: 16 },
      { id: "proj-docs", name: "docs-edge", value: 10 },
    ],
  },
  "30d": {
    hint: "vs. prior 30d",
    tokensValue: "412k",
    tokensDelta: 14.6,
    tokensSeries: [34, 42, 39, 48, 52, 49, 61, 58, 64, 65],
    runsValue: "186",
    runsDelta: 11.3,
    runsSeries: [14, 17, 16, 19, 21, 18, 24, 22, 25, 26],
    cacheValue: "68.4%",
    cacheDelta: 4.8,
    cacheSeries: [61, 63, 62, 65, 66, 67, 68, 68, 69, 68],
    trend: [
      { label: "Nov 1", values: { input: 16, output: 8, cached: 12 } },
      { label: "Nov 5", values: { input: 20, output: 10, cached: 15 } },
      { label: "Nov 10", values: { input: 18, output: 9, cached: 14 } },
      { label: "Nov 15", values: { input: 22, output: 12, cached: 18 } },
      { label: "Nov 20", values: { input: 24, output: 13, cached: 21 } },
      { label: "Nov 25", values: { input: 26, output: 14, cached: 22 } },
      { label: "Nov 30", values: { input: 28, output: 15, cached: 24 } },
    ],
    byModel: [
      { id: "gpt-5.4", provider: "codex", name: "GPT-5.4", value: 174 },
      { id: "claude-sonnet-4", provider: "claude", name: "Sonnet 4", value: 128 },
      { id: "claude-opus-4", provider: "claude", name: "Opus 4", value: 68 },
      { id: "gemini-2.5", provider: "gemini", name: "Gemini 2.5", value: 42 },
    ],
    byProject: [
      { id: "proj-web", name: "paneui-web", value: 94 },
      { id: "proj-cli", name: "tokens-cli", value: 58 },
      { id: "proj-docs", name: "docs-edge", value: 34 },
    ],
  },
  "90d": {
    hint: "vs. prior 90d",
    tokensValue: "1.24M",
    tokensDelta: 22.1,
    tokensSeries: [95, 112, 118, 129, 141, 138, 156, 164, 187],
    runsValue: "542",
    runsDelta: 18.7,
    runsSeries: [42, 48, 51, 56, 61, 59, 68, 72, 85],
    cacheValue: "64.9%",
    cacheDelta: 7.4,
    cacheSeries: [54, 57, 59, 60, 62, 63, 64, 65, 65],
    trend: [
      { label: "Sep", values: { input: 142, output: 72, cached: 118 } },
      { label: "Oct", values: { input: 176, output: 88, cached: 154 } },
      { label: "Nov", values: { input: 198, output: 102, cached: 190 } },
    ],
    byModel: [
      { id: "gpt-5.4", provider: "codex", name: "GPT-5.4", value: 520 },
      { id: "claude-sonnet-4", provider: "claude", name: "Sonnet 4", value: 384 },
      { id: "claude-opus-4", provider: "claude", name: "Opus 4", value: 206 },
      { id: "gemini-2.5", provider: "gemini", name: "Gemini 2.5", value: 130 },
    ],
    byProject: [
      { id: "proj-web", name: "paneui-web", value: 274 },
      { id: "proj-cli", name: "tokens-cli", value: 168 },
      { id: "proj-docs", name: "docs-edge", value: 100 },
    ],
  },
}

type SelectOption = { value: string; label: string }

export type SkillGlyphKey = "file" | "scroll" | "users" | "chart" | "table" | "code" | "plug"

export type SkillEntry = {
  id: string
  title: string
  description: string
  enabled: boolean
  brandIcon?: BrandIconSource
  chipTone?: "neutral" | "primary" | "success" | "warning" | "destructive"
  chipIcon?: SkillGlyphKey
}

export type McpEntry = {
  id: string
  title: string
  endpoint: string
  description: string
  enabled: boolean
  brandIcon?: BrandIconSource
  chipTone?: "neutral" | "primary" | "success" | "warning" | "destructive"
  chipIcon?: SkillGlyphKey
}

type ModelProviderEntry = {
  id: string
  name: string
  subtitle: string
  endpoint: string
  defaultModel: string
  apiKey: string
  configured: boolean
  localOnly?: boolean
  brandIcon?: BrandIconSource
  monogram?: string
  iconGlyph?: "server"
}

const INITIAL_PROVIDERS: ModelProviderEntry[] = [
  {
    id: "openai",
    name: "OpenAI",
    subtitle: "api.openai.com",
    endpoint: "https://api.openai.com/v1",
    defaultModel: "gpt-5.4",
    apiKey: "sk-proj-••••••••••••",
    configured: true,
    brandIcon: { light: OpenAILight, dark: OpenAIDark },
  },
  {
    id: "anthropic",
    name: "Anthropic",
    subtitle: "api.anthropic.com",
    endpoint: "https://api.anthropic.com/v1",
    defaultModel: "claude-opus-4",
    apiKey: "sk-ant-••••••••••••",
    configured: true,
    brandIcon: { light: AnthropicLight, dark: AnthropicDark },
  },
  {
    id: "gemini",
    name: "Google Gemini",
    subtitle: "Gemini Developer API",
    endpoint: "https://generativelanguage.googleapis.com",
    defaultModel: "gemini-2.5",
    apiKey: "AIza••••••••••••",
    configured: true,
    brandIcon: Gemini,
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    subtitle: "api.deepseek.com",
    endpoint: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-chat",
    apiKey: "",
    configured: false,
    brandIcon: DeepSeek,
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    subtitle: "openrouter.ai",
    endpoint: "https://openrouter.ai/api/v1",
    defaultModel: "anthropic/claude-sonnet-4",
    apiKey: "",
    configured: false,
    brandIcon: { light: OpenRouterLight, dark: OpenRouterDark },
  },
  {
    id: "kimi",
    name: "Kimi",
    subtitle: "api.moonshot.ai",
    endpoint: "https://api.moonshot.ai/v1",
    defaultModel: "kimi-k2",
    apiKey: "",
    configured: false,
    brandIcon: Kimi,
  },
  {
    id: "kimi-cn",
    name: "Kimi (China)",
    subtitle: "api.moonshot.cn",
    endpoint: "https://api.moonshot.cn/v1",
    defaultModel: "kimi-k2",
    apiKey: "",
    configured: false,
    brandIcon: Kimi,
  },
  {
    id: "zhipu",
    name: "Zhipu GLM",
    subtitle: "open.bigmodel.cn",
    endpoint: "https://open.bigmodel.cn/api/paas/v4",
    defaultModel: "glm-4.5",
    apiKey: "",
    configured: false,
    monogram: "Z",
  },
  {
    id: "qwen",
    name: "Qwen",
    subtitle: "DashScope · intl",
    endpoint: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    defaultModel: "qwen3-coder-plus",
    apiKey: "",
    configured: false,
    brandIcon: { light: QwenLight, dark: QwenDark },
  },
  {
    id: "qwen-cn",
    name: "Qwen (China)",
    subtitle: "DashScope · China",
    endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    defaultModel: "qwen3-coder-plus",
    apiKey: "",
    configured: false,
    brandIcon: { light: QwenLight, dark: QwenDark },
  },
  {
    id: "siliconflow",
    name: "SiliconFlow",
    subtitle: "api.siliconflow.cn",
    endpoint: "https://api.siliconflow.cn/v1",
    defaultModel: "deepseek-ai/DeepSeek-V3",
    apiKey: "",
    configured: false,
    monogram: "S",
  },
  {
    id: "xai",
    name: "xAI",
    subtitle: "api.x.ai",
    endpoint: "https://api.x.ai/v1",
    defaultModel: "grok-3",
    apiKey: "",
    configured: false,
    brandIcon: { light: XAILight, dark: XAIDark },
  },
  {
    id: "mistral",
    name: "Mistral",
    subtitle: "api.mistral.ai",
    endpoint: "https://api.mistral.ai/v1",
    defaultModel: "mistral-large-latest",
    apiKey: "",
    configured: false,
    brandIcon: MistralAI,
  },
  {
    id: "groq",
    name: "Groq",
    subtitle: "api.groq.com",
    endpoint: "https://api.groq.com/openai/v1",
    defaultModel: "llama-3.3-70b-versatile",
    apiKey: "",
    configured: false,
    brandIcon: Groq,
  },
  {
    id: "ollama",
    name: "Ollama",
    subtitle: "your local models",
    endpoint: "http://127.0.0.1:11434/v1",
    defaultModel: "qwen2.5-coder:32b",
    apiKey: "",
    configured: false,
    localOnly: true,
    brandIcon: { light: OllamaLight, dark: OllamaDark },
  },
  {
    id: "lm-studio",
    name: "LM Studio",
    subtitle: "local server, port 1234",
    endpoint: "http://127.0.0.1:1234/v1",
    defaultModel: "local-model",
    apiKey: "",
    configured: false,
    localOnly: true,
    iconGlyph: "server",
  },
  {
    id: "custom",
    name: "Custom provider",
    subtitle: "Any OpenAI-compatible API",
    endpoint: "https://api.example.com/v1",
    defaultModel: "custom-model",
    apiKey: "",
    configured: false,
    monogram: "C",
  },
]

export const INITIAL_SKILLS: SkillEntry[] = [
  {
    id: "skill-chrome",
    title: "Chrome",
    description: "Read open browser tabs, window groups, and bookmarked pages during inspection.",
    enabled: true,
    brandIcon: Chrome,
  },
  {
    id: "skill-docx",
    title: "DOCX",
    description: "Read, create, and update formatted word processing documents and embedded tables.",
    enabled: true,
    chipTone: "primary",
    chipIcon: "file",
  },
  {
    id: "skill-google-accounts",
    title: "Google Accounts",
    description: "Verify active signed-in profiles before calling connected workspace tools.",
    enabled: true,
    brandIcon: Google,
  },
  {
    id: "skill-google-docs",
    title: "Google Docs",
    description: "Read and edit cloud documents directly without leaving the workspace.",
    enabled: true,
    chipTone: "primary",
    chipIcon: "scroll",
  },
  {
    id: "skill-google-gmail",
    title: "Google Gmail",
    description: "Search message threads, read mail summaries, and draft replies.",
    enabled: true,
    brandIcon: Gmail,
  },
  {
    id: "skill-google-contacts",
    title: "Google Contacts",
    description: "Look up teammate names, avatars, and addresses for signed-in directories.",
    enabled: true,
    chipTone: "neutral",
    chipIcon: "users",
  },
  {
    id: "skill-google-sheets",
    title: "Google Sheets",
    description: "Read structured spreadsheet ranges and update cells inside shared sheets.",
    enabled: true,
    brandIcon: GoogleSheets,
  },
  {
    id: "skill-notion",
    title: "Notion",
    description: "Query workspace databases and read collaborative specs directly.",
    enabled: true,
    brandIcon: Notion,
  },
  {
    id: "skill-pdf",
    title: "PDF",
    description: "Extract text, inspect page layouts, and fill structured PDF forms.",
    enabled: true,
    chipTone: "destructive",
    chipIcon: "file",
  },
  {
    id: "skill-pptx",
    title: "PPTX",
    description: "Read presentation slide decks and summarize speaker notes quickly.",
    enabled: true,
    chipTone: "warning",
    chipIcon: "chart",
  },
  {
    id: "skill-slack",
    title: "Slack",
    description: "Search team channels and inspect thread updates during multi-agent reviews.",
    enabled: true,
    brandIcon: Slack,
  },
  {
    id: "skill-xlsx",
    title: "XLSX",
    description: "Inspect spreadsheet workbooks, named ranges, and exported tabular data.",
    enabled: true,
    chipTone: "success",
    chipIcon: "table",
  },
  {
    id: "skill-youtube",
    title: "YouTube",
    description: "Read video metadata and timestamped transcripts without opening a browser tab.",
    enabled: true,
    brandIcon: YouTube,
  },
]

export const INITIAL_MCPS: McpEntry[] = [
  {
    id: "mcp-github",
    title: "GitHub MCP",
    endpoint: "https://api.github.com/mcp",
    description: "Read pull requests, inline diff comments, and CI check statuses.",
    enabled: true,
    brandIcon: { light: GitHubLight, dark: GitHubDark },
  },
  {
    id: "mcp-linear",
    title: "Linear MCP",
    endpoint: "https://mcp.linear.app/sse",
    description: "Sync active sprint issues, assignees, and release milestones.",
    enabled: true,
    brandIcon: Linear,
  },
  {
    id: "mcp-figma",
    title: "Figma MCP",
    endpoint: "https://mcp.figma.com/v1",
    description: "Inspect component frames, design variables, and spacing tokens.",
    enabled: false,
    brandIcon: Figma,
  },
  {
    id: "mcp-workspace",
    title: "Local Workspace MCP",
    endpoint: "stdio://workspace-tools",
    description: "Run repository searches, token audits, and local schema checks.",
    enabled: true,
    chipTone: "neutral",
    chipIcon: "plug",
  },
]

function renderSkillGlyph(key: SkillGlyphKey | undefined) {
  if (key === "scroll") return <ScrollTextIcon className="size-4 shrink-0" />
  if (key === "users") return <UsersIcon className="size-4 shrink-0" />
  if (key === "chart") return <ChartIcon className="size-4 shrink-0" />
  if (key === "table") return <TableIcon className="size-4 shrink-0" />
  if (key === "code") return <CodeIcon className="size-4 shrink-0" />
  if (key === "plug") return <TerminalSquareIcon className="size-4 shrink-0" />
  return <FileIcon className="size-4 shrink-0" />
}

function PluginRowGlyph({
  title,
  brandIcon,
  chipTone = "neutral",
  chipIcon,
}: {
  title: string
  brandIcon?: BrandIconSource
  chipTone?: "neutral" | "primary" | "success" | "warning" | "destructive"
  chipIcon?: SkillGlyphKey
}) {
  if (brandIcon) {
    return (
      <span className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-card shadow-raised">
        <BrandIcon icon={brandIcon} size={18} title={title} />
      </span>
    )
  }
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center",
        chipTone === "primary"
          ? "text-primary-text"
          : chipTone === "success"
            ? "text-success-text"
            : chipTone === "warning"
              ? "text-warning-text"
              : chipTone === "destructive"
                ? "text-destructive-text"
                : "text-muted-foreground"
      )}
    >
      {renderSkillGlyph(chipIcon)}
    </span>
  )
}

function ModelProviderCard({
  provider,
  onConfigure,
  onRemove,
}: {
  provider: ModelProviderEntry
  onConfigure: (provider: ModelProviderEntry) => void
  onRemove: (providerId: string) => void
}) {
  return (
    <div
      data-slot="model-provider-card"
      data-provider-id={provider.id}
      data-configured={provider.configured ? "true" : "false"}
      className="flex min-w-0 items-center gap-3 rounded-xl bg-card px-3.5 py-3 shadow-raised transition-colors duration-150 hover:bg-fill-hover"
    >
      <span className="inline-grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-foreground/80">
        {provider.brandIcon ? (
          <BrandIcon icon={provider.brandIcon} size={18} title={provider.name} />
        ) : provider.iconGlyph === "server" ? (
          <ServerIcon className="size-4" />
        ) : (
          <span className="font-mono text-ui-xs font-semibold">{provider.monogram}</span>
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="truncate text-ui font-medium text-foreground">{provider.name}</div>
        <div className="truncate font-mono text-ui-xs text-muted-foreground">
          {provider.configured ? provider.defaultModel : provider.subtitle}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-0.5">
        {provider.configured ? (
          <>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Configure ${provider.name}`}
              onClick={() => onConfigure(provider)}
            >
              <SlidersIcon className="text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Remove ${provider.name}`}
              onClick={() => onRemove(provider.id)}
            >
              <TrashIcon className="text-destructive-text" />
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Add ${provider.name}`}
            onClick={() => onConfigure(provider)}
          >
            <PlusIcon className="text-muted-foreground" />
          </Button>
        )}
      </div>
    </div>
  )
}

function SettingsPageTitle({ title }: { title: string }) {
  return (
    <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance text-foreground">{title}</h2>
  )
}

function SettingsSubgroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="px-1 text-ui-xs font-medium text-muted-foreground">{label}</h3>
      {children}
    </div>
  )
}

function SettingSelectRow({
  title,
  description,
  value,
  options,
  onValueChange,
  leadingIcon,
  tabular = false,
}: {
  title: string
  description?: string
  value: string
  options: SelectOption[]
  onValueChange: (value: string) => void
  leadingIcon?: React.ReactNode
  tabular?: boolean
}) {
  return (
    <SettingsRow>
      <SettingsRowText>
        <SettingsRowTitle>{title}</SettingsRowTitle>
        {description && <SettingsRowDescription>{description}</SettingsRowDescription>}
      </SettingsRowText>
      <SettingsRowControl>
        <div className={cn("min-w-36", tabular && "tabular-nums")}>
          <Select
            size="sm"
            items={options}
            value={value}
            onValueChange={(next) => {
              if (next) onValueChange(next)
            }}
          >
            <SelectTrigger aria-label={title}>
              {leadingIcon}
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className={cn(tabular && "tabular-nums")}>{opt.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </SettingsRowControl>
    </SettingsRow>
  )
}

function SettingSwitchRow({
  title,
  description,
  checked,
  onCheckedChange,
  extra,
}: {
  title: string
  description: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  extra?: React.ReactNode
}) {
  return (
    <SettingsRow>
      <SettingsRowText>
        <SettingsRowTitle>{title}</SettingsRowTitle>
        <SettingsRowDescription>{description}</SettingsRowDescription>
        {extra}
      </SettingsRowText>
      <SettingsRowControl>
        <Switch checked={checked} onCheckedChange={onCheckedChange} aria-label={title} />
      </SettingsRowControl>
    </SettingsRow>
  )
}

function TabStylePreviewButton({
  label,
  variant,
  selected,
  onClick,
}: {
  label: string
  variant: "compact" | "classic"
  selected: boolean
  onClick: () => void
}) {
  const isClassic = variant === "classic"
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-12 w-18 flex-col overflow-hidden rounded-lg p-1.5 transition-[box-shadow,background-color] duration-150",
          isClassic ? "bg-foreground/90" : "bg-muted",
          selected ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : "ring-1 ring-border group-hover:ring-foreground/30",
        )}
      >
        <span className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-destructive/80" />
          <span className="size-1.5 rounded-full bg-warning/80" />
          <span className="size-1.5 rounded-full bg-success/80" />
        </span>
        <span className="mt-1.5 flex items-center gap-1">
          <span className={cn("h-2 w-7 rounded-2xs", isClassic ? "bg-background/25" : "bg-card shadow-raised")} />
          <span className={cn("h-2 w-5 rounded-2xs", isClassic ? "bg-background/12" : "bg-foreground/10")} />
        </span>
        <span className={cn("mt-1 h-4 w-full rounded-2xs", isClassic ? "bg-background/10" : "bg-card/85")} />
      </span>
      <span className={cn("text-ui-xs leading-none", selected ? "font-medium text-foreground" : "text-muted-foreground")}>
        {label}
      </span>
    </button>
  )
}

/** Searchable grouped settings sidebar replacing the workspace navigation while Settings is open. */
export function SettingsSidebar({
  activeSection,
  onSelectSection,
  onBack,
  onHideSidebar,
}: {
  activeSection: SettingsSectionId
  onSelectSection: (id: SettingsSectionId) => void
  onBack: () => void
  onHideSidebar?: () => void
}) {
  const [query, setQuery] = React.useState("")
  const [feedbackSent, setFeedbackSent] = React.useState(false)
  const feedbackTimerRef = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(feedbackTimerRef.current), [])

  const normalized = query.trim().toLowerCase()
  const filteredGroups = React.useMemo(() => {
    if (!normalized) return SETTINGS_GROUPS
    return SETTINGS_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          group.label.toLowerCase().includes(normalized),
      ),
    })).filter((group) => group.items.length > 0)
  }, [normalized])

  return (
    <div data-slot="settings-sidebar" className="flex h-full min-h-0 flex-col bg-shell select-none">
      {/* Top back bar aligned on the same horizontal centerline as WorkspaceSidebar */}
      <div
        data-slot="sidebar-top-bar"
        className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-transparent px-3"
      >
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                data-slot="settings-back-btn"
                aria-label="Back to workspace"
                onClick={onBack}
                className="-ms-1.5 text-muted-foreground"
              />
            }
          >
            <ArrowLeftIcon data-icon="inline-start" className="rtl:-scale-x-100" />
            <span className="leading-none">Back</span>
          </TooltipTrigger>
          <TooltipContent side="bottom" align="start">
            Back to chats
            <TooltipKbd>Esc</TooltipKbd>
          </TooltipContent>
        </Tooltip>

        {onHideSidebar && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Hide sidebar"
                  onClick={onHideSidebar}
                  className="text-muted-foreground"
                />
              }
            >
              <SidebarIcon />
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Hide sidebar
              <TooltipKbd>⌘B</TooltipKbd>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Search settings */}
      <div className="shrink-0 px-3 pb-2.5">
        <div className="flex h-8 items-center gap-2 rounded-lg bg-card px-2.5 shadow-raised focus-within:ring-2 focus-within:ring-ring">
          <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search settings"
            data-slot="settings-search-input"
            className="w-full min-w-0 bg-transparent text-ui text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Grouped settings nav */}
      <ScrollArea className="min-h-0 flex-1" viewportClassName="px-3 pb-4">
        <div className="flex flex-col gap-4">
          {filteredGroups.length === 0 ? (
            <p className="px-2 py-2 text-ui-xs text-pretty text-muted-foreground">No matching settings.</p>
          ) : (
            filteredGroups.map((group) => (
              <section key={group.label} aria-label={group.label} className="flex flex-col gap-0.5">
                <div className="flex h-6 items-center px-2 text-ui-xs font-medium text-muted-foreground">
                  {group.label}
                </div>
                {group.items.map((item) => {
                  const active = item.id === activeSection
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-slot="settings-nav-item"
                      data-section-id={item.id}
                      aria-current={active ? "page" : undefined}
                      onClick={() => onSelectSection(item.id)}
                      className={cn(
                        "flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-start text-ui transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active
                          ? "bg-fill-active font-medium text-foreground"
                          : "text-foreground/80 hover:bg-fill-hover hover:text-foreground",
                      )}
                    >
                      <Icon className={cn("size-4 shrink-0", active ? "text-foreground" : "text-muted-foreground")} />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    </button>
                  )
                })}
              </section>
            ))
          )}

          {/* Footer links */}
          <div className="mt-1 flex flex-col gap-0.5 border-t border-border/60 pt-3">
            <button
              type="button"
              onClick={() => {
                setFeedbackSent(true)
                window.clearTimeout(feedbackTimerRef.current)
                feedbackTimerRef.current = window.setTimeout(() => setFeedbackSent(false), 1800)
              }}
              className="flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-start text-ui text-foreground/80 transition-colors duration-150 outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <MessageSquareIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">
                {feedbackSent ? "Feedback noted" : "Send feedback"}
              </span>
            </button>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}

/** Main settings view rendered in place of the chat stage when workspace settings are open. */
export function SettingsStage({
  section,
  onBack,
  sidebarOpen,
  onShowSidebar,
  onOpenMobileNav,
  hosts,
  activeHost,
  onSelectHost,
  bots,
  onTogglePinBot,
  projects,
  onAddProject,
  skills: skillsProp,
  mcps: mcpsProp,
  onToggleSkill: onToggleSkillProp,
  onToggleMcp: onToggleMcpProp,
  onImportSkill: onImportSkillProp,
  onImportMcp: onImportMcpProp,
  runtime,
  onRuntimeChange,
  accessMode,
  onAccessModeChange,
  model,
  onModelChange,
  effort,
  onEffortChange,
  theme,
  onSelectTheme,
}: {
  section: SettingsSectionId
  onSelectSection?: (id: SettingsSectionId) => void
  onBack: () => void
  sidebarOpen: boolean
  onShowSidebar: () => void
  onOpenMobileNav?: () => void
  hosts: HostProfile[]
  activeHost: HostProfile
  onSelectHost: (id: string) => void
  bots: CustomBot[]
  onTogglePinBot: (botId: string) => void
  projects: WorkspaceProject[]
  onAddProject: () => void
  skills?: SkillEntry[]
  mcps?: McpEntry[]
  onToggleSkill?: (id: string, checked: boolean) => void
  onToggleMcp?: (id: string, checked: boolean) => void
  onImportSkill?: () => void
  onImportMcp?: () => void
  runtime: RuntimeMode
  onRuntimeChange: (mode: RuntimeMode) => void
  accessMode: AccessMode
  onAccessModeChange: (mode: AccessMode) => void
  model: string
  onModelChange: (modelId: string) => void
  effort: string
  onEffortChange: (effort: string) => void
  theme: "light" | "dark"
  onSelectTheme: (theme: "light" | "dark") => void
}) {
  const [pluginTab, setPluginTab] = React.useState<"skills" | "mcps">("skills")
  const [localSkills, setLocalSkills] = React.useState<SkillEntry[]>(INITIAL_SKILLS)
  const [localMcps, setLocalMcps] = React.useState<McpEntry[]>(INITIAL_MCPS)
  const skills = skillsProp ?? localSkills
  const mcps = mcpsProp ?? localMcps

  // General state
  const [autoPreviewCapture, setAutoPreviewCapture] = React.useState(true)
  const [restoreLastSession, setRestoreLastSession] = React.useState(true)
  const [languageIndex, setLanguageIndex] = React.useState(0)
  const [spellCheck, setSpellCheck] = React.useState(true)
  const [importedConfig, setImportedConfig] = React.useState(false)
  const [importedBots, setImportedBots] = React.useState(false)
  const [updateChecked, setUpdateChecked] = React.useState(false)

  // Appearance state
  const [zoomLevel, setZoomLevel] = React.useState("100%")
  const [tabStyle, setTabStyle] = React.useState<"compact" | "classic">("classic")
  const [newChatPosition, setNewChatPosition] = React.useState("top")
  const [sidebarSections, setSidebarSections] = React.useState("bots-projects")
  const [recentChatsLimit, setRecentChatsLimit] = React.useState("3")
  const [previewOrder, setPreviewOrder] = React.useState("recent")
  const [inactivePreviewPolicy, setInactivePreviewPolicy] = React.useState("never")
  const [showTimestamps, setShowTimestamps] = React.useState(true)

  // Agents state
  const [taskNotifications, setTaskNotifications] = React.useState("everything")
  const [completionSound, setCompletionSound] = React.useState(true)
  const [soundPreviewed, setSoundPreviewed] = React.useState(false)
  const [soundToneIndex, setSoundToneIndex] = React.useState(0)
  const [followUpBehavior, setFollowUpBehavior] = React.useState("queue")
  const [projectSwitchChat, setProjectSwitchChat] = React.useState("new")
  const [cleanupPreviews, setCleanupPreviews] = React.useState("15m")
  const [computerUse, setComputerUse] = React.useState(false)
  const [enableSandbox, setEnableSandbox] = React.useState(true)
  const [extraFolders, setExtraFolders] = React.useState<string[]>([])

  // Usage & other section states
  const [usageRange, setUsageRange] = React.useState<UsageRange>("30d")
  const [contextPreview, setContextPreview] = React.useState(true)
  const [requirePasskeyAuto, setRequirePasskeyAuto] = React.useState(true)
  const [channelStates, setChannelStates] = React.useState({
    slack: true,
    github: true,
    desktop: true,
  })
  const [miniPopupEnabled, setMiniPopupEnabled] = React.useState(false)
  const [keepAboveFullscreen, setKeepAboveFullscreen] = React.useState(true)
  const [archivedChats, setArchivedChats] = React.useState([
    { id: "arch-1", title: "Migrate radius tokens to 16px cap", age: "4d", project: "paneui-web" },
    { id: "arch-2", title: "Audit mobile drawer touch targets", age: "1w", project: "tokens-cli" },
    { id: "arch-3", title: "Initial host switcher prototype", age: "2w", project: "Chats" },
  ])
  const [restoredCount, setRestoredCount] = React.useState(0)

  // Model providers & dialog state
  const [providers, setProviders] = React.useState<ModelProviderEntry[]>(INITIAL_PROVIDERS)
  const [editingProviderId, setEditingProviderId] = React.useState<string | null>(null)
  const [draftApiKey, setDraftApiKey] = React.useState("")
  const [draftEndpoint, setDraftEndpoint] = React.useState("")
  const [draftModel, setDraftModel] = React.useState("")

  const activeUsage = USAGE_DATA[usageRange]
  const configuredProviders = React.useMemo(() => providers.filter((p) => p.configured), [providers])
  const availableProviders = React.useMemo(() => providers.filter((p) => !p.configured), [providers])
  const editingProvider = React.useMemo(
    () => providers.find((p) => p.id === editingProviderId) ?? null,
    [providers, editingProviderId],
  )

  const soundPreviewTimerRef = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(soundPreviewTimerRef.current), [])

  const hostOptions = React.useMemo(
    () => hosts.map((h) => ({ value: h.id, label: h.name })),
    [hosts],
  )
  const runtimeOptions = React.useMemo(
    () => RUNTIMES.map((r) => ({ value: r.id, label: r.label })),
    [],
  )
  const accessOptions = React.useMemo(
    () => ACCESS_MODES.map((m) => ({ value: m.id, label: m.name })),
    [],
  )
  const modelOptions = React.useMemo(
    () => MODELS.map((m) => ({ value: m.id, label: `${m.name} (${m.provider})` })),
    [],
  )

  const openProviderDialog = (provider: ModelProviderEntry) => {
    setEditingProviderId(provider.id)
    setDraftApiKey(provider.apiKey)
    setDraftEndpoint(provider.endpoint)
    setDraftModel(provider.defaultModel)
  }

  const handleSaveProvider = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProviderId) return
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== editingProviderId) return p
        const nextKey = draftApiKey.trim() || p.apiKey || (p.localOnly ? "" : "sk-••••••••••••")
        return {
          ...p,
          apiKey: nextKey,
          endpoint: draftEndpoint.trim() || p.endpoint,
          defaultModel: draftModel.trim() || p.defaultModel,
          configured: true,
        }
      }),
    )
    setEditingProviderId(null)
  }

  const handleRemoveProvider = (providerId: string) => {
    setProviders((prev) => prev.map((p) => (p.id === providerId ? { ...p, configured: false } : p)))
  }

  const handleToggleSkill = (id: string, checked: boolean) => {
    if (onToggleSkillProp) {
      onToggleSkillProp(id, checked)
      return
    }
    setLocalSkills((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: checked } : s)))
  }

  const handleToggleMcp = (id: string, checked: boolean) => {
    if (onToggleMcpProp) {
      onToggleMcpProp(id, checked)
      return
    }
    setLocalMcps((prev) => prev.map((m) => (m.id === id ? { ...m, enabled: checked } : m)))
  }

  const handleImportSkill = () => {
    setPluginTab("skills")
    if (onImportSkillProp) {
      onImportSkillProp()
      return
    }
    setLocalSkills((prev) => [
      {
        id: `skill-custom-${prev.length + 1}`,
        title: `Workspace Lint Probe ${prev.length - INITIAL_SKILLS.length + 1}`,
        description: "Validate semantic token usage and contrast ratios across workspace diffs.",
        enabled: true,
        chipTone: "primary",
        chipIcon: "code",
      },
      ...prev,
    ])
  }

  const handleImportMcp = () => {
    setPluginTab("mcps")
    if (onImportMcpProp) {
      onImportMcpProp()
      return
    }
    setLocalMcps((prev) => [
      {
        id: `mcp-custom-${prev.length + 1}`,
        title: `Docs Registry MCP ${prev.length - INITIAL_MCPS.length + 1}`,
        endpoint: "http://127.0.0.1:4120/mcp",
        description: "Expose live component APIs and registry metadata over local HTTP.",
        enabled: true,
        chipTone: "neutral",
        chipIcon: "plug",
      },
      ...prev,
    ])
  }

  const handlePreviewSound = () => {
    setSoundPreviewed(true)
    window.clearTimeout(soundPreviewTimerRef.current)
    soundPreviewTimerRef.current = window.setTimeout(() => setSoundPreviewed(false), 1200)
  }

  const handleAddAllowedFolder = () => {
    setExtraFolders((prev) => {
      const candidate = prev.length === 0 ? "~/dev/tokens-cli" : `~/dev/workspace-${prev.length + 2}`
      return prev.includes(candidate) ? prev : [...prev, candidate]
    })
  }

  const currentMeta =
    SETTINGS_GROUPS.flatMap((g) => g.items).find((item) => item.id === section) ?? SETTINGS_GROUPS[0].items[0]

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-1 flex-col bg-background">
      {(onOpenMobileNav || !sidebarOpen) && (
        <header
          data-slot="stage-top-bar"
          className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border px-2.5"
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Show settings sidebar"
              onClick={onOpenMobileNav ?? onShowSidebar}
              className="text-muted-foreground"
            >
              <SidebarIcon />
            </Button>
            <span className="truncate text-ui font-medium text-foreground">
              {currentMeta.label}
            </span>
          </div>

          <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground">
            <ArrowLeftIcon data-icon="inline-start" className="rtl:-scale-x-100" />
            <span className="leading-none">Back</span>
          </Button>
        </header>
      )}

      <ScrollArea className="min-h-0 w-full flex-1" viewportClassName="px-6 py-8 sm:px-10 sm:py-10">
        <div data-slot="settings-stage" className="mx-auto flex w-full max-w-2xl flex-col gap-6">
          {section === "plugins" ? (
            <>
              <div className="flex flex-col gap-4">
                <SettingsPageTitle title="Plugins & MCPs" />

                <div className="flex items-center justify-between gap-4 border-b border-border">
                  <div role="tablist" aria-label="Plugins sections" className="flex items-center gap-5">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={pluginTab === "skills"}
                      data-slot="settings-tab-skills"
                      onClick={() => setPluginTab("skills")}
                      className={cn(
                        "relative cursor-pointer pb-2.5 text-ui font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        pluginTab === "skills"
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      Skills
                      {pluginTab === "skills" && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground"
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={pluginTab === "mcps"}
                      data-slot="settings-tab-mcps"
                      onClick={() => setPluginTab("mcps")}
                      className={cn(
                        "relative cursor-pointer pb-2.5 text-ui font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        pluginTab === "mcps"
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      MCPs
                      {pluginTab === "mcps" && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground"
                        />
                      )}
                    </button>
                  </div>

                  <div className="pb-2">
                    <Menu>
                      <MenuTrigger
                        render={
                          <Button
                            variant="default"
                            size="sm"
                            aria-label="Import skill or MCP"
                            data-slot="settings-import-btn"
                          />
                        }
                      >
                        <PlusIcon data-icon="inline-start" />
                        <span className="leading-none">Import</span>
                        <ChevronDownIcon data-icon="inline-end" />
                      </MenuTrigger>
                      <MenuContent align="end" className="w-52">
                        <MenuGroup>
                          <MenuLabel>Import</MenuLabel>
                          <MenuItem onClick={handleImportSkill}>
                            <CodeIcon />
                            <span>Import custom skill</span>
                          </MenuItem>
                          <MenuItem onClick={handleImportMcp}>
                            <PlugIcon />
                            <span>Add MCP server</span>
                          </MenuItem>
                          <MenuItem onClick={() => (pluginTab === "mcps" ? handleImportMcp() : handleImportSkill())}>
                            <FolderIcon />
                            <span>Load from repository</span>
                          </MenuItem>
                        </MenuGroup>
                      </MenuContent>
                    </Menu>
                  </div>
                </div>
              </div>

              {pluginTab === "skills" ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-ui-xs font-medium text-muted-foreground">
                    <span>Built-in Skills</span>
                    <span data-slot="skills-count" className="tabular-nums text-muted-foreground/80">
                      {skills.length}
                    </span>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl bg-card shadow-raised">
                    <div className="flex flex-col divide-y divide-border">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          data-slot="settings-skill-row"
                          className="flex items-center gap-3.5 px-4 py-3 transition-colors duration-150 hover:bg-fill-hover"
                        >
                          <PluginRowGlyph
                            title={skill.title}
                            brandIcon={skill.brandIcon}
                            chipTone={skill.chipTone}
                            chipIcon={skill.chipIcon}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-ui font-medium text-foreground">{skill.title}</div>
                            <p className="truncate text-ui-xs text-muted-foreground">{skill.description}</p>
                          </div>
                          <Switch
                            size="sm"
                            checked={skill.enabled}
                            onCheckedChange={(checked) => handleToggleSkill(skill.id, checked)}
                            aria-label={`Enable ${skill.title}`}
                          />
                        </div>
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/10"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-ui-xs font-medium text-muted-foreground">
                    <span>Connected MCP Servers</span>
                    <span data-slot="mcps-count" className="tabular-nums text-muted-foreground/80">
                      {mcps.length}
                    </span>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl bg-card shadow-raised">
                    <div className="flex flex-col divide-y divide-border">
                      {mcps.map((server) => (
                        <div
                          key={server.id}
                          data-slot="settings-mcp-row"
                          className="flex items-center gap-3.5 px-4 py-3 transition-colors duration-150 hover:bg-fill-hover"
                        >
                          <PluginRowGlyph
                            title={server.title}
                            brandIcon={server.brandIcon}
                            chipTone={server.chipTone}
                            chipIcon={server.chipIcon}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-ui font-medium text-foreground">{server.title}</span>
                              <span className="hidden truncate font-mono text-ui-2xs text-muted-foreground sm:inline">
                                {server.endpoint}
                              </span>
                            </div>
                            <p className="truncate text-ui-xs text-muted-foreground">{server.description}</p>
                          </div>
                          <Switch
                            size="sm"
                            checked={server.enabled}
                            onCheckedChange={(checked) => handleToggleMcp(server.id, checked)}
                            aria-label={`Enable ${server.title}`}
                          />
                        </div>
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/10"
                    />
                  </div>
                </div>
              )}
            </>
          ) : section === "general" ? (
            <div className="flex flex-col gap-6">
              <SettingsPageTitle title="General" />

              <SettingsSubgroup label="Preferences">
                <div className="flex flex-col gap-4">
                  <SettingsGroup>
                    <SettingSelectRow
                      title="Active host"
                      description="Runner environment for local commands and previews"
                      value={activeHost.id}
                      options={hostOptions}
                      onValueChange={onSelectHost}
                    />
                    <SettingSelectRow
                      title="Default runtime"
                      description="Execution mode for new agent sessions"
                      value={runtime}
                      options={runtimeOptions}
                      onValueChange={(next) => onRuntimeChange(next as RuntimeMode)}
                    />
                  </SettingsGroup>

                  <SettingsGroup>
                    <SettingSwitchRow
                      title="Auto preview capture"
                      description="Show floating preview card when agents inspect pages"
                      checked={autoPreviewCapture}
                      onCheckedChange={setAutoPreviewCapture}
                    />
                    <SettingSwitchRow
                      title="Restore last session"
                      description="Reopen your previous project thread and panel state on launch"
                      checked={restoreLastSession}
                      onCheckedChange={setRestoreLastSession}
                    />
                  </SettingsGroup>

                  <SettingsGroup>
                    <SettingsRow>
                      <SettingsRowText>
                        <SettingsRowTitle>Preferred languages</SettingsRowTitle>
                        <SettingsRowDescription>{LANGUAGE_PRESETS[languageIndex]}</SettingsRowDescription>
                      </SettingsRowText>
                      <SettingsRowControl>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => setLanguageIndex((prev) => (prev + 1) % LANGUAGE_PRESETS.length)}
                        >
                          <SlidersIcon data-icon="inline-start" />
                          <span>Configure</span>
                        </Button>
                      </SettingsRowControl>
                    </SettingsRow>
                    <SettingSwitchRow
                      title="Spell check"
                      description="Check spelling as you type"
                      checked={spellCheck}
                      onCheckedChange={setSpellCheck}
                    />
                  </SettingsGroup>
                </div>
              </SettingsSubgroup>

              <SettingsSubgroup label="Import">
                <SettingsGroup>
                  <SettingsRow
                    interactive
                    chevron
                    detail={importedConfig ? "Imported" : undefined}
                    onClick={() => setImportedConfig(true)}
                  >
                    <SettingsRowText>
                      <SettingsRowTitle>Import workspace config</SettingsRowTitle>
                      <SettingsRowDescription>
                        Bring hosts, MCP servers, and shortcuts from another workspace.
                      </SettingsRowDescription>
                    </SettingsRowText>
                  </SettingsRow>
                  <SettingsRow
                    interactive
                    chevron
                    detail={importedBots ? "Imported" : undefined}
                    onClick={() => setImportedBots(true)}
                  >
                    <SettingsRowText>
                      <SettingsRowTitle>Import pinned bots</SettingsRowTitle>
                      <SettingsRowDescription>
                        Load custom bot profiles and prompt presets from JSON.
                      </SettingsRowDescription>
                    </SettingsRowText>
                  </SettingsRow>
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="About">
                <SettingsGroup>
                  <SettingsRow>
                    <SettingsRowText>
                      <SettingsRowTitle>Workspace</SettingsRowTitle>
                      <SettingsRowDescription>
                        Current version is v2.8.0. Workspace is up to date.
                      </SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Button variant="default" size="sm" onClick={() => setUpdateChecked(true)}>
                        <span>{updateChecked ? "Up to date" : "Check for updates"}</span>
                      </Button>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow>
                    <SettingsRowText>
                      <SettingsRowTitle>Background service</SettingsRowTitle>
                      <SettingsRowDescription>
                        Current version is v2.8.14. Running normally.
                      </SettingsRowDescription>
                    </SettingsRowText>
                  </SettingsRow>
                </SettingsGroup>
                <p className="px-1 text-ui-xs text-pretty text-muted-foreground">
                  PaneUI Agent Workspace. Local-first open component template.
                </p>
              </SettingsSubgroup>
            </div>
          ) : section === "appearance" ? (
            <div className="flex flex-col gap-6">
              <SettingsPageTitle title="Appearance" />

              <SettingsGroup>
                <SettingSelectRow
                  title="Theme"
                  description="Choose how the workspace looks"
                  value={theme}
                  options={THEME_OPTIONS}
                  onValueChange={(next) => onSelectTheme(next as "light" | "dark")}
                  leadingIcon={
                    <span className="inline-flex shrink-0 items-center transition-opacity duration-150">
                      {theme === "dark" ? (
                        <MoonIcon className="text-muted-foreground" />
                      ) : (
                        <SunIcon className="text-muted-foreground" />
                      )}
                    </span>
                  }
                />
                <SettingSelectRow
                  title="Zoom level"
                  description="Adjust interface scale across workspace panels"
                  value={zoomLevel}
                  options={ZOOM_OPTIONS}
                  onValueChange={setZoomLevel}
                  tabular
                />
                <SettingsRow>
                  <SettingsRowText>
                    <SettingsRowTitle>Tab style</SettingsRowTitle>
                    <SettingsRowDescription>Choose how workspace chrome and tabs are styled</SettingsRowDescription>
                  </SettingsRowText>
                  <SettingsRowControl>
                    <div className="flex items-center gap-3">
                      <TabStylePreviewButton
                        label="Compact"
                        variant="compact"
                        selected={tabStyle === "compact"}
                        onClick={() => setTabStyle("compact")}
                      />
                      <TabStylePreviewButton
                        label="Classic"
                        variant="classic"
                        selected={tabStyle === "classic"}
                        onClick={() => setTabStyle("classic")}
                      />
                    </div>
                  </SettingsRowControl>
                </SettingsRow>
              </SettingsGroup>

              <SettingsGroup>
                <SettingSelectRow
                  title="New chat position"
                  description="Choose where new threads are added in the sidebar."
                  value={newChatPosition}
                  options={CHAT_POSITION_OPTIONS}
                  onValueChange={setNewChatPosition}
                />
                <SettingSelectRow
                  title="Customize sidebar"
                  description="Choose which sections appear above your projects."
                  value={sidebarSections}
                  options={SIDEBAR_SECTION_OPTIONS}
                  onValueChange={setSidebarSections}
                />
                <SettingSelectRow
                  title="Recent chats in sidebar"
                  description="How many recent chats to show in the sidebar."
                  value={recentChatsLimit}
                  options={RECENT_CHATS_OPTIONS}
                  onValueChange={setRecentChatsLimit}
                  tabular
                />
              </SettingsGroup>

              <SettingsSubgroup label="Tabs">
                <SettingsGroup>
                  <SettingSelectRow
                    title="Preview switcher order"
                    description="Choose how preview cards are ordered when switching."
                    value={previewOrder}
                    options={PREVIEW_ORDER_OPTIONS}
                    onValueChange={setPreviewOrder}
                  />
                  <SettingSelectRow
                    title="Close inactive previews after"
                    description="Close idle preview panes without deleting their history."
                    value={inactivePreviewPolicy}
                    options={INACTIVE_PREVIEW_OPTIONS}
                    onValueChange={setInactivePreviewPolicy}
                    tabular
                  />
                  <SettingSwitchRow
                    title="Auto-expand page previews"
                    description="Automatically open page previews while an agent inspects routes."
                    checked={contextPreview}
                    onCheckedChange={setContextPreview}
                  />
                  <SettingSwitchRow
                    title="Show sidebar thread timestamps"
                    description="Display compact relative age badges next to session titles."
                    checked={showTimestamps}
                    onCheckedChange={setShowTimestamps}
                  />
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="Keyboard shortcuts">
                <SettingsGroup>
                  <SettingsRow size="sm">
                    <SettingsRowText>
                      <SettingsRowTitle>Toggle Sidebar</SettingsRowTitle>
                      <SettingsRowDescription>Show or hide the left sidebar.</SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Kbd size="lg">⌘B</Kbd>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow size="sm">
                    <SettingsRowText>
                      <SettingsRowTitle>Command Palette</SettingsRowTitle>
                      <SettingsRowDescription>Search chats, previews, and workspace actions.</SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Kbd size="lg">⌘K</Kbd>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow size="sm">
                    <SettingsRowText>
                      <SettingsRowTitle>Open Settings</SettingsRowTitle>
                      <SettingsRowDescription>Jump directly to workspace preferences.</SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Kbd size="lg">⌘,</Kbd>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow size="sm">
                    <SettingsRowText>
                      <SettingsRowTitle>Toggle Dock</SettingsRowTitle>
                      <SettingsRowDescription>Show or hide the terminal and file explorer dock.</SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Kbd size="lg">⌘J</Kbd>
                    </SettingsRowControl>
                  </SettingsRow>
                </SettingsGroup>
              </SettingsSubgroup>
            </div>
          ) : section === "usage" ? (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SettingsPageTitle title="Usage" />
                <SegmentedControl
                  size="sm"
                  value={usageRange}
                  onValueChange={(next) => setUsageRange(next as UsageRange)}
                  aria-label="Usage timeframe"
                >
                  <SegmentedControlItem value="7d">7d</SegmentedControlItem>
                  <SegmentedControlItem value="30d">30d</SegmentedControlItem>
                  <SegmentedControlItem value="90d">90d</SegmentedControlItem>
                </SegmentedControl>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <StatCard>
                  <StatCardHeader>
                    <StatCardLabel>Total tokens</StatCardLabel>
                    <StatCardDelta value={activeUsage.tokensDelta} />
                  </StatCardHeader>
                  <StatCardValue>{activeUsage.tokensValue}</StatCardValue>
                  <StatCardFooter>
                    <StatCardHint>{activeUsage.hint}</StatCardHint>
                    <StatCardSparkline
                      values={activeUsage.tokensSeries}
                      variant="area"
                      label={`Total tokens trending ${activeUsage.tokensValue}`}
                    />
                  </StatCardFooter>
                </StatCard>

                <StatCard>
                  <StatCardHeader>
                    <StatCardLabel>Agent runs</StatCardLabel>
                    <StatCardDelta value={activeUsage.runsDelta} />
                  </StatCardHeader>
                  <StatCardValue>{activeUsage.runsValue}</StatCardValue>
                  <StatCardFooter>
                    <StatCardHint>{activeUsage.hint}</StatCardHint>
                    <StatCardSparkline
                      values={activeUsage.runsSeries}
                      variant="area"
                      label={`Agent runs trending ${activeUsage.runsValue}`}
                    />
                  </StatCardFooter>
                </StatCard>

                <StatCard>
                  <StatCardHeader>
                    <StatCardLabel>Cache hit rate</StatCardLabel>
                    <StatCardDelta value={activeUsage.cacheDelta} />
                  </StatCardHeader>
                  <StatCardValue>{activeUsage.cacheValue}</StatCardValue>
                  <StatCardFooter>
                    <StatCardHint>{activeUsage.hint}</StatCardHint>
                    <StatCardSparkline
                      values={activeUsage.cacheSeries}
                      variant="area"
                      label={`Cache hit rate trending ${activeUsage.cacheValue}`}
                    />
                  </StatCardFooter>
                </StatCard>
              </div>

              <SettingsSubgroup label="Token activity">
                <div className="min-w-0 rounded-xl bg-card p-4 shadow-raised">
                  <TrendChart
                    series={USAGE_SERIES}
                    data={activeUsage.trend}
                    variant="area"
                    stacked
                    height={196}
                    label="Daily token usage"
                    formatValue={(v) => `${v}k tokens`}
                    formatAxis={(v) => `${v}k`}
                  />
                </div>
              </SettingsSubgroup>

              <SettingsSubgroup label="Quotas">
                <SettingsGroup>
                  <SettingsRow>
                    <UsageMeter
                      label="Monthly token budget"
                      value={412400}
                      max={1000000}
                      unit="tokens"
                      description="Resets automatically on the first day of each billing cycle."
                    />
                  </SettingsRow>
                  <SettingsRow>
                    <UsageMeter
                      label="Parallel subagent runs"
                      value={186}
                      max={250}
                      unit="runs"
                      description="Concurrent browser and tool inspection tasks across active projects."
                    />
                  </SettingsRow>
                  <SettingsRow>
                    <UsageMeter
                      label="Connected workspace hosts"
                      value={hosts.length}
                      max={5}
                      unit="hosts"
                      description="Local and remote execution nodes linked to this workspace."
                    />
                  </SettingsRow>
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="Breakdown">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0 rounded-xl bg-card p-4 shadow-raised">
                    <BarList
                      labels={["By model", "Tokens"]}
                      color={1}
                      formatValue={(v) => `${v}k`}
                      items={activeUsage.byModel.map((item) => ({
                        key: item.id,
                        name: item.name,
                        value: item.value,
                        icon: <ProviderIcon provider={item.provider} className="size-4 shrink-0" />,
                      }))}
                    />
                  </div>
                  <div className="min-w-0 rounded-xl bg-card p-4 shadow-raised">
                    <BarList
                      labels={["By project", "Runs"]}
                      color={2}
                      formatValue={(v) => `${v} runs`}
                      items={activeUsage.byProject.map((item) => ({
                        key: item.id,
                        name: item.name,
                        value: item.value,
                        icon: <FolderIcon />,
                      }))}
                    />
                  </div>
                </div>
              </SettingsSubgroup>
            </div>
          ) : section === "agents" ? (
            <div className="flex flex-col gap-6">
              <SettingsPageTitle title="Agents" />

              <SettingsSubgroup label="Chat">
                <div className="flex flex-col gap-4">
                  <SettingsGroup>
                    <SettingSelectRow
                      title="Task notifications"
                      description="Notify you when agent tasks finish while unfocused."
                      value={taskNotifications}
                      options={TASK_NOTIFICATION_OPTIONS}
                      onValueChange={setTaskNotifications}
                    />
                    <SettingSwitchRow
                      title="Completion sound"
                      description="Play a sound when agents finish or need attention."
                      checked={completionSound}
                      onCheckedChange={setCompletionSound}
                      extra={
                        <div className="mt-2 flex items-center gap-2">
                          <Button variant="outline" size="xs" onClick={handlePreviewSound}>
                            <Volume2Icon data-icon="inline-start" />
                            <span>{soundPreviewed ? "Played" : "Preview"}</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={() => setSoundToneIndex((prev) => (prev + 1) % SOUND_TONES.length)}
                          >
                            <span>{SOUND_TONES[soundToneIndex]}</span>
                          </Button>
                        </div>
                      }
                    />
                  </SettingsGroup>

                  <SettingsGroup>
                    <SettingSelectRow
                      title="Access permission"
                      description="Read and write permission for agents."
                      value={accessMode}
                      options={accessOptions}
                      onValueChange={(next) => onAccessModeChange(next as AccessMode)}
                      leadingIcon={<ShieldIcon className="text-muted-foreground" />}
                    />
                    <SettingSelectRow
                      title="Follow-up behavior"
                      description="Queue follow-ups while an agent runs or steer the current run."
                      value={followUpBehavior}
                      options={FOLLOWUP_OPTIONS}
                      onValueChange={setFollowUpBehavior}
                    />
                    <SettingSelectRow
                      title="Chat on project switch"
                      description="When switching projects, start a new chat or keep the current chat."
                      value={projectSwitchChat}
                      options={PROJECT_SWITCH_OPTIONS}
                      onValueChange={setProjectSwitchChat}
                    />
                    <SettingSelectRow
                      title="Clean up agent previews"
                      description="Automatically close preview panes used for completed tasks."
                      value={cleanupPreviews}
                      options={CLEANUP_PREVIEW_OPTIONS}
                      onValueChange={setCleanupPreviews}
                      tabular
                    />
                  </SettingsGroup>
                </div>
              </SettingsSubgroup>

              <SettingsSubgroup label="Computer Use">
                <SettingsGroup>
                  <SettingSwitchRow
                    title="Computer Use"
                    description="Let tasks read and control preview panes inside this workspace."
                    checked={computerUse}
                    onCheckedChange={setComputerUse}
                  />
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="Sandbox">
                <SettingsGroup>
                  <SettingSwitchRow
                    title="Enable sandbox"
                    description="Run commands in an isolated sandbox limited to the folders you allow."
                    checked={enableSandbox}
                    onCheckedChange={setEnableSandbox}
                  />
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="File permissions">
                <SettingsGroup>
                  <SettingsRow>
                    <SettingsRowText>
                      <SettingsRowTitle>Can view</SettingsRowTitle>
                      <SettingsRowDescription>
                        The project can view files in these folders unless edit access is also granted.
                      </SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Button variant="outline" size="xs" onClick={handleAddAllowedFolder}>
                        <FolderIcon data-icon="inline-start" />
                        <span>Add</span>
                      </Button>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow size="sm">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <span className="text-ui font-medium text-muted-foreground">Project root</span>
                      <span className="truncate font-mono text-ui-xs text-muted-foreground/80">~/dev/paneui-web</span>
                    </div>
                    <SettingsRowControl>
                      <Badge variant="chip" size="sm">
                        Default
                      </Badge>
                    </SettingsRowControl>
                  </SettingsRow>
                  {extraFolders.map((folder) => (
                    <SettingsRow key={folder} size="sm">
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <span className="text-ui font-medium text-muted-foreground">Allowed folder</span>
                        <span className="truncate font-mono text-ui-xs text-muted-foreground/80">{folder}</span>
                      </div>
                      <SettingsRowControl>
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => setExtraFolders((prev) => prev.filter((item) => item !== folder))}
                        >
                          Remove
                        </Button>
                      </SettingsRowControl>
                    </SettingsRow>
                  ))}
                </SettingsGroup>
              </SettingsSubgroup>

              <SettingsSubgroup label="Pinned bots">
                <SettingsGroup>
                  {bots.map((bot) => (
                    <SettingsRow key={bot.id}>
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <GeneratedAvatar seed={bot.avatarSeed} variant="ghost" size="sm" />
                        <SettingsRowText>
                          <SettingsRowTitle>{bot.name}</SettingsRowTitle>
                          <SettingsRowDescription>{bot.role}</SettingsRowDescription>
                        </SettingsRowText>
                      </div>
                      <SettingsRowControl>
                        <Switch
                          size="sm"
                          checked={bot.pinned}
                          onCheckedChange={() => onTogglePinBot(bot.id)}
                          aria-label={`Pin ${bot.name}`}
                        />
                      </SettingsRowControl>
                    </SettingsRow>
                  ))}
                </SettingsGroup>
              </SettingsSubgroup>
            </div>
          ) : section === "projects" ? (
            <SettingsSection>
              <SettingsPageTitle title="Projects" />
              <SettingsSubgroup label="Connected repositories">
                <SettingsGroup>
                  {projects.map((project) => (
                    <SettingsRow key={project.id}>
                      <SettingsRowText>
                        <SettingsRowTitle>{project.name}</SettingsRowTitle>
                        <SettingsRowDescription>Indexed workspace folder</SettingsRowDescription>
                      </SettingsRowText>
                      <SettingsRowControl>
                        <span className="font-mono text-ui-xs text-muted-foreground">{project.path}</span>
                      </SettingsRowControl>
                    </SettingsRow>
                  ))}
                </SettingsGroup>
              </SettingsSubgroup>
              <div>
                <Button variant="secondary" size="sm" onClick={onAddProject}>
                  <PlusIcon data-icon="inline-start" />
                  <span>Add project folder</span>
                </Button>
              </div>
            </SettingsSection>
          ) : section === "models" ? (
            <div className="flex flex-col gap-6">
              <SettingsPageTitle title="Models" />

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2 px-1 text-ui-xs font-medium text-muted-foreground">
                  <h3>Configured</h3>
                  <span data-slot="configured-providers-count" className="tabular-nums text-muted-foreground/80">
                    {configuredProviders.length}
                  </span>
                </div>
                {configuredProviders.length === 0 ? (
                  <div className="rounded-xl bg-card px-4 py-3 text-ui-sm text-pretty text-muted-foreground shadow-raised">
                    No providers configured yet. Select one below to connect an API key or local server.
                  </div>
                ) : (
                  <div data-slot="configured-providers" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {configuredProviders.map((provider) => (
                      <ModelProviderCard
                        key={provider.id}
                        provider={provider}
                        onConfigure={openProviderDialog}
                        onRemove={handleRemoveProvider}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2 px-1 text-ui-xs font-medium text-muted-foreground">
                  <h3>Available</h3>
                  <span data-slot="available-providers-count" className="tabular-nums text-muted-foreground/80">
                    {availableProviders.length}
                  </span>
                </div>
                <div data-slot="available-providers" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {availableProviders.map((provider) => (
                    <ModelProviderCard
                      key={provider.id}
                      provider={provider}
                      onConfigure={openProviderDialog}
                      onRemove={handleRemoveProvider}
                    />
                  ))}
                </div>
              </div>

              <SettingsSubgroup label="Defaults">
                <SettingsGroup>
                  <SettingSelectRow
                    title="Default model"
                    description="Model used for new chats and subagent runs"
                    value={model}
                    options={modelOptions}
                    onValueChange={onModelChange}
                  />
                  <SettingSelectRow
                    title="Reasoning effort"
                    description="Depth of reasoning before producing edits"
                    value={effort}
                    options={EFFORT_LEVELS}
                    onValueChange={onEffortChange}
                  />
                </SettingsGroup>
              </SettingsSubgroup>
            </div>
          ) : section === "passwords" ? (
            <SettingsSection>
              <SettingsPageTitle title="Passwords" />
              <SettingsSubgroup label="Keychain credentials">
                <SettingsGroup>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <KeyIcon className="size-5 shrink-0 text-primary-text" />
                      <SettingsRowText>
                        <SettingsRowTitle>Workspace Staging Passkey</SettingsRowTitle>
                        <SettingsRowDescription>Used for authenticated staging preview routes.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Badge variant="chip" size="sm">
                        Active
                      </Badge>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-card shadow-raised">
                        <BrandIcon icon={{ light: GitHubLight, dark: GitHubDark }} size={18} title="GitHub" />
                      </span>
                      <SettingsRowText>
                        <SettingsRowTitle>GitHub SSH Agent</SettingsRowTitle>
                        <SettingsRowDescription>Signed commits and repository pull/push authentication.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Badge variant="chip" size="sm">
                        Verified
                      </Badge>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <LockIcon className="size-5 shrink-0 text-muted-foreground" />
                      <SettingsRowText>
                        <SettingsRowTitle>Registry Publish Token</SettingsRowTitle>
                        <SettingsRowDescription>Scoped automation token guarded behind manual approval.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Badge variant="chip" size="sm">
                        Locked
                      </Badge>
                    </SettingsRowControl>
                  </SettingsRow>
                </SettingsGroup>
              </SettingsSubgroup>
              <SettingsGroup>
                <SettingSwitchRow
                  title="Require passkey before auto edits"
                  description="Prompt for biometric verification before switching into Auto mode."
                  checked={requirePasskeyAuto}
                  onCheckedChange={setRequirePasskeyAuto}
                />
              </SettingsGroup>
            </SettingsSection>
          ) : section === "channels" ? (
            <SettingsSection>
              <SettingsPageTitle title="Channels" />
              <SettingsSubgroup label="Connected targets">
                <SettingsGroup>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-card shadow-raised">
                        <BrandIcon icon={Slack} size={18} title="Slack" />
                      </span>
                      <SettingsRowText>
                        <SettingsRowTitle>Slack #design-systems</SettingsRowTitle>
                        <SettingsRowDescription>Post contrast summaries and completed release checks.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Switch
                        checked={channelStates.slack}
                        onCheckedChange={(checked) => setChannelStates((prev) => ({ ...prev, slack: checked }))}
                        aria-label="Slack #design-systems"
                      />
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-card shadow-raised">
                        <BrandIcon icon={{ light: GitHubLight, dark: GitHubDark }} size={18} title="GitHub" />
                      </span>
                      <SettingsRowText>
                        <SettingsRowTitle>GitHub Pull Requests</SettingsRowTitle>
                        <SettingsRowDescription>Summarize UI diffs directly on open pull requests.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Switch
                        checked={channelStates.github}
                        onCheckedChange={(checked) => setChannelStates((prev) => ({ ...prev, github: checked }))}
                        aria-label="GitHub Pull Requests"
                      />
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingsRow>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <Columns2Icon className="size-5 shrink-0 text-muted-foreground" />
                      <SettingsRowText>
                        <SettingsRowTitle>Desktop banner alerts</SettingsRowTitle>
                        <SettingsRowDescription>Notify when long-running verification tasks complete.</SettingsRowDescription>
                      </SettingsRowText>
                    </div>
                    <SettingsRowControl>
                      <Switch
                        checked={channelStates.desktop}
                        onCheckedChange={(checked) => setChannelStates((prev) => ({ ...prev, desktop: checked }))}
                        aria-label="Desktop banner alerts"
                      />
                    </SettingsRowControl>
                  </SettingsRow>
                </SettingsGroup>
              </SettingsSubgroup>
            </SettingsSection>
          ) : section === "mini-popup" ? (
            <SettingsSection>
              <SettingsPageTitle title="Mini popup" />
              <SettingsSubgroup label="Quick capture window">
                <SettingsGroup>
                  <SettingSwitchRow
                    title="Enable floating quick prompt"
                    description="Open a compact composer window anywhere on screen."
                    checked={miniPopupEnabled}
                    onCheckedChange={setMiniPopupEnabled}
                  />
                  <SettingsRow>
                    <SettingsRowText>
                      <SettingsRowTitle>Global capture shortcut</SettingsRowTitle>
                      <SettingsRowDescription>Summon or dismiss the mini popup without switching windows.</SettingsRowDescription>
                    </SettingsRowText>
                    <SettingsRowControl>
                      <Kbd size="lg">⌥ Space</Kbd>
                    </SettingsRowControl>
                  </SettingsRow>
                  <SettingSwitchRow
                    title="Keep pinned above fullscreen apps"
                    description="Float the prompt window on top of active workspaces."
                    checked={keepAboveFullscreen}
                    onCheckedChange={setKeepAboveFullscreen}
                  />
                </SettingsGroup>
              </SettingsSubgroup>
            </SettingsSection>
          ) : (
            <SettingsSection>
              <SettingsPageTitle title="Archived chats" />
              <SettingsSubgroup label="Previous threads">
                <SettingsGroup>
                  {archivedChats.length === 0 ? (
                    <SettingsRow>
                      <SettingsRowText>
                        <SettingsRowTitle>Archive is empty</SettingsRowTitle>
                        <SettingsRowDescription>
                          Restored <span className="tabular-nums">{restoredCount}</span> archived conversations back to workspace history.
                        </SettingsRowDescription>
                      </SettingsRowText>
                    </SettingsRow>
                  ) : (
                    archivedChats.map((item) => (
                      <SettingsRow key={item.id}>
                        <SettingsRowText>
                          <SettingsRowTitle>{item.title}</SettingsRowTitle>
                          <SettingsRowDescription>
                            <span>{item.project}</span>
                            <span> · </span>
                            <span className="tabular-nums">{item.age}</span>
                          </SettingsRowDescription>
                        </SettingsRowText>
                        <SettingsRowControl>
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={() => {
                              setArchivedChats((prev) => prev.filter((chat) => chat.id !== item.id))
                              setRestoredCount((c) => c + 1)
                            }}
                          >
                            Restore
                          </Button>
                        </SettingsRowControl>
                      </SettingsRow>
                    ))
                  )}
                </SettingsGroup>
              </SettingsSubgroup>
            </SettingsSection>
          )}
        </div>
      </ScrollArea>

      <Dialog open={editingProvider !== null} onOpenChange={(open) => !open && setEditingProviderId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingProvider ? `Configure ${editingProvider.name}` : "Configure provider"}</DialogTitle>
            <DialogDescription>
              {editingProvider
                ? `Connect ${editingProvider.subtitle} to use its models in this workspace.`
                : "Enter provider connection credentials."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveProvider} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="provider-api-key" className="text-ui-xs font-medium text-foreground">
                {editingProvider?.localOnly ? "API Key (optional)" : "API Key"}
              </label>
              <Input
                id="provider-api-key"
                type="password"
                size="sm"
                value={draftApiKey}
                onChange={(e) => setDraftApiKey(e.target.value)}
                placeholder={editingProvider?.localOnly ? "Optional for local runtime" : "sk-..."}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="provider-endpoint" className="text-ui-xs font-medium text-foreground">
                Base URL
              </label>
              <Input
                id="provider-endpoint"
                size="sm"
                value={draftEndpoint}
                onChange={(e) => setDraftEndpoint(e.target.value)}
                placeholder="https://api.example.com/v1"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="provider-model" className="text-ui-xs font-medium text-foreground">
                Default model
              </label>
              <Input
                id="provider-model"
                size="sm"
                value={draftModel}
                onChange={(e) => setDraftModel(e.target.value)}
                placeholder="model-id"
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" size="sm" onClick={() => setEditingProviderId(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="default" size="sm">
                Save provider
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
