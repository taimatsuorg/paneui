"use client"

import { AgentSkill } from "@/components/docs/agent-skill"
import { Code, GuideH2, GuidePage, TextLink } from "@/components/docs/guide-page"
import { InstallCommand } from "@/components/docs/install-command"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import { StaticCode } from "@/components/site/static-code"
import type { DocNav } from "@/lib/doc-types"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { T, useT } from "@/lib/site-locale"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"

export type SkillData = {
  nav: DocNav
  /** The SKILL.md source, for copy and download. */
  skill: string
  skillHtml: string
  code: {
    component: string
    block: string
    layout: string
    page: string
  }
}

const REFERENCE_FILES = [
  {
    file: "references/components.md",
    covers: {
      en: "Component anatomy (`data-slot`, `cva`, Base UI), icons, accessibility, and registry registration.",
      zh: "组件结构（`data-slot`、`cva`、Base UI）、图标、无障碍与注册流程。",
    },
  },
  {
    file: "references/blocks.md",
    covers: {
      en: "Composing primitives into domain blocks (agent flows, toolbars, forms, workspaces) without restyling internals.",
      zh: "用基础组件组合业务区块（Agent 流、工具栏、表单、工作区）而不覆写内部样式。",
    },
  },
  {
    file: "references/layouts-pages.md",
    covers: {
      en: "`AppShell` layouts (`inset`, `split`, rail), `Resizable` panes, docs chrome, and page blueprints.",
      zh: "`AppShell` 布局（`inset`、`split`、活动栏）、分栏面板与完整页面蓝图。",
    },
  },
  {
    file: "references/styling.md",
    covers: {
      en: "Compact token cheat sheet matching `/docs/styling` (surfaces, fills, shadows, radii, type, charts).",
      zh: "与 `/docs/styling` 一致的样式速查表（表面、填充、阴影、圆角、排版、图表）。",
    },
  },
] as const

export default function SkillPage({ site, data }: { site: SiteProps; data: SkillData }) {
  const t = useT()

  return (
    <SiteRoot {...site}>
      <GuidePage href="/docs/skill" nav={data.nav}>
        <section className="flex flex-col gap-4">
          <GuideH2 id="installation">
            <T en="Installation" zh="安装" />
          </GuideH2>
          <AgentSkill name="paneui-design" skill={data.skill} html={data.skillHtml} />
          <p className="text-muted-foreground">
            <T
              en={<>Or install through the shadcn CLI into <Code>.agents/skills/paneui-design</Code>:</>}
              zh={<>或通过 shadcn CLI 安装到 <Code>.agents/skills/paneui-design</Code>：</>}
            />
          </p>
          <InstallCommand args={`add @${REGISTRY_NAME}/design-skill`} />
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="creating-components">
            <T en="1. Creating components" zh="1. 创建组件" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Every component exports named parts with <Code>data-slot</Code>, defines variants with <Code>cva</Code>,
                  forwards <Code>className</Code> through <Code>cn</Code>, and reads semantic tokens documented in{" "}
                  <TextLink href="/docs/styling">Styling</TextLink>. Wrap <Code>@base-ui/react/*</Code> primitives for
                  interactive widgets so keyboard navigation and ARIA work out of the box.
                </>
              }
              zh={
                <>
                  每个组件导出带 <Code>data-slot</Code> 的具名部件，使用 <Code>cva</Code> 管理变体并通过 <Code>cn</Code>{" "}
                  透传 <Code>className</Code>，所有颜色、阴影、圆角均使用 <TextLink href="/docs/styling">样式与变量</TextLink>{" "}
                  中的语义令牌。交互控件统一基于 <Code>@base-ui/react/*</Code> 封装。
                </>
              }
            />
          </p>
          <StaticCode html={data.code.component} filename="status-pill.tsx" language="tsx" />
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="composing-blocks">
            <T en="2. Composing blocks" zh="2. 使用组件创建 Block" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Combine PaneUI primitives using their <Code>variant</Code> and <Code>size</Code> props instead of
                  overriding internal colors or corners. Keep <Code>className</Code> on library components focused on
                  layout (<Code>w-full</Code>, <Code>flex-1</Code>, grid placement, margins) and style a plain wrapper
                  when you need custom framing.
                </>
              }
              zh={
                <>
                  组合区块时优先使用组件的 <Code>variant</Code> 与 <Code>size</Code> 属性，避免覆写组件内部颜色和圆角；传给库组件的{" "}
                  <Code>className</Code> 仅用于布局约束（如 <Code>w-full</Code>、<Code>flex-1</Code>、网格定位与外边距）。
                </>
              }
            />
          </p>
          <StaticCode html={data.code.block} filename="issues-toolbar.tsx" language="tsx" />
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="building-layouts">
            <T en="3. Building layouts" zh="3. 创建 Layout" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Start from <TextLink href="/docs/app-shell">App Shell</TextLink>: use <Code>layout=&quot;inset&quot;</Code>{" "}
                  for SaaS consoles, dashboards, and docs sites, or <Code>layout=&quot;split&quot;</Code> for dense AI
                  workspaces and editors. Pair with <Code>AppShellSidebarQuickTabs</Code>, <Code>AppShellRail</Code>, or{" "}
                  <TextLink href="/docs/resizable">Resizable</TextLink> panes as complexity grows.
                </>
              }
              zh={
                <>
                  从 <TextLink href="/docs/app-shell">App Shell</TextLink> 开始构建应用框架：控制台、看板和文档站使用{" "}
                  <Code>layout=&quot;inset&quot;</Code>，AI 工作区和编辑器使用 <Code>layout=&quot;split&quot;</Code>，按需组合{" "}
                  <Code>AppShellSidebarQuickTabs</Code>、<Code>AppShellRail</Code> 或{" "}
                  <TextLink href="/docs/resizable">Resizable</TextLink> 分栏。
                </>
              }
            />
          </p>
          <StaticCode html={data.code.layout} filename="workspace-layout.tsx" language="tsx" />
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="building-pages">
            <T en="4. Building pages" zh="4. 创建 Page" />
          </GuideH2>
          <p className="text-muted-foreground">
            <T
              en={
                <>
                  Assemble pages top-to-bottom with <TextLink href="/docs/page-header">Page Header</TextLink>,{" "}
                  <TextLink href="/docs/stat-card">Stat Card</TextLink>, <TextLink href="/docs/card">Card</TextLink>,{" "}
                  <TextLink href="/docs/data-table">Data Table</TextLink>,{" "}
                  <TextLink href="/docs/settings-section">Settings Section</TextLink>, and chart components on the{" "}
                  <Code>--chart-1</Code>…<Code>--chart-8</Code> palette. Keep template helper files under{" "}
                  <Code>parts/</Code> named for their role so they never collide with registry items.
                </>
              }
              zh={
                <>
                  页面自上而下由 <TextLink href="/docs/page-header">Page Header</TextLink>、
                  <TextLink href="/docs/stat-card">Stat Card</TextLink>、<TextLink href="/docs/card">Card</TextLink>、
                  <TextLink href="/docs/data-table">Data Table</TextLink>、
                  <TextLink href="/docs/settings-section">Settings Section</TextLink> 及图表组件拼装而成。完整页面模板中的局部文件放入{" "}
                  <Code>parts/</Code> 并按职责命名，避免与组件库条目重名。
                </>
              }
            />
          </p>
          <StaticCode html={data.code.page} filename="analytics-page.tsx" language="tsx" />
        </section>

        <section className="flex flex-col gap-4">
          <GuideH2 id="included-references">
            <T en="Included references" zh="包含的参考文档" />
          </GuideH2>
          <SimpleTable>
            <SimpleTableHeader>
              <SimpleTableRow>
                <SimpleTableHead>File</SimpleTableHead>
                <SimpleTableHead>Covers</SimpleTableHead>
              </SimpleTableRow>
            </SimpleTableHeader>
            <SimpleTableBody>
              {REFERENCE_FILES.map((ref) => (
                <SimpleTableRow key={ref.file}>
                  <SimpleTableCell variant="code">{ref.file}</SimpleTableCell>
                  <SimpleTableCell>{t(ref.covers)}</SimpleTableCell>
                </SimpleTableRow>
              ))}
            </SimpleTableBody>
          </SimpleTable>
        </section>
      </GuidePage>
    </SiteRoot>
  )
}
