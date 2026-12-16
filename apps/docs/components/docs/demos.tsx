"use client"

import type * as React from "react"
import dynamic from "@/shims/dynamic"
import { demoBucketLoaders } from "virtual:docs-demos"
import { exampleGroupLoaders } from "virtual:docs-examples"

import { TemplatePreview } from "./template-preview"

const AgentWorkspacePreview = () => <TemplatePreview name="agent-workspace" height={420} hideFooter />
const DocsTemplatePreview = () => <TemplatePreview name="docs" height={420} hideFooter />
const WebAnalyticsPreview = () => <TemplatePreview name="web-analytics" height={420} hideFooter />

const TEMPLATE_DEMOS: Record<string, React.ComponentType> = {
  "agent-workspace": AgentWorkspacePreview,
  docs: DocsTemplatePreview,
  "web-analytics": WebAnalyticsPreview,
}

const demoCache = new Map<string, React.ComponentType>()
const exampleCache = new Map<string, React.ComponentType>()

/** Returns a lazy client-only component for a demo name, loading only its tiny letter bucket. */
export function getDemo(name: string): React.ComponentType | undefined {
  if (name in TEMPLATE_DEMOS) return TEMPLATE_DEMOS[name]
  const bucket = name[0]?.toLowerCase() || "_"
  const loadBucket = demoBucketLoaders[bucket]
  if (!loadBucket) return undefined
  let Comp = demoCache.get(name)
  if (!Comp) {
    Comp = dynamic(async () => {
      const mod = await loadBucket()
      const load = mod.loaders[name]
      return load ? load() : { default: () => null }
    }, { ssr: false })
    demoCache.set(name, Comp)
  }
  return Comp
}

/** Returns a lazy client-only component for an example key (`"<name>/<id>"`), loading only that component's group. */
export function getExample(key: string): React.ComponentType | undefined {
  const slash = key.indexOf("/")
  if (slash <= 0) return undefined
  const dir = key.slice(0, slash)
  const loadGroup = exampleGroupLoaders[dir]
  if (!loadGroup) return undefined
  let Comp = exampleCache.get(key)
  if (!Comp) {
    Comp = dynamic(async () => {
      const mod = await loadGroup()
      const load = mod.loaders[key]
      return load ? load() : { default: () => null }
    }, { ssr: false })
    exampleCache.set(key, Comp)
  }
  return Comp
}

/** Backwards-compatible map view backed by per-bucket lazy loaders. */
export const demos: Record<string, React.ComponentType | undefined> = new Proxy(
  {} as Record<string, React.ComponentType | undefined>,
  {
    get(_target, prop) {
      return typeof prop === "string" ? getDemo(prop) : undefined
    },
  }
)
