"use client"

import * as React from "react"

import {
  BotIcon,
  ChartBarIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
  SlidersIcon,
  SparklesIcon,
} from "kubai-icons-react/line"
import {
  AppShell,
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
  AppShellSwitcher,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarStatus } from "@paneui/ui/components/avatar"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Input } from "@paneui/ui/components/input"
import { Label } from "@paneui/ui/components/label"
import { MenuItem } from "@paneui/ui/components/menu"
import { Progress, ProgressLabel, ProgressValue } from "@paneui/ui/components/progress"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import { Slider } from "@paneui/ui/components/slider"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { ThemeSwitch } from "@paneui/ui/components/theme-toggle"
import { THEME_KEY } from "@/components/docs/theme-script"
import { useT } from "@/lib/site-locale"

import { AccentControls } from "./features"
import { FRAME } from "./landing-chrome"
import { Checklist, Composer, Deploy, Latency, Messages, Requests, Rollout, Usage } from "./pieces"

type Scene = "agent" | "dashboard" | "controls"

function AgentScene() {
  const t = useT()
  const [nav, setNav] = React.useState("releases")
  const [sidebarOpen, setSidebarOpen] = React.useState(true)

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const sync = () => setSidebarOpen(!mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  return (
    <AppShell
      variant="window"
      layout="split"
      shortcut={null}
      open={sidebarOpen}
      onOpenChange={setSidebarOpen}
      className="min-h-108 w-full"
    >
      <AppShellSidebar collapsible="icon">
        <AppShellSidebarHeader>
          <AppShellSwitcher name="paneui-web" avatar={<GeneratedAvatar seed="paneui" shape="rounded" size="xs" />}>
            <MenuItem>paneui-web</MenuItem>
            <MenuItem>docs-worker</MenuItem>
          </AppShellSwitcher>
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          <AppShellSidebarGroup>
            <AppShellSidebarGroupLabel>{t({ en: "Workspace", zh: "工作区" })}</AppShellSidebarGroupLabel>
            <AppShellSidebarMenu>
              <AppShellSidebarItem
                icon={<HomeIcon />}
                label={t({ en: "Overview", zh: "概览" })}
                active={nav === "overview"}
                onClick={() => setNav("overview")}
              />
              <AppShellSidebarItem
                icon={<InboxIcon />}
                label={t({ en: "Releases", zh: "发布" })}
                meta="2"
                statusDot="primary"
                active={nav === "releases"}
                onClick={() => setNav("releases")}
              />
              <AppShellSidebarItem
                icon={<BotIcon />}
                label={t({ en: "Agents", zh: "智能体" })}
                meta="3"
                statusDot="success"
                active={nav === "agents"}
                onClick={() => setNav("agents")}
              />
              <AppShellSidebarItem
                icon={<FolderIcon />}
                label={t({ en: "Tokens", zh: "变量" })}
                active={nav === "tokens"}
                onClick={() => setNav("tokens")}
              />
            </AppShellSidebarMenu>
          </AppShellSidebarGroup>
        </AppShellSidebarContent>
        <AppShellSidebarFooter>
          <AppShellSidebarMenu>
            <AppShellSidebarItem
              icon={<SettingsIcon />}
              label={t({ en: "Settings", zh: "设置" })}
              active={nav === "settings"}
              onClick={() => setNav("settings")}
            />
          </AppShellSidebarMenu>
        </AppShellSidebarFooter>
      </AppShellSidebar>

      <AppShellMain>
        <AppShellMainHeader className="justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <AppShellTrigger />
            <span className="truncate text-ui font-semibold">{t({ en: "Production deploy", zh: "生产环境发布" })}</span>
          </div>
          <Badge variant="chip" size="sm" className="gap-1.5 bg-success-subtle text-success-text">
            <span aria-hidden className="size-1.5 rounded-full bg-success" />
            {t({ en: "Ready", zh: "就绪" })}
          </Badge>
        </AppShellMainHeader>
        <div className="grid flex-1 grid-cols-1 gap-4 p-4 sm:p-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <Messages />
            <Deploy />
            <Composer />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Checklist live />
            <Requests />
          </div>
        </div>
      </AppShellMain>
    </AppShell>
  )
}

function DashboardScene() {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl bg-background p-4 shadow-border sm:p-5 lg:grid-cols-12">
      <div className="rounded-xl bg-shell/60 shadow-border lg:col-span-7">
        <Usage />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <Requests />
        <Latency />
      </div>
      <div className="lg:col-span-12">
        <Rollout />
      </div>
    </div>
  )
}

function ControlsScene() {
  const t = useT()
  const [channel, setChannel] = React.useState("stable")
  const [sliderVal, setSliderVal] = React.useState(68)
  const [notify, setNotify] = React.useState(true)
  const [tab, setTab] = React.useState("tokens")

  return (
    <div className="grid grid-cols-1 gap-4 rounded-xl bg-background p-4 shadow-border sm:p-6 lg:grid-cols-3">
      <div className="flex flex-col gap-4 rounded-xl bg-shell/50 p-4 shadow-border">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">{t({ en: "Publish", zh: "发布" })}</Button>
          <Button size="sm" variant="secondary">
            {t({ en: "Preview", zh: "预览" })}
          </Button>
          <Button size="sm" variant="outline">
            {t({ en: "Cancel", zh: "取消" })}
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="primary" size="sm">
            {t({ en: "Primary", zh: "主色" })}
          </Badge>
          <Badge variant="success" size="sm">
            {t({ en: "Passed", zh: "通过" })}
          </Badge>
          <Badge variant="warning" size="sm">
            {t({ en: "Queued", zh: "排队中" })}
          </Badge>
          <Badge variant="destructive" size="sm">
            {t({ en: "Blocked", zh: "已拦截" })}
          </Badge>
        </div>
        <div className="flex items-center justify-between gap-3 pt-1">
          <AvatarGroup>
            {["mika", "alex", "dana", "ken"].map((seed) => (
              <GeneratedAvatar key={seed} seed={seed} />
            ))}
            <AvatarGroupCount>+4</AvatarGroupCount>
          </AvatarGroup>
          <div className="flex items-center gap-2">
            <GeneratedAvatar seed="studio" shape="rounded" size="sm" />
            <Avatar size="sm">
              <AvatarFallback>QW</AvatarFallback>
              <AvatarStatus status="online" label={t({ en: "Online", zh: "在线" })} />
            </Avatar>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl bg-shell/50 p-4 shadow-border">
        <Select value={channel} onValueChange={(v) => v && setChannel(v)}>
          <SelectTrigger aria-label={t({ en: "Release channel", zh: "发布通道" })}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>{t({ en: "Channel", zh: "通道" })}</SelectLabel>
              <SelectItem value="stable">Stable</SelectItem>
              <SelectItem value="canary">Canary</SelectItem>
              <SelectItem value="nightly">Nightly</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input
          aria-label={t({ en: "Registry slug", zh: "组件库名称" })}
          defaultValue="@taimatsu/paneui"
        />
        <Label className="justify-between gap-3 pt-1">
          <span>{t({ en: "Live token sync", zh: "实时同步变量" })}</span>
          <Switch checked={notify} onCheckedChange={setNotify} />
        </Label>
      </div>

      <div className="flex flex-col gap-4 rounded-xl bg-shell/50 p-4 shadow-border">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTab value="tokens">{t({ en: "Tokens", zh: "变量" })}</TabsTab>
            <TabsTab value="motion">{t({ en: "Motion", zh: "动效" })}</TabsTab>
            <TabsTab value="a11y">{t({ en: "A11y", zh: "无障碍" })}</TabsTab>
          </TabsList>
          <TabsPanel value="tokens" className="text-ui-sm text-muted-foreground">
            {t({ en: "OKLCH roles adapt across light, dark, and accent presets.", zh: "OKLCH 角色在明暗与主题色预设间同步响应。" })}
          </TabsPanel>
          <TabsPanel value="motion" className="text-ui-sm text-muted-foreground">
            {t({ en: "Damped springs respect reduced motion across every trigger.", zh: "克制弹簧动效，并在减少动态时自动降级为淡入。" })}
          </TabsPanel>
          <TabsPanel value="a11y" className="text-ui-sm text-muted-foreground">
            {t({ en: "Keyboard navigation and ARIA attributes work out of the box.", zh: "键盘导航与无障碍属性开箱即用。" })}
          </TabsPanel>
        </Tabs>
        <Slider
          value={sliderVal}
          onValueChange={(v) => setSliderVal(Array.isArray(v) ? v[0] : v)}
          showValue
          aria-label={t({ en: "Density", zh: "密度" })}
        />
        <Progress value={sliderVal}>
          <ProgressLabel>{t({ en: "Rollout quota", zh: "发布配额" })}</ProgressLabel>
          <ProgressValue />
        </Progress>
      </div>
    </div>
  )
}

/**
 * Interactive app stage directly below the hero: proves real components, layouts, and token theming at a glance.
 */
export function WorkspaceStage() {
  const t = useT()
  const [scene, setScene] = React.useState<Scene>("agent")

  return (
    <section aria-label={t({ en: "Interactive showcase", zh: "交互式工作台展示" })} className={`${FRAME} pb-12 sm:pb-16`}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SegmentedControl
            size="sm"
            value={scene}
            onValueChange={(v) => setScene(v as Scene)}
            aria-label={t({ en: "Stage scene", zh: "展示场景" })}
          >
            <SegmentedControlItem value="agent">
              <SparklesIcon data-icon="inline-start" />
              {t({ en: "Agent", zh: "智能体" })}
            </SegmentedControlItem>
            <SegmentedControlItem value="dashboard">
              <ChartBarIcon data-icon="inline-start" />
              {t({ en: "Dashboard", zh: "仪表盘" })}
            </SegmentedControlItem>
            <SegmentedControlItem value="controls">
              <SlidersIcon data-icon="inline-start" />
              {t({ en: "Controls", zh: "基础控件" })}
            </SegmentedControlItem>
          </SegmentedControl>

          <div className="flex items-center gap-2">
            <AccentControls />
            <ThemeSwitch storageKey={THEME_KEY} />
          </div>
        </div>

        {scene === "agent" && <AgentScene />}
        {scene === "dashboard" && <DashboardScene />}
        {scene === "controls" && <ControlsScene />}
      </div>
    </section>
  )
}
