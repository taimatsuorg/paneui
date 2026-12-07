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

const RADIUS_SCALE = [
  { token: "--radius-xs", className: "rounded-xs", value: "2px", role: { en: "Inline highlights & tiny indicators", zh: "行内高亮与极小标记" } },
  { token: "--radius-sm", className: "rounded-sm", value: "4px", role: { en: "Checkboxes, badges & micro controls", zh: "复选框、徽章与小控件" } },
  { token: "--radius-md", className: "rounded-md", value: "6px", role: { en: "Buttons, inputs & menu items", zh: "按钮、输入框与菜单项" } },
  { token: "--radius-lg", className: "rounded-lg", value: "8px (--radius)", role: { en: "Base radius & popovers", zh: "基础圆角与浮层菜单" } },
  { token: "--radius-xl", className: "rounded-xl", value: "10px", role: { en: "Small cards & toolbars", zh: "小型卡片与工具栏" } },
  { token: "--radius-2xl", className: "rounded-2xl", value: "12px", role: { en: "Standard cards & code frames", zh: "常规卡片与代码容器" } },
  { token: "--radius-3xl", className: "rounded-3xl", value: "16px (--radius-max)", role: { en: "Window frames, shells, dialogs & Bento tiles", zh: "外壳面板、弹窗、大卡片与 Bento 卡片上限" } },
]

export default function RadiusPage({ site, nav }: { site: SiteProps; nav: DocNav }) {
  const t = useT()

  return (
    <SiteRoot {...site}>
      <GuidePage href="/docs/radius" nav={nav}>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Every corner derives from <Code>--radius: 0.5rem</Code> (8px) and stops at{" "}
                <Code>--radius-max: 1rem</Code> (16px). Keeping container radii capped prevents oversized shapes from clipping inner content.
              </>
            }
            zh={
              <>
                所有圆角均基于基准值 <Code>--radius: 0.5rem</Code>（8px）推导，并严格限制在上限{" "}
                <Code>--radius-max: 1rem</Code>（16px）以内，避免过圆容器裁切内部排版。
              </>
            }
          />
        </p>

        <section className="flex flex-col gap-4">
          <GuideH2 id="corner-scale">
            <T en="Corner scale" zh="圆角尺度" />
          </GuideH2>
          <div data-md-skip className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {RADIUS_SCALE.map((r) => (
              <div key={r.token} className="flex flex-col gap-2 rounded-2xl bg-card p-3 shadow-raised">
                <div className={`h-14 w-full bg-surface-sunken shadow-border ${r.className}`} />
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-ui-xs text-foreground">{r.className.replace("rounded-", "")}</code>
                  <span className="text-ui-xs text-muted-foreground tabular-nums">{r.value.split(" ")[0]}</span>
                </div>
              </div>
            ))}
          </div>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Class</SimpleTableHead>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Computed</SimpleTableHead>
                <SimpleTableHead>Usage</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {RADIUS_SCALE.map((r) => (
                <SimpleTableRow key={r.token}>
                  <SimpleTableCell variant="code">{r.className}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{r.token}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{r.value}</SimpleTableCell>
                  <SimpleTableCell>{t(r.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="concentric-nesting">
            <T en="Concentric nesting" zh="同心嵌套" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Inner corners inside a padded container always obey <Code>inner = max(outer - padding, 0)</Code>. Put{" "}
                  <Code>frame-*</Code> and <Code>frame-p-*</Code> on the outer frame and <Code>rounded-inner</Code> on the child so geometry adapts automatically.
                </>
              }
              zh={
                <>
                  内嵌圆角遵循 <Code>内圆角 = max(外圆角 - 内边距, 0)</Code>。在外层容器使用 <Code>frame-*</Code> 与 <Code>frame-p-*</Code>，子容器添加 <Code>rounded-inner</Code> 即可自动对齐曲率。
                </>
              }
            />
          </p>

          <div data-md-skip className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="frame-3xl frame-p-1 bg-card shadow-raised">
              <div className="flex h-28 flex-col justify-between rounded-inner bg-surface-recessed p-4 shadow-border">
                <code className="font-mono text-ui-xs text-foreground">frame-3xl frame-p-1 → rounded-inner</code>
                <span className="text-ui-xs text-muted-foreground tabular-nums">16px outer − 4px pad = 12px inner</span>
              </div>
            </div>
            <div className="frame-2xl frame-p-1.5 bg-card shadow-raised">
              <div className="flex h-28 flex-col justify-between rounded-inner bg-surface-recessed p-4 shadow-border">
                <code className="font-mono text-ui-xs text-foreground">frame-2xl frame-p-1.5 → rounded-inner</code>
                <span className="text-ui-xs text-muted-foreground tabular-nums">12px outer − 6px pad = 6px inner</span>
              </div>
            </div>
          </div>
        </section>
      </GuidePage>
    </SiteRoot>
  )
}
