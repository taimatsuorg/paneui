import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Shows how much of the model's context window is used, with a token and cost breakdown.",
    zh: "显示模型上下文窗口的使用比例，以及 token 与费用明细。",
  },
  baseUi: {
    name: "Popover",
    href: "https://base-ui.com/react/components/popover",
  },
  usage: {
    imports: `import {\n  AgentContext,\n  AgentContextBody,\n  AgentContextContent,\n  AgentContextFooter,\n  AgentContextHeader,\n  AgentContextTrigger,\n} from "@/components/ui/agent-context"`,
    code: `<AgentContext\n  usedTokens={84600}\n  maxTokens={200000}\n  usage={{ inputTokens: 52400, outputTokens: 14200, cachedInputTokens: 11200 }}\n  cost={{ input: 0.157, output: 0.213, cached: 0.003 }}\n>\n  <AgentContextTrigger />\n  <AgentContextContent>\n    <AgentContextHeader />\n    <AgentContextBody />\n    <AgentContextFooter />\n  </AgentContextContent>\n</AgentContext>`,
  },
  composition:
    "AgentContext\n├── AgentContextTrigger\n│   └── AgentContextRing\n└── AgentContextContent\n    ├── AgentContextHeader\n    ├── AgentContextBody\n    │   └── AgentContextRow\n    └── AgentContextFooter",
  examples: [
    {
      id: "thresholds",
      title: { en: "Thresholds & Compact Trigger", zh: "阈值状态与紧凑触发器" },
      description: {
        en: "Semantic tone shifts at `warnAt` (75%) and `dangerAt` (90%), alongside an icon-only ring trigger.",
        zh: "在 `warnAt`（75%）与 `dangerAt`（90%）时自动切换语义色，同时展示仅显示环形图标的触发器。",
      },
    },
    {
      id: "custom-rows",
      title: { en: "Custom Breakdown & Action Footer", zh: "自定义明细行与操作页脚" },
      description: {
        en: "Compose custom `AgentContextRow` items with chart-series indicators and an interactive footer action.",
        zh: "组合自定义的 `AgentContextRow`、图表色点和可交互的页脚操作按钮。",
      },
    },
  ],
  notes: [
    {
      title: "Interaction",
      body: {
        en: "Built on `Popover` with `openOnHover` enabled by default so desktop users can glance on hover while touch and keyboard users can click or press Enter to inspect details and trigger footer actions.",
        zh: "基于 `Popover` 并默认开启 `openOnHover`，桌面用户悬停即可快速预览，触屏和键盘用户也可点击或按回车展开详情并操作页脚按钮。",
      },
    },
    {
      title: "Accessibility",
      body: {
        en: "The ring SVG is `aria-hidden` while `AgentContextTrigger` provides a descriptive `aria-label` summarizing percentage, used tokens, and max capacity. Ring and bar animations honor `prefers-reduced-motion`.",
        zh: "环形 SVG 标记为 `aria-hidden`，由 `AgentContextTrigger` 提供包含占比、已用与上限 token 数的 `aria-label`。环形与进度条动画遵循 `prefers-reduced-motion`。",
      },
    },
  ],
  api: [
    {
      name: "AgentContext",
      description: {
        en: "Root context provider and popover state controller.",
        zh: "根上下文提供者与弹窗状态控制器。",
      },
      extends: "Popover.Root",
      extendsHref: "https://base-ui.com/react/components/popover#root",
      props: [
        {
          name: "usedTokens",
          type: "number",
          required: true,
          description: { en: "Tokens currently occupying the context window.", zh: "当前已占用的上下文 token 数。" },
        },
        {
          name: "maxTokens",
          type: "number",
          required: true,
          description: { en: "Maximum context window size in tokens.", zh: "模型上下文窗口的最大 token 上限。" },
        },
        {
          name: "usage",
          type: "AgentContextUsage",
          description: {
            en: "Optional token breakdown (`inputTokens`, `outputTokens`, `reasoningTokens`, `cachedInputTokens`).",
            zh: "可选的 token 明细（`inputTokens`、`outputTokens`、`reasoningTokens`、`cachedInputTokens`）。",
          },
        },
        {
          name: "cost",
          type: "AgentContextCost",
          description: {
            en: "Optional cost breakdown (`input`, `output`, `reasoning`, `cached`, `total`).",
            zh: "可选的费用明细（`input`、`output`、`reasoning`、`cached`、`total`）。",
          },
        },
        {
          name: "currency",
          type: "string",
          default: `"USD"`,
          description: { en: "ISO 4217 currency code for formatted costs.", zh: "费用格式化使用的 ISO 4217 货币代码。" },
        },
        {
          name: "locale",
          type: "string",
          description: {
            en: "Locale override for compact numbers and currency. Defaults to `LocaleProvider`.",
            zh: "覆盖紧凑数字与货币的区域设置，默认跟随 `LocaleProvider`。",
          },
        },
        {
          name: "warnAt",
          type: "number",
          default: "0.75",
          description: { en: "Utilization share (`0–1`) where the tone switches to `warning`.", zh: "切换为 `warning` 语义色的占比阈值（`0–1`）。" },
        },
        {
          name: "dangerAt",
          type: "number",
          default: "0.9",
          description: { en: "Utilization share (`0–1`) where the tone switches to `destructive`.", zh: "切换为 `destructive` 语义色的占比阈值（`0–1`）。" },
        },
      ],
    },
    {
      name: "AgentContextTrigger",
      description: {
        en: "Button trigger displaying the circular ring and optional percentage.",
        zh: "展示环形进度与可选百分比的按钮触发器。",
      },
      extends: "Popover.Trigger",
      extendsHref: "https://base-ui.com/react/components/popover#trigger",
      props: [
        {
          name: "variant",
          type: `"ghost" | "outline" | "secondary"`,
          default: `"ghost"`,
          description: { en: "Button visual variant.", zh: "按钮外观变体。" },
        },
        {
          name: "size",
          type: `"xs" | "sm" | "default"`,
          default: `"sm"`,
          description: { en: "Control density size.", zh: "控件尺寸密度。" },
        },
        {
          name: "showPercent",
          type: "boolean",
          default: "true",
          description: { en: "When `false`, renders a compact square icon-only ring trigger.", zh: "设为 `false` 时渲染紧凑的纯环形图标按钮。" },
        },
        {
          name: "openOnHover",
          type: "boolean",
          default: "true",
          description: { en: "Open the breakdown popover on pointer hover in addition to click.", zh: "除点击外，是否在指针悬停时自动打开明细弹窗。" },
        },
        {
          name: "delay",
          type: "number",
          default: "150",
          description: { en: "Hover open delay in milliseconds.", zh: "悬停打开延迟（毫秒）。" },
        },
        {
          name: "closeDelay",
          type: "number",
          default: "120",
          description: { en: "Hover close delay in milliseconds.", zh: "悬停关闭延迟（毫秒）。" },
        },
      ],
      dataAttributes: [
        { name: "data-tone", description: { en: "Current threshold tone (`default`, `warning`, or `destructive`).", zh: "当前阈值状态（`default`、`warning` 或 `destructive`）。" } },
      ],
    },
    {
      name: "AgentContextRing",
      description: {
        en: "Circular SVG utilization ring. Reads from `AgentContext` or accepts a standalone `share`.",
        zh: "圆形 SVG 占比环，可自动读取 `AgentContext` 或单独传入 `share`。",
      },
      extends: "svg",
      props: [
        {
          name: "share",
          type: "number",
          description: { en: "Manual utilization ratio (`0–1`) for standalone rendering.", zh: "独立渲染时手动指定的占比（`0–1`）。" },
        },
        {
          name: "tone",
          type: `"default" | "warning" | "destructive"`,
          description: { en: "Optional tone override.", zh: "可选的状态色调覆盖。" },
        },
      ],
    },
    {
      name: "AgentContextContent",
      description: {
        en: "Popover surface hosting the header, breakdown body, and footer.",
        zh: "承载页眉、明细主体与页脚的弹窗容器。",
      },
      extends: "PopoverContent",
      props: [
        { name: "side", type: `"top" | "right" | "bottom" | "left"`, default: `"bottom"`, description: { en: "Preferred side relative to the trigger.", zh: "相对于触发器的弹出方向。" } },
        { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: { en: "Alignment along the side axis.", zh: "沿弹出侧边轴的对齐方式。" } },
        { name: "sideOffset", type: "number", default: "8", description: { en: "Distance in pixels from the trigger.", zh: "与触发器的像素间距。" } },
      ],
    },
    {
      name: "AgentContextHeader",
      description: {
        en: "Summary header with percentage, compact `used / max` count, and progress bar.",
        zh: "包含百分比、紧凑 `已用 / 上限` 计数与进度条的页眉。",
      },
      extends: "div",
      props: [
        { name: "label", type: "ReactNode", default: `"Context"`, description: { en: "Heading label on the leading edge.", zh: "起始位置的标题文本。" } },
        { name: "showProgress", type: "boolean", default: "true", description: { en: "Render the horizontal `Progress` bar.", zh: "是否显示横向 `Progress` 进度条。" } },
        { name: "progressLabel", type: "string", default: `"Context window usage"`, description: { en: "Accessible label forwarded to `Progress`.", zh: "传递给 `Progress` 的无障碍标签。" } },
      ],
    },
    {
      name: "AgentContextBody",
      description: {
        en: "Breakdown list. Auto-renders `Input`, `Output`, `Reasoning`, and `Cached` rows from `usage` when empty.",
        zh: "明细列表。未传入子节点时，根据 `usage` 自动渲染输入、输出、推理与缓存行。",
      },
      extends: "div",
      props: [
        {
          name: "labels",
          type: "AgentContextBodyLabels",
          description: { en: "Override automatic row labels (`input`, `output`, `reasoning`, `cached`).", zh: "覆盖自动明细行的标签文案（`input`、`output`、`reasoning`、`cached`）。" },
        },
      ],
    },
    {
      name: "AgentContextRow",
      description: {
        en: "Single breakdown row with a label, tabular token count, and optional cost.",
        zh: "包含标签、等宽数字 token 计数和可选费用的单条明细行。",
      },
      extends: "div",
      props: [
        { name: "label", type: "ReactNode", required: true, description: { en: "Row metric name.", zh: "指标名称。" } },
        { name: "tokens", type: "number", description: { en: "Numeric token count formatted with `formatTokenCount`.", zh: "使用 `formatTokenCount` 格式化的 token 数量。" } },
        { name: "value", type: "ReactNode", description: { en: "Explicit formatted value replacing `tokens`.", zh: "替代 `tokens` 的自定义格式化值。" } },
        { name: "cost", type: "number | ReactNode", description: { en: "Optional cost formatted as currency when numeric.", zh: "可选费用，传入数字时按货币格式化。" } },
        { name: "indicator", type: "ReactNode", description: { en: "Optional leading dot or icon.", zh: "可选的前置色点或图标。" } },
      ],
    },
    {
      name: "AgentContextFooter",
      description: {
        en: "Footer band showing total estimated cost by default, or custom actions.",
        zh: "默认显示总预估费用，也可放入自定义操作按钮。",
      },
      extends: "div",
      props: [
        { name: "label", type: "ReactNode", default: `"Estimated cost"`, description: { en: "Leading label for the automatic cost summary.", zh: "自动费用汇总的前置标签。" } },
      ],
    },
    {
      name: "useAgentContext",
      description: {
        en: "Hook returning `{ usedTokens, maxTokens, share, tone, usage, cost, currency, locale }` inside `<AgentContext>`.",
        zh: "在 `<AgentContext>` 内部读取 `{ usedTokens, maxTokens, share, tone, usage, cost, currency, locale }` 的 Hook。",
      },
      props: [],
    },
  ],
} satisfies ComponentDoc
