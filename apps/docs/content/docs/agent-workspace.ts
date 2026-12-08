import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Chat workspace across hosts, project folders, sub-chats, previews and terminal.",
    zh: "跨主机在项目会话、子对话、悬浮预览与终端间协作的对话工作区。",
  },
  description: {
    en: "Full-screen chat shell combining a single left sidebar (host switcher, new chat action, expandable project folders with sub-chats and standalone chats), a quiet timeline with parallel subagent trees, floating preview cards on the right and an optional resizable Terminal, Files and Browser dock.",
    zh: "全屏对话工作台，左侧栏整合主机切换、新建对话入口、支持折叠与子会话的项目目录树及独立对话，中间配有带并行子任务树的安静时间线，右侧提供悬浮预览卡片栈及按需展开的终端、文件与浏览器停靠栏。",
  },
  usage: {
    imports: 'import { AgentWorkspace } from "@/components/agent-workspace/agent-workspace"',
    code: "<AgentWorkspace />",
  },
  composition: `AgentWorkspace
├── WorkspaceSidebar
│   ├── Brand Header + New Chat + Collapse
│   ├── Projects (hover actions, open/closed folders, sessions + sub-chats)
│   ├── Chats (standalone conversations outside projects)
│   └── Footer (Host switcher, Help & Support, Settings)
├── ChatStage
│   ├── Top Bar (Project Breadcrumb, Right Sidebar Toggle)
│   ├── MessageScroller + TimelineView
│   │   ├── Page Snapshot Card
│   │   ├── Steps + SubagentGroup Tree
│   │   ├── EditedFilesCard + FileDiff Dialog
│   │   └── Assistant Reply + Actions
│   ├── FloatingPreviews (top-right stack, expandable)
│   └── AgentComposer (mentions, slash commands, runtime, mode, model, effort)
└── WorkspaceDock (optional resizable right panel: Terminal, Files, Browser)`,
  examples: [],
  notes: [
    {
      title: "Pure frontend state and tools",
      body: {
        en: "Runs entirely on client state with host profiles, expandable project trees with nested sub-chats, standalone chats outside projects, interactive terminal commands (`help`, `git status`, `pnpm test`, `ls`) and file diffs.",
        zh: "完全基于客户端状态运行，内置主机切换、带子会话的项目目录树、脱离项目的独立对话，以及可交互终端（`help`、`git status`、`pnpm test`、`ls`）与差异审阅。",
      },
    },
    {
      title: "Floating previews and tool dock",
      body: {
        en: "Floating web preview cards stay docked over the right edge of the stage when width allows. Opening Terminal or Files temporarily hides the overlay stack and replaces it with a resizable right panel so content never collides.",
        zh: "宽屏下预览标签页默认以悬浮卡片栈停靠在舞台右侧；打开终端或文件面板时会自动暂隐悬浮栈并切换为可调宽右侧停靠栏，关闭停靠栏后自动恢复。",
      },
    },
  ],
  api: [
    {
      name: "AgentWorkspace",
      description: {
        en: "Top-level chat shell managing host selection, project folders, sub-chats, standalone chats, floating previews, command palette and resizable developer dock.",
        zh: "顶层对话工作区组件，管理主机选择、项目文件夹、子会话、独立对话、悬浮预览、命令面板与可调宽开发停靠栏。",
      },
      props: [],
    },
  ],
} satisfies ComponentDoc
