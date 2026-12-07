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

const FONT_STACKS = [
  { token: "--font-sans", stack: "Inter + system UI / CJK fallback", role: { en: "Default interface copy, labels and controls", zh: "界面文本、标签与控件默认字体" } },
  { token: "--font-heading", stack: "Inter + system UI fallback", role: { en: "Display & page headings with tight optical tracking", zh: "页面与区块标题字体" } },
  { token: "--font-mono", stack: "JetBrains Mono Variable + system monospace", role: { en: "Code blocks, tokens, shortcuts and CLI commands", zh: "代码块、变量、快捷键与命令行" } },
  { token: "--font-serif", stack: "Newsreader + Noto Serif SC", role: { en: "Long-form editorial reading surfaces", zh: "长文阅读排版字体" } },
]

const UI_SCALE = [
  { utility: "text-ui-xs", size: "11px / 0.6875rem", role: { en: "Micro labels, badges and shortcut hints", zh: "极小标签、徽章与快捷键提示" } },
  { utility: "text-ui-sm", size: "12px / 0.75rem", role: { en: "Table headers, captions and compact buttons", zh: "表头、辅助说明与紧凑按钮" } },
  { utility: "text-ui", size: "13px / 0.8125rem", role: { en: "Default desktop UI text, menu rows and controls", zh: "桌面界面默认正文、菜单项与表单控件" } },
  { utility: "text-ui-lg", size: "14px / 0.875rem", role: { en: "Card titles, subtitles and medium emphasis copy", zh: "卡片标题、副标题与稍大正文" } },
  { utility: "text-xl / text-3xl", size: "20px – 30px", role: { en: "Section and page titles paired with font-semibold", zh: "配合 font-semibold 使用的页面主次标题" } },
]

export default function TypographyPage({ site, nav }: { site: SiteProps; nav: DocNav }) {
  const t = useT()

  return (
    <SiteRoot {...site}>
      <GuidePage href="/docs/typography" nav={nav}>
        <p className="text-muted-foreground">
          <T
            en={
              <>
                Desktop interfaces benefit from a compact 13px baseline (<Code>text-ui</Code>) and clean geometric sans-serif
                letterforms paired with tabular figures for counters and aligned columns.
              </>
            }
            zh={
              <>
                桌面端应用适合以紧凑的 13px（<Code>text-ui</Code>）作为基准字号，搭配几何无衬线字体与等宽数字，让表格与状态栏保持稳定对齐。
              </>
            }
          />
        </p>

        <section className="flex flex-col gap-4">
          <GuideH2 id="font-stacks">
            <T en="Font stacks" zh="字体栈" />
          </GuideH2>
          <div data-md-skip className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-2xl bg-card p-4 shadow-raised">
              <span className="text-ui-xs text-muted-foreground">Sans · --font-sans</span>
              <span className="font-sans text-lg font-medium text-foreground">The quick brown fox jumps over 123</span>
            </div>
            <div className="flex flex-col gap-1.5 rounded-2xl bg-card p-4 shadow-raised">
              <span className="text-ui-xs text-muted-foreground">Mono · --font-mono</span>
              <span className="font-mono text-ui-lg text-foreground">pnpm dlx shadcn@latest add @paneui/button</span>
            </div>
          </div>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Token</SimpleTableHead>
                <SimpleTableHead>Family</SimpleTableHead>
                <SimpleTableHead>Usage</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {FONT_STACKS.map((f) => (
                <SimpleTableRow key={f.token}>
                  <SimpleTableCell variant="code">{f.token}</SimpleTableCell>
                  <SimpleTableCell>{f.stack}</SimpleTableCell>
                  <SimpleTableCell>{t(f.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="ui-type-scale">
            <T en="UI type scale" zh="界面字号" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Always use the built-in <Code>text-ui*</Code> utilities instead of arbitrary pixel values, add{" "}
                  <Code>text-balance</Code> to headings, and apply <Code>tabular-nums</Code> to metrics that tick or align vertically.
                </>
              }
              zh={
                <>
                  界面中始终使用内置 <Code>text-ui*</Code> 类名，不要手写任意像素字号；标题添加 <Code>text-balance</Code>，动态或列对齐数字使用 <Code>tabular-nums</Code>。
                </>
              }
            />
          </p>

          <div data-md-skip className="flex flex-col divide-y divide-border overflow-hidden rounded-2xl bg-card shadow-raised">
            <div className="flex items-baseline justify-between gap-4 px-4 py-3">
              <span className="font-heading text-2xl font-semibold text-balance">Page Heading</span>
              <code className="font-mono text-ui-xs text-muted-foreground">text-2xl font-semibold</code>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3">
              <span className="text-ui-lg font-medium">Card Title & Control Group</span>
              <code className="font-mono text-ui-xs text-muted-foreground">text-ui-lg font-medium</code>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3">
              <span className="text-ui">Default interface label and menu item copy</span>
              <code className="font-mono text-ui-xs text-muted-foreground">text-ui</code>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3">
              <span className="text-ui-sm text-muted-foreground">Secondary caption and table column head</span>
              <code className="font-mono text-ui-xs text-muted-foreground">text-ui-sm</code>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3">
              <span className="text-ui-xs text-fg-tertiary">Micro metadata and keyboard badge</span>
              <code className="font-mono text-ui-xs text-muted-foreground">text-ui-xs</code>
            </div>
          </div>

          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>Class</SimpleTableHead>
                <SimpleTableHead>Size</SimpleTableHead>
                <SimpleTableHead>Usage</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {UI_SCALE.map((row) => (
                <SimpleTableRow key={row.utility}>
                  <SimpleTableCell variant="code">{row.utility}</SimpleTableCell>
                  <SimpleTableCell variant="code-muted">{row.size}</SimpleTableCell>
                  <SimpleTableCell>{t(row.role)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="reading-prose">
            <T en="Reading prose" zh="长文排版" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Wrap rendered documentation, Markdown, or long-form articles in <Code>typeset</Code> (and{" "}
                  <Code>typeset-docs</Code> for docs measure) so lists, links, blockquotes and inline code receive consistent spacing automatically.
                </>
              }
              zh={
                <>
                  将文档正文、Markdown 或长文章放入 <Code>typeset</Code> 容器（文档宽度使用 <Code>typeset-docs</Code>），即可自动获得清晰的段距、列表与行内代码样式。
                </>
              }
            />
          </p>
        </section>
      </GuidePage>
    </SiteRoot>
  )
}
