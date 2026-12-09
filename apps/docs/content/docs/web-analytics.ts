import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Website traffic dashboard with visitors table, funnels and project settings.",
    zh: "包含流量看板、访客列表、漏斗与项目设置的网站分析页面。",
  },
  description: {
    en: "Multi-view analytics application inside an inset AppShell: site switcher, KPI strip, bar trend charts, filterable breakdown lists, searchable visitors table with profile drawer, conversion funnel builder, project settings tabs and a floating prompt dock.",
    zh: "基于内嵌 AppShell 的多视图网站分析页面：支持站点切换、KPI 指标条、柱状趋势图、可筛选分组列表、带访客详情抽屉的访客列表、转化漏斗创建与项目设置分页，并配备底部悬浮提问栏。",
  },
  usage: {
    imports: 'import { WebAnalytics } from "@/components/web-analytics/web-analytics"',
    code: "<WebAnalytics />",
  },
  composition: `WebAnalytics
├── AppShell (layout: inset, variant: page)
│   ├── AnalyticsSidebar (Beacon brand, WorkspaceSwitcher, TIME pill, D/V/F/Settings nav, footer, ThemeToggle)
│   └── AppShellMain (surface: recessed)
│       ├── DashboardView (StatCardGroup, TrendChart pair, Pages/Sources/Events/Locations/Devices/UTMs BarLists)
│       ├── VisitorsView (SimpleTable, keyboard pagination Z/X, search & country filter rail, profile Drawer)
│       ├── FunnelsView (EmptyState builder + FunnelChart cards)
│       ├── SettingsView (Billing & usage, General, Integrations, Team)
│       └── AssistantDock (sticky PromptBar compact + computed insight card)`,
  examples: [],
  notes: [
    {
      title: "Keyboard shortcuts",
      body: {
        en: "Press `D`, `V`, or `F` outside inputs to switch between Dashboard, Visitors, and Funnels. On the Visitors view, `Z` and `X` step between pages.",
        zh: "在非输入状态下按 `D`、`V`、`F` 可在 Dashboard、Visitors 与 Funnels 间快速切换；在访客页可用 `Z` 与 `X` 翻页。",
      },
    },
    {
      title: "Interactive breakdown filtering",
      body: {
        en: "Clicking any bar row in Pages, Sources, Locations, or Devices toggles a temporary dashboard filter reflected across the KPI strip, charts, and active filter chips.",
        zh: "点击 Pages、Sources、Locations 或 Devices 中的任意条目可临时筛选整个看板的指标、趋势图与细分数据。",
      },
    },
  ],
  api: [
    {
      name: "WebAnalytics",
      description: {
        en: "Top-level client workspace managing multi-site datasets, date ranges, dashboard filters, funnels, project settings, and assistant queries.",
        zh: "顶层网站分析工作台，统一管理多站点数据、时间范围、看板筛选、漏斗、项目设置与助手问答。",
      },
      props: [],
    },
  ],
} satisfies ComponentDoc
