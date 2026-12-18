declare module "*.module.css" {
  const classes: Record<string, string>
  export default classes
}

interface ImportMetaEnv {
  readonly BASE_URL: string
  readonly SITE?: string
  readonly [key: string]: unknown
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module "astro:transitions/client" {
  export interface Options {
    history?: "auto" | "push" | "replace"
    formData?: FormData
    sourceElement?: Element
    info?: unknown
    state?: unknown
  }
  export function navigate(href: string, options?: Options): Promise<void>
  export function transitionEnabledOnThisPage(): boolean
}

declare module "virtual:docs-nav" {
  export const navGroups: {
    category: string
    items: { name: string; title: string; group?: string }[]
  }[]
}

declare module "virtual:docs-search-index" {
  import type { Localized } from "@/lib/site-locale"
  export const searchNavGroups: {
    category: string
    items: { name: string; title: string; description: Localized; group?: string }[]
  }[]
}

declare module "virtual:docs-examples" {
  import type * as React from "react"
  export const exampleGroupLoaders: Record<
    string,
    () => Promise<{ loaders: Record<string, () => Promise<React.ComponentType | { default: React.ComponentType }>> }>
  >
}

declare module "virtual:docs-demos" {
  import type * as React from "react"
  export const demoBucketLoaders: Record<
    string,
    () => Promise<{ loaders: Record<string, () => Promise<React.ComponentType | { default: React.ComponentType }>> }>
  >
}
