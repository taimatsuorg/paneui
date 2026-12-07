import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Personal AI agent with continuous chat, side chats, live activity, goals, ideas and approval controls.",
    zh: "带持续对话、分支会话、后台任务动态、目标追踪、主动建议与权限审批的个人 AI 助手。",
  },
  usage: {
    imports: `// One command, into a new app:
// pnpm dlx shadcn@latest init -d -n my-muse https://paneui.dev/r/muse-bot.json
// or into an existing one (replaces app/page.tsx):
// pnpm dlx shadcn@latest add https://paneui.dev/r/muse-bot.json
import { MuseBotApp } from "@/components/muse-bot/muse-bot"`,
    code: `// app/page.tsx (installed for you)
export default function MuseBotPage() {
  return <MuseBotApp />
}`,
  },
  composition: `MuseBotApp
├── AppShell (page · inset)
│   ├── AppShellSidebar          Muse status, Chat / Activity / Goals / Feed / Ideas / Library
│   │   └── Side chats           separate topic threads with shared memory
│   └── AppShellMain
│       ├── Header               live Secure VM status pill, guardrails & theme toggle
│       ├── Chat stage           bubble transcript, proactive catches, inline approvals & artifacts
│       ├── Activity & VM        pause/resume VM, pending approval cards, filterable audit trail
│       ├── Goals / Feed / Ideas interactive checklists, custom feed prompt, one-click idea launch
│       └── ArtifactInspector    side preview for itineraries, trackers and digests
└── parts/data.ts                seed threads, approvals, artifacts, goals, feed and guardrails`,
  examples: [],
  api: [],
  notes: [
    {
      title: "Data & state",
      body: {
        en: "All seed threads, approvals, artifacts, goals, feed posts, and guardrails live in `parts/data.ts`. Swap the local `useState` hooks in `muse-bot.tsx` for your backend or realtime stream.",
        zh: "所有种子会话、审批卡片、产物、目标、信息流与权限策略都在 `parts/data.ts` 中。将 `muse-bot.tsx` 中的本地 `useState` 替换为你的后端或实时流即可接入真实智能体。",
      },
    },
    {
      title: "Human-in-the-loop approvals",
      body: {
        en: "Approving or declining an inline card in Chat updates the Activity view, appends an audit entry, and posts a confirmation bubble back into the main thread.",
        zh: "在聊天或动态页中批准或拒绝审批卡片，会同步更新动态列表、写入审计记录，并在主会话中回发确认消息。",
      },
    },
  ],
} satisfies ComponentDoc
