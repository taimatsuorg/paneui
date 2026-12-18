"use client"

import * as React from "react"
import { CalendarIcon, DownloadIcon, ListFilterIcon, SearchIcon } from "lucide-react"
import { Avatar, AvatarFallback } from "@paneui/ui/components/avatar"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Card, CardContent } from "@paneui/ui/components/card"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@paneui/ui/components/drawer"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@paneui/ui/components/input-group"
import { Kbd } from "@paneui/ui/components/kbd"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@paneui/ui/components/page-header"
import { Popover, PopoverContent, PopoverTrigger } from "@paneui/ui/components/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"
import { Timeline, TimelineDescription, TimelineItem, TimelineTitle } from "@paneui/ui/components/timeline"
import { useToast } from "@paneui/ui/components/toast"

import type { AnalyticsSite, VisitorRecord } from "./analytics-data"

const PAGE_SIZE = 10

export function VisitorsView({ site }: { site: AnalyticsSite }) {
  const toast = useToast()
  const [query, setQuery] = React.useState("")
  const [countryFilter, setCountryFilter] = React.useState("all")
  const [page, setPage] = React.useState(1)
  const [selected, setSelected] = React.useState<VisitorRecord | null>(null)

  React.useEffect(() => {
    setPage(1)
    setQuery("")
    setCountryFilter("all")
    setSelected(null)
  }, [site.id])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return site.visitors.filter((v) => {
      if (countryFilter !== "all" && v.countryCode !== countryFilter) return false
      if (!q) return true
      return (
        v.name.toLowerCase().includes(q) ||
        v.referrer.toLowerCase().includes(q) ||
        v.countryName.toLowerCase().includes(q)
      )
    })
  }, [countryFilter, query, site.visitors])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(Math.max(1, page), pageCount)
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === "z") {
        setPage((p) => Math.max(1, p - 1))
      } else if (key === "x") {
        setPage((p) => Math.min(pageCount, p + 1))
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [pageCount])

  const countries = React.useMemo(() => {
    const map = new Map<string, string>()
    for (const v of site.visitors) map.set(v.countryCode, v.countryName)
    return Array.from(map.entries())
  }, [site.visitors])

  const countryItems = React.useMemo(
    () => [
      { value: "all", label: "All countries" },
      ...countries.map(([code, name]) => ({ value: code, label: `${name} (${code})` })),
    ],
    [countries]
  )

  return (
    <div className="flex flex-col gap-4">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Visitors</PageHeaderTitle>
          <PageHeaderDescription>{site.domain}</PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_17rem]">
        {/* Visitors table + keyboard pagination */}
        <div className="flex min-w-0 flex-col gap-3">
          <SimpleTable variant="surface" wrap={false}>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead className="w-8" />
                <SimpleTableHead>NAME</SimpleTableHead>
                <SimpleTableHead>COUNTRY</SimpleTableHead>
                <SimpleTableHead>REFERRER</SimpleTableHead>
                <SimpleTableHead>FIRST SEEN</SimpleTableHead>
                <SimpleTableHead align="end">LAST ACTIVITY</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {rows.length === 0 ? (
                <SimpleTableRow>
                  <SimpleTableCell colSpan={6} align="center">
                    <span className="text-muted-foreground">No matching visitors.</span>
                  </SimpleTableCell>
                </SimpleTableRow>
              ) : (
                rows.map((visitor) => (
                  <SimpleTableRow
                    key={visitor.id}
                    interactive
                    onClick={() => setSelected(visitor)}
                  >
                    <SimpleTableCell>
                      <span
                        aria-hidden
                        className={visitor.activeNow ? "inline-block size-2 rounded-full bg-success" : "inline-block size-2 rounded-full border border-border-strong"}
                      />
                    </SimpleTableCell>
                    <SimpleTableCell variant="code">{visitor.name}</SimpleTableCell>
                    <SimpleTableCell>
                      <span className="inline-flex items-center gap-2">
                        <Badge size="sm" variant="chip">{visitor.countryCode}</Badge>
                        <span className="text-muted-foreground">{visitor.countryName}</span>
                      </span>
                    </SimpleTableCell>
                    <SimpleTableCell>
                      <span className="text-muted-foreground">{visitor.referrer}</span>
                    </SimpleTableCell>
                    <SimpleTableCell>
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground tabular-nums">
                        <CalendarIcon className="size-3.5 shrink-0" />
                        <span>{visitor.firstSeen}</span>
                      </span>
                    </SimpleTableCell>
                    <SimpleTableCell align="end">
                      <div className="inline-flex flex-col items-end gap-1">
                        <span className="text-ui-xs text-muted-foreground tabular-nums">{visitor.lastActivity}</span>
                        <span aria-hidden className="inline-flex items-center gap-0.5">
                          {visitor.activityDots.map((hit, idx) => (
                            <span
                              key={idx}
                              className={hit ? "size-1.5 rounded-full bg-success" : "size-1.5 rounded-full bg-muted"}
                            />
                          ))}
                        </span>
                      </div>
                    </SimpleTableCell>
                  </SimpleTableRow>
                ))
              )}
            </SimpleTableBody>
          </SimpleTable>

          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <Kbd size="sm">Z</Kbd>
                <span>Previous</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage >= pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              >
                <span>Next</span>
                <Kbd size="sm">X</Kbd>
              </Button>
            </div>
            <span className="text-ui-xs text-muted-foreground tabular-nums">
              Page {safePage} of {pageCount}
            </span>
          </div>
        </div>

        {/* Right rail: Search + Filter + Total card */}
        <div className="flex flex-col gap-3">
          <Card size="sm">
            <CardContent className="flex flex-col gap-2.5">
              <InputGroup size="sm">
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setPage(1)
                  }}
                  placeholder="Search by name..."
                  aria-label="Search visitors by name"
                />
              </InputGroup>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Export visitors CSV"
                  onClick={() =>
                    toast.add({
                      title: "Export ready",
                      description: `Prepared ${filtered.length} visitor rows from ${site.domain}.`,
                      type: "success",
                    })
                  }
                >
                  <DownloadIcon />
                </Button>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button variant={countryFilter !== "all" ? "secondary" : "outline"} size="sm" className="flex-1">
                        <ListFilterIcon data-icon="inline-start" />
                        <span>Filter</span>
                        <Kbd size="sm">R</Kbd>
                      </Button>
                    }
                  />
                  <PopoverContent align="end" className="w-56">
                    <Select
                      size="sm"
                      items={countryItems}
                      value={countryFilter}
                      onValueChange={(v) => {
                        setCountryFilter(String(v ?? "all"))
                        setPage(1)
                      }}
                    >
                      <SelectTrigger aria-label="Filter visitors by country">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Country</SelectLabel>
                          <SelectItem value="all">All countries</SelectItem>
                          {countries.map(([code, name]) => (
                            <SelectItem key={code} value={code}>
                              {name} ({code})
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex items-start gap-2.5">
              <Avatar shape="rounded" size="sm">
                <AvatarFallback>{site.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <p className="text-ui text-pretty text-muted-foreground tabular-nums">
                <span className="font-medium text-foreground">{site.domain}</span> has a total of{" "}
                <span className="font-semibold text-foreground">{site.totalVisitorsCount.toLocaleString()}</span> visitors.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Visitor profile & journey drawer */}
      <Drawer side="right" open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{selected?.name}</DrawerTitle>
            <DrawerDescription>
              {selected ? `${selected.countryName} · ${selected.browser} on ${selected.os}` : ""}
            </DrawerDescription>
          </DrawerHeader>
          {selected && (
            <DrawerBody className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-3 rounded-compact bg-muted p-3 text-ui">
                <div className="flex flex-col gap-0.5">
                  <span className="text-ui-xs text-muted-foreground">Referrer</span>
                  <span className="font-medium">{selected.referrer}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-ui-xs text-muted-foreground">Pageviews</span>
                  <span className="font-medium tabular-nums">{selected.pageviews}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-ui-xs text-muted-foreground">First seen</span>
                  <span className="font-medium tabular-nums">{selected.firstSeen}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-ui-xs text-muted-foreground">Last activity</span>
                  <span className="font-medium tabular-nums">{selected.lastActivity}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-ui font-semibold text-balance text-foreground">Session activity</h3>
                <Timeline>
                  {selected.events.map((ev) => (
                    <TimelineItem key={ev.id} time={ev.time}>
                      <TimelineTitle>{ev.action}</TimelineTitle>
                      <TimelineDescription>{ev.path}</TimelineDescription>
                    </TimelineItem>
                  ))}
                </Timeline>
              </div>
            </DrawerBody>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
