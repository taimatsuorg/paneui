import type { APIRoute } from "astro"

import { docsContent } from "@/content/docs/index.generated"
import { highlight, languageOf } from "@/lib/build"
import { variantsOf } from "@/lib/doc-merges"
import type { ComponentDoc } from "@/lib/doc-types"
import { demoFile, getItem, getPageItems, readSource } from "@/lib/docs"

export function getStaticPaths() {
  return getPageItems().map((entry) => ({ params: { name: entry.name } }))
}

export const GET: APIRoute = async ({ params }) => {
  const name = params.name ?? ""
  const item = getItem(name)
  if (!item) return new Response("Not found", { status: 404 })

  const doc: ComponentDoc | undefined = docsContent[name]
  const usageFile = demoFile(name)
  const demoHtml = await highlight(readSource(usageFile), languageOf(usageFile))

  const exampleEntries = await Promise.all(
    (doc?.examples ?? []).map(async (ex) => {
      const source = readSource(`apps/docs/registry/examples/${name}/${ex.id}.tsx`)
      return [ex.id, await highlight(source, "tsx")] as const
    })
  )

  const variantEntries = await Promise.all(
    variantsOf(name).map(async ({ name: vName }) => {
      const vDoc: ComponentDoc | undefined = docsContent[vName]
      const vDemoFile = demoFile(vName)
      const [vDemoHtml, vExEntries] = await Promise.all([
        highlight(readSource(vDemoFile), languageOf(vDemoFile)),
        Promise.all(
          (vDoc?.examples ?? []).map(async (ex) => {
            const source = readSource(`apps/docs/registry/examples/${vName}/${ex.id}.tsx`)
            return [ex.id, await highlight(source, "tsx")] as const
          })
        ),
      ])
      return [vName, { demo: vDemoHtml, examples: Object.fromEntries(vExEntries) }] as const
    })
  )

  return new Response(
    JSON.stringify({
      demo: demoHtml,
      examples: Object.fromEntries(exampleEntries),
      variants: Object.fromEntries(variantEntries),
    }),
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  )
}
