import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {"en": "Single-line text field.", "zh": "输入单行文本。"},
  baseUi: {
    name: "Input",
    href: "https://base-ui.com/react/components/input",
  },
  usage: {
    imports: `import { Input } from "@/components/ui/input"`,
    code: `<Input type="email" placeholder="you@example.com" />`,
  },
  examples: [
    {
      id: "types",
      title: { en: "Types", zh: "类型" },
    },
    {
      id: "file",
      title: { en: "File", zh: "文件" },
    },
    { id: "disabled", title: { en: "Disabled", zh: "禁用" } },
    {
      id: "invalid",
      title: { en: "Invalid", zh: "无效" },
    },
    {
      id: "with-button",
      title: { en: "With Button", zh: "带按钮" },
    },
    { id: "sizes", title: { en: "Sizes", zh: "尺寸" }, description: { en: "Match the size of the button beside it.", zh: "与相邻按钮使用相同尺寸。" } },
  ],
  notes: [
    {
      title: "Text size on phones",
      body: { en: "Field text matches the control size on desktop and Android (13px at the default size), the same as the button beside it. The theme stylesheet globally raises text fields to 16px on iOS touch devices (`@supports (-webkit-touch-callout: none)`) so Safari never auto-zooms on focus, while keeping pinch zoom enabled.", zh: "字段文本在桌面与 Android 上保持控制尺寸（默认尺寸下为 13px），与其旁边的按钮一致。主题样式表会通过 `@supports (-webkit-touch-callout: none)` 在 iOS 触屏设备上将文本输入框字号全局提升至 16px，避免聚焦时自动放大并保持双指缩放可用。" },
    },
  ],
  api: [
    {
      name: "Input",
      description: { en: "Text field that takes any native `type`. It adds no props of its own.", zh: "接受任何原生 `type` 的文本字段。它不添加自己的 props。" },
      extends: "Input",
      extendsHref: "https://base-ui.com/react/components/input#api-reference",
      props: [
        { name: "size", type: `"xs" | "sm" | "default" | "lg"`, default: `"default"`, description: { en: "Height 24 / 28 / 32 / 36px, the Button heights. Inside a sized `Field` it takes the field's size.", zh: "高度 24 / 28 / 32 / 36px，即 Button 高度。在有大小的 `Field` 内时采用字段的大小。" } },
        { name: "htmlSize", type: "number", description: { en: "The native `size` attribute (width in characters).", zh: "原生 `size` 属性（以字符为单位的宽度）。" } },
      ],
      dataAttributes: [{ name: "data-size", description: { en: "The resolved size.", zh: "解析后的尺寸。" } }],
    },
  ],
} satisfies ComponentDoc
