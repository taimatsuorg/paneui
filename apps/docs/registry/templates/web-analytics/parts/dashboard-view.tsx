"use client"

import * as React from "react"
import {
  AppleDark,
  AppleLight,
  Chrome,
  Edge,
  Firefox,
  GitHubDark,
  GitHubLight,
  Google,
  Linux,
  OpenAIDark,
  OpenAILight,
  Safari,
  Windows,
} from "@ridemountainpig/svgl-react"
import {
  BarChart3Icon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  EyeIcon,
  GlobeIcon,
  InfoIcon,
  LayersIcon,
  LineChartIcon,
  ListFilterIcon,
  LogOutIcon,
  Maximize2Icon,
  SparklesIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "@paneui/ui/components/badge"
import { BarList, type BarListItem } from "@paneui/ui/components/bar-list"
import { BrandIcon, type BrandIconSource } from "@paneui/ui/components/brand-icon"
import { Button } from "@paneui/ui/components/button"
import { ButtonGroup } from "@paneui/ui/components/button-group"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@paneui/ui/components/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { EmptyState, EmptyStateActions, EmptyStateTitle } from "@paneui/ui/components/empty-state"
import { Kbd } from "@paneui/ui/components/kbd"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@paneui/ui/components/page-header"
import { Pagination } from "@paneui/ui/components/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@paneui/ui/components/popover"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import {
  StatCard,
  StatCardDelta,
  StatCardGroup,
  StatCardLabel,
  StatCardRow,
  StatCardValue,
} from "@paneui/ui/components/stat-card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@paneui/ui/components/tooltip"
import { TrendChart } from "@paneui/ui/components/trend-chart"

import {
  DATE_RANGES,
  formatDuration,
  scaleCount,
  type AnalyticsSite,
  type BreakdownRow,
  type DateRangeId,
} from "./analytics-data"

type DashboardFilters = {
  page?: string
  source?: string
  country?: string
  browser?: string
}

const BRAND_MAP: Record<NonNullable<BreakdownRow["brand"]>, BrandIconSource> = {
  google: Google,
  github: { light: GitHubLight, dark: GitHubDark },
  openai: { light: OpenAILight, dark: OpenAIDark },
  chrome: Chrome,
  edge: Edge,
  firefox: Firefox,
  safari: Safari,
  apple: { light: AppleLight, dark: AppleDark },
  windows: Windows,
  linux: Linux,
}

const PAGE_SIZE = 10

const COUNTRY_FILTER_ITEMS = [
  { value: "all", label: "All countries" },
  { value: "CN", label: "China (CN)" },
  { value: "US", label: "United States (US)" },
  { value: "GB", label: "United Kingdom (GB)" },
  { value: "JP", label: "Japan (JP)" },
]

const SOURCE_FILTER_ITEMS = [
  { value: "all", label: "All referrers" },
  { value: "direct/unknown", label: "direct/unknown" },
  { value: "google.com", label: "google.com" },
  { value: "github.com", label: "github.com" },
]

const DATE_RANGE_ITEMS = DATE_RANGES.map((r) => ({ value: r.id, label: r.label }))

const UTM_ITEMS = [
  { value: "source", label: "Source" },
  { value: "medium", label: "Medium" },
  { value: "campaign", label: "Campaign" },
  { value: "term", label: "Term" },
  { value: "content", label: "Content" },
]

function renderRowIcon(row: BreakdownRow): React.ReactNode {
  if (row.brand) {
    return <BrandIcon icon={BRAND_MAP[row.brand]} size={14} color="current" />
  }
  if (row.badge) {
    return (
      <Badge size="sm" variant="chip">
        {row.badge}
      </Badge>
    )
  }
  if (row.source === "direct/unknown" || row.source === "chatgpt.com") {
    return <GlobeIcon className="size-3.5 text-muted-foreground" />
  }
  return undefined
}

function paginateRows<T>(rows: readonly T[], page: number, size: number) {
  const pageCount = Math.max(1, Math.ceil(rows.length / size))
  const safePage = Math.min(Math.max(1, page), pageCount)
  const slice = rows.slice((safePage - 1) * size, safePage * size)
  return { page: safePage, pageCount, slice }
}

function scaleRows(rows: readonly BreakdownRow[], factor: number): (BarListItem & { raw: BreakdownRow })[] {
  return rows.map((row) => ({
    key: row.id,
    name: row.name,
    value: scaleCount(row.value, factor),
    icon: renderRowIcon(row),
    raw: row,
  }))
}

export function DashboardView({
  site,
  rangeId,
  onRangeChange,
}: {
  site: AnalyticsSite
  rangeId: DateRangeId
  onRangeChange: (id: DateRangeId) => void
}) {
  const [liveMode, setLiveMode] = React.useState(false)
  const [chartVariant, setChartVariant] = React.useState<"bar" | "area">("bar")
  const [filters, setFilters] = React.useState<DashboardFilters>({})
  const [periodShift, setPeriodShift] = React.useState(0)

  const [pagesTab, setPagesTab] = React.useState<"top" | "entry" | "exit">("top")
  const [sourcesTab, setSourcesTab] = React.useState<"channels" | "referrers" | "keywords">("referrers")
  const [locationsTab, setLocationsTab] = React.useState<"country" | "region" | "city">("country")
  const [devicesTab, setDevicesTab] = React.useState<"browser" | "os" | "size">("browser")
  const [utmTab, setUtmTab] = React.useState<"source" | "medium" | "campaign" | "term" | "content">("source")

  const [pagesPage, setPagesPage] = React.useState(1)
  const [sourcesPage, setSourcesPage] = React.useState(1)
  const [eventsPage, setEventsPage] = React.useState(1)
  const [locationsPage, setLocationsPage] = React.useState(1)
  const [devicesPage, setDevicesPage] = React.useState(1)
  const [utmsPage, setUtmsPage] = React.useState(1)

  const [expandedCard, setExpandedCard] = React.useState<{ title: string; rows: BarListItem[] } | null>(null)
  const [sampleEventsEnabled, setSampleEventsEnabled] = React.useState(false)

  React.useEffect(() => {
    setPagesPage(1)
    setSourcesPage(1)
    setEventsPage(1)
    setLocationsPage(1)
    setDevicesPage(1)
    setUtmsPage(1)
    setFilters({})
    setSampleEventsEnabled(false)
  }, [site.id, rangeId])

  const rangeMeta = DATE_RANGES.find((r) => r.id === rangeId) ?? DATE_RANGES[1]
  const filterScale = React.useMemo(() => {
    let f = rangeMeta.factor
    if (periodShift !== 0) f *= periodShift < 0 ? 0.92 : 1.04
    if (filters.page) f *= 0.34
    if (filters.source) f *= 0.48
    if (filters.country) f *= 0.56
    if (filters.browser) f *= 0.62
    return f
  }, [filters, periodShift, rangeMeta.factor])

  const liveOnline = liveMode ? Math.max(2, site.onlineCount + 2) : site.onlineCount

  const totalVisits = scaleCount(site.kpis.totalVisits, filterScale)
  const uniqueVisitors = scaleCount(site.kpis.uniqueVisitors, filterScale)
  const pageViews = scaleCount(site.kpis.pageViews, filterScale)

  const chartDataVisitors = React.useMemo(
    () =>
      site.series.map((pt) => ({
        label: pt.label,
        values: { visitors: Math.max(0, Math.round(pt.visitors * filterScale)) },
      })),
    [site.series, filterScale]
  )

  const chartDataPageViews = React.useMemo(
    () =>
      site.series.map((pt) => ({
        label: pt.label,
        values: { pageViews: Math.max(0, Math.round(pt.pageViews * filterScale)) },
      })),
    [site.series, filterScale]
  )

  const pagesRows = React.useMemo(() => scaleRows(site.pages[pagesTab], filterScale), [site.pages, pagesTab, filterScale])
  const sourcesRows = React.useMemo(() => scaleRows(site.sources[sourcesTab], filterScale), [site.sources, sourcesTab, filterScale])
  const rawEvents = React.useMemo(
    () =>
      site.events.length > 0
        ? site.events
        : sampleEventsEnabled
          ? [
              { id: "sample-1", name: "docs_copied", value: 18 },
              { id: "sample-2", name: "theme_switched", value: 11 },
              { id: "sample-3", name: "search_opened", value: 9 },
            ]
          : [],
    [sampleEventsEnabled, site.events]
  )
  const eventsRows = React.useMemo(() => scaleRows(rawEvents, filterScale), [rawEvents, filterScale])
  const locationsRows = React.useMemo(() => scaleRows(site.locations[locationsTab], filterScale), [site.locations, locationsTab, filterScale])
  const devicesRows = React.useMemo(() => scaleRows(site.devices[devicesTab], filterScale), [site.devices, devicesTab, filterScale])
  const utmsRows = React.useMemo(() => scaleRows(site.utms[utmTab], filterScale), [site.utms, utmTab, filterScale])

  const pagesPaged = paginateRows(pagesRows, pagesPage, PAGE_SIZE)
  const sourcesPaged = paginateRows(sourcesRows, sourcesPage, PAGE_SIZE)
  const eventsPaged = paginateRows(eventsRows, eventsPage, PAGE_SIZE)
  const locationsPaged = paginateRows(locationsRows, locationsPage, PAGE_SIZE)
  const devicesPaged = paginateRows(devicesRows, devicesPage, PAGE_SIZE)
  const utmsPaged = paginateRows(utmsRows, utmsPage, PAGE_SIZE)

  const hasFilters = Boolean(filters.page || filters.source || filters.country || filters.browser)

  function stepRange(delta: number) {
    const idx = DATE_RANGES.findIndex((r) => r.id === rangeId)
    const nextIdx = Math.min(DATE_RANGES.length - 1, Math.max(0, idx + delta))
    if (nextIdx !== idx) {
      onRangeChange(DATE_RANGES[nextIdx].id)
      setPeriodShift(0)
    } else {
      setPeriodShift((s) => s + delta)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Dashboard</PageHeaderTitle>
          <PageHeaderDescription>{site.domain}</PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>
          <Button
            variant={liveMode ? "secondary" : "outline"}
            size="sm"
            aria-pressed={liveMode}
            onClick={() => setLiveMode((v) => !v)}
          >
            <span aria-hidden className={liveMode ? "size-2 rounded-full bg-success" : "size-2 rounded-full bg-muted-foreground/50"} />
            <span>Live</span>
          </Button>

          <Button
            variant="outline"
            size="icon-sm"
            aria-label={chartVariant === "bar" ? "Switch to area chart" : "Switch to bar chart"}
            onClick={() => setChartVariant((v) => (v === "bar" ? "area" : "bar"))}
          >
            {chartVariant === "bar" ? <LineChartIcon /> : <BarChart3Icon />}
          </Button>

          <Popover>
            <PopoverTrigger
              render={
                <Button variant={hasFilters ? "secondary" : "outline"} size="sm">
                  <ListFilterIcon data-icon="inline-start" />
                  <span>Filter</span>
                  <Kbd size="sm">F</Kbd>
                </Button>
              }
            />
            <PopoverContent align="end" className="w-64">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-ui font-medium text-foreground">Quick filters</span>
                  {hasFilters && (
                    <Button variant="ghost" size="xs" onClick={() => setFilters({})}>
                      Clear
                    </Button>
                  )}
                </div>
                <Select
                  size="sm"
                  items={COUNTRY_FILTER_ITEMS}
                  value={filters.country ?? "all"}
                  onValueChange={(v) => setFilters((prev) => ({ ...prev, country: v === "all" ? undefined : String(v) }))}
                >
                  <SelectTrigger aria-label="Filter by country">
                    <SelectValue placeholder="All countries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Country</SelectLabel>
                      <SelectItem value="all">All countries</SelectItem>
                      <SelectItem value="CN">China (CN)</SelectItem>
                      <SelectItem value="US">United States (US)</SelectItem>
                      <SelectItem value="GB">United Kingdom (GB)</SelectItem>
                      <SelectItem value="JP">Japan (JP)</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Select
                  size="sm"
                  items={SOURCE_FILTER_ITEMS}
                  value={filters.source ?? "all"}
                  onValueChange={(v) => setFilters((prev) => ({ ...prev, source: v === "all" ? undefined : String(v) }))}
                >
                  <SelectTrigger aria-label="Filter by source">
                    <SelectValue placeholder="All referrers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Referrer</SelectLabel>
                      <SelectItem value="all">All referrers</SelectItem>
                      <SelectItem value="direct/unknown">direct/unknown</SelectItem>
                      <SelectItem value="google.com">google.com</SelectItem>
                      <SelectItem value="github.com">github.com</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </PopoverContent>
          </Popover>

          <Select items={DATE_RANGE_ITEMS} value={rangeId} onValueChange={(v) => v && onRangeChange(v as DateRangeId)} size="sm">
            <SelectTrigger aria-label="Date range" className="w-44">
              <CalendarIcon className="text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Range</SelectLabel>
                {DATE_RANGES.map((range) => (
                  <SelectItem key={range.id} value={range.id}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <ButtonGroup>
            <Button variant="outline" size="icon-sm" aria-label="Previous period" onClick={() => stepRange(-1)}>
              <ChevronLeftIcon className="rtl:-scale-x-100" />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Next period" onClick={() => stepRange(1)}>
              <ChevronRightIcon className="rtl:-scale-x-100" />
            </Button>
          </ButtonGroup>
        </PageHeaderActions>
      </PageHeader>

      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {filters.page && (
            <Button
              variant="secondary"
              size="xs"
              onClick={() => setFilters((prev) => ({ ...prev, page: undefined }))}
            >
              <span>Page: {filters.page}</span>
              <XIcon data-icon="inline-end" />
            </Button>
          )}
          {filters.source && (
            <Button
              variant="secondary"
              size="xs"
              onClick={() => setFilters((prev) => ({ ...prev, source: undefined }))}
            >
              <span>Source: {filters.source}</span>
              <XIcon data-icon="inline-end" />
            </Button>
          )}
          {filters.country && (
            <Button
              variant="secondary"
              size="xs"
              onClick={() => setFilters((prev) => ({ ...prev, country: undefined }))}
            >
              <span>Country: {filters.country}</span>
              <XIcon data-icon="inline-end" />
            </Button>
          )}
          {filters.browser && (
            <Button
              variant="secondary"
              size="xs"
              onClick={() => setFilters((prev) => ({ ...prev, browser: undefined }))}
            >
              <span>Device: {filters.browser}</span>
              <XIcon data-icon="inline-end" />
            </Button>
          )}
        </div>
      )}

      {/* Top 4 KPI summary strip */}
      <StatCardGroup>
        <StatCard size="sm">
          <StatCardLabel>
            <EyeIcon />
            <span>Total Visits</span>
          </StatCardLabel>
          <StatCardRow>
            <StatCardValue>
              <span className="tabular-nums">{totalVisits.toLocaleString()}</span>
            </StatCardValue>
            <StatCardDelta value={site.kpis.totalVisitsDelta} variant="inline" precision={0} />
          </StatCardRow>
        </StatCard>

        <StatCard size="sm">
          <StatCardLabel>
            <LayersIcon />
            <span>Views per Visit</span>
          </StatCardLabel>
          <StatCardRow>
            <StatCardValue>
              <span className="tabular-nums">{site.kpis.viewsPerVisit.toFixed(2)}</span>
            </StatCardValue>
            <StatCardDelta value={site.kpis.viewsPerVisitDelta} variant="inline" precision={0} />
          </StatCardRow>
        </StatCard>

        <StatCard size="sm">
          <StatCardLabel>
            <ClockIcon />
            <span>Visit Duration</span>
          </StatCardLabel>
          <StatCardRow>
            <StatCardValue>
              <span className="tabular-nums">{formatDuration(site.kpis.visitDurationSeconds)}</span>
            </StatCardValue>
            <StatCardDelta value={site.kpis.visitDurationDelta} variant="inline" precision={0} />
          </StatCardRow>
        </StatCard>

        <StatCard size="sm">
          <StatCardLabel>
            <LogOutIcon className="rtl:-scale-x-100" />
            <span>Bounce Rate</span>
          </StatCardLabel>
          <StatCardRow>
            <StatCardValue>
              <span className="tabular-nums">{site.kpis.bounceRate}%</span>
            </StatCardValue>
            <StatCardDelta value={site.kpis.bounceRateDelta} variant="inline" invert precision={0} />
          </StatCardRow>
        </StatCard>
      </StatCardGroup>

      {/* Main time-series chart pair */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Unique Visitors</CardTitle>
            <CardDescription className="flex items-center gap-1.5">
              <span
                aria-hidden
                className={liveOnline > 0 ? "size-2 rounded-full bg-success" : "size-2 rounded-full bg-muted-foreground/40"}
              />
              <span className="tabular-nums">{liveOnline} online</span>
            </CardDescription>
            <CardAction>
              <div className="flex flex-col items-end">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl leading-tight font-semibold tracking-tight tabular-nums">
                    {uniqueVisitors.toLocaleString()}
                  </span>
                  <StatCardDelta value={site.kpis.uniqueVisitorsDelta} variant="inline" precision={0} />
                </div>
                <span className="text-ui-xs text-muted-foreground">{rangeMeta.previousLabel}</span>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent>
            <TrendChart
              series={[{ id: "visitors", label: "Unique visitors" }]}
              data={chartDataVisitors}
              variant={chartVariant}
              showYAxis={false}
              showGrid={false}
              showLegend={false}
              height={180}
              maxXLabels={8}
              label="Unique visitors"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Page Views</CardTitle>
            <CardDescription>{site.domain}</CardDescription>
            <CardAction>
              <div className="flex flex-col items-end">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl leading-tight font-semibold tracking-tight tabular-nums">
                    {pageViews.toLocaleString()}
                  </span>
                  <StatCardDelta value={site.kpis.pageViewsDelta} variant="inline" precision={0} />
                </div>
                <span className="text-ui-xs text-muted-foreground">{rangeMeta.previousLabel}</span>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent>
            <TrendChart
              series={[{ id: "pageViews", label: "Page views" }]}
              data={chartDataPageViews}
              variant={chartVariant}
              showYAxis={false}
              showGrid={false}
              showLegend={false}
              height={180}
              maxXLabels={8}
              label="Page views"
            />
          </CardContent>
        </Card>
      </div>

      {/* 6 breakdown cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Pages */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>Pages</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand Pages"
                onClick={() => setExpandedCard({ title: "Pages", rows: pagesRows })}
              >
                <Maximize2Icon />
              </Button>
            </CardTitle>
            <CardDescription className="tabular-nums">{pagesRows.length} unique pages</CardDescription>
            <CardAction>
              <SegmentedControl
                size="xs"
                value={pagesTab}
                onValueChange={(v) => {
                  setPagesTab(v as "top" | "entry" | "exit")
                  setPagesPage(1)
                }}
                aria-label="Page metric"
              >
                <SegmentedControlItem value="top">Top</SegmentedControlItem>
                <SegmentedControlItem value="entry">Entry</SegmentedControlItem>
                <SegmentedControlItem value="exit">Exit</SegmentedControlItem>
              </SegmentedControl>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <BarList
              size="sm"
              items={pagesPaged.slice}
              activeKey={filters.page ? pagesPaged.slice.find((r) => r.name === filters.page)?.key : undefined}
              onSelect={(item) =>
                setFilters((prev) => ({ ...prev, page: prev.page === item.name ? undefined : item.name }))
              }
            />
          </CardContent>
          <CardFooter className="mt-auto justify-start">
            <Pagination compact align="start" size="sm" page={pagesPaged.page} pageCount={pagesPaged.pageCount} onPageChange={setPagesPage} />
          </CardFooter>
        </Card>

        {/* Sources */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>Sources</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand Sources"
                onClick={() => setExpandedCard({ title: "Sources", rows: sourcesRows })}
              >
                <Maximize2Icon />
              </Button>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="ghost" size="icon-xs" aria-label="Sources info">
                      <InfoIcon />
                    </Button>
                  }
                />
                <TooltipContent>Groups visits by acquisition channel, referrer host, or search term.</TooltipContent>
              </Tooltip>
            </CardTitle>
            <CardDescription className="tabular-nums">{sourcesRows.length} referrers</CardDescription>
            <CardAction>
              <SegmentedControl
                size="xs"
                value={sourcesTab}
                onValueChange={(v) => {
                  setSourcesTab(v as "channels" | "referrers" | "keywords")
                  setSourcesPage(1)
                }}
                aria-label="Source dimension"
              >
                <SegmentedControlItem value="channels">Channels</SegmentedControlItem>
                <SegmentedControlItem value="referrers">Referrers</SegmentedControlItem>
                <SegmentedControlItem value="keywords">Keywords</SegmentedControlItem>
              </SegmentedControl>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <BarList
              size="sm"
              items={sourcesPaged.slice}
              activeKey={
                filters.source
                  ? sourcesPaged.slice.find((r) => (r.raw.source ?? r.name) === filters.source)?.key
                  : undefined
              }
              onSelect={(item) => {
                const match = sourcesPaged.slice.find((r) => r.key === item.key)
                const keyVal = match?.raw.source ?? item.name
                setFilters((prev) => ({ ...prev, source: prev.source === keyVal ? undefined : keyVal }))
              }}
            />
          </CardContent>
          <CardFooter className="mt-auto justify-start">
            <Pagination compact align="start" size="sm" page={sourcesPaged.page} pageCount={sourcesPaged.pageCount} onPageChange={setSourcesPage} />
          </CardFooter>
        </Card>

        {/* Events */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>Events</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand Events"
                onClick={() => setExpandedCard({ title: "Events", rows: eventsRows })}
              >
                <Maximize2Icon />
              </Button>
            </CardTitle>
            <CardDescription className="tabular-nums">{eventsRows.length} custom events happened</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center">
            {eventsPaged.slice.length === 0 ? (
              <EmptyState size="sm">
                <EmptyStateTitle>No custom events just yet.</EmptyStateTitle>
                <p className="max-w-sm text-ui text-pretty text-muted-foreground">
                  Track product actions or preview sample event counts.
                </p>
                <EmptyStateActions>
                  <Button variant="secondary" size="sm" onClick={() => setSampleEventsEnabled(true)}>
                    <SparklesIcon data-icon="inline-start" />
                    <span>Preview sample events</span>
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : (
              <BarList size="sm" items={eventsPaged.slice} />
            )}
          </CardContent>
          {eventsPaged.slice.length > 0 && (
            <CardFooter className="mt-auto justify-start">
              <Pagination compact align="start" size="sm" page={eventsPaged.page} pageCount={eventsPaged.pageCount} onPageChange={setEventsPage} />
            </CardFooter>
          )}
        </Card>

        {/* Locations */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>Locations</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand Locations"
                onClick={() => setExpandedCard({ title: "Locations", rows: locationsRows })}
              >
                <Maximize2Icon />
              </Button>
            </CardTitle>
            <CardDescription className="tabular-nums">{locationsRows.length} countries</CardDescription>
            <CardAction>
              <SegmentedControl
                size="xs"
                value={locationsTab}
                onValueChange={(v) => {
                  setLocationsTab(v as "country" | "region" | "city")
                  setLocationsPage(1)
                }}
                aria-label="Location granularity"
              >
                <SegmentedControlItem value="country">Country</SegmentedControlItem>
                <SegmentedControlItem value="region">Region</SegmentedControlItem>
                <SegmentedControlItem value="city">City</SegmentedControlItem>
              </SegmentedControl>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <BarList
              size="sm"
              items={locationsPaged.slice}
              activeKey={
                filters.country
                  ? locationsPaged.slice.find((r) => r.raw.country === filters.country)?.key
                  : undefined
              }
              onSelect={(item) => {
                const match = locationsPaged.slice.find((r) => r.key === item.key)
                const code = match?.raw.country ?? item.name
                setFilters((prev) => ({ ...prev, country: prev.country === code ? undefined : code }))
              }}
            />
          </CardContent>
          <CardFooter className="mt-auto justify-start">
            <Pagination compact align="start" size="sm" page={locationsPaged.page} pageCount={locationsPaged.pageCount} onPageChange={setLocationsPage} />
          </CardFooter>
        </Card>

        {/* Devices */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>Devices</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand Devices"
                onClick={() => setExpandedCard({ title: "Devices", rows: devicesRows })}
              >
                <Maximize2Icon />
              </Button>
            </CardTitle>
            <CardDescription className="tabular-nums">{devicesRows.length} browsers</CardDescription>
            <CardAction>
              <SegmentedControl
                size="xs"
                value={devicesTab}
                onValueChange={(v) => {
                  setDevicesTab(v as "browser" | "os" | "size")
                  setDevicesPage(1)
                }}
                aria-label="Device dimension"
              >
                <SegmentedControlItem value="browser">Browser</SegmentedControlItem>
                <SegmentedControlItem value="os">OS</SegmentedControlItem>
                <SegmentedControlItem value="size">Size</SegmentedControlItem>
              </SegmentedControl>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <BarList
              size="sm"
              items={devicesPaged.slice}
              activeKey={
                filters.browser
                  ? devicesPaged.slice.find((r) => (r.raw.browser ?? r.name) === filters.browser)?.key
                  : undefined
              }
              onSelect={(item) => {
                const match = devicesPaged.slice.find((r) => r.key === item.key)
                const val = match?.raw.browser ?? item.name
                setFilters((prev) => ({ ...prev, browser: prev.browser === val ? undefined : val }))
              }}
            />
          </CardContent>
          <CardFooter className="mt-auto justify-start">
            <Pagination compact align="start" size="sm" page={devicesPaged.page} pageCount={devicesPaged.pageCount} onPageChange={setDevicesPage} />
          </CardFooter>
        </Card>

        {/* UTMs */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <span>UTMs</span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Expand UTMs"
                onClick={() => setExpandedCard({ title: "UTMs", rows: utmsRows })}
              >
                <Maximize2Icon />
              </Button>
            </CardTitle>
            <CardDescription className="tabular-nums">{utmsRows.length} sources</CardDescription>
            <CardAction>
              <Select
                size="xs"
                items={UTM_ITEMS}
                value={utmTab}
                onValueChange={(v) => {
                  setUtmTab(v as "source" | "medium" | "campaign" | "term" | "content")
                  setUtmsPage(1)
                }}
              >
                <SelectTrigger aria-label="UTM dimension" className="w-28 min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>UTM parameter</SelectLabel>
                    <SelectItem value="source">Source</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="campaign">Campaign</SelectItem>
                    <SelectItem value="term">Term</SelectItem>
                    <SelectItem value="content">Content</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1">
            <BarList size="sm" items={utmsPaged.slice} />
          </CardContent>
          <CardFooter className="mt-auto justify-start">
            <Pagination compact align="start" size="sm" page={utmsPaged.page} pageCount={utmsPaged.pageCount} onPageChange={setUtmsPage} />
          </CardFooter>
        </Card>
      </div>

      {/* Expand breakdown dialog */}
      <Dialog open={Boolean(expandedCard)} onOpenChange={(open) => !open && setExpandedCard(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{expandedCard?.title}</DialogTitle>
            <DialogDescription>Full breakdown for {site.domain} ({rangeMeta.label}).</DialogDescription>
          </DialogHeader>
          {expandedCard && <BarList items={expandedCard.rows} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}
