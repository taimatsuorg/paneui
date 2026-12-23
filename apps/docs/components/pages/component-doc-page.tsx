"use client"

import { T, type Localized } from "@/lib/site-locale"

import * as React from "react"

import { getDemo, getExample } from "@/components/docs/demos"
import { categorySlug } from "@/components/docs/category-icons"
import { DocHeading } from "@/components/docs/doc-heading"
import { Inline } from "@/components/docs/doc-inline"
import { DocFooter, DocHeader, DocLayout } from "@/components/docs/doc-layout"
import { InstallCommand } from "@/components/docs/install-command"
import { LocalizedText } from "@/components/docs/localized"
import { PreviewCodeCard } from "@/components/docs/preview-code-card"
import { TemplatePreview } from "@/components/docs/template-preview"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import { variantAnchor } from "@/lib/doc-merges"
import type { ComponentDoc, DocNav, PartDoc } from "@/lib/doc-types"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { withBase } from "@/shims/navigation-path"
import type { OutlineItem } from "@paneui/ui/components/outline"
import { Card } from "@paneui/ui/components/card"
import {
  SimpleTable,
  SimpleTableBody,
  SimpleTableCell,
  SimpleTableHead,
  SimpleTableHeader,
  SimpleTableRow,
} from "@paneui/ui/components/simple-table"

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "")

/** Subset of DocItem required by the client island. */
export type DocItemData = {
  name: string
  title: string
  summary: Localized
  category: string
  dependencies: string[]
  registryDependencies: string[]
}

/** One docs example: its id and localized title and optional description. */
export type DocExampleData = { id: string; title: Localized; description?: Localized; html?: string }

/** A variant documented on its host component page. */
export type VariantData = {
  item: DocItemData
  label: Localized
  doc?: ComponentDoc
  examples: DocExampleData[]
  demo: { html?: string; filename: string; language: string }
}

/** Everything built in src/pages/docs/[name].astro. */
export type ComponentDocData = {
  item: DocItemData
  nav: DocNav
  isTemplate: boolean
  doc?: ComponentDoc
  examples: DocExampleData[]
  variants: VariantData[]
  demo: { html?: string; filename: string; language: string }
}

type CodeBundle = {
  demo: string
  examples: Record<string, string>
  variants: Record<string, { demo: string; examples: Record<string, string> }>
}

const codeBundleCache = new Map<string, Promise<CodeBundle | null>>()

function loadCodeBundle(name: string): Promise<CodeBundle | null> {
  let pending = codeBundleCache.get(name)
  if (!pending) {
    pending = fetch(withBase(`/code/${name}.json`))
      .then((res) => (res.ok ? (res.json() as Promise<CodeBundle>) : null))
      .catch(() => null)
    codeBundleCache.set(name, pending)
  }
  return pending
}

function templateRoute(name: string, id: string) {
  return id === "docs" ? `/templates/${name}/` : `/templates/${name}/${id}/`
}

function ApiPart({ part }: { part: PartDoc }) {
  const id = `api-${part.name.toLowerCase()}`
  return (
    <div className="flex flex-col gap-3">
      <DocHeading as="h3" id={id} className="font-mono text-base">
        {part.name}
      </DocHeading>
      {(part.description || part.extends) && (
        <p className="text-muted-foreground">
          {part.description && <Inline text={part.description} />}
          {part.extends && (
            <>
              {part.description ? " " : ""}
              <T en="Also accepts every prop of " zh="同时接受 " />
              {part.extendsHref ? (
                <a
                  href={part.extendsHref}
                  className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  {part.extends}
                </a>
              ) : (
                <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  {part.extends}
                </code>
              )}
              <T en="." zh=" 的全部属性。" />
            </>
          )}
        </p>
      )}
      {part.props.length > 0 && (
        <Card data-md-skip render={<dl />} className="gap-0 py-0 sm:hidden">
          {part.props.map((p) => (
            <div key={p.name} className="flex min-w-0 flex-col gap-1 border-b border-border px-4 py-3 text-sm last:border-b-0">
              <dt className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 font-mono text-xs">
                <span className="min-w-0 break-all text-foreground">
                  {p.name}
                  {p.required && <span className="text-destructive-text">*</span>}
                </span>
                {p.default && <span className="min-w-0 break-all text-muted-foreground">= {p.default}</span>}
              </dt>
              <dd className="font-mono text-xs break-words text-foreground">{p.type}</dd>
              {p.description && (
                <dd className="text-pretty text-muted-foreground">
                  <Inline text={p.description} />
                </dd>
              )}
            </div>
          ))}
        </Card>
      )}
      {part.props.length > 0 && (
        <SimpleTable containerClassName="max-sm:hidden" className="min-w-xl">
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead><T en="Prop" zh="属性" /></SimpleTableHead>
              <SimpleTableHead><T en="Type" zh="类型" /></SimpleTableHead>
              <SimpleTableHead><T en="Default" zh="默认值" /></SimpleTableHead>
              <SimpleTableHead><T en="Description" zh="描述" /></SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {part.props.map((p) => (
              <SimpleTableRow key={p.name}>
                <SimpleTableCell variant="code">
                  {p.name}
                  {p.required && <span className="text-destructive-text">*</span>}
                </SimpleTableCell>
                <SimpleTableCell variant="type">{p.type}</SimpleTableCell>
                <SimpleTableCell variant="code-muted">{p.default ?? "—"}</SimpleTableCell>
                <SimpleTableCell>
                  <Inline text={p.description} />
                </SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>
      )}
      {part.dataAttributes && part.dataAttributes.length > 0 && (
        <Card data-md-skip render={<dl />} className="gap-0 py-0 sm:hidden">
          {part.dataAttributes.map((d) => (
            <div key={d.name} className="flex min-w-0 flex-col gap-1 border-b border-border px-4 py-3 text-sm last:border-b-0">
              <dt className="font-mono text-xs break-all text-foreground">{d.name}</dt>
              <dd className="text-pretty text-muted-foreground">
                <Inline text={d.description} />
              </dd>
            </div>
          ))}
        </Card>
      )}
      {part.dataAttributes && part.dataAttributes.length > 0 && (
        <SimpleTable containerClassName="max-sm:hidden">
          <SimpleTableHeader>
            <SimpleTableRow>
              <SimpleTableHead><T en="Data attribute" zh="数据属性" /></SimpleTableHead>
              <SimpleTableHead><T en="Description" zh="描述" /></SimpleTableHead>
            </SimpleTableRow>
          </SimpleTableHeader>
          <SimpleTableBody>
            {part.dataAttributes.map((d) => (
              <SimpleTableRow key={d.name}>
                <SimpleTableCell variant="code">{d.name}</SimpleTableCell>
                <SimpleTableCell>
                  <Inline text={d.description} />
                </SimpleTableCell>
              </SimpleTableRow>
            ))}
          </SimpleTableBody>
        </SimpleTable>
      )}
    </div>
  )
}

function ApiSection({ doc, parts }: { doc?: ComponentDoc; parts: PartDoc[] }) {
  return (
    <div className="flex flex-col gap-6">
      {doc?.baseUi && (
        <p className="text-muted-foreground">
          <T en="Built on " zh="基于 " />
          <a
            href={`${doc.baseUi.href}#api-reference`}
            className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            <T en={`the ${doc.baseUi.name} primitive`} zh={`${doc.baseUi.name} 原语`} />
          </a>
          <T
            en=". Only the props this library adds or changes are listed; everything else passes through."
            zh="。这里只列出本库新增或改动的属性，其余属性原样透传。"
          />
        </p>
      )}
      {parts.map((part) => (
        <ApiPart key={part.name} part={part} />
      ))}
    </div>
  )
}

/**
 * Minimal single-column component and template page:
 * Header + PageActions + InstallCommand → Preview card → Examples → Merged variants → API Reference → Prev/Next Footer.
 */
export default function ComponentDocPage({ site, data }: { site: SiteProps; data: ComponentDocData }) {
  const { item, doc, isTemplate } = data
  const name = item.name
  const Demo = getDemo(name)
  const getBundle = React.useCallback(() => loadCodeBundle(name), [name])

  const variantApis = data.variants.filter((v) => (v.doc?.api.length ?? 0) > 0 || Boolean(v.doc?.baseUi))
  const hasHostApi = (doc?.api.length ?? 0) > 0 || Boolean(doc?.baseUi)
  const hasApi = hasHostApi || variantApis.length > 0

  const outlineItems = React.useMemo<OutlineItem[]>(() => {
    const out: OutlineItem[] = []
    for (const ex of data.examples) {
      out.push({ id: `example-${ex.id}`, title: <LocalizedText text={ex.title} />, depth: 2 })
    }
    for (const v of data.variants) {
      out.push({ id: variantAnchor(v.item.name), title: <LocalizedText text={v.label} />, depth: 2 })
      for (const ex of v.examples) {
        out.push({ id: `example-${v.item.name}-${ex.id}`, title: <LocalizedText text={ex.title} />, depth: 3 })
      }
    }
    if (hasApi) {
      out.push({ id: "api-reference", title: <LocalizedText text="API Reference" />, depth: 2 })
      if (hasHostApi) {
        for (const part of doc?.api ?? []) {
          out.push({ id: `api-${part.name.toLowerCase()}`, title: part.name, depth: 3 })
        }
      }
      for (const v of variantApis) {
        for (const part of v.doc?.api ?? []) {
          out.push({ id: `api-${part.name.toLowerCase()}`, title: part.name, depth: 3 })
        }
      }
    }
    return out
  }, [data.examples, data.variants, hasApi, hasHostApi, doc?.api, variantApis])

  return (
    <SiteRoot {...site}>
      <DocLayout wide={isTemplate} outline={outlineItems}>
        <DocHeader
          href={`/docs/${name}`}
          eyebrow={item.category}
          eyebrowHref={`/${categorySlug(item.category)}`}
          title={item.title}
          lede={doc?.summary ?? item.summary}
        >
          <InstallCommand args={`add @${REGISTRY_NAME}/${name}`} className={isTemplate ? "pt-1" : undefined} />
        </DocHeader>

        <PreviewCodeCard
          id="preview"
          preview={
            isTemplate ? (
              <TemplatePreview name={name} height={460} hideFooter />
            ) : Demo ? (
              <Demo />
            ) : null
          }
          previewClassName={isTemplate ? "min-h-0 p-2 md:p-3" : undefined}
          codeHtml={data.demo.html}
          loadCodeHtml={data.demo.html ? undefined : () => getBundle().then((b) => b?.demo ?? "")}
          templateHref={isTemplate ? `${BASE_PATH}/templates/${name}/` : undefined}
          installItem={!isTemplate && Demo ? `${name}-1` : undefined}
        />

        {data.examples.map((ex, idx) => {
          const ExDemo = getExample(`${name}/${ex.id}`)
          const tplRoute = isTemplate ? templateRoute(name, ex.id) : undefined
          return (
            <section key={ex.id} className="flex flex-col gap-3">
              <DocHeading id={`example-${ex.id}`}>
                <LocalizedText text={ex.title} />
              </DocHeading>
              {ex.description && (
                <p className="text-muted-foreground">
                  <Inline text={ex.description} />
                </p>
              )}
              <PreviewCodeCard
                lazy={idx >= 1}
                preview={
                  tplRoute ? (
                    <TemplatePreview name={`${name}/${ex.id}`} path={tplRoute} height={460} hideFooter />
                  ) : ExDemo ? (
                    <ExDemo />
                  ) : null
                }
                previewClassName={isTemplate ? "min-h-0 p-2 md:p-3" : undefined}
                codeHtml={ex.html}
                loadCodeHtml={ex.html ? undefined : () => getBundle().then((b) => b?.examples[ex.id] ?? "")}
                templateHref={tplRoute ? `${BASE_PATH}${tplRoute}` : undefined}
                installItem={!isTemplate ? `${name}-${idx + (Demo ? 2 : 1)}` : undefined}
              />
            </section>
          )
        })}

        {data.variants.map((v) => {
          const VDemo = getDemo(v.item.name)
          const vSummary = v.doc?.summary ?? v.item.summary
          return (
            <section key={v.item.name} className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <DocHeading id={variantAnchor(v.item.name)}>
                  <LocalizedText text={v.label} />
                </DocHeading>
                <p className="text-muted-foreground">
                  <Inline text={vSummary} />
                </p>
                <InstallCommand args={`add @${REGISTRY_NAME}/${v.item.name}`} />
              </div>

              <PreviewCodeCard
                lazy
                preview={VDemo ? <VDemo /> : null}
                codeHtml={v.demo.html}
                loadCodeHtml={v.demo.html ? undefined : () => getBundle().then((b) => b?.variants[v.item.name]?.demo ?? "")}
                installItem={VDemo ? `${v.item.name}-1` : undefined}
              />

              {v.examples.map((ex, idx) => {
                const VExDemo = getExample(`${v.item.name}/${ex.id}`)
                return (
                  <div key={ex.id} className="flex flex-col gap-3 pt-2">
                    <DocHeading as="h3" id={`example-${v.item.name}-${ex.id}`}>
                      <LocalizedText text={ex.title} />
                    </DocHeading>
                    {ex.description && (
                      <p className="text-muted-foreground">
                        <Inline text={ex.description} />
                      </p>
                    )}
                    <PreviewCodeCard
                      lazy
                      preview={VExDemo ? <VExDemo /> : null}
                      installItem={`${v.item.name}-${idx + (VDemo ? 2 : 1)}`}
                      codeHtml={ex.html}
                      loadCodeHtml={
                        ex.html ? undefined : () => getBundle().then((b) => b?.variants[v.item.name]?.examples[ex.id] ?? "")
                      }
                    />
                  </div>
                )
              })}
            </section>
          )
        })}

        {hasApi && (
          <section className="flex flex-col gap-6">
            <DocHeading id="api-reference">
              <LocalizedText text="API Reference" />
            </DocHeading>
            {hasHostApi && <ApiSection doc={doc} parts={doc?.api ?? []} />}
            {variantApis.map((v) => (
              <div key={v.item.name} className="flex flex-col gap-4 pt-2">
                <h3 className="font-mono text-base font-medium text-balance text-foreground">
                  <LocalizedText text={v.label} />
                </h3>
                <ApiSection doc={v.doc} parts={v.doc?.api ?? []} />
              </div>
            ))}
          </section>
        )}

        <DocFooter prev={data.nav.prev} next={data.nav.next} updated={data.nav.updated} />
      </DocLayout>
    </SiteRoot>
  )
}
