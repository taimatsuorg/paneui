"use client"

import * as React from "react"
import Link from "next/link"

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BellIcon,
  LayersIcon,
  PaletteIcon,
  ScanIcon,
  TypeIcon,
} from "kubai-icons-react/line"
import type { NavGroup } from "@/components/docs/docs-nav"
import { InstallCommand } from "@/components/docs/install-command"
import type { ComponentsGalleryData } from "@/components/pages/components-gallery-page"
import type { TemplateCard } from "@/components/pages/templates-overview-page"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { T } from "@/lib/site-locale"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Checkbox } from "@paneui/ui/components/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@paneui/ui/components/dialog"
import { Input } from "@paneui/ui/components/input"
import { Kbd } from "@paneui/ui/components/kbd"
import { Label } from "@paneui/ui/components/label"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@paneui/ui/components/menu"
import { Progress } from "@paneui/ui/components/progress"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"
import { Slider } from "@paneui/ui/components/slider"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { useToast } from "@paneui/ui/components/toast"

function BentoTile({
  title,
  href,
  children,
  className = "",
}: {
  title?: React.ReactNode
  href?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={`flex flex-col justify-between gap-4 rounded-3xl bg-surface-recessed p-5 shadow-raised ${className}`}
    >
      {(title || href) && (
        <header className="flex items-center justify-between gap-2">
          {title ? <h2 className="text-ui font-medium text-muted-foreground text-balance">{title}</h2> : <span />}
          {href && (
            <Link
              href={href}
              className="inline-flex items-center gap-1 rounded-control-sm px-1.5 py-0.5 text-ui-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <T en="Docs" zh="文档" />
              <ArrowUpRightIcon className="size-3 rtl:-scale-x-100" />
            </Link>
          )}
        </header>
      )}
      {children}
    </section>
  )
}

const MODELS = [
  { value: "balanced", label: "Balanced" },
  { value: "fast", label: "Fast" },
  { value: "deep", label: "Deep reasoning" },
]

const TABLE_ROWS = [
  { token: "--shell", light: "97.3% L", dark: "0% L", role: "App frame" },
  { token: "--surface-recessed", light: "99% L", dark: "6.7% L", role: "Content panel" },
  { token: "--card", light: "100% L", dark: "10% L", role: "Elevated surface" },
  { token: "--primary", light: "Blue 500", dark: "Blue 500", role: "Interactive accent" },
]

const SWATCHES: { name: string; swatchClass: string }[] = [
  { name: "Shell", swatchClass: "bg-shell" },
  { name: "Recessed", swatchClass: "bg-surface-recessed" },
  { name: "Card", swatchClass: "bg-card" },
  { name: "Primary", swatchClass: "bg-primary" },
  { name: "Info", swatchClass: "bg-info" },
  { name: "Success", swatchClass: "bg-success" },
  { name: "Warning", swatchClass: "bg-warning" },
  { name: "Destructive", swatchClass: "bg-destructive" },
]

const FOUNDATIONS_LINKS = [
  { href: "/docs/colors", title: "Colors", icon: PaletteIcon },
  { href: "/docs/typography", title: "Typography", icon: TypeIcon },
  { href: "/docs/radius", title: "Radius", icon: ScanIcon },
  { href: "/docs/shadows", title: "Shadows", icon: LayersIcon },
] as const

/**
 * Interactive Bento overview rendered inside SiteShell on bg-shell.
 */
export function LandingPage({
  gallery,
  templates,
}: {
  groups: NavGroup[]
  gallery: ComponentsGalleryData
  templates: TemplateCard[]
}) {
  const toast = useToast()
  const [period, setPeriod] = React.useState("monthly")
  const [enabled, setEnabled] = React.useState(true)
  const [checked, setChecked] = React.useState(true)
  const [sliderValue, setSliderValue] = React.useState(64)

  const componentTotal = gallery.total - (gallery.groups.find((g) => g.category === "Templates")?.items.length ?? 0)

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-2 md:grid-cols-6 xl:grid-cols-12">
      {/* 1. Intro / Quick start */}
      <BentoTile className="md:col-span-6 xl:col-span-7">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">
              v3.0
            </Badge>
            <span className="text-ui-xs font-medium text-muted-foreground tabular-nums">
              <T en={`${componentTotal} components · ${templates.length} templates`} zh={`${componentTotal} 个组件 · ${templates.length} 个模板`} />
            </span>
          </div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            <T en="React components tuned for desktop density." zh="面向高密度应用界面的 React 组件库。" />
          </h1>
          <p className="max-w-xl text-ui-lg text-pretty text-muted-foreground">
            <T
              en="Accessible headless primitives, semantic tokens, inset hairline shadows, and source installed cleanly into your app."
              zh="基于无障碍原语与语义化变量构建，源码直接安装到你的项目中，开箱即可修改。"
            />
          </p>
        </div>
        <div className="flex flex-col gap-3 pt-2">
          <InstallCommand args={`add @${REGISTRY_NAME}/theme @${REGISTRY_NAME}/button`} />
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" nativeButton={false} render={<Link href="/docs" />}>
              <T en="Get started" zh="开始使用" />
              <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
            </Button>
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/docs/components" />}>
              <T en="Browse components" zh="浏览组件" />
            </Button>
          </div>
        </div>
      </BentoTile>

      {/* 2. Surface Palette & Semantic Colors */}
      <BentoTile title={<T en="Colors" zh="颜色系统" />} href="/docs/colors" className="md:col-span-6 xl:col-span-5">
        <div className="grid grid-cols-4 gap-2">
          {SWATCHES.map((s) => (
            <div key={s.name} className="frame-lg frame-p-0.5 flex flex-col gap-1.5 bg-card shadow-raised">
              <div className={`h-11 w-full rounded-inner ${s.swatchClass} shadow-border`} />
              <span className="truncate px-1 pb-0.5 text-ui-xs font-medium text-muted-foreground">{s.name}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <Badge variant="primary" size="sm">Primary</Badge>
          <Badge variant="success" size="sm">Success</Badge>
          <Badge variant="warning" size="sm">Warning</Badge>
          <Badge variant="destructive" size="sm">Destructive</Badge>
        </div>
      </BentoTile>

      {/* 3. Actions & Selection Controls */}
      <BentoTile title={<T en="Button & Controls" zh="按钮与开关" />} href="/docs/button" className="md:col-span-3 xl:col-span-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Primary</Button>
          <Button variant="outline" size="sm">Outline</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="destructive" size="sm">Delete</Button>
        </div>
        <div className="flex items-center justify-between gap-4 rounded-xl bg-card px-3.5 py-2.5 shadow-raised">
          <Label htmlFor="bento-switch" className="cursor-pointer text-ui font-medium">
            <T en="Instant sync" zh="实时同步" />
          </Label>
          <Switch id="bento-switch" checked={enabled} onCheckedChange={setEnabled} />
        </div>
        <div className="flex items-center justify-between gap-4 rounded-xl bg-card px-3.5 py-2.5 shadow-raised">
          <label htmlFor="bento-check" className="flex cursor-pointer items-center gap-2.5 text-ui">
            <Checkbox id="bento-check" checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
            <span><T en="Enable keyboard shortcuts" zh="启用键盘快捷键" /></span>
          </label>
          <Kbd size="sm">⌘K</Kbd>
        </div>
      </BentoTile>

      {/* 4. Inputs & Select */}
      <BentoTile title={<T en="Forms & Select" zh="表单与选择" />} href="/docs/input" className="md:col-span-3 xl:col-span-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bento-project"><T en="Workspace name" zh="工作区名称" /></Label>
            <Input id="bento-project" defaultValue="paneui-desktop" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label><T en="Model" zh="模型" /></Label>
            <Select items={MODELS} defaultValue="balanced">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MODELS.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </BentoTile>

      {/* 5. Segmented Control, Tabs & Progress */}
      <BentoTile title={<T en="Navigation & Feedback" zh="切换与进度" />} href="/docs/segmented-control" className="md:col-span-6 xl:col-span-4">
        <div className="flex flex-col gap-3">
          <SegmentedControl size="sm" value={period} onValueChange={setPeriod} aria-label="Billing interval">
            <SegmentedControlItem value="monthly"><T en="Monthly" zh="按月" /></SegmentedControlItem>
            <SegmentedControlItem value="yearly"><T en="Yearly" zh="按年" /></SegmentedControlItem>
          </SegmentedControl>
          <Tabs defaultValue="preview">
            <TabsList>
              <TabsTab value="preview"><T en="Preview" zh="预览" /></TabsTab>
              <TabsTab value="tokens"><T en="Tokens" zh="变量" /></TabsTab>
            </TabsList>
            <TabsPanel value="preview" className="pt-2 text-ui text-muted-foreground">
              <T en="Concentric corners and balanced optical weight." zh="同心圆角与紧凑的视觉密度。" />
            </TabsPanel>
            <TabsPanel value="tokens" className="pt-2 text-ui text-muted-foreground">
              <T en="103 semantic roles calibrated for light and dark." zh="103 个语义色与阴影变量适配浅深双模式。" />
            </TabsPanel>
          </Tabs>
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center justify-between text-ui-xs text-muted-foreground tabular-nums">
              <span><T en="Density slider" zh="密度滑块" /></span>
              <span>{sliderValue}%</span>
            </div>
            <Slider value={sliderValue} onValueChange={(v) => setSliderValue(Array.isArray(v) ? v[0] : v)} aria-label="Density" />
            <Progress value={sliderValue} size="sm" aria-label="Completion" />
          </div>
        </div>
      </BentoTile>

      {/* 6. Overlays: Dialog, Menu & Toast */}
      <BentoTile title={<T en="Overlays & Toasts" zh="弹窗与通知" />} href="/docs/dialog" className="md:col-span-3 xl:col-span-4">
        <p className="text-ui text-pretty text-muted-foreground">
          <T en="Test live modal dialogs, contextual menus, and transient toast alerts." zh="直接体验对话框、菜单及轻提示的交互效果。" />
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" size="sm" />}>
              <T en="Open dialog" zh="打开弹窗" />
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle><T en="Publish changes?" zh="发布当前更改？" /></DialogTitle>
                <DialogDescription>
                  <T en="Updated design tokens apply immediately across light and dark mode." zh="更新后的设计变量将同步生效于浅色与深色模式。" />
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary" />}><T en="Cancel" zh="取消" /></DialogClose>
                <DialogClose render={<Button />}><T en="Publish" zh="发布" /></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Menu>
            <MenuTrigger render={<Button variant="secondary" size="sm" />}>
              <T en="Actions" zh="操作菜单" />
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem onClick={() => toast.add({ title: "Copied install command", type: "success" })}>
                <T en="Copy CLI command" zh="复制安装命令" />
              </MenuItem>
              <MenuItem onClick={() => toast.add({ title: "Opened documentation" })}>
                <T en="View API reference" zh="查看 API 参考" />
              </MenuItem>
            </MenuContent>
          </Menu>

          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              toast.add({
                title: "Build succeeded",
                description: "All contrast and radius gates passed.",
                type: "success",
              })
            }
          >
            <BellIcon data-icon="inline-start" />
            <T en="Show toast" zh="触发提示" />
          </Button>
        </div>
      </BentoTile>

      {/* 7. Tokens Table */}
      <BentoTile title={<T en="Token Architecture" zh="令牌结构" />} href="/docs/shadows" className="md:col-span-3 xl:col-span-4">
        <div className="overflow-x-auto rounded-xl bg-card shadow-raised">
          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Light</SimpleTableHead>
                <SimpleTableHead>Dark</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {TABLE_ROWS.map((r) => (
                <SimpleTableRow key={r.token}>
                  <SimpleTableCell variant="code">{r.token}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{r.light}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{r.dark}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </div>
      </BentoTile>

      {/* 8. Foundations & Templates Quick Grid */}
      <BentoTile title={<T en="Foundations & Templates" zh="设计基础与模板" />} href="/docs/templates" className="md:col-span-6 xl:col-span-4">
        <div className="grid grid-cols-2 gap-2">
          {FOUNDATIONS_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 rounded-xl bg-card px-3 py-2.5 text-ui font-medium shadow-raised transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <span>{item.title}</span>
              </Link>
            )
          })}
        </div>
        <div className="flex items-center justify-between rounded-xl bg-card px-3.5 py-2.5 shadow-raised">
          <div className="flex min-w-0 flex-col">
            <span className="text-ui font-medium"><T en="Full-page templates" zh="整页应用模板" /></span>
            <span className="truncate text-ui-xs text-muted-foreground">
              {templates.slice(0, 4).map((tpl) => tpl.title).join(", ")}
            </span>
          </div>
          <Button variant="secondary" size="xs" nativeButton={false} render={<Link href="/docs/templates" />}>
            <T en="Explore" zh="查看" />
          </Button>
        </div>
      </BentoTile>
    </div>
  )
}
