"use client"

import * as React from "react"

import {
  ActivityIcon,
  ArrowRightIcon,
  BellIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  FileCodeIcon,
  GitBranchIcon,
  GlobeIcon,
  InboxIcon,
  KeyIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  TerminalIcon,
  TriangleAlertIcon,
  UsersIcon,
} from "kubai-icons-react/line"
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@paneui/ui/components/accordion"
import { Avatar, AvatarFallback } from "@paneui/ui/components/avatar"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@paneui/ui/components/card"
import { NumberTicker } from "@paneui/ui/components/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { TextReveal } from "@paneui/ui/components/text-reveal"

import {
  brand,
  changelog,
  complianceItems,
  deepDiveSections,
  faqs,
  features,
  heroIncident,
  logos,
  pillarSteps,
  plans,
  testimonials,
} from "../../lib/data"
import { AppLink, routes } from "../../lib/routes"
import { initials } from "../providers"
import { Container, SectionHeading } from "./marketing-shell"
import { Stagger, StaggerItem } from "./stagger"

/* ───────────────────────── Hero ───────────────────────── */

/**
 * Editorial hero split: display headline left, pitch + actions right,
 * followed by a full-width ambient product workspace preview.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip bg-background">
      <Container className="grid grid-cols-1 items-end gap-8 pt-14 pb-10 sm:pt-20 sm:pb-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <TextReveal
            as="h1"
            id="hero-title"
            text={brand.tagline}
            stagger={0.08}
            delay={0.08}
            blur={4}
            className="text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          />
        </div>
        <Stagger delay={0.35} className="flex flex-col gap-5 lg:col-span-5 lg:items-start">
          <StaggerItem>
            <p className="text-ui-lg leading-relaxed text-pretty text-muted-foreground sm:text-base">
              {brand.description}
            </p>
          </StaggerItem>
          <StaggerItem className="flex flex-wrap items-center gap-2.5">
            <Button size="default" variant="outline" nativeButton={false} render={<AppLink href={routes.login} />}>
              Log in
            </Button>
            <Button size="default" nativeButton={false} render={<AppLink href={routes.signup} />}>
              Sign up
            </Button>
          </StaggerItem>
        </Stagger>
      </Container>

      <div className="bg-linear-to-b from-background via-warning-subtle/30 to-background pb-12 sm:pb-16">
        <Container>
          <Stagger delay={0.55}>
            <StaggerItem>
              <HeroAppWindow />
            </StaggerItem>
          </Stagger>
        </Container>
      </div>
    </section>
  )
}

type InspectorTab = "activity" | "checks" | "diff"

function HeroAppWindow() {
  const [tab, setTab] = React.useState<InspectorTab>("activity")

  return (
    <div data-ui className="frame-3xl frame-p-1.5 bg-shell text-start shadow-xl">
      <div className="flex flex-col overflow-hidden rounded-inner bg-card shadow-border lg:flex-row">
        {/* Slim navigation rail */}
        <aside aria-hidden className="hidden w-12 shrink-0 flex-col items-center gap-3 border-e border-border bg-shell/60 py-3.5 text-muted-foreground lg:flex">
          <span className="flex size-7 items-center justify-center rounded-control-md bg-primary text-primary-foreground">
            <TerminalIcon className="size-3.5" />
          </span>
          <span className="flex size-7 items-center justify-center rounded-control-md bg-fill-hover text-foreground">
            <InboxIcon className="size-3.5" />
          </span>
          <span className="flex size-7 items-center justify-center rounded-control-md">
            <SearchIcon className="size-3.5" />
          </span>
          <span className="flex size-7 items-center justify-center rounded-control-md">
            <BellIcon className="size-3.5" />
          </span>
          <span className="flex size-7 items-center justify-center rounded-control-md">
            <GitBranchIcon className="size-3.5" />
          </span>
          <span className="mt-auto flex size-7 items-center justify-center rounded-control-md">
            <SettingsIcon className="size-3.5" />
          </span>
        </aside>

        {/* Left issue metadata panel */}
        <div className="flex shrink-0 flex-col gap-5 border-b border-border bg-surface-recessed p-5 lg:w-72 lg:border-e lg:border-b-0">
          <div className="flex items-center gap-2 text-ui-xs text-muted-foreground">
            <InboxIcon className="size-3.5 shrink-0" />
            <span>Inbox</span>
            <ChevronRightIcon className="size-3 shrink-0 rtl:-scale-x-100" />
            <span className="truncate text-foreground">{heroIncident.id}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-info-subtle text-info-text">
              <KeyIcon className="size-4" />
            </span>
            <span className="text-ui-xs text-muted-foreground tabular-nums">{heroIncident.id}</span>
            <h3 className="text-lg leading-snug font-semibold text-balance">{heroIncident.title}</h3>
            <p className="text-ui-sm leading-relaxed text-pretty text-muted-foreground">{heroIncident.summary}</p>
          </div>

          <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-y-2.5 border-t border-border pt-4 text-ui-xs">
            <dt className="text-muted-foreground">Priority</dt>
            <dd className="flex items-center gap-1.5 font-medium text-warning-text">
              <TriangleAlertIcon className="size-3.5 shrink-0" />
              <span>{heroIncident.priority}</span>
            </dd>
            <dt className="text-muted-foreground">Assignee</dt>
            <dd className="flex items-center gap-1.5 font-medium text-foreground">
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-fill-active text-ui-2xs">
                {initials(heroIncident.assignee)}
              </span>
              <span className="truncate">{heroIncident.assignee}</span>
            </dd>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="flex items-center gap-1.5 font-medium text-foreground">
              <span className="size-1.5 rounded-full bg-info" />
              <span>{heroIncident.status}</span>
            </dd>
            <dt className="text-muted-foreground">Service</dt>
            <dd className="flex flex-col gap-1 font-medium text-foreground">
              {heroIncident.services.map((s) => (
                <span key={s} className="truncate">{s}</span>
              ))}
            </dd>
            <dt className="text-muted-foreground">Regression</dt>
            <dd className="font-medium text-destructive-text">{heroIncident.regression}</dd>
            <dt className="text-muted-foreground">Duration</dt>
            <dd className="font-medium text-foreground tabular-nums">{heroIncident.duration}</dd>
          </dl>

          <div className="mt-auto border-t border-border pt-4">
            <p className="text-ui-2xs font-medium tracking-wider text-muted-foreground uppercase">Impacted requests</p>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="text-xl font-semibold tracking-tight tabular-nums">
                {heroIncident.impactedRequests.toLocaleString("en-US")}
              </span>
              <span className="text-ui-xs font-medium text-destructive-text tabular-nums">+12% errors</span>
            </div>
          </div>
        </div>

        {/* Right activity + code inspection workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <SegmentedControl
              size="sm"
              value={tab}
              onValueChange={(v) => setTab(v as InspectorTab)}
              aria-label="Incident workspace view"
            >
              <SegmentedControlItem value="activity">Activity</SegmentedControlItem>
              <SegmentedControlItem value="checks">Checks</SegmentedControlItem>
              <SegmentedControlItem value="diff">Diff</SegmentedControlItem>
            </SegmentedControl>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {["Dana Chen", "Kenji Sato", "Priya Raman"].map((person) => (
                  <Avatar key={person} size="sm">
                    <AvatarFallback>{initials(person)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <Badge size="sm" variant="success">
                Verified
              </Badge>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
            {tab === "activity" && (
              <>
                <div className="flex flex-col gap-3">
                  {heroIncident.activity.map((ev) => (
                    <div key={ev.label} className="flex items-start gap-2.5 text-ui">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-medium text-foreground">{ev.label}</span>
                          <span className="text-ui-xs text-muted-foreground tabular-nums">{ev.time}</span>
                        </div>
                        <p className="text-ui-sm text-pretty text-muted-foreground">{ev.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-xl bg-surface-recessed shadow-border">
                  <div className="flex items-center justify-between border-b border-border px-3.5 py-2 text-ui-xs">
                    <span className="flex items-center gap-1.5 font-mono font-medium text-foreground">
                      <FileCodeIcon className="size-3.5 text-muted-foreground" />
                      {heroIncident.file}
                    </span>
                    <span className="font-mono text-muted-foreground tabular-nums">-1 +1</span>
                  </div>
                  <pre className="overflow-x-auto py-2.5 font-mono text-ui-xs leading-relaxed">
                    {heroIncident.diffLines.map((row) => (
                      <div
                        key={row.line}
                        className={
                          row.kind === "remove"
                            ? "flex gap-3 bg-destructive-subtle px-3.5 py-0.5 text-destructive-text"
                            : row.kind === "add"
                              ? "flex gap-3 bg-success-subtle px-3.5 py-0.5 text-success-text"
                              : "flex gap-3 px-3.5 py-0.5 text-muted-foreground"
                        }
                      >
                        <span className="w-4 shrink-0 text-end select-none tabular-nums">{row.line}</span>
                        <span className="w-3 shrink-0 select-none">
                          {row.kind === "remove" ? "-" : row.kind === "add" ? "+" : " "}
                        </span>
                        <code className="whitespace-pre">{row.code}</code>
                      </div>
                    ))}
                  </pre>
                </div>
              </>
            )}

            {tab === "checks" && (
              <div className="flex flex-col gap-2">
                {heroIncident.checks.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-surface-recessed px-4 py-3 text-ui shadow-border"
                  >
                    <span className="flex items-center gap-2 font-mono text-ui-sm text-foreground">
                      <CircleCheckIcon className="size-4 shrink-0 text-success-text" />
                      {c.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 text-ui-xs text-muted-foreground tabular-nums">
                      <span>{c.duration}</span>
                      <Badge size="sm" variant="success">
                        {c.status}
                      </Badge>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tab === "diff" && (
              <div className="flex flex-col gap-2">
                {heroIncident.changedFiles.map((file) => (
                  <div
                    key={file.path}
                    className="flex items-center justify-between gap-3 rounded-xl bg-surface-recessed px-4 py-3 font-mono text-ui-sm shadow-border"
                  >
                    <span className="truncate text-foreground">{file.path}</span>
                    <span className="flex shrink-0 items-center gap-2 text-ui-xs tabular-nums">
                      <span className="text-success-text">+{file.additions}</span>
                      <span className="text-destructive-text">-{file.deletions}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── Logo strip ───────────────────────── */

/** Horizontal social-proof bar separating customer pill and clean monochrome marks. */
export function LogoStrip() {
  return (
    <section id="customers" aria-labelledby="customers-title" className="scroll-mt-20 border-y border-border/60 py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <span
          id="customers-title"
          className="inline-flex w-fit shrink-0 items-center rounded-control bg-surface-recessed px-3 py-1.5 text-ui-xs font-medium text-muted-foreground shadow-border"
        >
          Trusted by engineering teams
        </span>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {logos.slice(0, 6).map((name) => (
            <span
              key={name}
              className="flex items-center gap-2 text-base font-semibold whitespace-nowrap text-muted-foreground"
            >
              <span aria-hidden className="size-2.5 rounded-sm bg-muted-foreground/45" />
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ───────────────────────── Pillar Overview ───────────────────────── */

/** Editorial statement with highlighted clickable workflow verbs syncing the three pillar previews. */
export function PillarOverview() {
  const [selected, setSelected] = React.useState<(typeof pillarSteps)[number]["id"]>("understand")

  const verbChip = (id: (typeof pillarSteps)[number]["id"], label: string, tone: "neutral" | "info") => {
    const active = selected === id
    return (
      <button
        type="button"
        onClick={() => setSelected(id)}
        className={
          active
            ? tone === "info"
              ? "inline-flex cursor-pointer items-center rounded-control bg-info px-2.5 py-0.5 align-baseline text-info-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
              : "inline-flex cursor-pointer items-center rounded-control bg-primary px-2.5 py-0.5 align-baseline text-primary-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
            : "inline-flex cursor-pointer items-center rounded-control bg-surface-recessed px-2.5 py-0.5 align-baseline text-foreground shadow-border transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
        }
      >
        {label}
      </button>
    )
  }

  return (
    <section aria-labelledby="pillars-title" className="py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <h2
          id="pillars-title"
          className="max-w-3xl text-2xl leading-snug font-medium tracking-tight text-balance text-muted-foreground sm:text-3xl"
        >
          Tessel {verbChip("find", "finds", "neutral")} issues in your app,{" "}
          {verbChip("understand", "understands", "info")} what is happening, and owns{" "}
          {verbChip("fix", "resolution", "neutral")} from first signal to production.
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pillarSteps.map((step) => {
            const active = selected === step.id
            return (
              <div key={step.id} className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => setSelected(step.id)}
                  className={
                    active
                      ? "frame-2xl frame-p-1.5 flex w-full cursor-pointer flex-col bg-info-subtle text-start shadow-border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      : "frame-2xl frame-p-1.5 flex w-full cursor-pointer flex-col bg-surface-recessed text-start shadow-border transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
                  }
                >
                  <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-inner bg-card p-5 shadow-raised">
                    {step.id === "find" && (
                      <>
                        <div className="flex items-center justify-between text-ui-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <ActivityIcon className="size-3.5 text-warning-text" />
                            Runtime signal
                          </span>
                          <span className="tabular-nums">2m ago</span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <div className="h-2.5 w-3/4 rounded-full bg-fill-hover" />
                          <div className="h-2.5 w-1/2 rounded-full bg-fill-hover" />
                        </div>
                        <span className="inline-flex w-fit items-center rounded-control-sm bg-warning-subtle px-2 py-0.5 font-mono text-ui-2xs text-warning-text">
                          AUTH CALLBACK MISMATCH
                        </span>
                      </>
                    )}
                    {step.id === "understand" && (
                      <>
                        <div className="flex items-center justify-between text-ui-xs text-muted-foreground">
                          <span className="tabular-nums">{heroIncident.id}</span>
                          <span className="flex items-center gap-1 font-medium text-info-text">
                            <KeyIcon className="size-3.5" />
                            Triaged
                          </span>
                        </div>
                        <p className="text-base font-semibold text-foreground">{heroIncident.title}</p>
                        <div className="flex items-center gap-2 text-ui-xs text-muted-foreground tabular-nums">
                          <span>High priority</span>
                          <span>·</span>
                          <span>12,480 requests</span>
                        </div>
                      </>
                    )}
                    {step.id === "fix" && (
                      <>
                        <div className="flex items-center justify-between text-ui-xs text-muted-foreground">
                          <span className="font-mono text-foreground">{heroIncident.file}</span>
                          <span className="font-mono text-success-text tabular-nums">-1 +1</span>
                        </div>
                        <div className="flex flex-col gap-1 font-mono text-ui-2xs">
                          <div className="truncate rounded-sm bg-destructive-subtle px-2 py-1 text-destructive-text">
                            - baseUrl = &quot;https://staging.tessel.dev&quot;
                          </div>
                          <div className="truncate rounded-sm bg-success-subtle px-2 py-1 text-success-text">
                            + baseUrl = &quot;https://app.tessel.dev/reset&quot;
                          </div>
                        </div>
                        <span className="text-ui-xs font-medium text-success-text">3/3 sandbox checks passed</span>
                      </>
                    )}
                  </div>
                </button>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-semibold text-balance">{step.title}</h3>
                  <p className="text-ui-lg leading-relaxed text-pretty text-muted-foreground">{step.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

/* ───────────────────────── Editorial Quote Banner ───────────────────────── */

/** Centered serif customer quote with subtle ambient surface wash and carousel arrows. */
export function QuoteBanner() {
  const [index, setIndex] = React.useState(0)
  const item = testimonials[index] ?? testimonials[0]
  if (!item) return null

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)

  return (
    <section aria-labelledby="quote-title" className="pb-20 sm:pb-24">
      <Container>
        <div className="relative flex flex-col items-center gap-8 rounded-3xl bg-linear-to-tr from-warning-subtle/30 via-surface-recessed to-info-subtle/30 px-6 py-16 text-center shadow-border sm:px-16 sm:py-24">
          <blockquote
            id="quote-title"
            className="max-w-2xl font-serif text-2xl leading-snug font-normal text-balance text-foreground sm:text-3xl"
          >
            “{item.quote}”
          </blockquote>
          <figcaption className="flex items-center gap-3 text-start">
            <Avatar>
              <AvatarFallback>{initials(item.name)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col leading-tight">
              <span className="text-ui font-medium text-foreground">{item.name}</span>
              <span className="text-ui-sm text-muted-foreground">{item.role}</span>
            </div>
          </figcaption>

          <div className="flex items-center gap-2">
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Previous quote" onClick={prev}>
              <ChevronLeftIcon className="rtl:-scale-x-100" />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Next quote" onClick={next}>
              <ChevronRightIcon className="rtl:-scale-x-100" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ───────────────────────── Deep-Dive Feature Rows ───────────────────────── */

function DeepDiveRow({
  id,
  eyebrow,
  title,
  body,
  capabilities,
  visual,
}: {
  id?: string
  eyebrow: string
  title: string
  body: string
  capabilities: readonly string[]
  visual: React.ReactNode
}) {
  const titleId = id ? `${id}-title` : undefined
  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-20 border-t border-border/70 py-20 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <SectionHeading id={titleId} title={title} body={body} />
          <div className="flex flex-col gap-3">
            <p className="border-b border-border pb-2.5 text-ui-sm font-medium text-foreground">{eyebrow}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-ui text-muted-foreground">
              {capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="frame-3xl frame-p-1.5 h-full bg-shell shadow-border">
            <div className="h-full overflow-hidden rounded-inner bg-card p-5 shadow-raised sm:p-6">
              {visual}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/** Three stacked split sections covering detection, triage, and verified resolution. */
export function DeepDiveSections() {
  const [approved, setApproved] = React.useState(false)
  const { find, understand, fix } = deepDiveSections

  return (
    <div>
      <DeepDiveRow
        id={find.id}
        eyebrow={find.eyebrow}
        title={find.title}
        body={find.body}
        capabilities={find.capabilities}
        visual={
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border pb-3 text-ui-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <InboxIcon className="size-3.5" />
                Inbox
              </span>
              <span className="tabular-nums">5 open issues</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {find.kanbanColumns.map((col) => (
                <div key={col.title} className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-ui-2xs font-medium tracking-wider text-muted-foreground uppercase">
                    <span>{col.title}</span>
                    <span className="tabular-nums">{col.count}</span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {col.items.map((card) => (
                      <div key={card.id} className="flex flex-col gap-2 rounded-xl bg-surface-recessed p-3.5 shadow-border">
                        <div className="flex items-center justify-between gap-2 text-ui-2xs text-muted-foreground tabular-nums">
                          <span>{card.id}</span>
                          <span>{card.badge}</span>
                        </div>
                        <p className="text-ui font-medium text-balance text-foreground">{card.title}</p>
                        <div className="flex items-center gap-3 text-ui-xs text-muted-foreground tabular-nums">
                          <span>{card.priority}</span>
                          <span className="flex items-center gap-1">
                            <UsersIcon className="size-3" />
                            {card.impacted}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <DeepDiveRow
        eyebrow={understand.eyebrow}
        title={understand.title}
        body={understand.body}
        capabilities={understand.capabilities}
        visual={
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-ui-xs text-muted-foreground tabular-nums">{heroIncident.id} · Root-cause report</span>
                <h3 className="text-lg font-semibold text-balance">{heroIncident.title}</h3>
                <p className="text-ui-sm text-pretty text-muted-foreground">{heroIncident.summary}</p>
              </div>
              <Badge size="sm" variant="warning">
                Regression
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-surface-recessed p-3 shadow-border">
                <p className="text-ui-2xs text-muted-foreground">Priority</p>
                <p className="mt-1 text-ui font-medium text-warning-text">{heroIncident.priority}</p>
              </div>
              <div className="rounded-xl bg-surface-recessed p-3 shadow-border">
                <p className="text-ui-2xs text-muted-foreground">Owner</p>
                <p className="mt-1 truncate text-ui font-medium text-foreground">{heroIncident.assignee}</p>
              </div>
              <div className="rounded-xl bg-surface-recessed p-3 shadow-border">
                <p className="text-ui-2xs text-muted-foreground">Duration</p>
                <p className="mt-1 text-ui font-medium text-foreground tabular-nums">{heroIncident.duration}</p>
              </div>
              <div className="rounded-xl bg-surface-recessed p-3 shadow-border">
                <p className="text-ui-2xs text-muted-foreground">Checks</p>
                <p className="mt-1 text-ui font-medium text-success-text tabular-nums">{heroIncident.findingsCount}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              {heroIncident.activity.map((step) => (
                <div key={step.label} className="flex items-baseline justify-between gap-3 rounded-xl bg-surface-recessed px-3.5 py-2.5 text-ui-sm shadow-border">
                  <span className="font-medium text-foreground">{step.label}</span>
                  <span className="shrink-0 text-ui-xs text-muted-foreground tabular-nums">{step.time}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <DeepDiveRow
        eyebrow={fix.eyebrow}
        title={fix.title}
        body={fix.body}
        capabilities={fix.capabilities}
        visual={
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <span className="font-mono text-ui-sm font-medium text-foreground">{heroIncident.file}</span>
              <div className="flex items-center gap-2">
                <Badge size="sm" variant={approved ? "success" : "chip"}>
                  {approved ? "PR #482 opened" : "Awaiting approval"}
                </Badge>
                <Button size="sm" variant={approved ? "secondary" : "default"} onClick={() => setApproved((v) => !v)}>
                  {approved ? "Approved" : "Approve & open PR"}
                </Button>
              </div>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-surface-recessed py-3 font-mono text-ui-xs leading-relaxed shadow-border">
              {heroIncident.diffLines.map((row) => (
                <div
                  key={row.line}
                  className={
                    row.kind === "remove"
                      ? "flex gap-3 bg-destructive-subtle px-4 py-0.5 text-destructive-text"
                      : row.kind === "add"
                        ? "flex gap-3 bg-success-subtle px-4 py-0.5 text-success-text"
                        : "flex gap-3 px-4 py-0.5 text-muted-foreground"
                  }
                >
                  <span className="w-4 shrink-0 text-end select-none tabular-nums">{row.line}</span>
                  <span className="w-3 shrink-0 select-none">
                    {row.kind === "remove" ? "-" : row.kind === "add" ? "+" : " "}
                  </span>
                  <code className="whitespace-pre">{row.code}</code>
                </div>
              ))}
            </pre>
          </div>
        }
      />
    </div>
  )
}

/* ───────────────────────── Security Strip ───────────────────────── */

/** Rounded 3-column security and compliance banner matching the editorial card cadence. */
export function SecurityStrip() {
  return (
    <section id="security" aria-labelledby="security-title" className="scroll-mt-20 py-10">
      <Container>
        <div className="rounded-3xl bg-surface-recessed p-8 shadow-border sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            <div className="flex flex-col justify-between gap-6 md:pe-8">
              <div className="flex flex-col gap-1">
                <h2 id="security-title" className="text-xl font-semibold tracking-tight text-balance text-foreground">
                  Secure by design.
                </h2>
                <p className="text-xl font-semibold tracking-tight text-balance text-muted-foreground">Safe by default.</p>
              </div>
              <AppLink
                href={routes.pricing}
                className="inline-flex w-fit items-center gap-1.5 text-ui font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                <span>Learn more</span>
                <ChevronRightIcon className="size-3.5 rtl:-scale-x-100" />
              </AppLink>
            </div>

            {complianceItems.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-6 md:px-8">
                <div className="flex size-12 items-center justify-center rounded-xl bg-card text-muted-foreground shadow-border">
                  {item.id === "soc2" ? <ShieldIcon className="size-6" /> : <GlobeIcon className="size-6" />}
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-ui-lg font-semibold text-foreground">{item.title}</p>
                  <p className="text-ui text-muted-foreground">{item.status}</p>
                  <AppLink
                    href={routes.pricing}
                    className="mt-2 inline-flex w-fit items-center gap-1.5 text-ui-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span>View compliance details</span>
                    <ChevronRightIcon className="size-3.5 rtl:-scale-x-100" />
                  </AppLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ───────────────────────── Latest Releases ───────────────────────── */

/** Three recent releases over subtle top rules, linking out to `/changelog`. */
export function LatestReleases() {
  return (
    <section aria-labelledby="latest-title" className="py-20 sm:py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="latest-title" className="text-2xl font-semibold tracking-tight text-balance">
            The Latest
          </h2>
          <AppLink
            href={routes.changelog}
            className="inline-flex items-center gap-1.5 text-ui font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>See all releases</span>
            <ChevronRightIcon className="size-3.5 rtl:-scale-x-100" />
          </AppLink>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {changelog.map((entry) => (
            <AppLink key={entry.version} href={routes.changelog} className="group flex flex-col gap-2.5 border-t border-border pt-5">
              <time className="text-ui-2xs font-medium tracking-wider text-muted-foreground uppercase tabular-nums">
                {entry.date}
              </time>
              <h3 className="text-base font-semibold text-balance text-foreground transition-colors group-hover:text-muted-foreground">
                {entry.title}
              </h3>
              <p className="text-ui leading-relaxed text-pretty text-muted-foreground">{entry.body}</p>
            </AppLink>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ───────────────────────── Legacy & Shared Sections (/pricing compatibility) ───────────────────────── */

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20 bg-muted py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="features-title"
            title="An agent you can hand real work to."
            body="Autocomplete finishes your line. Tessel finishes the ticket, with a plan you can read and a diff you can trust."
          />
        </div>
        <dl className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {features.map((f) => (
            <div key={f.id} className="flex flex-col gap-2">
              <dt className="text-lg font-semibold text-balance">{f.title}</dt>
              <dd className="text-base leading-relaxed text-pretty text-muted-foreground">{f.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export type Cycle = "monthly" | "yearly"

export function CycleToggle({ cycle, onCycleChange }: { cycle: Cycle; onCycleChange: (c: Cycle) => void }) {
  return (
    <div className="flex items-center gap-3">
      <SegmentedControl value={cycle} onValueChange={(v) => onCycleChange(v as Cycle)} aria-label="Billing cycle">
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
      </SegmentedControl>
      <Badge size="sm" variant="success">
        Save 17%
      </Badge>
    </div>
  )
}

/** The three plan cards; shared by `/pricing`. */
export function PlanCards({ cycle }: { cycle: Cycle }) {
  return (
    <div className="grid w-full grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
      {plans.map((p) => {
        const price = cycle === "monthly" ? p.monthly : p.yearly
        return (
          <div key={p.id} className={p.featured ? "flex rounded-xl ring-2 ring-primary/50" : "flex"}>
            <Card className="flex-1 gap-6">
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-base">{p.name}</CardTitle>
                  {p.featured && (
                    <Badge size="sm" variant="primary">
                      Most popular
                    </Badge>
                  )}
                </div>
                <CardDescription className="text-pretty">{p.blurb}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex items-baseline gap-1.5">
                  <NumberTicker
                    value={price}
                    locale="en-US"
                    format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
                    className="text-4xl font-semibold tracking-tight tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{price === 0 ? "forever" : "per seat / month"}</span>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm">
                      <CheckIcon size={16} className="mt-0.5 shrink-0 text-primary-text" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button
                  variant={p.featured ? "default" : "secondary"}
                  className="w-full"
                  nativeButton={false}
                  render={<AppLink href={p.id === "enterprise" ? "/#faq" : routes.signup} />}
                >
                  {p.cta}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )
      })}
    </div>
  )
}

export function PricingSection() {
  const [cycle, setCycle] = React.useState<Cycle>("yearly")
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="pricing-title" title="Simple pricing that scales with your team." body="Every plan includes the sandbox, approvals and PR reviews." />
          <CycleToggle cycle={cycle} onCycleChange={setCycle} />
        </div>
        <PlanCards cycle={cycle} />
        <Button variant="link" className="self-start" nativeButton={false} render={<AppLink href={routes.pricing} />}>
          Compare every feature
          <ArrowRightIcon className="rtl:-scale-x-100" data-icon="inline-end" />
        </Button>
      </Container>
    </section>
  )
}

function Quoted({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-muted-foreground">{role}</span>
      </span>
    </figcaption>
  )
}

export function Testimonials() {
  const [lead, ...rest] = testimonials
  return (
    <section aria-labelledby="quotes-title" className="py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="quotes-title" title="Teams that stopped babysitting their agent." />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {lead && (
            <figure className="flex flex-col gap-6 lg:col-span-7">
              <blockquote className="text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">“{lead.quote}”</blockquote>
              <Quoted name={lead.name} role={lead.role} />
            </figure>
          )}
          <div className="flex flex-col gap-10 lg:col-span-5">
            {rest.map((t) => (
              <figure key={t.name} className="flex flex-col gap-4">
                <blockquote className="text-base leading-relaxed text-pretty">“{t.quote}”</blockquote>
                <Quoted name={t.name} role={t.role} />
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="faq-title"
            title="Questions, answered."
            body={`Can't find what you need? Write to ${brand.supportEmail} and a human will reply within a day.`}
          />
        </div>
        <Accordion defaultValue={["data"]} className="lg:col-span-7">
          {faqs.map((f) => (
            <AccordionItem key={f.id} value={f.id}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionPanel>{f.a}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}

/** Centered closing display band blending gently into the footer shell. */
export function Cta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-linear-to-b from-info-subtle/30 via-warning-subtle/20 to-shell py-24 text-center sm:py-32"
    >
      <Container className="flex flex-col items-center gap-7">
        <h2 id="cta-title" className="max-w-2xl text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">
          {brand.tagline}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" variant="outline" nativeButton={false} render={<AppLink href={routes.login} />}>
            Log in
          </Button>
          <Button size="lg" nativeButton={false} render={<AppLink href={routes.signup} />}>
            Sign up
          </Button>
        </div>
      </Container>
    </section>
  )
}
