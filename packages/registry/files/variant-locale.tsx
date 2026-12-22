"use client"

import type * as React from "react"
import { useLocale } from "@paneui/ui/components/locale-provider"

type Localized = { en: React.ReactNode; zh: React.ReactNode }

/** Minimal docs-locale adapter shipped only with variants that need it. */
export function useT() {
  const { locale } = useLocale()
  return (text: Localized) => (locale === "zh-CN" ? text.zh : text.en)
}

export function T({ en, zh }: { en: React.ReactNode; zh: React.ReactNode }) {
  return <>{useT()({ en, zh })}</>
}
