import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Application shell with floating, inset, and split collapsible sidebars.",
    zh: "支持浮动、内嵌与双栏可折叠侧栏的应用框架。",
  },
  usage: {
    imports: `import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarSearch,
  AppShellSidebarTiles,
  AppShellSidebarTile,
  AppShellTrigger,
  AppShellWindowControls,
} from "@/components/ui/app-shell"`,
    code: `<AppShell variant="window" layout="floating">
  <AppShellHeader leading={<><AppShellWindowControls tone="color" /><AppShellTrigger /></>}>
    Workspace
  </AppShellHeader>
  <AppShellSidebar collapsible="icon">
    <AppShellSidebarHeader>
      <AppShellSidebarSearch shortcut="⌥⌘F" />
    </AppShellSidebarHeader>
    <AppShellSidebarContent>
      <AppShellSidebarTiles columns={3}>
        <AppShellSidebarTile label="Studio" icon={…} status="success" active />
      </AppShellSidebarTiles>
      <AppShellSidebarGroup>
        <AppShellSidebarGroupLabel>Servers</AppShellSidebarGroupLabel>
        <AppShellSidebarMenu>
          <AppShellSidebarItem icon={…} label="playground" meta=":5173" active />
        </AppShellSidebarMenu>
      </AppShellSidebarGroup>
    </AppShellSidebarContent>
    <AppShellSidebarFooter>
      <AppShellSidebarItem icon={…} label="Settings" />
    </AppShellSidebarFooter>
  </AppShellSidebar>
  <AppShellMain>…</AppShellMain>
</AppShell>`,
  },
  composition: `AppShell (layout: floating | inset | split)
├── AppShellHeader (optional top bar spanning full width)
│   └── AppShellWindowControls + AppShellTrigger
├── AppShellSidebar (or AppShellRail + secondary sidebar)
│   ├── AppShellSidebarHeader → Search / Switcher / QuickTabs / Tiles
│   ├── AppShellSidebarContent → Group + GroupLabel + Menu + Item
│   └── AppShellSidebarFooter → Settings / Account
└── AppShellMain
    └── AppShellMainHeader`,
  examples: [
    {
      id: "collapsed",
      title: { en: "Floating Icon Rail", zh: "浮动折叠图标栏" },
      description: {
        en: "Folding the floating card turns search into an icon tile and stacks pinned 3-column tiles cleanly into one rail column.",
        zh: "收起浮动卡片侧栏时，搜索栏自动折叠为方形图标按钮，三列快捷瓷砖自动转为单列图标。",
      },
    },
    {
      id: "inset",
      title: { en: "Inset Panel", zh: "内嵌主面板" },
      description: {
        en: "Sidebar controls sit directly on the shell band beside an elevated rounded workspace surface.",
        zh: "侧栏落在外壳底色上，右侧主区域为独立圆角内嵌面板。",
      },
    },
    {
      id: "ai-workspace",
      title: { en: "AI Workspace", zh: "AI 工作区" },
      description: {
        en: "Two-column split chrome combining search, inline quick mode tabs, Favorites, and pinned Assistants.",
        zh: "双栏细线分割桌面外壳，组合搜索框、行内快捷切换条与助手列表。",
      },
    },
    {
      id: "agent-workspace",
      title: { en: "Agent Workspace", zh: "Agent 工作区" },
      description: {
        en: "Rich multi-agent sidebar composing 3×2 pinned agent tiles, collapsible project trees, and session statuses.",
        zh: "使用 AppShell 原语组合 3×2 固定助手瓷砖、可折叠项目会话树与实时运行状态。",
      },
    },
    {
      id: "activity-rail",
      title: { en: "Activity Rail", zh: "三栏活动栏" },
      description: {
        en: "An always-visible fixed 48px icon strip paired with a secondary collapsible sidebar column.",
        zh: "搭配固定 48px 窄图标活动栏与可收起的二级导航面板。",
      },
    },
  ],
  notes: [
    {
      title: "Layouts",
      body: {
        en: "`layout=\"floating\"` raises the sidebar inside its own concentric rounded card; `inset` frames `AppShellMain` in a rounded card on the shell band; `split` joins both panes edge-to-edge with crisp hairlines.",
        zh: "`layout=\"floating\"` 将侧栏渲染为独立浮动圆角卡片；`inset` 让右侧主区域成为圆角内嵌面板；`split` 为双栏贴合细线分隔。",
      },
    },
    {
      title: "Responsive collapse",
      body: {
        en: "`AppShellSidebarSearch`, `AppShellSidebarGroupLabel`, `AppShellSidebarItem`, `AppShellSidebarTiles`, and `AppShellSidebarQuickTabs` adapt automatically between expanded sidebars and collapsed icon rails (`collapsible=\"icon\"`), preserving status dots and tooltips without duplicating markup.",
        zh: "`AppShellSidebarSearch`、`AppShellSidebarGroupLabel`、`AppShellSidebarItem`、`AppShellSidebarTiles` 与 `AppShellSidebarQuickTabs` 会在展开态与折叠图标栏之间自动转换形态，并在收起后保留状态点与悬浮提示。",
      },
    },
    {
      title: "Page vs Window & Mobile",
      body: {
        en: "`variant=\"page\"` fills the viewport with sticky headers/sidebars and automatically hands off below `lg` to a slide-over `Drawer`; `variant=\"window\"` keeps bounded desktop corners and concentric inner radii for embedded app views.",
        zh: "`variant=\"page\"` 填满视口并固定顶栏/侧栏，在窄屏（`< lg`）自动转为左抽屉；`variant=\"window\"` 提供有界桌面圆角窗体与同心嵌套圆角。",
      },
    },
    {
      title: "Keyboard",
      body: {
        en: "⌘/Ctrl+B toggles the focused shell's sidebar (set `shortcut` to customize or `null` to disable).",
        zh: "默认使用 ⌘/Ctrl+B 切换当前焦点的侧栏状态（可通过 `shortcut` 修改或传 `null` 关闭）。",
      },
    },
  ],
  api: [
    {
      name: "AppShell",
      description: {
        en: "Root layout grid and shared sidebar state provider.",
        zh: "根网格框架与侧栏状态提供器。",
      },
      extends: "div",
      props: [
        { name: "layout", type: `"floating" | "inset" | "split"`, default: `"floating"`, description: { en: "Visual framing mode for sidebar and main surfaces.", zh: "侧栏与主区域的视觉框架模式。" } },
        { name: "variant", type: `"page" | "window"`, default: `"page"`, description: { en: "Full-viewport sticky layout (`page`) or bounded rounded window frame (`window`).", zh: "全屏粘性布局（`page`）或固定尺寸圆角桌面窗体（`window`）。" } },
        { name: "open", type: "boolean", description: { en: "Controlled expanded state.", zh: "受控展开状态。" } },
        { name: "defaultOpen", type: "boolean", default: "true", description: { en: "Initial expanded state.", zh: "初始展开状态。" } },
        { name: "onOpenChange", type: "(open: boolean) => void", description: { en: "Called when sidebar open state changes.", zh: "侧栏展开状态变化时调用。" } },
        { name: "shortcut", type: "string | null", default: `"b"`, description: { en: "⌘/Ctrl key that toggles the sidebar.", zh: "⌘/Ctrl 快捷键字母，传 `null` 禁用。" } },
      ],
      dataAttributes: [
        { name: "data-layout", description: { en: "`floating`, `inset`, or `split`.", zh: "`floating`、`inset` 或 `split`。" } },
        { name: "data-variant", description: { en: "`page` or `window`.", zh: "`page` 或 `window`。" } },
        { name: "data-state", description: { en: "`expanded` or `collapsed`.", zh: "`expanded` 或 `collapsed`。" } },
      ],
    },
    {
      name: "AppShellSidebar",
      description: {
        en: "Animated desktop sidebar that collapses into an icon rail, goes offcanvas, or hosts a fixed `AppShellRail`.",
        zh: "支持平滑弹簧动画、折叠图标栏、隐藏以及嵌套固定 `AppShellRail` 的侧栏容器。",
      },
      extends: "aside",
      props: [
        { name: "side", type: `"left" | "right"`, default: `"left"`, description: { en: "Sidebar edge placement.", zh: "侧栏所在边。" } },
        { name: "collapsible", type: `"icon" | "offcanvas" | "none"`, default: `"icon"`, description: { en: "Collapse mode.", zh: "折叠方式。" } },
        { name: "rail", type: "ReactNode", description: { en: "Optional `<AppShellRail>` column beside the collapsible panel.", zh: "可选的固定窄图标活动栏。" } },
        { name: "mobileTitle", type: "ReactNode", description: { en: "Title inside the mobile slide-over drawer below `lg`.", zh: "窄屏抽屉顶部标题。" } },
        { name: "mobileDrawer", type: "boolean", default: "`variant === \"page\"`", description: { en: "Enable slide-over drawer below `lg`.", zh: "是否在窄屏启用抽屉。" } },
      ],
    },
    {
      name: "AppShellSidebarItem",
      description: {
        en: "Navigation row with icon, trailing metadata/badges, status dots, hover actions, and nested children.",
        zh: "支持图标、右侧统计/徽标、状态点、悬浮操作及子级折叠的导航项。",
      },
      extends: "button",
      props: [
        { name: "icon", type: "ReactNode", description: { en: "Leading glyph.", zh: "前置图标。" } },
        { name: "label", type: "ReactNode", required: true, description: { en: "Row label (shown in tooltip when collapsed).", zh: "行文本（折叠时在提示中展示）。" } },
        { name: "meta", type: "ReactNode", description: { en: "Muted trailing value (e.g. port, size, live count).", zh: "右侧弱化元数据（如端口、容量或数量）。" } },
        { name: "shortcut", type: "string", description: { en: "Trailing keyboard shortcut badge when expanded or in collapsed tooltip.", zh: "展开时显示于右侧、折叠时显示在提示中的快捷键徽章。" } },
        { name: "statusDot", type: `"success" | "warning" | "destructive" | "info" | "primary"`, description: { en: "Semantic status dot; moves onto icon corner when collapsed.", zh: "语义状态点，折叠时附着在图标角标处。" } },
        { name: "active", type: "boolean", default: "false", description: { en: "Marks active item.", zh: "标记当前激活项。" } },
        { name: "render", type: "ReactElement", description: { en: "Custom element such as a router link.", zh: "自定义渲染元素（如路由链接）。" } },
        { name: "actions", type: "ReactNode", description: { en: "Sibling hover actions outside the main button.", zh: "悬浮展示的附加操作。" } },
      ],
    },
    {
      name: "AppShellMain",
      description: {
        en: "Primary workspace surface beside the sidebar.",
        zh: "侧栏旁的主工作区容器。",
      },
      extends: "main",
      props: [
        { name: "surface", type: `"background" | "recessed" | "shell"`, default: `"background"`, description: { en: "Surface token applied in inset and split layouts.", zh: "内嵌与双栏布局下的主区域表面色调。" } },
      ],
    },
    {
      name: "AppShellSidebarTiles / AppShellSidebarTile",
      description: {
        en: "Pinned quick-access tile grid that switches between multi-column cards and a single vertical icon column when collapsed.",
        zh: "固定快捷瓷砖网格：展开时多列排布，收起为图标栏时自动改为单列竖排并保留状态点与提示。",
      },
      extends: "div",
      props: [
        { name: "columns", type: "2 | 3", default: "3", description: { en: "Column count when expanded.", zh: "展开时的列数。" } },
        { name: "status", type: `"success" | "warning" | "destructive" | "info" | "primary"`, description: { en: "Corner status indicator dot on each tile.", zh: "瓷砖右上角语义状态点。" } },
      ],
    },
    {
      name: "AppShellSidebarQuickTabs / AppShellSidebarSearch / AppShellRail",
      description: {
        en: "Inline mode bar (`Home` pill + icon tabs), adaptive search input/button, and fixed narrow 48px activity rail primitives.",
        zh: "包含行内快捷切换条、自适应搜索框，以及固定 48px 活动图标栏系列原语。",
      },
      props: [],
    },
  ],
} satisfies ComponentDoc
