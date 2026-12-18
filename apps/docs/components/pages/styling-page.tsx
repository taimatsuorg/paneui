"use client"

import * as React from "react"

import { CopyIcon } from "lucide-react"
import { Code, GuideH2, GuideH3, GuidePage } from "@/components/docs/guide-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import { StaticCode } from "@/components/site/static-code"
import type { DocNav } from "@/lib/doc-types"
import { siteCopy } from "@/lib/site-copy"
import { T, useT } from "@/lib/site-locale"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"
import { useToast } from "@paneui/ui/components/toast"

type LocalizedCopy = { en: string; zh: string }

type SwatchDef = {
  token: string
  bgClass: string
  note: LocalizedCopy
}

const SURFACE_SWATCHES: SwatchDef[] = [
  { token: "--shell", bgClass: "bg-shell", note: { en: "Sidebar & outer chrome", zh: "侧边栏与外框底色" } },
  { token: "--surface-recessed", bgClass: "bg-surface-recessed", note: { en: "Inset workspace sheet", zh: "内嵌内容面板" } },
  { token: "--background", bgClass: "bg-background", note: { en: "Default page canvas", zh: "默认页面画布" } },
  { token: "--card", bgClass: "bg-card", note: { en: "Cards & controls", zh: "卡片与控件容器" } },
  { token: "--popover", bgClass: "bg-popover", note: { en: "Menus & overlays", zh: "菜单与悬浮浮层" } },
  { token: "--code", bgClass: "bg-code", note: { en: "Code blocks", zh: "代码块背景" } },
  { token: "--surface-sunken", bgClass: "bg-surface-sunken", note: { en: "Wells & tracks", zh: "凹槽与嵌套轨道" } },
  { token: "--surface-standout", bgClass: "bg-surface-standout", note: { en: "Inverted callout", zh: "反色强调表面" } },
]

const SURFACE_ROWS: { token: string; utility: string; controls: LocalizedCopy; usedBy: LocalizedCopy }[] = [
  {
    token: "--shell",
    utility: "bg-shell",
    controls: { en: "Outer application band behind inset panels.", zh: "内嵌主面板外围的窗口框架底色。" },
    usedBy: { en: "AppShell sidebar, WindowFrame chrome, Bento canvas", zh: "AppShell 侧栏、WindowFrame 外框、Bento 画布" },
  },
  {
    token: "--surface-recessed",
    utility: "bg-surface-recessed",
    controls: { en: "Slightly recessed opaque workspace sheet.", zh: "略低于卡片层的不透明工作区底面。" },
    usedBy: { en: "AppShellMain (recessed), Kanban columns, docs reading pane", zh: "AppShellMain（recessed）、看板列、文档主面板" },
  },
  {
    token: "--background / --foreground",
    utility: "bg-background text-foreground",
    controls: { en: "Default page canvas and primary readable ink.", zh: "默认页面画布与主要正文文字色。" },
    usedBy: { en: "AppShellMain, Document body, DataTable, Tabs content", zh: "AppShellMain、页面主体、DataTable、Tabs 面板" },
  },
  {
    token: "--card / --card-foreground",
    utility: "bg-card text-card-foreground",
    controls: { en: "Opaque resting panels and elevated input shells.", zh: "不透明卡片表面与控件容器。" },
    usedBy: { en: "Card, StatCard, SettingsSection, Input, Select trigger, SearchButton", zh: "Card、StatCard、SettingsSection、Input、Select、SearchButton" },
  },
  {
    token: "--popover / --popover-foreground",
    utility: "bg-popover text-popover-foreground",
    controls: { en: "Floating opaque overlay surfaces above the page.", zh: "浮于页面之上的不透明弹层表面。" },
    usedBy: { en: "Popover, Menu, ContextMenu, Select, Combobox, Dialog, Drawer, CommandPalette", zh: "Popover、Menu、ContextMenu、Select、Combobox、Dialog、Drawer、CommandPalette" },
  },
  {
    token: "--code",
    utility: "bg-code",
    controls: { en: "Recessed monospace code surface.", zh: "代码块的独立微灰底色。" },
    usedBy: { en: "CodeBlock, AgentCodeBlock, CommandCopy, inline code chips", zh: "CodeBlock、AgentCodeBlock、CommandCopy、行内代码" },
  },
  {
    token: "--surface-sunken",
    utility: "bg-surface-sunken",
    controls: { en: "Translucent recessed trough for nested trays.", zh: "嵌套托盘与预览外框的半透明下沉槽。" },
    usedBy: { en: "Card (inset variant), SegmentedControl track, Progress track, Skeleton", zh: "Card（inset）、SegmentedControl 轨道、Progress、Skeleton" },
  },
  {
    token: "--surface-standout / --standout-foreground",
    utility: "bg-surface-standout text-standout-foreground",
    controls: { en: "High-contrast inverted surface and its label ink.", zh: "高对比度反色容器及其前景文字。" },
    usedBy: { en: "Tooltip, standout banners, dark toast highlights", zh: "Tooltip、强提示横幅、高强调气泡" },
  },
]

const INK_FILL_ROWS: { token: string; utility: string; controls: LocalizedCopy; usedBy: LocalizedCopy }[] = [
  {
    token: "--muted-foreground",
    utility: "text-muted-foreground",
    controls: { en: "Secondary copy, descriptions, and inactive icons (≥4.5:1).", zh: "辅助说明、次级文案与静默图标（≥4.5:1）。" },
    usedBy: { en: "Field descriptions, Table headers, inactive Tabs, sidebar items", zh: "Field 说明、表头、未激活 Tabs、侧栏导航项" },
  },
  {
    token: "--fg-tertiary / --fg-disabled",
    utility: "text-fg-tertiary / text-fg-disabled",
    controls: { en: "Eyebrow labels, placeholders, and disabled labels.", zh: "分组标签、占位符与禁用状态文字。" },
    usedBy: { en: "Sidebar section labels, Input placeholder, disabled controls", zh: "侧栏分组标题、Input 占位符、禁用控件" },
  },
  {
    token: "--fill-hover / --secondary / --muted",
    utility: "bg-fill-hover / bg-secondary / bg-muted",
    controls: { en: "Translucent neutral hover wash (never an opaque panel).", zh: "半透明中性悬停填充（不可作为悬浮面板底色）。" },
    usedBy: { en: "Ghost Button hover, Sidebar row hover, MenuItem focus, Secondary Button", zh: "Ghost Button 悬停、侧栏行悬停、MenuItem 聚焦、Secondary Button" },
  },
  {
    token: "--fill-active / --accent",
    utility: "bg-fill-active / bg-accent",
    controls: { en: "Selected navigation row or pressed control fill.", zh: "选中导航行或控件按压态填充。" },
    usedBy: { en: "Active Sidebar item, pressed ToggleGroup item, active Tab", zh: "激活侧栏项、ToggleGroup 按下态、选中标签" },
  },
  {
    token: "--border / --border-subtle",
    utility: "border-border / border-border-subtle",
    controls: { en: "Internal hairline dividers and table row separators.", zh: "内部区域分割细线与表格行分隔线。" },
    usedBy: { en: "Separator, Table rows, AppShell split divider, PageHeader bottom rule", zh: "Separator、表格行、AppShell 双栏分隔线、PageHeader 底线" },
  },
  {
    token: "--border-control / --input",
    utility: "border-border-control / border-input",
    controls: { en: "High-contrast control outlines (≥3:1) and field wells.", zh: "高对比度控件描边（≥3:1）与表单边界。" },
    usedBy: { en: "Checkbox, Radio, Switch track, Input, Textarea, Slider track", zh: "Checkbox、Radio、Switch、Input、Textarea、Slider" },
  },
  {
    token: "--ring / --selection",
    utility: "focus-visible:ring-ring",
    controls: { en: "Keyboard focus outline and text selection highlight.", zh: "键盘聚焦外环与文本选区高亮色。" },
    usedBy: { en: "All focusable controls (`focus-visible:ring-2 focus-visible:ring-ring`), `::selection`", zh: "所有可聚焦控件（`focus-visible:ring-2 focus-visible:ring-ring`）、文本选区" },
  },
]

const STATUS_SWATCHES: SwatchDef[] = [
  { token: "--primary", bgClass: "bg-primary", note: { en: "Primary solid action", zh: "主操作实心按钮" } },
  { token: "--info", bgClass: "bg-info", note: { en: "Informational state", zh: "信息提示状态" } },
  { token: "--success", bgClass: "bg-success", note: { en: "Verified / passing", zh: "成功与通过状态" } },
  { token: "--warning", bgClass: "bg-warning", note: { en: "Caution / pending", zh: "警告与待确认状态" } },
  { token: "--destructive", bgClass: "bg-destructive", note: { en: "Error / irreversible", zh: "错误与危险操作" } },
]

const STATUS_ROLE_ROWS: { pattern: string; controls: LocalizedCopy; usedBy: LocalizedCopy }[] = [
  {
    pattern: "bg-{role} text-{role}-foreground",
    controls: { en: "Solid button or badge fill paired with its accessible label ink.", zh: "实心填充及对应高对比度前景文字（禁止写死 `text-white`）。" },
    usedBy: { en: "Button (default, destructive), Checkbox checked, Switch checked", zh: "Button（default、destructive）、Checkbox / Switch 选中态" },
  },
  {
    pattern: "hover:bg-{role}-hover",
    controls: { en: "Calibrated hover state for solid fills (never `/90` opacity).", zh: "实心按钮悬停态（不要用 `/90` 透明度替代）。" },
    usedBy: { en: "Primary Button, Destructive Button, AlertDialog confirm", zh: "Primary Button、Destructive Button、AlertDialog 确认按钮" },
  },
  {
    pattern: "bg-{role}-subtle text-{role}-text",
    controls: { en: "Soft tinted container with readable colored label and icon.", zh: "柔和浅底填充配合可读彩色文字与图标。" },
    usedBy: { en: "Alert, Banner, Badge, ToolApproval, FileDiff additions/deletions, StatusBar", zh: "Alert、Banner、Badge、ToolApproval、FileDiff 增删行、StatusBar" },
  },
  {
    pattern: "border-{role}-border",
    controls: { en: "Translucent tinted border around status callouts.", zh: "状态提示框或告警条的半透明彩色边线。" },
    usedBy: { en: "Alert, Banner, invalid Input / Field state", zh: "Alert、Banner、Field 校验错误态" },
  },
]

const CHART_SWATCHES = Array.from({ length: 8 }, (_, i) => ({
  token: `--chart-${i + 1}`,
  bgClass: `bg-chart-${i + 1}`,
}))

const TAG_HUES = [
  { name: "gray", bg: "bg-tag-gray-bg", text: "text-tag-gray-text" },
  { name: "brown", bg: "bg-tag-brown-bg", text: "text-tag-brown-text" },
  { name: "orange", bg: "bg-tag-orange-bg", text: "text-tag-orange-text" },
  { name: "yellow", bg: "bg-tag-yellow-bg", text: "text-tag-yellow-text" },
  { name: "green", bg: "bg-tag-green-bg", text: "text-tag-green-text" },
  { name: "blue", bg: "bg-tag-blue-bg", text: "text-tag-blue-text" },
  { name: "purple", bg: "bg-tag-purple-bg", text: "text-tag-purple-text" },
  { name: "pink", bg: "bg-tag-pink-bg", text: "text-tag-pink-text" },
  { name: "red", bg: "bg-tag-red-bg", text: "text-tag-red-text" },
] as const

const SHADOW_ROWS: { utility: string; token: string; controls: LocalizedCopy; usedBy: LocalizedCopy }[] = [
  {
    utility: "shadow-border",
    token: "--shadow-border",
    controls: { en: "Flat 1px inset hairline with zero drop shadow.", zh: "无投影的 1px 内描边细线。" },
    usedBy: { en: "Card (resting), CodeBlock, Table wrapper, Swatches, Kbd, Badge (chip)", zh: "Card（静息态）、CodeBlock、表格外框、色块、Kbd、Badge（chip）" },
  },
  {
    utility: "shadow-raised / shadow-default",
    token: "--shadow-default",
    controls: { en: "Subtle elevation with 0.5px inset hairline.", zh: "内置 0.5px 内描边的轻量浮起层级。" },
    usedBy: { en: "Outline Button, Select trigger, Active SegmentedControl thumb, Active QuickTab, Bento tiles", zh: "Outline Button、Select 触发器、SegmentedControl 滑块、激活 QuickTab、Bento 卡片" },
  },
  {
    utility: "shadow-raised-hover / shadow-pressed",
    token: "--skeuo-raised-hover / -pressed",
    controls: { en: "Hover lift and tactile press state for raised controls.", zh: "浮起控件的悬停强化与按压下沉反馈。" },
    usedBy: { en: "Interactive Card, Outline Button, SearchButton", zh: "可点击 Card、Outline Button、SearchButton" },
  },
  {
    utility: "shadow-well",
    token: "--skeuo-well",
    controls: { en: "Inset field ring for inputs and recessed tracks.", zh: "输入框与凹槽轨道的 1px 内框。" },
    usedBy: { en: "Input, Textarea, InputGroup, Switch track, Slider track", zh: "Input、Textarea、InputGroup、Switch 轨道、Slider 轨道" },
  },
  {
    utility: "shadow-surface / shadow-lg",
    token: "--shadow-lg",
    controls: { en: "Medium floating elevation for anchored popups.", zh: "锚点弹出层的中等悬浮阴影。" },
    usedBy: { en: "Menu, ContextMenu, Popover, Select popup, Combobox popup, HoverCard, Toast", zh: "Menu、ContextMenu、Popover、Select 列表、Combobox、HoverCard、Toast" },
  },
  {
    utility: "shadow-xl",
    token: "--shadow-xl",
    controls: { en: "Deep modal elevation over a dimmed backdrop.", zh: "模态遮罩之上的最高弹窗阴影。" },
    usedBy: { en: "Dialog, AlertDialog, Drawer, BottomSheet, CommandPalette", zh: "Dialog、AlertDialog、Drawer、BottomSheet、CommandPalette" },
  },
]

const RADIUS_ROWS: { utility: string; token: string; computed: string; usedBy: LocalizedCopy }[] = [
  { utility: "rounded-xs", token: "--radius-xs", computed: "2px", usedBy: { en: "Inline highlights, micro indicators, progress segments", zh: "行内高亮、微标点、分段条" } },
  { utility: "rounded-sm / rounded-control-sm", token: "--radius-sm", computed: "4px", usedBy: { en: "Checkbox, Kbd, xs Button, compact Badge, Tag", zh: "Checkbox、Kbd、xs 按钮、小号徽章、标签" } },
  { utility: "rounded-md / rounded-control-md", token: "--radius-md", computed: "6px", usedBy: { en: "sm Button, sm Input, Sidebar links, MenuItem rows", zh: "sm 按钮、sm 输入框、侧栏行、菜单项" } },
  { utility: "rounded-lg / rounded-control", token: "--radius-lg (--radius)", computed: "8px", usedBy: { en: "Default Button, Input, Select, Tabs, SegmentedControl, Sidebar rows", zh: "默认 Button、Input、Select、Tabs、SegmentedControl、侧栏导航" } },
  { utility: "rounded-compact / rounded-xl", token: "--radius-xl (--radius-compact)", computed: "10px", usedBy: { en: "Compact Card, Alert, Banner, Toolbar", zh: "紧凑 Card、Alert、Banner、Toolbar" } },
  { utility: "rounded-panel / rounded-2xl", token: "--radius-2xl (--radius-panel)", computed: "12px", usedBy: { en: "Standard Card, Popover, Menu, CodeBlock, DataTable, Diagram", zh: "标准 Card、Popover、Menu、CodeBlock、DataTable、Diagram" } },
  { utility: "rounded-3xl / rounded-shell", token: "--radius-3xl (--radius-max)", computed: "16px cap", usedBy: { en: "Dialog, Drawer, BottomSheet, CommandPalette, AppShell inset panel, Bento tiles", zh: "Dialog、Drawer、BottomSheet、CommandPalette、AppShell 主面板、Bento 卡片" } },
]

const COMPONENT_TOKEN_ROWS: { token: string; utility: string; computed: string; usedBy: LocalizedCopy }[] = [
  {
    token: "--radius-checkbox / --radius-checkbox-sm / --radius-checkbox-lg",
    utility: "rounded-checkbox / rounded-checkbox-sm / rounded-checkbox-lg",
    computed: "4px / 3px / 4.8px",
    usedBy: { en: "Checkbox and MultiSelect check marks", zh: "Checkbox 与 MultiSelect 勾选项" },
  },
  {
    token: "--radius-control-kbd / --radius-control-well",
    utility: "rounded-control-kbd / rounded-control-well",
    computed: "2px / 6px",
    usedBy: { en: "Key caps inside controls, Slider track well", zh: "控件内键帽、Slider 轨道槽" },
  },
  {
    token: "--radius-folder / --radius-folder-inner",
    utility: "rounded-folder / rounded-folder-inner",
    computed: "16px cap / 8px",
    usedBy: { en: "CardFolder pocket and its dashed inner outline", zh: "CardFolder 卡包与内侧虚线框" },
  },
  {
    token: "--radius-tab",
    utility: "rounded-tab",
    computed: "8px (var(--radius))",
    usedBy: { en: "Tabs default chips, CommandGroup tabs, AppShellSidebarQuickTab", zh: "Tabs 默认标签、CommandGroup 标签、AppShellSidebarQuickTab" },
  },
  {
    token: "--radius-tab-track / --radius-tab-track-xs",
    utility: "frame-tab-track / frame-tab-track-xs",
    computed: "12px / 10px",
    usedBy: { en: "Tabs default track and CommandGroup frame (tab radius + 4px / 2px inset)", zh: "Tabs 默认轨道与 CommandGroup 外框（标签圆角 + 4px / 2px 内缩）" },
  },
  {
    token: "--select-item-gap",
    utility: "not-first:mt-(--select-item-gap)",
    computed: "2px (--spacing × 0.5)",
    usedBy: { en: "Vertical gap between adjacent Select items", zh: "相邻 Select 项的垂直间距" },
  },
]

const FONT_ROWS: { token: string; utility: string; family: string; usedBy: LocalizedCopy }[] = [
  {
    token: "--font-sans",
    utility: "font-sans",
    family: "Inter + system UI / CJK",
    usedBy: { en: "Default UI body, labels, buttons, inputs, menu rows", zh: "默认界面正文、标签、按钮、输入框与菜单行" },
  },
  {
    token: "--font-heading",
    utility: "font-heading",
    family: "Inter (aliases --heading-font)",
    usedBy: { en: "PageHeader, Dialog title, AlertDialog title, EmptyState, Card headings", zh: "PageHeader、Dialog / AlertDialog 标题、EmptyState、区块标题" },
  },
  {
    token: "--font-mono",
    utility: "font-mono",
    family: "JetBrains Mono Variable",
    usedBy: { en: "CodeBlock, CommandCopy, Kbd, Terminal, FileDiff, SchemaTree types", zh: "CodeBlock、CommandCopy、Kbd、Terminal、FileDiff、SchemaTree 类型" },
  },
  {
    token: "--font-serif",
    utility: "font-serif",
    family: "Newsreader + Noto Serif SC",
    usedBy: { en: "Optional editorial prose inside Typeset", zh: "Typeset 长文与编辑排版场景" },
  },
]

const TYPE_ROWS: { utility: string; size: string; usedBy: LocalizedCopy }[] = [
  { utility: "text-ui-2xs", size: "10px / 14px", usedBy: { en: "Tiny status chips, compact chart axis ticks", zh: "极小状态标签、图表刻度文字" } },
  { utility: "text-ui-xs", size: "11px / 14px", usedBy: { en: "Badge, Kbd, sidebar section labels, metadata, timestamps", zh: "Badge、Kbd、侧栏分组标题、时间戳与元数据" } },
  { utility: "text-ui-sm", size: "12px / 16px", usedBy: { en: "Table headers, Field helper text, sm Button, Breadcrumb, Tooltips", zh: "表头、Field 辅助说明、sm 按钮、面包屑、Tooltip" } },
  { utility: "text-ui", size: "13px / 18px", usedBy: { en: "Default desktop UI text: Button, Input, MenuItem, Sidebar row, Table cell", zh: "桌面默认字号：Button、Input、MenuItem、侧栏行、表格单元格" } },
  { utility: "text-ui-lg", size: "14px / 20px", usedBy: { en: "Card title, Dialog title, SettingsSection title, lg Button", zh: "Card 标题、Dialog 标题、SettingsSection 标题、lg 按钮" } },
  { utility: "text-xl – text-3xl", size: "20px – 30px", usedBy: { en: "PageHeaderTitle, section headings (pair with font-semibold tracking-tight)", zh: "PageHeaderTitle 与页面主标题（配合 font-semibold tracking-tight）" } },
]

const UTILITY_ROWS: { utility: string; controls: LocalizedCopy; usedBy: LocalizedCopy }[] = [
  {
    utility: "frame-{size} frame-p-{n} + rounded-inner",
    controls: { en: "Computes exact concentric child radius (`outer − padding`) via CSS variables.", zh: "通过 CSS 变量自动推导子元素同心圆角（`外圆角 − 内边距`）。" },
    usedBy: { en: "Card (inset), CodeBlock, Command, Menu, Dialog, AppShell", zh: "Card（inset）、CodeBlock、Command、Menu、Dialog、AppShell" },
  },
  {
    utility: "frame-hairline",
    controls: { en: "Draws an inset 1px hairline in `::after` above overflow-clipped children.", zh: "在 `::after` 顶层绘制 1px 内描边，不被 `overflow-hidden` 内容遮盖。" },
    usedBy: { en: "SettingsSection, SwipeableList, EmailEditor, FileDiff", zh: "SettingsSection、SwipeableList、EmailEditor、FileDiff" },
  },
  {
    utility: "media-outline",
    controls: { en: "Neutral 1px inset ring around photos and videos so pale edges stay crisp.", zh: "为图片和视频添加中性 1px 内框，防止浅色边缘融进白底。" },
    usedBy: { en: "Avatar, AspectRatio, ImageGeneration, Carousel", zh: "Avatar、AspectRatio、ImageGeneration、Carousel" },
  },
  {
    utility: "icon-bold / icon-regular",
    controls: { en: "Scales `lucide-react` stroke from 1.75px to 2.1px beside semibold text.", zh: "配合 semibold 标题将 Lucide 图标描边从 1.75px 调至 2.1px。" },
    usedBy: { en: "Badge, PageHeaderTitle, DrawerTitle, Card headers", zh: "Badge、PageHeaderTitle、DrawerTitle、卡片标题" },
  },
  {
    utility: "scrollbar-none / scrollbar-thin / scroll-fade-y",
    controls: { en: "Hides or slims scrollbars and adds soft top/bottom scroll fades.", zh: "隐藏或收窄滚动条，并为纵向滚动区域添加上下边缘渐隐。" },
    usedBy: { en: "SidebarNav, AppShellSidebarContent, ScrollArea, DataTable", zh: "SidebarNav、AppShellSidebarContent、ScrollArea、DataTable" },
  },
  {
    utility: "typeset typeset-docs / not-typeset",
    controls: { en: "Rhythmic spacing for long-form prose; `not-typeset` isolates embedded UI.", zh: "为长文排版提供统一样式，`not-typeset` 用于隔离嵌入组件。" },
    usedBy: { en: "Docs guides, StreamingResponse, Block Editor previews", zh: "文档正文、StreamingResponse、块编辑器输出" },
  },
]

export type StylingData = {
  nav: DocNav
  code: {
    override: string
    fonts: string
  }
}

export default function StylingPage({ site, data }: { site: SiteProps; data: StylingData }) {
  return (
    <SiteRoot {...site}>
      <StylingContent data={data} />
    </SiteRoot>
  )
}

function StylingContent({ data }: { data: StylingData }) {
  const toast = useToast()
  const t = useT()

  const copyToken = async (token: string) => {
    try {
      await navigator.clipboard.writeText(`var(${token})`)
      toast.add({ title: `var(${token})`, description: t(siteCopy("Copied")), type: "success" })
    } catch {
      // clipboard blocked
    }
  }

  return (
    <GuidePage href="/docs/styling" nav={data.nav}>
      <p className="text-muted-foreground">
        <T
          en={
            <>
              PaneUI styles every component through semantic CSS variables declared in <Code>:root</Code> and{" "}
              <Code>.dark</Code>, mapped into Tailwind CSS 4 utilities via <Code>@theme inline</Code>. Surfaces stay
              opaque, state fills stay translucent, and every shadow bundles its own inset hairline so light and dark
              modes stay crisp without doubling borders.
            </>
          }
          zh={
            <>
              PaneUI 通过 <Code>:root</Code> 与 <Code>.dark</Code> 中的语义化 CSS 变量以及 Tailwind CSS 4 的{" "}
              <Code>@theme inline</Code> 驱动全部组件样式。面板表面保持不透明、交互态使用半透明填充，且每一级阴影均自带内描边，在浅色与深色模式下都无需叠加额外边框。
            </>
          }
        />
      </p>

      {/* 1. Token convention */}
      <section className="flex flex-col gap-4">
        <GuideH2 id="token-convention">
          <T en="Token convention" zh="变量约定" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Surface tokens omit the <Code>-background</Code> suffix and pair with <Code>-foreground</Code> (for
                example <Code>bg-card text-card-foreground</Code> or <Code>bg-primary text-primary-foreground</Code>).
                Override variables in your stylesheet to restyle every component at once.
              </>
            }
            zh={
              <>
                表面令牌省略 <Code>-background</Code> 后缀，并与 <Code>-foreground</Code> 成对使用（如{" "}
                <Code>bg-card text-card-foreground</Code>、<Code>bg-primary text-primary-foreground</Code>）。在你的样式表中覆盖这些变量即可全局调整所有组件外观。
              </>
            }
          />
        </p>
        <StaticCode html={data.code.override} filename="globals.css" language="css" />
      </section>

      {/* 2. Colors & surfaces */}
      <section className="flex flex-col gap-5">
        <GuideH2 id="colors">
          <T en="Colors & surfaces" zh="颜色与表面" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Neutral surfaces step cleanly from the outer shell (<Code>--shell</Code>) to inset sheets (
                <Code>--surface-recessed</Code>), resting cards (<Code>--card</Code>), and floating overlays (
                <Code>--popover</Code>). Click any swatch to copy its variable.
              </>
            }
            zh={
              <>
                中性表面从外层外壳（<Code>--shell</Code>）逐级过渡到内嵌工作区（<Code>--surface-recessed</Code>）、卡片（
                <Code>--card</Code>）和浮层（<Code>--popover</Code>）。点击色块可复制变量。
              </>
            }
          />
        </p>

        <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {SURFACE_SWATCHES.map((s) => (
            <button
              key={s.token}
              type="button"
              onClick={() => copyToken(s.token)}
              className="group flex cursor-pointer flex-col gap-2 rounded-2xl bg-card p-3 text-start shadow-raised transition-shadow outline-none hover:shadow-raised-hover focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={`block h-11 w-full rounded-inner shadow-border ${s.bgClass}`} />
              <span className="flex items-center justify-between gap-1 font-mono text-ui-xs text-foreground">
                <span className="truncate">{s.token}</span>
                <CopyIcon className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="text-ui-xs text-muted-foreground">{t(s.note)}</span>
            </button>
          ))}
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>What it controls</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {SURFACE_ROWS.map((row) => (
              <SimpleTableRow key={row.token}>
                <SimpleTableCell variant="code">{row.token}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.utility}</SimpleTableCell>
                <SimpleTableCell>{t(row.controls)}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <GuideH3 id="ink-and-fills">
          <T en="Ink, state fills & borders" zh="文字、状态填充与边框" />
        </GuideH3>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                <Code>secondary</Code>, <Code>muted</Code>, and <Code>accent</Code> alias the translucent ink fills (
                <Code>--fill-hover</Code>, <Code>--fill-active</Code>). Use them for interactive states, never for
                floating panels or dialogs.
              </>
            }
            zh={
              <>
                <Code>secondary</Code>、<Code>muted</Code> 与 <Code>accent</Code> 指向半透明填充（
                <Code>--fill-hover</Code>、<Code>--fill-active</Code>），仅用于悬停/选中态，不可用作浮层或弹窗底色。
              </>
            }
          />
        </p>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>What it controls</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {INK_FILL_ROWS.map((row) => (
              <SimpleTableRow key={row.token}>
                <SimpleTableCell variant="code">{row.token}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.utility}</SimpleTableCell>
                <SimpleTableCell>{t(row.controls)}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <GuideH3 id="status-roles">
          <T en="Primary & status roles" zh="主色与状态色" />
        </GuideH3>
        <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {STATUS_SWATCHES.map((s) => (
            <button
              key={s.token}
              type="button"
              onClick={() => copyToken(s.token)}
              className="group flex cursor-pointer flex-col gap-2 rounded-2xl bg-card p-3 text-start shadow-raised transition-shadow outline-none hover:shadow-raised-hover focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={`block h-10 w-full rounded-inner shadow-border ${s.bgClass}`} />
              <span className="font-mono text-ui-xs text-foreground">{s.token}</span>
              <span className="text-ui-xs text-muted-foreground">{t(s.note)}</span>
            </button>
          ))}
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Pattern</SimpleTableHead>
              <SimpleTableHead>What it controls</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {STATUS_ROLE_ROWS.map((row) => (
              <SimpleTableRow key={row.pattern}>
                <SimpleTableCell variant="code">{row.pattern}</SimpleTableCell>
                <SimpleTableCell>{t(row.controls)}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <GuideH3 id="charts-and-tags">
          <T en="Chart & tag palettes" zh="图表与标签色板" />
        </GuideH3>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Charts always read <Code>--chart-1</Code> through <Code>--chart-8</Code> in order (used by{" "}
                <Code>TrendChart</Code>, <Code>DonutChart</Code>, <Code>BarList</Code>, <Code>Treemap</Code>,{" "}
                <Code>FunnelChart</Code>, and <Code>Sparkline</Code>). Categorical tags use the nine{" "}
                <Code>--tag-*-text/bg/fill</Code> sets (used by <Code>Badge</Code>, <Code>SwatchPicker</Code>, and
                workspace avatars).
              </>
            }
            zh={
              <>
                图表按顺序使用 <Code>--chart-1</Code> 至 <Code>--chart-8</Code>（适用于 <Code>TrendChart</Code>、
                <Code>DonutChart</Code>、<Code>BarList</Code>、<Code>Treemap</Code>、<Code>FunnelChart</Code> 与{" "}
                <Code>Sparkline</Code>）。分类标签使用九组 <Code>--tag-*-text/bg/fill</Code>（适用于{" "}
                <Code>Badge</Code>、<Code>SwatchPicker</Code> 与工作区标识）。
              </>
            }
          />
        </p>

        <div data-md-skip className="flex flex-col gap-3 rounded-2xl bg-card p-4 shadow-border">
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {CHART_SWATCHES.map((c) => (
              <button
                key={c.token}
                type="button"
                onClick={() => copyToken(c.token)}
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-control p-1 outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className={`block h-7 w-full rounded-sm shadow-border ${c.bgClass}`} />
                <span className="font-mono text-ui-2xs text-muted-foreground">{c.token.replace("--", "")}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
            {TAG_HUES.map((hue) => (
              <span
                key={hue.name}
                className={`inline-flex h-5 items-center rounded-control-sm px-2 text-ui-xs font-medium ${hue.bg} ${hue.text}`}
              >
                {hue.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Elevation & Shadows */}
      <section className="flex flex-col gap-4">
        <GuideH2 id="shadows">
          <T en="Elevation & shadows" zh="阴影与层级" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Each shadow token includes a 0.5px–1px inset hairline inside <Code>box-shadow</Code>. Never combine a
                CSS <Code>border</Code> class with <Code>shadow-border</Code>, <Code>shadow-raised</Code>,{" "}
                <Code>shadow-surface</Code>, or <Code>shadow-xl</Code>—doing so doubles the stroke. Use{" "}
                <Code>border-border</Code> only for internal dividers.
              </>
            }
            zh={
              <>
                每一级阴影都在 <Code>box-shadow</Code> 中内置了 0.5px–1px 的内描边。切勿在 <Code>shadow-border</Code>、
                <Code>shadow-raised</Code>、<Code>shadow-surface</Code> 或 <Code>shadow-xl</Code> 上叠加 CSS{" "}
                <Code>border</Code>，内部区域分隔请仅使用 <Code>border-border</Code>。
              </>
            }
          />
        </p>

        <div data-md-skip className="grid grid-cols-1 gap-3 rounded-3xl bg-shell p-4 shadow-border sm:grid-cols-2">
          <div className="flex h-24 flex-col justify-between rounded-2xl bg-card p-4 shadow-border">
            <code className="font-mono text-ui-xs text-foreground">shadow-border</code>
            <span className="text-ui-xs text-muted-foreground">Card, CodeBlock, Table frame</span>
          </div>
          <div className="flex h-24 flex-col justify-between rounded-2xl bg-card p-4 shadow-raised">
            <code className="font-mono text-ui-xs text-foreground">shadow-raised / shadow-default</code>
            <span className="text-ui-xs text-muted-foreground">Outline Button, Select, Active tab</span>
          </div>
          <div className="flex h-24 flex-col justify-between rounded-2xl bg-popover p-4 shadow-surface">
            <code className="font-mono text-ui-xs text-foreground">shadow-surface / shadow-lg</code>
            <span className="text-ui-xs text-muted-foreground">Menu, Popover, Combobox, Toast</span>
          </div>
          <div className="flex h-24 flex-col justify-between rounded-2xl bg-popover p-4 shadow-xl">
            <code className="font-mono text-ui-xs text-foreground">shadow-xl</code>
            <span className="text-ui-xs text-muted-foreground">Dialog, Drawer, CommandPalette</span>
          </div>
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>What it controls</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {SHADOW_ROWS.map((row) => (
              <SimpleTableRow key={row.utility}>
                <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.token}</SimpleTableCell>
                <SimpleTableCell>{t(row.controls)}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>
      </section>

      {/* 4. Radius & Concentric Nesting */}
      <section className="flex flex-col gap-4">
        <GuideH2 id="radius">
          <T en="Radius & concentric nesting" zh="圆角与同心嵌套" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Every corner derives from <Code>--radius: 0.5rem</Code> (8px) and caps at{" "}
                <Code>--radius-max: 1rem</Code> (16px). Reserve <Code>rounded-full</Code> strictly for circular items
                such as avatars, dots, switches, slider thumbs, and round icon buttons.
              </>
            }
            zh={
              <>
                所有圆角均从基准值 <Code>--radius: 0.5rem</Code>（8px）推导，上限严格限制在{" "}
                <Code>--radius-max: 1rem</Code>（16px）。<Code>rounded-full</Code> 仅用于头像、状态点、开关、滑块圆钮等正圆元素。
              </>
            }
          />
        </p>

        <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {RADIUS_ROWS.map((r) => {
            const firstClass = r.utility.split(" ")[0]
            return (
              <div key={r.token} className="flex flex-col gap-2 rounded-2xl bg-card p-3.5 shadow-border">
                <div className={`h-12 w-full bg-surface-sunken shadow-border ${firstClass}`} />
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-ui-xs text-foreground">{firstClass.replace("rounded-", "")}</code>
                  <span className="text-ui-xs text-muted-foreground tabular-nums">{r.computed}</span>
                </div>
              </div>
            )
          })}
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>Computed</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {RADIUS_ROWS.map((row) => (
              <SimpleTableRow key={row.token}>
                <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.token}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.computed}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <GuideH3 id="component-tokens">
          <T en="Component geometry tokens" zh="组件几何变量" />
        </GuideH3>
        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>Computed</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {COMPONENT_TOKEN_ROWS.map((row) => (
              <SimpleTableRow key={row.token}>
                <SimpleTableCell variant="code">{row.token}</SimpleTableCell>
                <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.computed}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <GuideH3 id="concentric-nesting">
          <T en="Concentric nesting" zh="同心嵌套" />
        </GuideH3>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Inner corners follow <Code>inner = max(outer - padding, 0)</Code>. Put <Code>frame-*</Code> and{" "}
                <Code>frame-p-*</Code> on the container and <Code>rounded-inner</Code> on the child (or{" "}
                <Code>frame-inner</Code> if that child pads another level).
              </>
            }
            zh={
              <>
                嵌套圆角遵循 <Code>内圆角 = max(外圆角 - 内边距, 0)</Code>。外容器添加 <Code>frame-*</Code> 与{" "}
                <Code>frame-p-*</Code>，子元素添加 <Code>rounded-inner</Code>（若子元素本身还要再嵌套一层则用{" "}
                <Code>frame-inner</Code>）。
              </>
            }
          />
        </p>

        <div data-md-skip className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="frame-3xl frame-p-1 bg-card shadow-raised">
            <div className="flex h-24 flex-col justify-between rounded-inner bg-surface-recessed p-4 shadow-border">
              <code className="font-mono text-ui-xs text-foreground">frame-3xl frame-p-1 → rounded-inner</code>
              <span className="text-ui-xs text-muted-foreground tabular-nums">16px outer − 4px pad = 12px inner</span>
            </div>
          </div>
          <div className="frame-2xl frame-p-1.5 bg-card shadow-raised">
            <div className="flex h-24 flex-col justify-between rounded-inner bg-surface-recessed p-4 shadow-border">
              <code className="font-mono text-ui-xs text-foreground">frame-2xl frame-p-1.5 → rounded-inner</code>
              <span className="text-ui-xs text-muted-foreground tabular-nums">12px outer − 6px pad = 6px inner</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Typography & Fonts */}
      <section className="flex flex-col gap-4">
        <GuideH2 id="typography">
          <T en="Typography & fonts" zh="字体与排版" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                PaneUI tunes desktop screens around a 13px baseline (<Code>text-ui</Code>) with <Code>font-medium</Code>{" "}
                for controls, <Code>font-semibold</Code> for titles, <Code>text-balance</Code> on headings, and{" "}
                <Code>tabular-nums</Code> on counters, timers, and numeric table columns.
              </>
            }
            zh={
              <>
                PaneUI 以 13px（<Code>text-ui</Code>）作为桌面端默认字号：控件使用 <Code>font-medium</Code>，标题使用{" "}
                <Code>font-semibold</Code> 与 <Code>text-balance</Code>，变化或对齐的数值使用 <Code>tabular-nums</Code>。
              </>
            }
          />
        </p>

        <div data-md-skip className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 rounded-2xl bg-card p-4 shadow-border">
            <span className="text-ui-xs text-muted-foreground">Sans · --font-sans</span>
            <span className="font-sans text-lg font-medium text-foreground">Desktop-density interface copy 0123</span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl bg-card p-4 shadow-border">
            <span className="text-ui-xs text-muted-foreground">Mono · --font-mono</span>
            <span className="font-mono text-ui-lg text-foreground">npx shadcn@latest add @paneui/theme</span>
          </div>
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Token</SimpleTableHead>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>Family</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {FONT_ROWS.map((row) => (
              <SimpleTableRow key={row.token}>
                <SimpleTableCell variant="code">{row.token}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.utility}</SimpleTableCell>
                <SimpleTableCell>{row.family}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>

        <StaticCode html={data.code.fonts} filename="globals.css" language="css" />

        <GuideH3 id="ui-type-scale">
          <T en="UI type scale" zh="界面字号层级" />
        </GuideH3>
        <div data-md-skip className="flex flex-col divide-y divide-border overflow-hidden rounded-2xl bg-card shadow-border">
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className="font-heading text-2xl font-semibold tracking-tight text-balance">Page Heading</span>
            <code className="font-mono text-ui-xs text-muted-foreground">text-2xl font-semibold</code>
          </div>
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className="text-ui-lg font-medium">Card & Dialog Title</span>
            <code className="font-mono text-ui-xs text-muted-foreground">text-ui-lg font-medium</code>
          </div>
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className="text-ui">Default desktop control, table cell, and menu row</span>
            <code className="font-mono text-ui-xs text-muted-foreground">text-ui</code>
          </div>
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className="text-ui-sm text-muted-foreground">Helper text, table header, and compact label</span>
            <code className="font-mono text-ui-xs text-muted-foreground">text-ui-sm</code>
          </div>
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className="text-ui-xs text-fg-tertiary">Section label, badge, and shortcut hint</span>
            <code className="font-mono text-ui-xs text-muted-foreground">text-ui-xs</code>
          </div>
        </div>

        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>Size / Leading</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {TYPE_ROWS.map((row) => (
              <SimpleTableRow key={row.utility}>
                <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{row.size}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>
      </section>

      {/* 6. Utilities */}
      <section className="flex flex-col gap-4">
        <GuideH2 id="utilities">
          <T en="Helper utilities" zh="内置样式工具" />
        </GuideH2>
        <p className="text-muted-foreground">
          <T
            en="The theme stylesheet also ships focused utility classes used across PaneUI components and layouts."
            zh="主题样式表还内置了一组高频工具类，直接用于组件和页面布局。"
          />
        </p>
        <SimpleTable>
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead>Utility</SimpleTableHead>
              <SimpleTableHead>What it does</SimpleTableHead>
              <SimpleTableHead>Used by</SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {UTILITY_ROWS.map((row) => (
              <SimpleTableRow key={row.utility}>
                <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                <SimpleTableCell>{t(row.controls)}</SimpleTableCell>
                <SimpleTableCell>{t(row.usedBy)}</SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>
      </section>
    </GuidePage>
  )
}
