import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Animated meadow hero with butterflies, moonlight and fireflies.",
    zh: "带蝴蝶、月牙和萤火虫动画的花海 Hero。",
  },
  usage: {
    imports: `import { MeadowHero } from "@/components/meadow-hero/meadow-hero"`,
    code: `<MeadowHero />`,
  },
  examples: [],
  notes: [
    {
      title: "Day and night",
      body: {
        en: "`mode=\"auto\"` follows the document's `dark` class. Day mode paints a meadow with butterflies; night mode adds moonlight and fireflies.",
        zh: "`mode=\"auto\"` 跟随文档的 `dark` 类。浅色模式显示花海与蝴蝶，深色模式显示月牙与萤火虫。",
      },
    },
    {
      title: "Motion and interaction",
      body: {
        en: "Wind moves the grass and flowers, and the pointer parts them. Reduced-motion preferences stop the animation while preserving the scene.",
        zh: "花草会随风摆动，并响应指针扰动。系统开启减少动态效果后会停止动画，但保留完整场景。",
      },
    },
    {
      title: "Custom content",
      body: {
        en: "Replace the title, description and actions with your own nodes. Use `contentClassName` to adjust the copy's position.",
        zh: "标题、简介和操作按钮都可替换为自定义节点；使用 `contentClassName` 调整文案位置。",
      },
    },
  ],
  api: [
    {
      name: "MeadowHero",
      extends: "section",
      props: [
        { name: "title", type: "ReactNode", description: { en: "Main heading.", zh: "主标题。" } },
        { name: "description", type: "ReactNode", description: { en: "Supporting copy below the heading.", zh: "标题下方的辅助文案。" } },
        { name: "primaryAction", type: "ReactNode", description: { en: "Primary call to action.", zh: "主要操作。" } },
        { name: "secondaryAction", type: "ReactNode", description: { en: "Secondary call to action.", zh: "次要操作。" } },
        { name: "mode", type: `"day" | "night" | "auto"`, default: `"auto"`, description: { en: "Scene appearance; auto follows the document theme.", zh: "场景外观；auto 跟随文档主题。" } },
        { name: "seed", type: "number", default: "28", description: { en: "Deterministic terrain and flower layout.", zh: "确定地形与花朵布局的随机种子。" } },
        { name: "animated", type: "boolean", default: "true", description: { en: "Enables wind and flying insects.", zh: "启用风吹与昆虫飞行动画。" } },
        { name: "butterflies", type: "boolean", default: "true", description: { en: "Shows butterflies in day mode.", zh: "在浅色模式显示蝴蝶。" } },
        { name: "fireflies", type: "boolean", default: "true", description: { en: "Shows fireflies in night mode.", zh: "在深色模式显示萤火虫。" } },
        { name: "contentClassName", type: "string", description: { en: "Classes for the foreground content.", zh: "前景文案区域的类名。" } },
      ],
    },
    {
      name: "Meadow",
      extends: "div",
      props: [
        { name: "mode", type: `"day" | "night" | "auto"`, default: `"day"`, description: { en: "Standalone scene appearance.", zh: "独立场景的外观。" } },
        { name: "seed", type: "number", default: "28", description: { en: "Deterministic terrain and flower layout.", zh: "确定地形与花朵布局的随机种子。" } },
        { name: "animated", type: "boolean", default: "true", description: { en: "Enables wind and flying insects.", zh: "启用风吹与昆虫飞行动画。" } },
      ],
    },
  ],
} satisfies ComponentDoc
