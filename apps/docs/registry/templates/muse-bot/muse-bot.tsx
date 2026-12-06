"use client"

import * as React from "react"

import {
  ArrowUpRightIcon,
  PaperclipIcon,
  ZapIcon,
  BookmarkIcon,
  BotIcon,
  CalendarIcon,
  MessageCircleIcon,
  CircleCheckIcon,
  CheckIcon,
  ClockIcon,
  FileIcon,
  GlobeIcon,
  ListTodoIcon,
  MicIcon,
  MonitorIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  SendIcon,
  SettingsIcon,
  ShieldIcon,
  SlidersIcon,
  SparklesIcon,
  XIcon,
} from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import {
  AppShell,
  AppShellMain,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@paneui/ui/components/card"
import { Checkbox } from "@paneui/ui/components/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { MessageScroller } from "@paneui/ui/components/message-scroller"
import { Progress } from "@paneui/ui/components/progress"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Switch } from "@paneui/ui/components/switch"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"
import { TooltipProvider } from "@paneui/ui/components/tooltip"

import {
  INITIAL_ACTIVITY,
  INITIAL_APPROVALS,
  INITIAL_APPS,
  INITIAL_ARTIFACTS,
  INITIAL_FEED,
  INITIAL_FEED_PROMPT,
  INITIAL_GOALS,
  INITIAL_GUARDRAILS,
  INITIAL_IDEAS,
  INITIAL_THREADS,
  MUSE_AGENT,
  type ActivityItem,
  type ApprovalRequest,
  type ChatBubble,
  type ChatThread,
  type ConnectedApp,
  type FeedPost,
  type GuardrailPolicy,
  type MuseArtifact,
  type MuseGoal,
  type MuseIdea,
  type MuseView,
} from "./parts/data"

let uid = 0
const nextId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(uid++).toString(36)}`

function nowStamp() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

/* ───────────────────────── Inline Approval Card ───────────────────────── */

function MuseApprovalCard({
  approval,
  onDecide,
}: {
  approval: ApprovalRequest
  onDecide: (id: string, decision: "approved" | "declined") => void
}) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
            <ShieldIcon className="size-3.5 text-primary-text" />
            Permission required
          </span>
          {approval.irreversible && approval.status === "pending" && (
            <Badge variant="outline" size="sm">
              External action
            </Badge>
          )}
          {approval.status === "approved" && (
            <Badge variant="success" size="sm">
              Approved
            </Badge>
          )}
          {approval.status === "declined" && (
            <Badge variant="outline" size="sm">
              Declined
            </Badge>
          )}
        </div>
        <CardTitle className="text-ui-lg text-balance">{approval.title}</CardTitle>
        <CardDescription className="text-pretty">{approval.summary}</CardDescription>
      </CardHeader>
      <CardContent className="pb-3">
        <dl className="flex flex-col gap-0.5 frame-xl frame-p-1 bg-background shadow-well dark:bg-input/32">
          {approval.details.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-3 rounded-inner px-2.5 py-1.5 text-ui-sm">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="text-end font-medium tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      {approval.status === "pending" && (
        <CardFooter className="flex items-center justify-end gap-2 pt-0">
          <Button variant="outline" size="sm" onClick={() => onDecide(approval.id, "declined")}>
            <XIcon data-icon="inline-start" />
            Decline
          </Button>
          <Button size="sm" onClick={() => onDecide(approval.id, "approved")}>
            <CheckIcon data-icon="inline-start" />
            Approve
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

/* ───────────────────────── Inline Artifact Card ───────────────────────── */

function ArtifactChipCard({
  artifact,
  selected,
  onOpen,
}: {
  artifact: MuseArtifact
  selected: boolean
  onOpen: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(artifact.id)}
      className={cn(
        "group flex w-full max-w-md cursor-pointer items-start justify-between gap-3 frame-xl bg-card p-3 text-start transition-[background-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selected ? "shadow-raised ring-1 ring-primary/40" : "shadow-border hover:bg-fill-hover"
      )}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-inner bg-muted text-foreground">
          {artifact.kind === "itinerary" ? (
            <CalendarIcon className="size-4" />
          ) : artifact.kind === "tracker" ? (
            <ZapIcon className="size-4" />
          ) : (
            <FileIcon className="size-4" />
          )}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-ui font-semibold text-foreground">{artifact.title}</span>
            <Badge variant="chip" size="sm">
              Artifact
            </Badge>
          </div>
          <p className="mt-0.5 line-clamp-2 text-ui-sm text-pretty text-muted-foreground">{artifact.summary}</p>
        </div>
      </div>
      <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
    </button>
  )
}

/* ───────────────────────── Artifact Inspector Pane ───────────────────────── */

function ArtifactInspector({ artifact, onClose }: { artifact: MuseArtifact; onClose: () => void }) {
  return (
    <aside
      aria-label="Artifact preview"
      className="flex h-full w-88 shrink-0 flex-col border-s border-border bg-card max-xl:w-80 max-lg:absolute max-lg:inset-y-0 max-lg:end-0 max-lg:z-30 max-lg:w-full max-lg:max-w-sm max-lg:shadow-xl"
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border/70 px-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <Badge variant="chip" size="sm">
            Artifact
          </Badge>
          <span className="truncate text-ui font-semibold">{artifact.title}</span>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close artifact preview" onClick={onClose}>
          <XIcon />
        </Button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        <div>
          <p className="text-ui-xs text-muted-foreground">{artifact.updatedAt}</p>
          <p className="mt-1 text-ui-sm text-pretty text-muted-foreground">{artifact.summary}</p>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {artifact.highlights.map((h) => (
            <div key={h.label} className="frame-lg bg-background p-3 shadow-border">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-ui-xs text-muted-foreground">{h.label}</span>
                <span className="text-ui-lg font-semibold tabular-nums">{h.value}</span>
              </div>
              {h.note && <p className="mt-0.5 text-ui-xs text-pretty text-muted-foreground">{h.note}</p>}
            </div>
          ))}
        </div>

        {artifact.sections.map((section) => (
          <div key={section.heading} className="flex flex-col gap-2">
            <h3 className="text-ui-sm font-semibold text-balance">{section.heading}</h3>
            <ul className="flex flex-col gap-1.5">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="rounded-control bg-muted/50 px-3 py-2 text-ui-sm text-pretty text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  )
}

/* ───────────────────────── Main Template ───────────────────────── */

export function MuseBotApp() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [view, setView] = React.useState<MuseView>("chat")
  const [threads, setThreads] = React.useState<ChatThread[]>(INITIAL_THREADS)
  const [activeThreadId, setActiveThreadId] = React.useState("main")
  const [approvals, setApprovals] = React.useState<ApprovalRequest[]>(INITIAL_APPROVALS)
  const [artifacts] = React.useState<MuseArtifact[]>(INITIAL_ARTIFACTS)
  const [openArtifactId, setOpenArtifactId] = React.useState<string | null>(null)
  const [activity, setActivity] = React.useState<ActivityItem[]>(INITIAL_ACTIVITY)
  const [activityFilter, setActivityFilter] = React.useState("all")
  const [goals, setGoals] = React.useState<MuseGoal[]>(INITIAL_GOALS)
  const [feedPrompt, setFeedPrompt] = React.useState(INITIAL_FEED_PROMPT)
  const [feed, setFeed] = React.useState<FeedPost[]>(INITIAL_FEED)
  const [ideas, setIdeas] = React.useState<MuseIdea[]>(INITIAL_IDEAS)
  const [apps, setApps] = React.useState<ConnectedApp[]>(INITIAL_APPS)
  const [guardrails, setGuardrails] = React.useState<GuardrailPolicy[]>(INITIAL_GUARDRAILS)
  const [agentPaused, setAgentPaused] = React.useState(false)
  const [voiceActive, setVoiceActive] = React.useState(false)
  const [controlsOpen, setControlsOpen] = React.useState(false)
  const [draft, setDraft] = React.useState("")

  const pendingApprovals = approvals.filter((a) => a.status === "pending")
  const workingCount = agentPaused ? 0 : activity.filter((a) => a.status === "working").length
  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0]
  const activeArtifact = openArtifactId ? artifacts.find((a) => a.id === openArtifactId) ?? null : null

  const mainThread = threads.find((t) => t.isMain) ?? threads[0]
  const sideThreads = threads.filter((t) => !t.isMain)

  const handleDecision = React.useCallback((id: string, decision: "approved" | "declined") => {
    setApprovals((prev) => prev.map((item) => (item.id === id ? { ...item, status: decision } : item)))
    const target = INITIAL_APPROVALS.find((a) => a.id === id)
    if (!target) return

    setActivity((prev) => [
      {
        id: nextId("act"),
        title: decision === "approved" ? `Completed: ${target.title}` : `Cancelled: ${target.title}`,
        detail:
          decision === "approved"
            ? "Executed on Secure VM after your confirmation."
            : "Skipped at your request; no external action taken.",
        status: "completed",
        app: "Secure VM",
        time: nowStamp(),
      },
      ...prev,
    ])

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === "main"
          ? {
              ...thread,
              messages: [
                ...thread.messages,
                {
                  id: nextId("msg"),
                  sender: "muse",
                  time: nowStamp(),
                  text:
                    decision === "approved"
                      ? `Done — "${target.title}" is confirmed and logged in Activity.`
                      : `Got it — skipped "${target.title}". I'll keep the draft paused in case you change your mind.`,
                },
              ],
            }
          : thread
      )
    )
  }, [])

  const sendMessage = React.useCallback(
    (rawText?: string, targetThreadId?: string) => {
      const text = (rawText ?? draft).trim()
      if (!text) return
      const tid = targetThreadId ?? activeThread.id
      const stamp = nowStamp()
      const userBubble: ChatBubble = { id: nextId("msg"), sender: "user", text, time: stamp }

      const replyText = agentPaused
        ? "I've queued this for when you resume background work. Tap Resume in Activity anytime."
        : `On it. I'll run this on your Secure VM (${MUSE_AGENT.vmName}) and check with you before any external submission or booking.`

      const museBubble: ChatBubble = {
        id: nextId("msg"),
        sender: "muse",
        time: stamp,
        text: replyText,
      }

      setThreads((prev) =>
        prev.map((t) => (t.id === tid ? { ...t, messages: [...t.messages, userBubble, museBubble] } : t))
      )
      setActivity((prev) => [
        {
          id: nextId("act"),
          title: text.length > 56 ? `${text.slice(0, 56)}…` : text,
          detail: `Started from ${tid === "main" ? "Main chat" : "Side chat"}`,
          status: agentPaused ? "scheduled" : "working",
          app: "Secure VM",
          time: "Just now",
        },
        ...prev,
      ])
      if (rawText === undefined) setDraft("")
    },
    [activeThread.id, agentPaused, draft]
  )

  const startSideChat = React.useCallback(
    (title: string, prompt?: string) => {
      const id = nextId("side")
      const stamp = nowStamp()
      const initialMessages: ChatBubble[] = prompt
        ? [
            { id: nextId("msg"), sender: "user", text: prompt, time: stamp },
            {
              id: nextId("msg"),
              sender: "muse",
              time: stamp,
              text: "Started a dedicated side chat so your main conversation stays clean. I'm gathering the first details on your Secure VM now.",
            },
          ]
        : [
            {
              id: nextId("msg"),
              sender: "muse",
              time: stamp,
              text: "Fresh side chat ready. I still have your full memory, and anything we build here stays neatly grouped.",
            },
          ]
      setThreads((prev) => [
        ...prev,
        { id, title, subtitle: "Side chat · active now", statusDot: "info", messages: initialMessages },
      ])
      setActiveThreadId(id)
      setView("chat")
    },
    []
  )

  const toggleGoalStep = React.useCallback((goalId: string, stepId: string) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? { ...g, steps: g.steps.map((s) => (s.id === stepId ? { ...s, done: !s.done } : s)) }
          : g
      )
    )
  }, [])

  const refreshFeed = React.useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const clean = feedPrompt.trim()
      if (!clean) return
      setFeed((prev) => [
        {
          id: nextId("fd"),
          topic: "Custom brief",
          title: `Fresh digest tuned to "${clean.slice(0, 48)}${clean.length > 48 ? "…" : ""}"`,
          summary: "Muse updated your daily feed prompt and will surface matching stories each morning and evening.",
          source: "Updated just now",
          time: nowStamp(),
        },
        ...prev,
      ])
    },
    [feedPrompt]
  )

  const filteredActivity =
    activityFilter === "all" ? activity : activity.filter((item) => item.status === activityFilter)

  const headerTitle =
    view === "chat"
      ? activeThread.title
      : view === "activity"
        ? "Activity & Secure VM"
        : view === "goals"
          ? "Goals"
          : view === "feed"
            ? "Feed"
            : view === "ideas"
              ? "Ideas"
              : "Library"

  const headerSubtitle =
    view === "chat"
      ? activeThread.subtitle
      : view === "activity"
        ? `${MUSE_AGENT.vmName} · ${MUSE_AGENT.vmSpec}`
        : view === "goals"
          ? `${goals.length} active goals Muse is tracking`
          : view === "feed"
            ? "Written for you from your prompt and ongoing plans"
            : view === "ideas"
              ? "Proactive ways Muse can save you time this week"
              : `${artifacts.length} interactive artifacts built by Muse`

  return (
    <TooltipProvider>
      <AppShell
        variant="page"
        layout="inset"
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
        className="h-dvh min-h-0 overflow-hidden"
      >
        <AppShellSidebar collapsible="icon" mobileTitle={MUSE_AGENT.name}>
          <AppShellSidebarHeader>
            <div className="flex w-full items-center justify-between gap-2 px-1 py-0.5">
              <button
                type="button"
                onClick={() => {
                  setView("chat")
                  setActiveThreadId(mainThread.id)
                }}
                className="flex min-w-0 cursor-pointer items-center gap-2 rounded-control px-1 py-1 text-start outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="relative grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <SparklesIcon className="size-3.5" />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -end-0.5 -bottom-0.5 size-2.5 rounded-full ring-2 ring-shell",
                      agentPaused ? "bg-warning" : "bg-success"
                    )}
                  />
                </span>
                {sidebarOpen && (
                  <span className="min-w-0">
                    <span className="block truncate text-ui font-semibold leading-tight">{MUSE_AGENT.name}</span>
                    <span className="block truncate text-ui-xs text-muted-foreground">
                      {agentPaused ? "Paused" : "Always working"}
                    </span>
                  </span>
                )}
              </button>
              {sidebarOpen && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="New side chat"
                  onClick={() => startSideChat(`Side chat ${sideThreads.length + 1}`)}
                >
                  <PlusIcon />
                </Button>
              )}
            </div>
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                <AppShellSidebarItem
                  icon={<MessageCircleIcon />}
                  label="Chat"
                  badge={pendingApprovals.length || undefined}
                  statusDot={agentPaused ? "warning" : "success"}
                  active={view === "chat" && activeThread.isMain}
                  onClick={() => {
                    setView("chat")
                    setActiveThreadId(mainThread.id)
                  }}
                />
                <AppShellSidebarItem
                  icon={<ZapIcon />}
                  label="Activity"
                  badge={pendingApprovals.length || undefined}
                  statusDot={workingCount > 0 ? "success" : undefined}
                  active={view === "activity"}
                  onClick={() => setView("activity")}
                />
                <AppShellSidebarItem
                  icon={<ListTodoIcon />}
                  label="Goals"
                  meta={`${goals.length}`}
                  active={view === "goals"}
                  onClick={() => setView("goals")}
                />
                <AppShellSidebarItem
                  icon={<GlobeIcon />}
                  label="Feed"
                  active={view === "feed"}
                  onClick={() => setView("feed")}
                />
                <AppShellSidebarItem
                  icon={<SparklesIcon />}
                  label="Ideas"
                  meta={`${ideas.length}`}
                  active={view === "ideas"}
                  onClick={() => setView("ideas")}
                />
                <AppShellSidebarItem
                  icon={<FileIcon />}
                  label="Library"
                  meta={`${artifacts.length}`}
                  active={view === "library"}
                  onClick={() => setView("library")}
                />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel
                action={
                  <button
                    type="button"
                    aria-label="Create side chat"
                    onClick={() => startSideChat(`Side chat ${sideThreads.length + 1}`)}
                    className="relative grid size-6 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:-inset-2.5"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                }
              >
                Side chats
              </AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {sideThreads.map((thread) => (
                  <AppShellSidebarItem
                    key={thread.id}
                    icon={<BotIcon />}
                    label={thread.title}
                    statusDot={thread.statusDot}
                    active={view === "chat" && activeThreadId === thread.id}
                    onClick={() => {
                      setView("chat")
                      setActiveThreadId(thread.id)
                    }}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>

          <AppShellSidebarFooter>
            <AppShellSidebarMenu>
              <AppShellSidebarItem
                icon={<ShieldIcon />}
                label="Controls & VM"
                meta={apps.filter((a) => a.connected).length + " apps"}
                onClick={() => setControlsOpen(true)}
              />
            </AppShellSidebarMenu>
          </AppShellSidebarFooter>
        </AppShellSidebar>

        <AppShellMain className="min-h-0 overflow-hidden">
          <header
            data-slot="app-shell-inset-header"
            className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border/70 px-3.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              <AppShellTrigger />
              <div className="min-w-0">
                <h1 className="truncate text-ui font-semibold leading-tight text-balance">{headerTitle}</h1>
                <p className="truncate text-ui-xs text-muted-foreground max-sm:hidden">{headerSubtitle}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setView("activity")}
                className="inline-flex h-7 cursor-pointer items-center gap-2 rounded-full bg-muted px-2.5 text-ui-xs font-medium text-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full",
                    pendingApprovals.length > 0
                      ? "bg-warning"
                      : agentPaused
                        ? "bg-muted-foreground"
                        : "bg-success"
                  )}
                />
                <span className="max-sm:hidden tabular-nums">
                  {agentPaused
                    ? "Agent paused"
                    : pendingApprovals.length > 0
                      ? `${workingCount} working · ${pendingApprovals.length} approval${pendingApprovals.length > 1 ? "s" : ""}`
                      : `${workingCount} working`}
                </span>
                <span className="sm:hidden tabular-nums">
                  {pendingApprovals.length > 0 ? `${pendingApprovals.length} pending` : `${workingCount} live`}
                </span>
              </button>

              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Controls and Secure VM"
                onClick={() => setControlsOpen(true)}
              >
                <SlidersIcon />
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            {/* ── Chat View ── */}
            {view === "chat" && (
              <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <MessageScroller className="flex-1 px-4 py-5">
                  <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
                    {activeThread.messages.map((msg) => {
                      const approval = msg.approvalId ? approvals.find((a) => a.id === msg.approvalId) : undefined
                      const artifact = msg.artifactId ? artifacts.find((a) => a.id === msg.artifactId) : undefined
                      const isUser = msg.sender === "user"
                      return (
                        <div
                          key={msg.id}
                          className={cn("flex flex-col gap-2", isUser ? "items-end" : "items-start")}
                        >
                          {msg.proactive && (
                            <span className="inline-flex items-center gap-1 px-1 text-ui-xs font-medium text-muted-foreground">
                              <SparklesIcon className="size-3 text-primary-text" />
                              Proactive catch · {msg.time}
                            </span>
                          )}
                          {isUser ? (
                            <div className="max-w-lg rounded-2xl rounded-ee-sm bg-secondary px-3.5 py-2.5 text-ui leading-relaxed text-pretty text-foreground">
                              <p>{msg.text}</p>
                              <span className="mt-1 block text-end text-ui-2xs text-muted-foreground tabular-nums">
                                {msg.time}
                              </span>
                            </div>
                          ) : (
                            <div className="max-w-xl px-1 text-ui leading-relaxed text-pretty text-foreground">
                              <p>{msg.text}</p>
                              {!msg.proactive && (
                                <span className="mt-1 block text-ui-2xs text-muted-foreground tabular-nums">
                                  {msg.time}
                                </span>
                              )}
                            </div>
                          )}

                          {artifact && (
                            <ArtifactChipCard
                              artifact={artifact}
                              selected={openArtifactId === artifact.id}
                              onOpen={(id) => setOpenArtifactId((cur) => (cur === id ? null : id))}
                            />
                          )}

                          {approval && <MuseApprovalCard approval={approval} onDecide={handleDecision} />}
                        </div>
                      )
                    })}
                  </div>
                </MessageScroller>

                <div className="shrink-0 bg-background px-4 pt-2 pb-4">
                  <div className="mx-auto flex w-full max-w-2xl flex-col gap-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none sm:flex-wrap">
                      {[
                        "What are you working on?",
                        "Check my weekend weather",
                        "Draft a reply to the school coach",
                      ].map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => sendMessage(chip)}
                          className="shrink-0 cursor-pointer rounded-full bg-shell px-2.5 py-1 text-ui-xs whitespace-nowrap text-muted-foreground shadow-border transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        sendMessage()
                      }}
                      className="flex items-end gap-2 frame-xl frame-p-1.5 bg-card shadow-raised focus-within:ring-2 focus-within:ring-ring"
                    >
                      <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach file">
                        <PaperclipIcon />
                      </Button>
                      <textarea
                        rows={1}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault()
                            sendMessage()
                          }
                        }}
                        placeholder={`Message ${activeThread.title}…`}
                        aria-label={`Message ${activeThread.title}`}
                        className="max-h-32 min-h-8 flex-1 resize-none bg-transparent py-1.5 text-ui text-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                      <Button
                        type="button"
                        variant={voiceActive ? "secondary" : "ghost"}
                        size="icon-sm"
                        aria-label={voiceActive ? "Stop voice mode" : "Start voice mode"}
                        aria-pressed={voiceActive}
                        onClick={() => setVoiceActive((v) => !v)}
                      >
                        <MicIcon />
                      </Button>
                      <Button type="submit" size="icon-sm" aria-label="Send message" disabled={!draft.trim()}>
                        <SendIcon className="rtl:-scale-x-100" />
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* ── Activity & Secure VM View ── */}
            {view === "activity" && (
              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
                  <Card>
                    <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-inner bg-muted text-foreground">
                          <MonitorIcon className="size-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="text-ui-lg font-semibold text-balance">{MUSE_AGENT.vmName}</h2>
                            <Badge variant={agentPaused ? "warning" : "success"} size="sm">
                              {agentPaused ? "Paused" : "Running"}
                            </Badge>
                          </div>
                          <p className="text-ui-sm text-pretty text-muted-foreground">
                            {MUSE_AGENT.vmSpec} · Isolated browser, terminal &amp; file system
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setControlsOpen(true)}>
                          <SettingsIcon data-icon="inline-start" />
                          Guardrails
                        </Button>
                        <Button
                          variant={agentPaused ? "default" : "secondary"}
                          size="sm"
                          onClick={() => setAgentPaused((p) => !p)}
                        >
                          <span data-icon="inline-start" className="relative grid size-3.5 place-items-center">
                            <span
                              className={cn(
                                "col-start-1 row-start-1 grid place-items-center transition-[opacity,transform,filter] duration-200",
                                agentPaused ? "scale-100 opacity-100 blur-none" : "scale-75 opacity-0 blur-xs"
                              )}
                            >
                              <PlayIcon className="size-3.5" />
                            </span>
                            <span
                              className={cn(
                                "col-start-1 row-start-1 grid place-items-center transition-[opacity,transform,filter] duration-200",
                                agentPaused ? "scale-75 opacity-0 blur-xs" : "scale-100 opacity-100 blur-none"
                              )}
                            >
                              <PauseIcon className="size-3.5" />
                            </span>
                          </span>
                          {agentPaused ? "Resume" : "Pause"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {pendingApprovals.length > 0 && (
                    <section className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-ui font-semibold text-balance">
                          Waiting for your approval ({pendingApprovals.length})
                        </h2>
                        <span className="text-ui-xs text-muted-foreground">
                          Muse pauses before external submits or bookings
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {pendingApprovals.map((apr) => (
                          <MuseApprovalCard key={apr.id} approval={apr} onDecide={handleDecision} />
                        ))}
                      </div>
                    </section>
                  )}

                  <section className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-ui font-semibold text-balance">Audit trail</h2>
                      <SegmentedControl
                        size="sm"
                        value={activityFilter}
                        onValueChange={setActivityFilter}
                        aria-label="Filter activity"
                      >
                        <SegmentedControlItem value="all">All</SegmentedControlItem>
                        <SegmentedControlItem value="working">Working</SegmentedControlItem>
                        <SegmentedControlItem value="scheduled">Scheduled</SegmentedControlItem>
                        <SegmentedControlItem value="completed">Done</SegmentedControlItem>
                      </SegmentedControl>
                    </div>

                    <div className="flex flex-col divide-y divide-border/70 frame-xl bg-card shadow-border">
                      {filteredActivity.map((item) => (
                        <div key={item.id} className="flex items-start justify-between gap-3 px-4 py-3">
                          <div className="flex min-w-0 items-start gap-3">
                            <span className="mt-0.5 text-muted-foreground">
                              {item.status === "working" ? (
                                <ZapIcon className="size-4 text-primary-text" />
                              ) : item.status === "scheduled" ? (
                                <ClockIcon className="size-4" />
                              ) : (
                                <CircleCheckIcon className="size-4 text-success-text" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="text-ui font-medium text-pretty">{item.title}</p>
                              <p className="text-ui-sm text-pretty text-muted-foreground">{item.detail}</p>
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <Badge variant="chip" size="sm">
                              {item.app}
                            </Badge>
                            <span className="text-ui-xs tabular-nums text-muted-foreground">{item.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            )}

            {/* ── Goals View ── */}
            {view === "goals" && (
              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
                  {goals.map((goal) => {
                    const done = goal.steps.filter((s) => s.done).length
                    const pct = Math.round((done / goal.steps.length) * 100)
                    return (
                      <Card key={goal.id}>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <CardTitle className="text-ui-lg text-balance">{goal.title}</CardTitle>
                              <CardDescription className="text-pretty">{goal.summary}</CardDescription>
                            </div>
                            <Badge variant="chip" size="sm">
                              <span className="tabular-nums">
                                {done}/{goal.steps.length}
                              </span>
                            </Badge>
                          </div>
                          <div className="pt-2">
                            <Progress value={pct} tone={pct === 100 ? "success" : "default"} />
                          </div>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                          {goal.steps.map((step) => (
                            <label
                              key={step.id}
                              className="flex cursor-pointer items-center justify-between gap-3 rounded-control px-2.5 py-1.5 transition-colors hover:bg-fill-hover"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <Checkbox
                                  checked={step.done}
                                  onCheckedChange={() => toggleGoalStep(goal.id, step.id)}
                                />
                                <span
                                  className={cn(
                                    "text-ui-sm text-pretty",
                                    step.done && "text-muted-foreground line-through"
                                  )}
                                >
                                  {step.label}
                                </span>
                              </span>
                              {step.byMuse && (
                                <Badge variant="outline" size="sm">
                                  Muse
                                </Badge>
                              )}
                            </label>
                          ))}
                        </CardContent>
                        <CardFooter className="flex items-center justify-between pt-0">
                          <span className="text-ui-xs text-muted-foreground">{goal.cadence}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => startSideChat(goal.title, `Give me a quick status check on "${goal.title}".`)}
                          >
                            <MessageCircleIcon data-icon="inline-start" />
                            Discuss in chat
                          </Button>
                        </CardFooter>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )}

            {/* ── Feed View ── */}
            {view === "feed" && (
              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
                  <form
                    onSubmit={refreshFeed}
                    className="flex items-center gap-2 frame-xl frame-p-1.5 bg-card shadow-border focus-within:ring-2 focus-within:ring-ring"
                  >
                    <SparklesIcon className="ms-2 size-4 shrink-0 text-primary-text" />
                    <input
                      value={feedPrompt}
                      onChange={(e) => setFeedPrompt(e.target.value)}
                      aria-label="Feed curation prompt"
                      placeholder="Tell Muse what to write for your daily feed…"
                      className="h-8 min-w-0 flex-1 bg-transparent text-ui text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                    <Button type="submit" size="sm">
                      Update feed
                    </Button>
                  </form>

                  <div className="flex flex-col gap-3">
                    {feed.map((post) => (
                      <Card key={post.id}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="chip" size="sm">
                              {post.topic}
                            </Badge>
                            <span className="text-ui-xs tabular-nums text-muted-foreground">{post.time}</span>
                          </div>
                          <CardTitle className="text-ui-lg text-balance">{post.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-3">
                          <p className="text-ui-sm text-pretty text-muted-foreground">{post.summary}</p>
                        </CardContent>
                        <CardFooter className="flex items-center justify-between pt-0">
                          <span className="text-ui-xs text-muted-foreground">{post.source}</span>
                          <div className="flex items-center gap-1.5">
                            <Button
                              variant={post.saved ? "secondary" : "ghost"}
                              size="sm"
                              onClick={() =>
                                setFeed((prev) =>
                                  prev.map((p) => (p.id === post.id ? { ...p, saved: !p.saved } : p))
                                )
                              }
                            >
                              <BookmarkIcon data-icon="inline-start" />
                              {post.saved ? "Saved" : "Save"}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => startSideChat(post.topic, `Tell me more about: ${post.title}`)}
                            >
                              Ask Muse
                            </Button>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Ideas View ── */}
            {view === "ideas" && (
              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-3 md:grid-cols-2">
                  {ideas.map((idea) => (
                    <Card key={idea.id} className="flex flex-col justify-between">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="chip" size="sm">
                            {idea.area}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Dismiss ${idea.title}`}
                            onClick={() => setIdeas((prev) => prev.filter((i) => i.id !== idea.id))}
                          >
                            <XIcon />
                          </Button>
                        </div>
                        <CardTitle className="text-ui-lg text-balance">{idea.title}</CardTitle>
                        <CardDescription className="text-pretty">{idea.reason}</CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-0">
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => {
                            startSideChat(idea.title, idea.prompt)
                            setIdeas((prev) => prev.filter((i) => i.id !== idea.id))
                          }}
                        >
                          <SparklesIcon data-icon="inline-start" />
                          Start with Muse
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* ── Library (Artifacts) View ── */}
            {view === "library" && (
              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-3 md:grid-cols-2">
                  {artifacts.map((art) => (
                    <Card key={art.id} className="flex flex-col justify-between">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="chip" size="sm">
                            {art.kind}
                          </Badge>
                          <span className="text-ui-xs text-muted-foreground">{art.updatedAt}</span>
                        </div>
                        <CardTitle className="text-ui-lg text-balance">{art.title}</CardTitle>
                        <CardDescription className="text-pretty">{art.summary}</CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setOpenArtifactId(art.id)}
                        >
                          Open artifact
                          <ArrowUpRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeArtifact && (
              <ArtifactInspector artifact={activeArtifact} onClose={() => setOpenArtifactId(null)} />
            )}
          </div>
        </AppShellMain>
      </AppShell>

      <Dialog open={controlsOpen} onOpenChange={setControlsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Controls &amp; Secure VM</DialogTitle>
            <DialogDescription>
              Decide which apps Muse can see and where it must pause for your approval.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 pt-1">
            <section className="flex flex-col gap-2">
              <h3 className="text-ui-sm font-semibold text-balance">Human-in-the-loop guardrails</h3>
              <div className="flex flex-col divide-y divide-border/70 frame-xl bg-background shadow-border">
                {guardrails.map((policy) => (
                  <label
                    key={policy.id}
                    className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-ui-sm font-medium">{policy.label}</p>
                      <p className="text-ui-xs text-pretty text-muted-foreground">{policy.description}</p>
                    </div>
                    <Switch
                      size="sm"
                      checked={policy.enabled}
                      onCheckedChange={(checked) =>
                        setGuardrails((prev) =>
                          prev.map((p) => (p.id === policy.id ? { ...p, enabled: checked } : p))
                        )
                      }
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="text-ui-sm font-semibold text-balance">Connected apps</h3>
              <div className="flex flex-col divide-y divide-border/70 frame-xl bg-background shadow-border">
                {apps.map((app) => (
                  <label
                    key={app.id}
                    className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-ui-sm font-medium">{app.name}</p>
                      <p className="text-ui-xs text-pretty text-muted-foreground">{app.scope}</p>
                    </div>
                    <Switch
                      size="sm"
                      checked={app.connected}
                      onCheckedChange={(checked) =>
                        setApps((prev) =>
                          prev.map((a) => (a.id === app.id ? { ...a, connected: checked } : a))
                        )
                      }
                    />
                  </label>
                ))}
              </div>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  )
}
