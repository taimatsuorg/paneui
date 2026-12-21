"use client"

import * as React from "react"
import Link from "@/shims/link"

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@paneui/ui/components/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@paneui/ui/components/alert-dialog"
import { Badge } from "@paneui/ui/components/badge"
import { BarList } from "@paneui/ui/components/bar-list"
import { Button } from "@paneui/ui/components/button"
import { ButtonGroup } from "@paneui/ui/components/button-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@paneui/ui/components/card"
import { Checkbox } from "@paneui/ui/components/checkbox"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@paneui/ui/components/command"
import { FileTree, FileTreeFile, FileTreeFolder } from "@paneui/ui/components/file-tree"
import { Input } from "@paneui/ui/components/input"
import { Kbd } from "@paneui/ui/components/kbd"
import { Label } from "@paneui/ui/components/label"
import { Progress, ProgressLabel, ProgressValue } from "@paneui/ui/components/progress"
import { ReasoningEffort } from "@paneui/ui/components/reasoning-effort"
import { Slider } from "@paneui/ui/components/slider"
import { Stepper } from "@paneui/ui/components/stepper"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { Terminal, TerminalOutput } from "@paneui/ui/components/terminal-view"
import { Textarea } from "@paneui/ui/components/textarea"
import { TrendChart } from "@paneui/ui/components/trend-chart"

import {
  ArrowRightIcon,
  ChevronDownIcon,
  InboxIcon,
  MessageCircleIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { useIsMac } from "@/components/docs/site-search"
import { ThemeSegmentedControl } from "@/components/docs/theme-controls"
import { T, useT } from "@/lib/site-locale"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

const NAV_LINKS = [
  { href: "/docs", en: "Docs", zh: "文档" },
  { href: "/components", en: "Components", zh: "组件" },
  { href: "/blocks", en: "Blocks", zh: "区块" },
  { href: "/charts", en: "Charts", zh: "图表" },
  { href: "/templates", en: "Templates", zh: "模板" },
] as const

const ACTIVITY_SERIES = [{ id: "activity", label: "Activity" }] as const
const ACTIVITY_DATA = [
  { label: "Dec", values: { activity: 50 } },
  { label: "Jan", values: { activity: 82 } },
  { label: "Feb", values: { activity: 66 } },
  { label: "Mar", values: { activity: 92 } },
  { label: "Apr", values: { activity: 70 } },
] as const

const TERMINAL_SAMPLE = "\u001b[2m$\u001b[0m pnpm registry:build\n\u001b[32m✓\u001b[0m 182 registry items\ndocs written"

function ControlsShowcase() {
  return (
    <Card size="lg">
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button>
            Button
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div className="relative">
          <SearchIcon
            aria-hidden
            className="pointer-events-none absolute start-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input aria-label="Name" placeholder="Name" className="ps-8" />
        </div>
        <Textarea aria-label="Message" placeholder="Message" rows={3} className="min-h-20" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="primary">Badge</Badge>
            <Badge>Secondary</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox aria-label="Checked" defaultChecked />
            <Checkbox aria-label="Unchecked" />
            <Switch aria-label="Notifications" defaultChecked />
            <Switch aria-label="Muted" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" size="sm" />}>
              Alert Dialog
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Deploy this workspace?</AlertDialogTitle>
                <AlertDialogDescription>
                  The current preview will be replaced by the new build.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Deploy</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <ButtonGroup aria-label="View options">
            <Button variant="outline" size="sm">
              Button Group
            </Button>
            <Button variant="outline" size="sm" aria-label="More view options">
              <ChevronDownIcon />
            </Button>
          </ButtonGroup>
        </div>
      </CardContent>
    </Card>
  )
}

function ContributionShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Contribution History</CardTitle>
        <CardDescription>Last 6 months of activity</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <TrendChart
          series={ACTIVITY_SERIES}
          data={ACTIVITY_DATA}
          variant="bar"
          height={190}
          showLegend={false}
          showYAxis={false}
          showGrid={false}
          label="Contribution history"
        />
        <Card variant="outline" size="sm">
          <CardHeader>
            <CardDescription className="text-ui-2xs font-medium tracking-wide uppercase">
              Upcoming
            </CardDescription>
            <CardTitle>May 2025</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-2">
            <span className="text-ui-sm text-muted-foreground">Scheduled</span>
            <Badge variant="success">Ready</Badge>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}

function FineControlsShowcase() {
  const [effort, setEffort] = React.useState("medium")
  const [threshold, setThreshold] = React.useState(64)
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Fine controls</CardTitle>
        <CardDescription>Thinking effort, slider and stepper from PaneUI.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <ReasoningEffort value={effort} onValueChange={setEffort} />
        <Slider
          label="Threshold"
          value={threshold}
          onValueChange={(value) => setThreshold(value as number)}
          format={(value) => `${value}%`}
        />
        <div className="flex items-center justify-between gap-4">
          <span className="text-ui-sm text-muted-foreground">Guests</span>
          <Stepper aria-label="Guests" size="sm" defaultValue={4} min={1} max={8} />
        </div>
      </CardContent>
    </Card>
  )
}

const SETTINGS_ROWS = [
  { id: "home-dark-sync", label: "Dark mode sync", on: true },
  { id: "home-shortcuts", label: "Keyboard shortcuts", on: true },
  { id: "home-reduced-motion", label: "Reduced motion", on: false },
] as const

function SettingsShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Workspace settings</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col divide-y divide-border">
        {SETTINGS_ROWS.map((row) => (
          <div key={row.id} className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
            <Label htmlFor={row.id} className="text-ui-sm font-normal text-muted-foreground">
              {row.label}
            </Label>
            <Switch id={row.id} defaultChecked={row.on} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function AlertsShowcase() {
  return (
    <Card size="lg">
      <CardContent className="flex flex-col gap-2.5">
        <Alert variant="success" size="sm">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>All checks passing</AlertTitle>
            <AlertDescription>Typecheck and registry tests are green.</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert variant="info" size="sm">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Registry synced</AlertTitle>
            <AlertDescription>Every item is up to date.</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert variant="warning" size="sm">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>2 pending reviews</AlertTitle>
            <AlertDescription>Approve the remaining changes to publish.</AlertDescription>
          </AlertContent>
        </Alert>
      </CardContent>
    </Card>
  )
}

function ProgressShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Usage</CardTitle>
        <CardDescription>Token budget for this workspace</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Progress value={72}>
          <ProgressLabel>Token budget</ProgressLabel>
          <ProgressValue />
        </Progress>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="primary">Components</Badge>
          <Badge variant="success">Blocks</Badge>
          <Badge variant="warning">Charts</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

function CommandShowcase() {
  return (
    <Card size="lg">
      <CardContent>
        <div className="overflow-hidden rounded-compact shadow-surface">
          <Command>
            <CommandInput placeholder="Jump to component…" aria-label="Search components" />
            <CommandList>
              <CommandEmpty>No results.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem>
                  <InboxIcon />
                  Inbox
                </CommandItem>
                <CommandItem>
                  <MessageCircleIcon />
                  Chats
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem>
                  <UserIcon />
                  Profile
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon />
                  Preferences
                  <CommandShortcut>⌘,</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </CardContent>
    </Card>
  )
}

function TabsShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Panel tabs</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chat">
          <TabsList>
            <TabsTab value="chat">
              <MessageCircleIcon />
              Chat
            </TabsTab>
            <TabsTab value="files">
              <InboxIcon />
              Files
            </TabsTab>
          </TabsList>
          <TabsPanel value="chat" className="text-ui-sm text-muted-foreground">
            Conversations with your agent.
          </TabsPanel>
          <TabsPanel value="files" className="text-ui-sm text-muted-foreground">
            Files in the current workspace.
          </TabsPanel>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function TerminalShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Terminal</CardTitle>
        <CardDescription>ANSI output mapped to PaneUI theme tokens.</CardDescription>
      </CardHeader>
      <CardContent>
        <Terminal variant="embedded" className="w-full">
          <TerminalOutput text={TERMINAL_SAMPLE} className="max-h-32" />
        </Terminal>
      </CardContent>
    </Card>
  )
}

function BarListShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Top routes</CardTitle>
        <CardDescription>Visitors this week</CardDescription>
      </CardHeader>
      <CardContent>
        <BarList
          color={2}
          labels={["Page", "Visitors"]}
          items={[
            { name: "/docs/app-shell", value: 12400 },
            { name: "/docs/data-table", value: 8900 },
            { name: "/docs/trend-chart", value: 6200 },
          ]}
          formatValue={(value) => value.toLocaleString("en-US")}
        />
      </CardContent>
    </Card>
  )
}

function FileTreeShowcase() {
  return (
    <Card size="lg">
      <CardHeader>
        <CardTitle>Explorer</CardTitle>
      </CardHeader>
      <CardContent>
        <FileTree
          size="sm"
          label="Project files"
          defaultValue="src/components/button.tsx"
          defaultExpanded={["src", "src/components"]}
        >
          <FileTreeFolder name="src">
            <FileTreeFolder name="components">
              <FileTreeFile name="button.tsx" />
              <FileTreeFile name="input.tsx" />
            </FileTreeFolder>
            <FileTreeFile name="page.tsx" />
          </FileTreeFolder>
          <FileTreeFile name="README.md" />
          <FileTreeFile name="package.json" />
        </FileTree>
      </CardContent>
    </Card>
  )
}

/**
 * shadcn-style landing page: clean header, centered hero, and a masonry showcase built from PaneUI components.
 */
export function LandingPage() {
  const t = useT()
  const mac = useIsMac()
  const openSearch = () => window.dispatchEvent(new Event("paneui:open-search"))

  return (
    <div data-slot="home-page" className="min-h-dvh w-full bg-background text-foreground">
      <header data-slot="home-header" className="sticky top-0 z-30 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-control-md px-1 py-1 text-ui-lg font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PaneuiLogo size={20} className="text-foreground" />
            <span>PaneUI</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<Link href={link.href} />}
                className="font-normal text-muted-foreground"
              >
                {t({ en: link.en, zh: link.zh })}
              </Button>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-1.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={openSearch}
              className="hidden w-40 justify-between px-2.5 font-normal text-muted-foreground md:inline-flex xl:w-52"
            >
              <SearchIcon className="size-3.5 shrink-0" />
              <span className="min-w-0 flex-1 truncate text-start">{t({ en: "Search...", zh: "搜索..." })}</span>
              <Kbd size="sm">{mac ? "⌘K" : "Ctrl+K"}</Kbd>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Search"
              onClick={openSearch}
              className="text-muted-foreground md:hidden"
            >
              <SearchIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
              aria-label="GitHub"
              className="hidden text-muted-foreground sm:inline-flex"
            >
              <GithubLogo className="size-4" />
            </Button>
            <ThemeSegmentedControl className="hidden sm:inline-flex" />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main>
        <section
          data-slot="home-hero"
          className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-6 pt-16 pb-16 text-center sm:pt-24 sm:pb-20"
        >
          <Link
            href="/templates/agent-workspace/"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-ui-sm font-medium text-foreground transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Badge variant="primary" size="sm">
              New
            </Badge>
            <T en="Agent Workspace, Terminal and Diagrams" zh="Agent Workspace、Terminal 与 Diagram 已上线" />
            <ArrowRightIcon className="size-3.5" />
          </Link>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            <T en="The Foundation for your Design System" zh="为你的设计系统打下基础" />
          </h1>
          <p className="max-w-2xl text-ui-lg text-pretty text-muted-foreground">
            <T
              en="Composable, accessible components with thoughtful defaults. Copy the source into your app and make it your own."
              zh="可组合、可访问的组件，自带合理的默认值。源码直接进入你的应用，随你定制和扩展。"
            />
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>
              <T en="Get Started" zh="开始使用" />
            </Button>
            <Button size="lg" variant="secondary" nativeButton={false} render={<Link href="/components" />}>
              <T en="View Components" zh="浏览组件" />
            </Button>
          </div>
        </section>

        <section
          data-slot="home-showcase"
          aria-label="Component showcase"
          className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-2 lg:grid-cols-3"
        >
          <div className="flex min-w-0 flex-col gap-6">
            <ControlsShowcase />
            <SettingsShowcase />
            <AlertsShowcase />
            <ProgressShowcase />
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            <ContributionShowcase />
            <CommandShowcase />
            <TabsShowcase />
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            <FineControlsShowcase />
            <TerminalShowcase />
            <BarListShowcase />
            <FileTreeShowcase />
          </div>
        </section>
      </main>
    </div>
  )
}
