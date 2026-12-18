import type { APIRoute, GetStaticPaths } from "astro"
import { componentMarkdown, guideMarkdown } from "@/lib/docs-md.mjs"
import { docsContent } from "@/content/docs/index.generated"
import { getItem, getPageItems } from "@/lib/docs"
import { GUIDE_PAGES } from "@/components/docs/docs-pages"

// Dev-only twin of tooling/scripts/gen-docs-md.mjs so "Copy page" can fetch /docs/<name>.md
// while the dev server is running. Production pages write the same files after `astro build`.
export const prerender = true

const guideHref = (name: string) =>
  GUIDE_PAGES.find((page) => (page.href === "/docs" ? name === "index" : page.href === `/docs/${name}`))?.href

export const getStaticPaths = (() => {
  if (!import.meta.env.DEV) return []
  return [
    ...getPageItems().map((item) => ({ params: { name: item.name } })),
    ...GUIDE_PAGES.map((page) => ({ params: { name: page.href === "/docs" ? "index" : page.href.slice("/docs/".length) } })),
  ]
}) satisfies GetStaticPaths

const markdown = (body: string) =>
  new Response(body, {
    headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "no-store" },
  })

export const GET: APIRoute = async ({ params, request }) => {
  const name = params.name ?? ""

  const href = guideHref(name)
  if (href) {
    const pageUrl = new URL(href === "/docs" ? "/docs/" : `${href}/`, request.url)
    const res = await fetch(pageUrl)
    if (!res.ok) return new Response("Not found", { status: 404 })
    const md = guideMarkdown(await res.text(), href)
    return md ? markdown(md) : new Response("Not found", { status: 404 })
  }

  if (!getItem(name)) return new Response("Not found", { status: 404 })
  const md = componentMarkdown(name, docsContent[name])
  return md ? markdown(md) : new Response("Not found", { status: 404 })
}
