import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Inset documentation layout with search and navigation.",
    zh: "包含内嵌文档布局、搜索与导航的站点模板。",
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
}`,
  },
  composition: `DocsTemplate                 page state, command palette, mobile drawer
├── parts/layouts.tsx        DocsPageLayout
├── parts/chrome.tsx         Brand, SearchTrigger, DocsThemeSwitch, MobileDocsBar
├── parts/docs-nav.tsx       Flat single-edge sidebar navigation
├── parts/article-chrome.tsx ArticleHeader with CommandGroup, ArticlePreviewCard, ArticleFooter
├── parts/article.tsx        typeset prose with Alert and CodeBlock
└── parts/site.ts            navigation groups and search index`,
  examples: [],
  notes: [
    {
      title: "Layout",
      body: {
        en: "The persistent shell sidebar sits beside an inset rounded reading pane in `parts/layouts.tsx`. Edit navigation groups and pages inside `parts/site.ts`.",
        zh: "持久的 shell 侧栏位于内嵌圆角阅读面板旁，定义在 `parts/layouts.tsx` 中。可在 `parts/site.ts` 中编辑导航分组与页面内容。",
      },
    },
    {
      title: "Responsive",
      body: {
        en: "Below `md` the persistent shell sidebar hands off to a slide-over `Drawer` behind the menu trigger.",
        zh: "视口小于 `md` 时，左侧导航自动移入菜单触发器打开的抽屉。",
      },
    },
  ],
  api: [
    {
      name: "DocsTemplate",
      props: [],
    },
  ],
} satisfies ComponentDoc
