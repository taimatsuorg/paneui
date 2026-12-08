import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Showcase home and inset documentation layout with search and navigation.",
    zh: "包含展示首页与内嵌文档布局的站点模板。",
  },
  usage: {
    imports: `// One command, into a new app:
// pnpm dlx shadcn@latest init -d -n my-docs https://paneui.dev/r/docs.json
// or into an existing one (adds app/docs/page.tsx):
// pnpm dlx shadcn@latest add https://paneui.dev/r/docs.json
import { DocsTemplate } from "@/components/docs-template/docs"`,
    code: `// app/docs/page.tsx (installed for you)
export default function DocsPage() {
  return <DocsTemplate />
}

// Sidebar-free Bento showcase home: "docs" | "home"
<DocsTemplate layout="home" />`,
  },
  composition: `DocsTemplate                 view state, command palette, mobile drawer
├── parts/layouts.tsx        DocsPageLayout · ShowcaseHomeLayout
├── parts/chrome.tsx         Brand, SearchTrigger, DocsThemeSwitch, MobileDocsBar
├── parts/docs-nav.tsx       Flat single-edge sidebar navigation
├── parts/article-chrome.tsx ArticleHeader with CommandGroup, ArticlePreviewCard, ArticleFooter
├── parts/article.tsx        typeset prose with Alert and CodeBlock
└── parts/site.ts            navigation groups, Bento showcase items, search index`,
  examples: [
    {
      id: "home",
      title: { en: "Showcase home", zh: "展示首页" },
      description: {
        en: "Sidebar-free 3-band Bento hero canvas with centered CLI install and interactive component tiles.",
        zh: "无侧边栏的三段式 Bento 展示首页，包含居中的安装命令与可交互组件卡片。",
      },
    },
  ],
  notes: [
    {
      title: "Layouts",
      body: {
        en: "Switch between the sidebar-free `home` showcase and the inset `docs` reading pane in `parts/layouts.tsx`. Edit navigation groups and pages inside `parts/site.ts`.",
        zh: "在 `parts/layouts.tsx` 中提供无侧栏展示首页（`home`）与内嵌圆角文档布局（`docs`），可在 `parts/site.ts` 中编辑导航与页面内容。",
      },
    },
    {
      title: "Responsive",
      body: {
        en: "Below `md` the persistent shell sidebar hands off to a slide-over `Drawer` behind the menu trigger, and the Bento showcase grid collapses cleanly to one column.",
        zh: "视口小于 `md` 时，左侧导航自动移入抽屉菜单，首页的 Bento 展示矩阵折叠为单列布局。",
      },
    },
  ],
  api: [
    {
      name: "DocsTemplate",
      props: [
        {
          name: "layout",
          type: `"docs" | "home"`,
          default: `"docs"`,
          description: { en: "Initial view mode: inset docs reader or Bento showcase home.", zh: "初始视图模式：内嵌文档页或展示首页。" },
        },
      ],
    },
  ],
} satisfies ComponentDoc
