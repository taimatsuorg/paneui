import type { Localized } from "@/lib/site-locale"

/**
 * Navigation groups and pages in sidebar order. Shared by the sidebar,
 * the ⌘K palette, and the prev/next pagination cards. Client-safe.
 * Note: keep `href`, `title`, `description` property order for tooling/scripts/registry-postbuild.mjs.
 */
export type GuidePage = { href: string; title: string; description: Localized; keywords: string[] }

export const OVERVIEW_HREF = "/"
export const OVERVIEW_TITLE = "Overview"

export const GUIDE_PAGES = [
  {
    href: "/docs",
    title: "Introduction",
    description: { en: "React components you own and edit.", zh: "将组件源码加入你的项目。" },
    keywords: ["about", "overview", "start", "principles"],
  },
  {
    href: "/docs/installation",
    title: "Installation",
    description: { en: "Install the theme, then add components.", zh: "安装主题，再添加组件。" },
    keywords: ["setup", "install", "components.json", "registry"],
  },
  {
    href: "/docs/cli",
    title: "CLI & registry",
    description: { en: "Find, inspect and install components from the command line.", zh: "在命令行查找、查看和安装组件。" },
    keywords: ["shadcn", "cli", "paneui", "add", "view", "search", "update", "registry", "json"],
  },
  {
    href: "/docs/skill",
    title: "Design skill",
    description: { en: "Design rules and checks for consistent interfaces.", zh: "让界面遵循统一设计规则。" },
    keywords: ["design", "skill", "agent", "rules", "guidelines", "lint", "check", "review", "best practices"],
  },
  {
    href: "/docs/changelog",
    title: "Changelog",
    description: { en: "Updates to PaneUI.", zh: "查看 PaneUI 的更新。" },
    keywords: ["releases", "updates", "history", "news"],
  },
] as const satisfies readonly GuidePage[]

export const FOUNDATION_PAGES = [
  {
    href: "/docs/colors",
    title: "Colors",
    description: { en: "Semantic surface, ink, border and status tokens.", zh: "语义化表面、文字、边框与状态色令牌。" },
    keywords: ["colors", "theming", "tokens", "dark mode", "surfaces", "css variables"],
  },
  {
    href: "/docs/typography",
    title: "Typography",
    description: { en: "Type scale, font stacks and readable rhythm.", zh: "字号层级、字体栈与排版节奏。" },
    keywords: ["typography", "fonts", "inter", "jetbrains mono", "newsreader", "scale"],
  },
  {
    href: "/docs/radius",
    title: "Radius",
    description: { en: "Compact corner scale from 2px to 16px and concentric nesting.", zh: "2px 到 16px 紧凑圆角尺度与同心嵌套。" },
    keywords: ["radius", "corners", "concentric", "frame", "rounded-inner"],
  },
  {
    href: "/docs/shadows",
    title: "Shadows",
    description: { en: "Four elevation levels with inset hairlines in light and dark modes.", zh: "四级阴影层级与浅深色内描边。" },
    keywords: ["shadows", "elevation", "hairline", "inset", "depth"],
  },
] as const satisfies readonly GuidePage[]

/** The components overview (all live previews, by category). */
export const COMPONENTS_HREF = "/docs/components"
export const COMPONENTS_TITLE = "Components"
/** Kubai Icons catalog linked from the sidebar. */
export const ICONS_HREF = "https://icons.kubai.design"
export const TEMPLATES_HREF = "/docs/templates"
export const TEMPLATES_TITLE = "Templates"
