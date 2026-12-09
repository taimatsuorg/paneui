import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Writes and sends prompts to an agent.",
    zh: "编写并发送给助手的提示。",
  },
  usage: {
    imports: 'import { PromptBar } from "@/components/prompt-bar/prompt-bar"',
    code: '<PromptBar variant="compact" placeholder="Ask Beacon..." onSubmit={send} />',
  },
  examples: [],
  notes: [
    {
      title: "Compact floating variant",
      body: {
        en: "Pass `variant=\"compact\"` for a single-line floating bar without attachment or voice buttons.",
        zh: "传入 `variant=\"compact\"` 可在单行悬浮栏中仅保留输入与发送按钮。",
      },
    },
  ],
  api: [
    {
      name: "PromptBar",
      extends: "form",
      props: [
        { name: "variant", type: `"default" | "compact"`, default: `"default"`, description: { en: "Full multi-line composer or single-row floating bar.", zh: "完整多行输入框或紧凑单行悬浮输入框。" } },
        { name: "placeholder", type: "string", description: { en: "Placeholder text for the prompt input.", zh: "输入框占位文本。" } },
        { name: "busy", type: "boolean", default: "false", description: { en: "Replaces the send button with stop while streaming.", zh: "运行中将发送按钮切换为停止。" } },
        { name: "onSubmit", type: "(value: string) => void", description: { en: "Called with trimmed prompt text.", zh: "提交去空白后的提示文本。" } },
        { name: "onStop", type: "() => void", description: { en: "Called when stop is clicked.", zh: "点击停止按钮时调用。" } },
      ],
    },
  ],
} satisfies ComponentDoc
