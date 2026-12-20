"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon, BoxIcon, CheckIcon, CommandIcon, CopyIcon, LayersIcon, LayoutGridIcon, ListIcon, PlusIcon, SearchIcon, SparklesIcon, TerminalIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { useOpenSiteSearch } from "@/components/docs/site-shell"
import { T, useT } from "@/lib/site-locale"
import Link from "@/shims/link"
import { useRouter } from "@/shims/navigation"
import { AgentComposer } from "@paneui/ui/blocks/agent-composer/agent-composer"
import { AppShell, AppShellMainHeader, AppShellSidebar, AppShellSidebarContent, AppShellSidebarFooter, AppShellSidebarGroup, AppShellSidebarGroupLabel, AppShellSidebarItem, AppShellSidebarMenu, AppShellTrigger } from "@paneui/ui/components/app-shell"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Checkbox } from "@paneui/ui/components/checkbox"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@paneui/ui/components/command"
import { EmptyState, EmptyStateTitle } from "@paneui/ui/components/empty-state"
import { Label } from "@paneui/ui/components/label"
import { Progress } from "@paneui/ui/components/progress"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"
import s from "./landing-page.module.css"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"
const INSTALL_COMMAND = "npx shadcn@latest add @paneui/button"

function ButtonBench() {
  const [variant, setVariant] = React.useState("default")
  const [icon, setIcon] = React.useState(true)
  const [created, setCreated] = React.useState(false)
  const t = useT()
  return <>
    <div className={s.buttonStage}>
      <div className={s.specimen} role="status"><Button variant={variant as "default" | "outline" | "secondary"} onClick={() => setCreated(!created)}>{icon && (created ? <CheckIcon data-icon="inline-start" /> : <PlusIcon data-icon="inline-start" />)}{created ? <T en="Project created" zh="项目已创建" /> : <T en="Create project" zh="创建项目" />}</Button></div>
    </div>
    <div className={s.benchControls}>
      <SegmentedControl size="sm" value={variant} onValueChange={setVariant} aria-label={t({ en: "Button appearance", zh: "按钮外观" })}><SegmentedControlItem value="default"><T en="Solid" zh="实心" /></SegmentedControlItem><SegmentedControlItem value="outline"><T en="Outline" zh="描边" /></SegmentedControlItem><SegmentedControlItem value="secondary"><T en="Soft" zh="柔和" /></SegmentedControlItem></SegmentedControl>
      <Label className={s.iconOption}><T en="Icon" zh="图标" /><Switch size="sm" checked={icon} onCheckedChange={setIcon} /></Label>
    </div>
  </>
}

function CommandBench() {
  const router = useRouter()
  const t = useT()
  return <div className={s.commandStage}><Command className={s.command}>
    <CommandInput placeholder={t({ en: "Search components…", zh: "搜索组件…" })} />
    <CommandList><CommandEmpty><T en="No components found." zh="未找到组件。" /></CommandEmpty><CommandGroup>
      <CommandItem value="app-shell" keywords={["App shell", "应用框架"]} onSelect={() => router.push("/docs/app-shell")}><LayersIcon /><T en="App shell" zh="应用框架" /><CommandShortcut>↵</CommandShortcut></CommandItem>
      <CommandItem value="button" keywords={["Button", "按钮"]} onSelect={() => router.push("/docs/button")}><BoxIcon /><T en="Button" zh="按钮" /></CommandItem>
      <CommandItem value="agent-composer" keywords={["Agent composer", "智能体输入框"]} onSelect={() => router.push("/docs/agent-composer")}><SparklesIcon /><T en="Agent composer" zh="智能体输入框" /></CommandItem>
    </CommandGroup></CommandList>
  </Command></div>
}

function ComposerBench() {
  const [sent, setSent] = React.useState(false)
  const t = useT()
  return <div className={s.composerStage}><SparklesIcon size={26} strokeWidth={1.3} aria-hidden="true" /><AgentComposer placeholder={t({ en: "What would you like to build?", zh: "你想构建什么？" })} onSubmit={() => setSent(true)} toolbarStart={<span className={s.composerModel}>PaneUI Agent</span>} /><span className={s.composerStatus} role="status">{sent ? t({ en: "Message sent.", zh: "已发送。" }) : ""}</span></div>
}

function ComponentBench() {
  const t = useT()
  const [tab, setTab] = React.useState("button")
  return <div className={s.bench}>
    <div className={s.benchTitle}><span><span className={s.liveDot} /><T en="The component bench" zh="组件工作台" /></span></div>
    <Tabs value={tab} onValueChange={(value) => setTab(String(value))} className={s.benchTabs}>
      <TabsList variant="underline" className={s.benchTabList} aria-label={t({ en: "Component preview", zh: "组件预览" })}><TabsTab value="button"><BoxIcon /><T en="Button" zh="按钮" /></TabsTab><TabsTab value="command"><CommandIcon /><T en="Command" zh="命令" /></TabsTab><TabsTab value="composer"><SparklesIcon /><T en="Composer" zh="输入框" /></TabsTab></TabsList>
      <TabsPanel value="button" className={s.benchPanel}><ButtonBench /></TabsPanel><TabsPanel value="command" className={s.benchPanel}><CommandBench /></TabsPanel><TabsPanel value="composer" className={s.benchPanel}><ComposerBench /></TabsPanel>
    </Tabs>
    <div className={s.benchFooter}><Link href={`/docs/${tab === "composer" ? "agent-composer" : tab}`}><T en="Explore" zh="探索" /><ArrowUpRightIcon size={12} /></Link></div>
  </div>
}

const INITIAL_TASKS = [
  { id: 101, en: "Give the sidebar a little breathing room", zh: "调整侧边栏留白", category: { en: "Design", zh: "设计" }, done: true },
  { id: 102, en: "Make every action keyboard-friendly", zh: "让每项操作都能通过键盘完成", category: { en: "Interaction", zh: "交互" }, done: true },
  { id: 103, en: "Find the right empty state", zh: "设计恰当的空状态", category: { en: "Design", zh: "设计" }, done: false },
  { id: 104, en: "Connect the command menu", zh: "连接命令菜单", category: { en: "Engineering", zh: "开发" }, done: false },
  { id: 105, en: "Ship something worth using", zh: "交付真正好用的产品", category: { en: "Release", zh: "发布" }, done: false },
]

function WorkspacePreview() {
  const t = useT()
  const [tasks, setTasks] = React.useState(INITIAL_TASKS)
  const [filter, setFilter] = React.useState("all")
  const [view, setView] = React.useState("list")
  const completed = tasks.filter((task) => task.done).length
  const visible = tasks.filter((task) => filter === "all" || (filter === "done" ? task.done : !task.done))
  const filters = [
    { id: "all", label: t({ en: "All tasks", zh: "全部任务" }), icon: <LayersIcon />, count: tasks.length },
    { id: "open", label: t({ en: "In progress", zh: "进行中" }), icon: <LayoutGridIcon />, count: tasks.length - completed },
    { id: "done", label: t({ en: "Completed", zh: "已完成" }), icon: <CheckIcon />, count: completed },
  ]
  return <AppShell variant="window" layout="split" shortcut={null} className={s.workspace}>
    <AppShellSidebar collapsible="icon" className={s.workspaceSidebar}>
      <div className={s.workspaceBrand}><span><PaneuiLogo size={22} /><span>Form & Field</span></span><AppShellTrigger /></div>
      <AppShellSidebarContent><AppShellSidebarGroup><AppShellSidebarGroupLabel><T en="Workspace" zh="工作区" /></AppShellSidebarGroupLabel><AppShellSidebarMenu>{filters.map((item) => <AppShellSidebarItem key={item.id} label={item.label} icon={item.icon} badge={item.count} active={filter === item.id} onClick={() => setFilter(item.id)} />)}</AppShellSidebarMenu></AppShellSidebarGroup>
        <div className={s.sidebarProject}><BoxIcon size={18} /><strong><T en="Interface kit" zh="界面工具包" /></strong><Progress value={completed / tasks.length * 100} size="sm" aria-label={t({ en: "Project progress", zh: "项目进度" })} /><span>{completed} / {tasks.length} <T en="complete" zh="已完成" /></span></div>
      </AppShellSidebarContent>
      <AppShellSidebarFooter><Link href="/docs/app-shell" className={s.sidebarLink}><T en="Build this workspace" zh="构建这个工作区" /><ArrowUpRightIcon size={13} /></Link></AppShellSidebarFooter>
    </AppShellSidebar>
    <div className={s.workspaceMain}>
      <AppShellMainHeader className={s.workspaceToolbar}><span><BoxIcon size={14} /><T en="Interface kit" zh="界面工具包" /><span className={s.slash}>/</span><T en="Spring release" zh="春季发布" /></span><Badge variant="chip"><T en="Preview" zh="预览" /></Badge></AppShellMainHeader>
      <div className={s.workspaceBody}>
        <div className={s.projectHeading}><h3><T en="A little closer to launch." zh="离发布，更近一步。" /></h3><Button variant="outline" size="sm" onClick={() => { setTasks((current) => [...current, { id: Math.max(...current.map((task) => task.id)) + 1, en: "A new idea to explore", zh: "一个值得探索的新想法", category: { en: "Design", zh: "设计" }, done: false }]); setFilter("all") }}><PlusIcon data-icon="inline-start" /><T en="Add task" zh="添加任务" /></Button></div>
        <div className={s.viewToolbar}><span>{filters.find((item) => item.id === filter)?.label} <span className={s.taskCount} role="status">{visible.length}</span></span><SegmentedControl size="xs" value={view} onValueChange={setView} aria-label={t({ en: "Task view", zh: "任务视图" })}><SegmentedControlItem value="list" aria-label={t({ en: "List view", zh: "列表视图" })}><ListIcon /></SegmentedControlItem><SegmentedControlItem value="grid" aria-label={t({ en: "Grid view", zh: "网格视图" })}><LayoutGridIcon /></SegmentedControlItem></SegmentedControl></div>
        <div className={s.taskList} data-view={view}>{visible.map((task) => <Label key={task.id} className={s.task} data-complete={task.done}><Checkbox checked={task.done} onCheckedChange={(done) => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done } : item))} /><span className={s.taskId}>FF-{task.id}</span><span className={s.taskName}>{t(task)}</span><span className={s.taskCategory}>{t(task.category)}</span><ArrowUpRightIcon className={s.taskArrow} size={13} aria-hidden="true" /></Label>)}</div>
        {visible.length === 0 && <EmptyState size="sm"><EmptyStateTitle><T en="No tasks in this view." zh="此视图中暂无任务。" /></EmptyStateTitle></EmptyState>}
      </div>
    </div>
  </AppShell>
}

const DIRECTORY = [
  { en: "The essentials", zh: "基础交互", number: "01", links: [{ slug: "button", en: "Button", zh: "按钮" }, { slug: "input", en: "Input", zh: "输入框" }, { slug: "select", en: "Select", zh: "选择器" }, { slug: "switch", en: "Switch", zh: "开关" }, { slug: "checkbox", en: "Checkbox", zh: "复选框" }] },
  { en: "A sense of place", zh: "组织空间", number: "02", links: [{ slug: "app-shell", en: "App shell", zh: "应用框架" }, { slug: "tabs", en: "Tabs", zh: "标签页" }, { slug: "command", en: "Command", zh: "命令菜单" }, { slug: "resizable", en: "Resizable", zh: "可调面板" }, { slug: "file-tree", en: "File tree", zh: "文件树" }] },
  { en: "Room to do more", zh: "拓展可能", number: "03", links: [{ slug: "agent-composer", en: "Agent composer", zh: "智能体输入框" }, { slug: "data-table", en: "Data table", zh: "数据表格" }, { slug: "dialog", en: "Dialog", zh: "对话框" }, { slug: "menu", en: "Menu", zh: "菜单" }, { slug: "tooltip", en: "Tooltip", zh: "提示" }] },
]

function InstallCommand() {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">("idle")
  const t = useT()
  React.useEffect(() => { if (status === "idle") return; const timeout = window.setTimeout(() => setStatus("idle"), 2500); return () => window.clearTimeout(timeout) }, [status])
  return <div className={s.installWrapper}><div className={s.installCommand}><TerminalIcon size={16} aria-hidden="true" /><code>{INSTALL_COMMAND}</code><Button size="icon-sm" variant="ghost" aria-label={status === "copied" ? t({ en: "Command copied", zh: "命令已复制" }) : t({ en: "Copy install command", zh: "复制安装命令" })} onClick={async () => { try { await navigator.clipboard.writeText(INSTALL_COMMAND); setStatus("copied") } catch { setStatus("failed") } }}>{status === "copied" ? <CheckIcon /> : <CopyIcon />}</Button></div><span className={s.copyStatus} role="status">{status === "copied" ? t({ en: "Copied to clipboard.", zh: "已复制到剪贴板。" }) : status === "failed" ? t({ en: "Select the command to copy it manually.", zh: "请选中命令手动复制。" }) : ""}</span></div>
}

export function LandingPage() {
  const t = useT()
  const openSearch = useOpenSiteSearch()
  return <div className={s.page}>
    <a href="#components" className={s.skip}><T en="Skip to components" zh="跳转至组件" /></a>
    <header className={s.header}><div className={s.headerInner}>
      <Link href="/" className={s.brand}><PaneuiLogo size={27} /><span>PaneUI</span></Link>
      <nav className={s.navigation} aria-label={t({ en: "Main navigation", zh: "主导航" })}><Link href="/docs/components"><T en="Components" zh="组件" /></Link><Link href="/blocks"><T en="Blocks" zh="区块" /></Link><Link href="/templates"><T en="Templates" zh="模板" /></Link></nav>
      <div className={s.headerActions}><Button size="icon-sm" variant="ghost" aria-label={t({ en: "Search documentation", zh: "搜索文档" })} onClick={openSearch}><SearchIcon /></Button><span className={s.headerDivider} /><LanguageToggle /><ThemeToggle /><a href={GITHUB_URL} className={s.githubLink} aria-label={t({ en: "PaneUI on GitHub", zh: "在 GitHub 上查看 PaneUI" })}><GithubLogo size={17} /></a></div>
    </div></header>
    <div className={s.content}>
      <section className={s.hero} aria-labelledby="home-title"><div className={s.heroCopy}>
        <h1 id="home-title"><T en={<>Good tools<br />start here<span>.</span></>} zh={<>好工具，<br />从此开始<span>。</span></>} /></h1>
        <p><T en="React components for everyday software." zh="为日常软件而造的 React 组件。" /></p>
        <div className={s.heroActions}><Button size="xl" variant="inverse" nativeButton={false} render={<Link href="/docs/installation" />}><T en="Start building" zh="开始构建" /><ArrowUpRightIcon data-icon="inline-end" /></Button><Link className={s.textLink} href="#components"><T en="Look around" zh="先逛一逛" /><ArrowDownIcon size={14} /></Link></div>
      </div><ComponentBench /></section>
      <section className={s.contextSection} aria-labelledby="context-title"><div className={s.sectionHeading}><h2 id="context-title"><T en="Small pieces. A bigger picture." zh="从小组件，到大构想。" /></h2><Link className={s.textLink} href="/docs/app-shell"><T en="Explore app shell" zh="探索应用框架" /><ArrowUpRightIcon size={14} /></Link></div><WorkspacePreview /></section>
      <section id="components" className={s.directorySection} aria-labelledby="directory-title"><div className={s.sectionHeading}><h2 id="directory-title"><T en="Find your starting point." zh="找到你的起点。" /></h2><Link className={s.textLink} href="/docs/components"><T en="All components" zh="全部组件" /><ArrowRightIcon size={14} /></Link></div><div className={s.directory}>{DIRECTORY.map((group) => <div key={group.number} className={s.directoryGroup}><h3><span>{group.number}</span>{t(group)}</h3>{group.links.map((item) => <Link key={item.slug} href={`/docs/${item.slug}`}><span>{t(item)}</span><ArrowUpRightIcon size={14} /></Link>)}</div>)}</div></section>
      <section className={s.startSection} aria-labelledby="start-title"><div><h2 id="start-title"><T en="Make it yours." zh="让它，成为你的。" /></h2><Link className={s.textLink} href="/docs/installation"><T en="Read the getting started guide" zh="阅读入门指南" /><ArrowUpRightIcon size={14} /></Link></div><InstallCommand /></section>
      <footer className={s.footer}><Link href="/" className={s.brand}><PaneuiLogo size={22} /><span>PaneUI</span></Link><nav aria-label={t({ en: "Footer navigation", zh: "页脚导航" })}><Link href="/docs"><T en="Docs" zh="文档" /></Link><a href={GITHUB_URL}>GitHub<ArrowUpRightIcon size={11} /></a><a href={`${GITHUB_URL}/blob/dev/LICENSE`}>MIT<ArrowUpRightIcon size={11} /></a></nav></footer>
    </div>
  </div>
}
