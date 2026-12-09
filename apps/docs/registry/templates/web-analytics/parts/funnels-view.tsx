"use client"

import * as React from "react"
import { CalendarIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "@paneui/ui/components/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@paneui/ui/components/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { EmptyState, EmptyStateActions } from "@paneui/ui/components/empty-state"
import { Field, FieldLabel } from "@paneui/ui/components/field"
import { FunnelChart } from "@paneui/ui/components/funnel-chart"
import { Input } from "@paneui/ui/components/input"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@paneui/ui/components/page-header"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@paneui/ui/components/select"

import {
  DATE_RANGES,
  FUNNEL_PRESETS,
  scaleCount,
  type AnalyticsFunnel,
  type AnalyticsSite,
  type DateRangeId,
} from "./analytics-data"

const DATE_RANGE_ITEMS = DATE_RANGES.map((r) => ({ value: r.id, label: r.label }))
const FUNNEL_PRESET_ITEMS = FUNNEL_PRESETS.map((p) => ({ value: p.id, label: p.name }))

export function FunnelsView({
  site,
  rangeId,
  onRangeChange,
}: {
  site: AnalyticsSite
  rangeId: DateRangeId
  onRangeChange: (id: DateRangeId) => void
}) {
  const [funnels, setFunnels] = React.useState<AnalyticsFunnel[]>([])
  const [createOpen, setCreateOpen] = React.useState(false)
  const [presetId, setPresetId] = React.useState<string>(FUNNEL_PRESETS[0].id)
  const [customName, setCustomName] = React.useState(FUNNEL_PRESETS[0].name)

  const rangeMeta = DATE_RANGES.find((r) => r.id === rangeId) ?? DATE_RANGES[1]

  function handlePresetChange(nextId: string) {
    setPresetId(nextId)
    const found = FUNNEL_PRESETS.find((p) => p.id === nextId)
    if (found) setCustomName(found.name)
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const preset = FUNNEL_PRESETS.find((p) => p.id === presetId) ?? FUNNEL_PRESETS[0]
    const next: AnalyticsFunnel = {
      id: `funnel-${Date.now().toString(36)}`,
      name: customName.trim() || preset.name,
      steps: preset.steps.map((s) => ({ ...s })),
    }
    setFunnels((prev) => [...prev, next])
    setCreateOpen(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Funnels</PageHeaderTitle>
          <PageHeaderDescription>{site.domain}</PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>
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
        </PageHeaderActions>
      </PageHeader>

      {funnels.length > 0 && (
        <div className="flex flex-col gap-4">
          {funnels.map((funnel) => (
            <Card key={funnel.id}>
              <CardHeader>
                <CardTitle>{funnel.name}</CardTitle>
                <CardDescription>{site.domain} · {rangeMeta.label}</CardDescription>
                <CardAction>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Delete ${funnel.name}`}
                    onClick={() => setFunnels((prev) => prev.filter((item) => item.id !== funnel.id))}
                  >
                    <Trash2Icon />
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <FunnelChart
                  direction="horizontal"
                  stages={funnel.steps.map((s) => ({
                    id: s.id,
                    label: s.label,
                    value: scaleCount(s.value, rangeMeta.factor),
                  }))}
                  label={funnel.name}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="flex min-h-72 flex-col justify-center">
        <EmptyState variant="outline" size="lg" className="flex-1 justify-center">
          <EmptyStateActions>
            <Button variant="ghost" onClick={() => setCreateOpen(true)}>
              <PlusIcon data-icon="inline-start" />
              <span>Create new funnel</span>
            </Button>
          </EmptyStateActions>
        </EmptyState>
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create new funnel</DialogTitle>
            <DialogDescription>Measure multi-step conversion across {site.domain}.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <Field>
              <FieldLabel>Template</FieldLabel>
              <Select items={FUNNEL_PRESET_ITEMS} value={presetId} onValueChange={(v) => v && handlePresetChange(String(v))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Funnel presets</SelectLabel>
                    {FUNNEL_PRESETS.map((preset) => (
                      <SelectItem key={preset.id} value={preset.id}>
                        {preset.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Funnel name</FieldLabel>
              <Input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Signup conversion"
              />
            </Field>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create funnel</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
