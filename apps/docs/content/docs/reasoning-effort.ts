import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: { en: "Sets how much a model reasons before it answers.", zh: "设置模型回答前的思考强度。" },
  usage: {
    imports: `import { ReasoningEffort } from "@/components/ui/reasoning-effort"`,
    code: `const [effort, setEffort] = React.useState("medium")

<ReasoningEffort value={effort} onValueChange={setEffort} />`,
  },
  examples: [
    {
      id: "levels",
      title: { en: "Custom Levels", zh: "自定义等级" },
    },
    {
      id: "small",
      title: { en: "Small", zh: "小尺寸" },
      description: { en: "Use in composers, menus and toolbars.", zh: "适用于输入框、菜单和工具栏。" },
    },
  ],
  notes: [
    {
      title: "Interaction",
      body: { en: "Neon-style elastic slider: the track shows the label on the left and the short level on the right, hash marks between levels, a spring fill and pixel sparkles in the fill. Drag, click or use the keyboard; the fill stretches past the ends and snaps onto each level.", zh: "Neon 风格的弹性滑杆：轨道左侧显示标签，右侧显示简短等级，等级之间带刻度，填充带弹簧动画与像素微光。拖动、点击或使用键盘；填充越过两端时会弹性拉伸，并吸附到每个等级。" },
    },
    {
      title: "Keyboard and accessibility",
      body: { en: "The track is a `slider`: ← / ↓ and → / ↑ step one level, Home and End jump to the ends. `aria-valuetext` reads the current level label.", zh: "轨道使用 `slider` 角色：← / ↓ 与 → / ↑ 每次移动一级，Home 和 End 跳到两端。`aria-valuetext` 读出当前等级标签。" },
    },
    {
      title: "Model Picker",
      body: { en: "[Model Picker](/docs/model-picker)'s `ThinkingModelPicker` reuses this slider in its popup footer.", zh: "[Model Picker](/docs/model-picker) 的 `ThinkingModelPicker` 在弹层底部复用这个滑杆。" },
    },
  ],
  api: [
    {
      name: "ReasoningEffort",
      extends: "div",
      props: [
        { name: "levels", type: "{ value: string; label: string }[]", description: { en: "Levels, lowest first. Defaults to off, low, medium, high, extra high and max.", zh: "等级，从低到高。默认为关闭、低、中、高、极高、最高。" } },
        { name: "value / defaultValue", type: "string", description: { en: "Selected level, controlled or uncontrolled.", zh: "选中的等级，受控或非受控。" } },
        { name: "label", type: "string", default: `"Reasoning effort"`, description: { en: "Text printed at the left of the track.", zh: "显示在轨道左侧的文本。" } },
        { name: "onValueChange", type: "(value: string) => void", description: { en: "Called as each level is crossed and on release.", zh: "拖过每个等级和松手时调用。" } },
        { name: "size", type: `"sm" | "default"`, default: `"default"`, description: { en: "Compact (28px) or default (36px) track.", zh: "轨道高度：紧凑（28px）或默认（36px）。" } },
        { name: "disabled", type: "boolean", default: "false", description: { en: "Dims the track and ignores input.", zh: "变暗并忽略输入。" } },
        { name: "aria-label", type: "string", default: `"Reasoning effort"`, description: { en: "Accessible name of the slider.", zh: "滑块的无障碍名称。" } },
      ],
      dataAttributes: [
        { name: "data-disabled", description: { en: "Present when disabled.", zh: "禁用时存在。" } },
      ],
    },
  ],
} satisfies ComponentDoc
