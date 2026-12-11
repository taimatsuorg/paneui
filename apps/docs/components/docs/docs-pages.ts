import type { Localized } from "@/lib/site-locale"

/**
 * Navigation groups and pages in sidebar order. Shared by the sidebar,
 * the ⌘K palette, and the prev/next pagination cards. Client-safe.
 * Note: keep `href`, `title`, `description` property order for tooling/scripts/registry-postbuild.mjs.
 */
export type GuidePage = { href: string; title: string; description: Localized; keywords: string[] }

export const HOME_HREF = "/"
export const HOME_TITLE = "Home"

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
    href: "/docs/styling",
    title: "Styling",
    description: { en: "CSS tokens, surfaces, shadows, radii, and typography.", zh: "CSS 变量、表面、阴影、圆角与文字排版规范。" },
    keywords: ["styling", "theming", "colors", "typography", "radius", "shadows", "tokens", "dark mode", "css variables"],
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
    description: { en: "Guide for creating components and composing blocks, layouts, and pages.", zh: "创建组件以及组合区块、布局与页面的设计技能指南。" },
    keywords: ["design", "skill", "agent", "components", "blocks", "layouts", "pages", "guide"],
  },
  {
    href: "/docs/changelog",
    title: "Changelog",
    description: { en: "Updates to PaneUI.", zh: "查看 PaneUI 的更新。" },
    keywords: ["releases", "updates", "history", "news"],
  },
] as const satisfies readonly GuidePage[]

export const COMPONENTS_HREF = "/components"
export const BLOCKS_HREF = "/blocks"
export const CHARTS_HREF = "/charts"
export const TEMPLATES_HREF = "/templates"

export const COMPONENTS_TITLE = "Components"
export const BLOCKS_TITLE = "Blocks"
export const CHARTS_TITLE = "Charts"
export const TEMPLATES_TITLE = "Templates"
