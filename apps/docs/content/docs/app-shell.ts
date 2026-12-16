import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Application shell with inset and split collapsible sidebars.",
    zh: "支持内嵌与双栏可折叠侧栏的应用框架。",
  },
  usage: {
    imports: `import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellMainHeader,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarSearch,
  AppShellSidebarUser,
  AppShellSidebarWidget,
  AppShellSwitcher,
  AppShellSwitcherItem,
  AppShellTrigger,
} from "@/components/ui/app-shell"`,
    code: `<AppShell variant="window" layout="inset">
  <AppShellSidebar collapsible="icon">
    <AppShellSidebarHeader>
      <AppShellSwitcher
        name="Larkspur"
        avatar={…}
        trailing={<AppShellTrigger />}
      >
        <AppShellSwitcherItem name="Larkspur" description="Product team" selected />
      </AppShellSwitcher>
      <AppShellSidebarSearch shortcut="⌘K" />
    </AppShellSidebarHeader>
    <AppShellSidebarContent>
      <AppShellSidebarGroup>
        <AppShellSidebarMenu>
          <AppShellSidebarItem icon={…} label="Checkout v3" badge={16} active />
        </AppShellSidebarMenu>
      </AppShellSidebarGroup>
      <AppShellSidebarGroup hideWhenCollapsed>
        <AppShellSidebarGroupLabel>Projects</AppShellSidebarGroupLabel>
        <AppShellSidebarMenu>…</AppShellSidebarMenu>
      </AppShellSidebarGroup>
    </AppShellSidebarContent>
    <AppShellSidebarFooter bordered={false}>
      <AppShellSidebarWidget>…</AppShellSidebarWidget>
      <AppShellSidebarUser name="Emma Collins" email="emma@larkspur.shop" avatar={…}>
        …
      </AppShellSidebarUser>
    </AppShellSidebarFooter>
  </AppShellSidebar>
  <AppShellMain>
    <AppShellMainHeader>…</AppShellMainHeader>
  </AppShellMain>
</AppShell>`,
  },
  composition: `AppShell (layout: inset | split)
├── AppShellHeader (optional full-width top bar)
│   └── AppShellWindowControls + AppShellTrigger
├── AppShellSidebar (or AppShellRail + secondary sidebar)
│   ├── AppShellSidebarHeader → AppShellSwitcher + Search / QuickTabs / Tiles
│   ├── AppShellSidebarContent → Group (hideWhenCollapsed) + GroupLabel + Menu + Item
│   └── AppShellSidebarFooter → AppShellSidebarWidget + AppShellSidebarUser
└── AppShellMain
    └── AppShellMainHeader`,
  examples: [
    {
      id: "collapsed",
      title: { en: "Collapsed Icon Rail", zh: "折叠图标栏" },
      description: {
        en: "Collapsing hides secondary project groups and widgets while keeping the elevated search button and user avatar centered.",
        zh: "收起为窄图标栏时自动隐藏次级项目列表与进度卡片，仅保留顶部工作区标志、悬浮搜索按钮与底部用户头像。",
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
        en: "`layout=\"inset\"` places navigation directly on the shell surface beside an elevated rounded main sheet; `split` joins both panes with crisp hairlines.",
        zh: "`layout=\"inset\"` 让侧栏直接落在外壳底面上，右侧主体为独立圆角白底面板；`split` 为双栏贴合细线分隔。",
      },
    },
    {
      title: "Responsive collapse",
      body: {
        en: "`AppShellSwitcher`, `AppShellSidebarSearch`, `AppShellSidebarItem`, `AppShellSidebarGroup`, `AppShellSidebarWidget`, and `AppShellSidebarUser` adapt between expanded navigation and the compact icon rail (`collapsible=\"icon\"`).",
        zh: "`AppShellSwitcher`、`AppShellSidebarSearch`、`AppShellSidebarItem`、`AppShellSidebarGroup`、`AppShellSidebarWidget` 与 `AppShellSidebarUser` 会在展开态与折叠图标栏之间自动切换形态。",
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
        { name: "layout", type: `"inset" | "split"`, default: `"inset"`, description: { en: "Visual framing mode for sidebar and main surfaces.", zh: "侧栏与主区域的视觉框架模式。" } },
        { name: "variant", type: `"page" | "window"`, default: `"page"`, description: { en: "Full-viewport sticky layout (`page`) or bounded rounded window frame (`window`).", zh: "全屏粘性布局（`page`）或固定尺寸圆角桌面窗体（`window`）。" } },
        { name: "open", type: "boolean", description: { en: "Controlled expanded state.", zh: "受控展开状态。" } },
        { name: "defaultOpen", type: "boolean", default: "true", description: { en: "Initial expanded state.", zh: "初始展开状态。" } },
        { name: "onOpenChange", type: "(open: boolean) => void", description: { en: "Called when sidebar open state changes.", zh: "侧栏展开状态变化时调用。" } },
        { name: "shortcut", type: "string | null", default: `"b"`, description: { en: "⌘/Ctrl key that toggles the sidebar.", zh: "⌘/Ctrl 快捷键字母，传 `null` 禁用。" } },
      ],
      dataAttributes: [
        { name: "data-layout", description: { en: "`inset` or `split`.", zh: "`inset` 或 `split`。" } },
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
      name: "AppShellSwitcher",
      description: {
        en: "Sidebar header workspace switcher with compact inline mode and a trailing trigger slot.",
        zh: "侧栏顶部工作区切换器，支持紧凑行内样式与右侧附带触发器插槽。",
      },
      extends: "button",
      props: [
        { name: "name", type: "ReactNode", required: true, description: { en: "Active workspace title.", zh: "当前工作区名称。" } },
        { name: "description", type: "ReactNode", description: { en: "Optional second line shown inside the expanded trigger.", zh: "展开态下触发器内的次行说明。" } },
        { name: "avatar", type: "ReactNode", required: true, description: { en: "Workspace logo mark.", zh: "工作区标志图标。" } },
        { name: "trailing", type: "ReactNode", description: { en: "Element aligned at the opposite edge of the expanded header row.", zh: "展开时显示在行末的附加操作（如折叠按钮）。" } },
        { name: "expandOnCollapsedClick", type: "boolean", default: "`trailing != null`", description: { en: "Clicking the collapsed mark expands the sidebar instead of opening the menu.", zh: "折叠态下点击标志时是否展开侧栏。" } },
        { name: "side / align", type: "Menu side / align", default: `"bottom" / "start"`, description: { en: "Menu position relative to the trigger.", zh: "菜单相对触发器的位置。" } },
      ],
    },
    {
      name: "AppShellSwitcherItem",
      description: {
        en: "Two-line workspace option row inside an `AppShellSwitcher` menu, with an optional avatar and selected checkmark.",
        zh: "`AppShellSwitcher` 菜单中的双行工作区选项，支持可选头像与选中勾选。",
      },
      extends: "MenuItem",
      props: [
        { name: "name", type: "ReactNode", required: true, description: { en: "Workspace title.", zh: "工作区名称。" } },
        { name: "description", type: "ReactNode", description: { en: "Optional muted second line.", zh: "可选的弱化次行说明。" } },
        { name: "avatar", type: "ReactNode", description: { en: "Optional workspace mark.", zh: "可选的工作区标志。" } },
        { name: "selected", type: "boolean", default: "false", description: { en: "Shows the checkmark for the current workspace.", zh: "显示当前工作区的勾选标记。" } },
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
        { name: "badge", type: "number | ReactNode", description: { en: "Trailing tabular count.", zh: "右侧等宽数字统计。" } },
        { name: "shortcut", type: "string", description: { en: "Trailing keyboard shortcut badge when expanded or in collapsed tooltip.", zh: "展开时显示于右侧、折叠时显示在提示中的快捷键徽章。" } },
        { name: "statusDot", type: `"success" | "warning" | "destructive" | "info" | "primary"`, description: { en: "Semantic status dot; moves onto icon corner when collapsed.", zh: "语义状态点，折叠时附着在图标角标处。" } },
        { name: "active", type: "boolean", default: "false", description: { en: "Marks active item.", zh: "标记当前激活项。" } },
        { name: "render", type: "ReactElement", description: { en: "Custom element such as a router link.", zh: "自定义渲染元素（如路由链接）。" } },
        { name: "actions", type: "ReactNode", description: { en: "Sibling hover actions outside the main button.", zh: "悬浮展示的附加操作。" } },
      ],
    },
    {
      name: "AppShellSidebarGroup",
      description: {
        en: "Navigation group that can omit itself in collapsed icon-rail mode.",
        zh: "支持在折叠图标栏模式下自动隐藏的导航分组。",
      },
      extends: "section",
      props: [
        { name: "hideWhenCollapsed", type: "boolean", default: "false", description: { en: "Omit this group when the sidebar is collapsed.", zh: "收起侧栏时自动隐藏该分组。" } },
      ],
    },
    {
      name: "AppShellSidebarFooter",
      description: {
        en: "Bottom sidebar stack with an optional expanded top divider.",
        zh: "侧栏底部堆叠区域，展开时可选顶部分隔线。",
      },
      extends: "div",
      props: [
        { name: "bordered", type: "boolean", default: "true", description: { en: "Draw the top separator rule when expanded.", zh: "展开态下是否显示顶部分隔线。" } },
      ],
    },
    {
      name: "AppShellSidebarWidget",
      description: {
        en: "Auxiliary footer block that hides automatically in collapsed icon-rail mode.",
        zh: "辅助底部区块，折叠图标栏模式下自动隐藏。",
      },
      extends: "div",
      props: [],
    },
    {
      name: "AppShellSidebarUser",
      description: {
        en: "Footer account trigger showing avatar, name, and email, collapsing to a round avatar with tooltip.",
        zh: "底部账户菜单触发器，展开时显示头像、姓名与邮箱，收起时自动退化为圆形头像按钮。",
      },
      extends: "button",
      props: [
        { name: "name", type: "ReactNode", required: true, description: { en: "Account display name.", zh: "用户姓名。" } },
        { name: "email", type: "ReactNode", description: { en: "Secondary line (shown in tooltip when collapsed).", zh: "次要说明或邮箱。" } },
        { name: "avatar", type: "ReactNode", required: true, description: { en: "Avatar element.", zh: "头像组件。" } },
        { name: "showMenuHeader", type: "boolean", default: "true", description: { en: "Show profile summary row at the top of the menu popup.", zh: "菜单顶部是否渲染用户信息摘要。" } },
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
      name: "AppShellSidebarTiles / AppShellSidebarTile / AppShellSidebarQuickTabs / AppShellRail",
      description: {
        en: "Pinned quick-access grids, inline mode switcher bars, and fixed 48px activity rail primitives.",
        zh: "固定快捷瓷砖网格、行内模式切换条以及固定 48px 窄活动图标栏组件组。",
      },
      props: [],
    },
  ],
} satisfies ComponentDoc
