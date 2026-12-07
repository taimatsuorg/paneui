"use client"

import { Code, GuideH2, GuidePage } from "@/components/docs/guide-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import type { DocNav } from "@/lib/doc-types"
import { T, useT } from "@/lib/site-locale"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"

const SHADOW_LEVELS = [
  {
    className: "shadow-border",
    token: "--shadow-border",
    role: { en: "Flat 1px inset hairline for swatches and code wells", zh: "平铺 1px 内描边，用于色块或代码框" },
  },
  {
    className: "shadow-default / shadow-raised",
    token: "--shadow-default",
    role: { en: "Default elevation for cards, shells, and preview frames", zh: "卡片、外壳及预览容器的默认微浮起层级" },
  },
  {
    className: "shadow-lg / shadow-surface",
    token: "--shadow-lg",
    role: { en: "Floating menus, popovers, and tooltips", zh: "下拉菜单、浮层及提示气泡层" },
  },
  {
    className: "shadow-xl",
    token: "--shadow-xl",
    role: { en: "Modal dialogs, drawers, and command palettes", zh: "模态对话框、抽屉与命令面板层" },
  },
]

const INTERACTIVE_SHADOWS = [
  { className: "shadow-raised-hover", role: { en: "Hovered raised control or interactive card", zh: "可交互卡片或按钮悬停状态" } },
  { className: "shadow-pressed", role: { en: "Active / depressed physical control", zh: "按键按压下沉状态" } },
  { className: "shadow-well", role: { en: "Sunken switch track or slider groove", zh: "开关轨道或滑块凹槽" } },
]

export default function ShadowsPage({ site, nav }: { site: SiteProps; nav: DocNav }) {
  const t = useT()

  return (
    <SiteRoot {...site}>
      <GuidePage href="/docs/shadows" nav={nav}>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Every elevation level bundles an inset hairline ring inside the <Code>box-shadow</Code> definition, keeping edges
                crisp in both light mode (soft ambient drop shadows) and dark mode (subtle inner rim).
              </>
            }
            zh={
              <>
                PaneUI 的每一级阴影均在 <Code>box-shadow</Code> 内置了 0.5px–1px 的内描边高光，兼顾浅色模式下的柔和投影与深色模式下的细腻轮廓区分。
              </>
            }
          />
        </p>

        <section className="flex flex-col gap-4">
          <GuideH2 id="elevation-levels">
            <T en="Elevation levels" zh="阴影层级" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Never add a CSS <Code>border</Code> class alongside <Code>shadow-raised</Code>, <Code>shadow-default</Code>,{" "}
                  <Code>shadow-lg</Code>, or <Code>shadow-xl</Code>—doing so doubles the stroke around the frame.
                </>
              }
              zh={
                <>
                  切勿在 <Code>shadow-raised</Code>、<Code>shadow-default</Code>、<Code>shadow-lg</Code> 或 <Code>shadow-xl</Code>{" "}
                  的容器上同时叠加 CSS <Code>border</Code>，否则会造成双层重影边框。
                </>
              }
            />
          </p>

          <div data-md-skip className="grid grid-cols-1 gap-4 rounded-3xl bg-shell p-4 shadow-border sm:grid-cols-2">
            <div className="flex h-28 flex-col justify-between rounded-2xl bg-card p-4 shadow-border">
              <code className="font-mono text-ui-xs text-foreground">shadow-border</code>
              <span className="text-ui-xs text-muted-foreground">Flat 1px inset hairline</span>
            </div>
            <div className="flex h-28 flex-col justify-between rounded-2xl bg-card p-4 shadow-raised">
              <code className="font-mono text-ui-xs text-foreground">shadow-default / shadow-raised</code>
              <span className="text-ui-xs text-muted-foreground">Default cards & surfaces</span>
            </div>
            <div className="flex h-28 flex-col justify-between rounded-2xl bg-popover p-4 shadow-lg">
              <code className="font-mono text-ui-xs text-foreground">shadow-lg / shadow-surface</code>
              <span className="text-ui-xs text-muted-foreground">Popovers, menus & dropdowns</span>
            </div>
            <div className="flex h-28 flex-col justify-between rounded-2xl bg-popover p-4 shadow-xl">
              <code className="font-mono text-ui-xs text-foreground">shadow-xl</code>
              <span className="text-ui-xs text-muted-foreground">Dialogs & command palettes</span>
            </div>
          </div>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Class</SimpleTableHead>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Usage</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {SHADOW_LEVELS.map((s) => (
                <SimpleTableRow key={s.token}>
                  <SimpleTableCell variant="code">{s.className}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{s.token}</SimpleTableCell>
                  <SimpleTableCell>{t(s.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="interactive-states">
            <T en="Interactive states" zh="交互状态" />
          </GuideH2>
          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Class</SimpleTableHead>
                <SimpleTableHead>Role</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {INTERACTIVE_SHADOWS.map((s) => (
                <SimpleTableRow key={s.className}>
                  <SimpleTableCell variant="code">{s.className}</SimpleTableCell>
                  <SimpleTableCell>{t(s.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>
      </GuidePage>
    </SiteRoot>
  )
}
