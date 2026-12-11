// @ts-check
import { fileURLToPath } from "node:url"

import react from "@astrojs/react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

// Static site served at the domain root. BASE_PATH supports subpath previews.
const basePath = process.env.BASE_PATH || ""
const r = (p) => fileURLToPath(new URL(p, import.meta.url))

function safeChunkBasename(name) {
  return String(name)
    .replace(/\bconsent[-_]?banner\b/gi, "notice-prompt")
    .replace(/\bbanner\b/gi, "notice-bar")
}

/** Avoid chunk filenames matched by EasyList/ad-blocker filters (`consent-banner`, `banner`). */
function sanitizeChunkNames() {
  return {
    name: "sanitize-chunk-names",
    enforce: "post",
    outputOptions(options) {
      const prev = options.chunkFileNames
      options.chunkFileNames = (chunkInfo) => {
        const resolved =
          typeof prev === "function"
            ? prev(chunkInfo)
            : typeof prev === "string"
              ? prev
              : "_astro/[name].[hash].js"
        return safeChunkBasename(
          resolved.replace(/\[name\]/g, () => safeChunkBasename(chunkInfo.name || "chunk"))
        )
      }
      return options
    },
  }
}

export default defineConfig({
  site: process.env.SITE_URL || "https://paneui.dev",
  base: basePath || "/",
  outDir: "./out",
  trailingSlash: "always",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  build: { format: "directory", concurrency: 4 },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss(), sanitizeChunkNames()],
    define: {
      "process.env.NEXT_PUBLIC_BASE_PATH": JSON.stringify(basePath),
    },
    resolve: {
      alias: [
        // Registry templates are written for Next apps; on this site their Next imports map to small shims.
        { find: /^next\/link$/, replacement: r("./shims/next-link.tsx") },
        { find: /^next\/navigation$/, replacement: r("./shims/next-navigation.tsx") },
        { find: /^next\/dynamic$/, replacement: r("./shims/next-dynamic.tsx") },
        { find: /^server-only$/, replacement: r("./shims/server-only.ts") },
        { find: /^@paneui\/ui\//, replacement: r("../../packages/ui/src/") },
        { find: /^@\//, replacement: r("./") },
      ],
    },
    ssr: { noExternal: [/^@paneui\//] },
  },
})
