"use client"

import * as React from "react"

import { CopyIcon } from "kubai-icons-react/line"
import { Code, GuideH2, GuidePage } from "@/components/docs/guide-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import type { DocNav } from "@/lib/doc-types"
import { T, useT } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"
import { Badge } from "@paneui/ui/components/badge"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"
import { useToast } from "@paneui/ui/components/toast"

type SwatchDef = {
  token: string
  bgClass: string
  note: { en: string; zh: string }
}

const SURFACE_SWATCHES: SwatchDef[] = [
  { token: "--shell", bgClass: "bg-shell", note: { en: "Sidebar & window chrome", zh: "侧边栏与窗口外壳底色" } },
  { token: "--surface-recessed", bgClass: "bg-surface-recessed", note: { en: "Inset docs container", zh: "内嵌文档内容面板" } },
  { token: "--background", bgClass: "bg-background", note: { en: "Base page canvas", zh: "基础页面画布" } },
  { token: "--card", bgClass: "bg-card", note: { en: "Cards & previews", zh: "卡片与组件预览容器" } },
  { token: "--popover", bgClass: "bg-popover", note: { en: "Menus & floating panels", zh: "菜单与悬浮面板" } },
  { token: "--code", bgClass: "bg-code", note: { en: "Code blocks", zh: "代码块背景" } },
  { token: "--surface-sunken", bgClass: "bg-surface-sunken", note: { en: "Wells & inset tracks", zh: "凹槽与嵌套轨道" } },
  { token: "--surface-standout", bgClass: "bg-surface-standout", note: { en: "High-emphasis container", zh: "高对比度突出容器" } },
]

const STATUS_SWATCHES: SwatchDef[] = [
  { token: "--primary", bgClass: "bg-primary", note: { en: "Primary actions & focus", zh: "主要按钮与激活状态" } },
  { token: "--info", bgClass: "bg-info", note: { en: "Informational state", zh: "信息提示状态" } },
  { token: "--success", bgClass: "bg-success", note: { en: "Positive / verified", zh: "成功与通过状态" } },
  { token: "--warning", bgClass: "bg-warning", note: { en: "Caution & pending", zh: "警告与待确认状态" } },
  { token: "--destructive", bgClass: "bg-destructive", note: { en: "Errors & removal", zh: "错误与危险操作" } },
]

const INK_ROWS = [
  { token: "--foreground", className: "text-foreground", role: { en: "Primary readable ink", zh: "主要正文与标题文字" } },
  { token: "--muted-foreground", className: "text-muted-foreground", role: { en: "Secondary copy & metadata", zh: "辅助说明与次级文字" } },
  { token: "--fg-tertiary", className: "text-fg-tertiary", role: { en: "Section eyebrows & subtle labels", zh: "区块标签与弱提示" } },
  { token: "--fill-hover", className: "bg-fill-hover", role: { en: "Translucent neutral hover wash", zh: "半透明悬停填充" } },
  { token: "--fill-active", className: "bg-fill-active", role: { en: "Pressed or active surface fill", zh: "按下或激活态填充" } },
  { token: "--border", className: "border-border", role: { en: "Default divider hairline", zh: "默认分割细线" } },
  { token: "--border-control", className: "border-border-control", role: { en: "High-contrast control outline (≥3:1)", zh: "控件边界（≥3:1 对比度）" } },
]

export default function ColorsPage({ site, nav }: { site: SiteProps; nav: DocNav }) {
  return (
    <SiteRoot {...site}>
      <ColorsContent nav={nav} />
    </SiteRoot>
  )
}

function ColorsContent({ nav }: { nav: DocNav }) {
  const toast = useToast()
  const t = useT()

  const copyToken = async (token: string) => {
    try {
      await navigator.clipboard.writeText(`var(${token})`)
      toast.add({ title: `var(${token})`, description: t(siteCopy("Copied")), type: "success" })
    } catch {
      // clipboard blocked
    }
  }

  return (
      <GuidePage href="/docs/colors" nav={nav}>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                PaneUI uses one unified colour system calibrated across light and dark modes. Neutral surfaces use pure
                achromatic values, while semantic status roles hold consistent contrast ratios.
              </>
            }
            zh={
              <>
                PaneUI 采用统一的双模式色彩体系。中性表面保持纯净无色偏灰阶，主要与语义状态色在浅深模式下均保持稳定对比度。
              </>
            }
          />
        </p>

        <section className="flex flex-col gap-4">
          <GuideH2 id="surfaces">
            <T en="Surface hierarchy" zh="表面层级" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Surfaces step cleanly from the outer window shell (<Code>--shell</Code>) to the recessed page container
                  (<Code>--surface-recessed</Code>) and elevated cards (<Code>--card</Code>). Click any swatch to copy its variable.
                </>
              }
              zh={
                <>
                  表面从外层窗口外壳（<Code>--shell</Code>）逐级过渡到内嵌文档区（<Code>--surface-recessed</Code>）与卡片容器（<Code>--card</Code>）。点击色块可复制变量。
                </>
              }
            />
          </p>

          <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SURFACE_SWATCHES.map((s) => (
              <button
                key={s.token}
                type="button"
                onClick={() => copyToken(s.token)}
                className="group frame-xl frame-p-1 flex cursor-pointer flex-col gap-2 bg-card text-start shadow-raised transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className={`h-14 w-full rounded-inner ${s.bgClass} shadow-border`} />
                <div className="flex items-center justify-between gap-1 px-1 pb-0.5">
                  <code className="truncate font-mono text-ui-xs text-foreground">{s.token}</code>
                  <CopyIcon className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Class</SimpleTableHead>
                <SimpleTableHead>Purpose</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {SURFACE_SWATCHES.map((s) => (
                <SimpleTableRow key={s.token}>
                  <SimpleTableCell variant="code">{s.token}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{s.bgClass}</SimpleTableCell>
                  <SimpleTableCell>{t(s.note)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="ink-and-fills">
            <T en="Ink and fills" zh="文字与填充" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Hover and pressed states rely on translucent alpha fills (<Code>--fill-hover</Code>, <Code>--fill-active</Code>)
                  so controls adapt naturally over any neutral surface.
                </>
              }
              zh={
                <>
                  悬停与按压态采用半透明中性填充（<Code>--fill-hover</Code>、<Code>--fill-active</Code>），能够自然叠加在任意表面上。
                </>
              }
            />
          </p>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Utility</SimpleTableHead>
                <SimpleTableHead>Role</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {INK_ROWS.map((row) => (
                <SimpleTableRow key={row.token}>
                  <SimpleTableCell variant="code">{row.token}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{row.className}</SimpleTableCell>
                  <SimpleTableCell>{t(row.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="status-roles">
            <T en="Status roles" zh="状态色" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Each semantic role provides four paired tokens: solid fill, accessible foreground (<Code>-foreground</Code>),
                  subtle tinted surface (<Code>-subtle</Code>), and readable text on light/dark backgrounds (<Code>-text</Code>).
                </>
              }
              zh={
                <>
                  每个语义色均提供四组配对变量：实色背景、高对比前景（<Code>-foreground</Code>）、浅色衬底（<Code>-subtle</Code>）以及正文文字色（<Code>-text</Code>）。
                </>
              }
            />
          </p>

          <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {STATUS_SWATCHES.map((s) => (
              <button
                key={s.token}
                type="button"
                onClick={() => copyToken(s.token)}
                className="group frame-xl frame-p-1 flex cursor-pointer flex-col gap-2 bg-card text-start shadow-raised transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className={`h-12 w-full rounded-inner ${s.bgClass}`} />
                <div className="px-1 pb-0.5">
                  <code className="block truncate font-mono text-ui-xs text-foreground">{s.token}</code>
                </div>
              </button>
            ))}
          </div>

          <div data-md-skip className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>
      </GuidePage>
  )
}
