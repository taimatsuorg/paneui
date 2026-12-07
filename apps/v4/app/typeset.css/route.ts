import { readFileSync } from "node:fs"
import { join } from "node:path"

export const dynamic = "force-static"
export const revalidate = false

// Serves the raw stylesheet for the customizer's Get Code button.
export async function GET() {
  const css = readFileSync(
    join(process.cwd(), "app/(app)/(typeset)/typeset.css"),
    "utf-8"
  )

  return new Response(css, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
