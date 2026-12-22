import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..")
const SHADOW_TOKENS = ["shadow-border", "shadow-default", "shadow-lg", "shadow-xl", "skeuo-raised-hover", "skeuo-pressed"]

function parseBlocks(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const blocks = []
  let depth = 0
  let start = 0
  let selector = ""
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === "{") {
      if (depth === 0) {
        selector = clean.slice(start, i).trim()
        start = i + 1
      }
      depth++
    } else if (clean[i] === "}") {
      depth--
      if (depth === 0) {
        if (!selector.startsWith("@")) {
          const vars = {}
          for (const [, name, value] of clean.slice(start, i).matchAll(/--([\w-]+):\s*([^;]+);/g)) {
            vars[name] = value.replace(/\s+/g, " ").trim()
          }
          blocks.push({ selector, vars })
        }
        start = i + 1
      }
    }
  }
  return blocks
}

function mergeVars(blocks, match) {
  const merged = {}
  for (const block of blocks) {
    if (match(block.selector)) Object.assign(merged, block.vars)
  }
  return merged
}

function splitLayers(value) {
  const layers = []
  let depth = 0
  let start = 0
  for (let i = 0; i < value.length; i++) {
    const ch = value[i]
    if (ch === "(") depth++
    else if (ch === ")" && depth > 0) depth--
    else if (ch === "," && depth === 0) {
      layers.push(value.slice(start, i).trim())
      start = i + 1
    }
  }
  const tail = value.slice(start).trim()
  if (tail) layers.push(tail)
  return layers
}

function assertInsetRings(label, vars) {
  for (const token of SHADOW_TOKENS) {
    const value = vars[token]
    assert.ok(value, `${label}: missing --${token}`)
    for (const layer of splitLayers(value)) {
      if (/\b0\s+0\s+0\s+1px\b/.test(layer)) {
        assert.match(layer, /\binset\b/, `${label}: --${token} has outward 1px ring (${layer})`)
      }
    }
  }
}

test("shadow hairline rings use inset in the default theme so overflow containers do not clip them", () => {
  const globalsBlocks = parseBlocks(fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8"))
  assertInsetRings("globals.css (:root light)", mergeVars(globalsBlocks, (s) => s === ":root"))
  assertInsetRings("globals.css (.dark)", mergeVars(globalsBlocks, (s) => s === ".dark"))

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const theme = manifest.items.find((item) => item.name === "theme")
  assertInsetRings("registry theme (light)", theme.cssVars.light)
  assertInsetRings("registry theme (dark)", theme.cssVars.dark)
})

test("default theme uses 0.5rem circular base (1rem cap) without squircle overrides and keeps clamped control radii", () => {
  const globalsSrc = fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8")
  const globalsBlocks = parseBlocks(globalsSrc)
  const light = mergeVars(globalsBlocks, (s) => s === ":root")
  assert.equal(light.radius, "0.5rem")
  assert.equal(light["radius-max"], "1rem")
  assert.doesNotMatch(globalsSrc, /corner-shape:\s*squircle/)
  assert.doesNotMatch(globalsSrc, /html\[data-radius/)
  assert.doesNotMatch(globalsSrc, /html\[data-accent/)
  assert.doesNotMatch(globalsSrc, /theme-(paper|studio|accents)\.css/)

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const theme = manifest.items.find((item) => item.name === "theme")
  assert.equal(theme.cssVars.theme.radius, "0.5rem")
  assert.equal(theme.cssVars.light.radius, "0.5rem")
  assert.equal(theme.cssVars.light["radius-max"], "1rem")
  assert.equal(theme.css["@supports (corner-shape: squircle)"], undefined)
  for (const removed of ["theme-paper", "theme-radii", "theme-accents", "accent-picker", "icon-chip"]) {
    assert.equal(manifest.items.some((i) => i.name === removed), false, `${removed} must be removed`)
  }
  assert.equal(manifest.items.some((i) => i.name.startsWith("theme-radius-") || /^theme-(neutral|blue|green|orange|rose|violet)$/.test(i.name)), false, "theme-radius-* and multi-accent preset items must be removed")
  assert.equal(
    manifest.items.some((i) => (i.registryDependencies ?? []).some((d) => d.includes("icon-chip") || d.includes("accent-picker"))),
    false,
    "no item may depend on @paneui/icon-chip or @paneui/accent-picker",
  )
  assert.equal(fs.existsSync(path.join(root, "apps/docs/public/r/icon-chip.json")), false, "public/r/icon-chip.json must be removed")
  assert.equal(fs.existsSync(path.join(root, "apps/docs/public/r/accent-picker.json")), false, "public/r/accent-picker.json must be removed")

  const button = fs.readFileSync(path.join(root, "packages/ui/src/components/button.tsx"), "utf8")
  assert.match(button, /\brounded-control-md\b/)
  for (const name of ["menu.tsx", "select.tsx", "combobox.tsx"]) {
    const src = fs.readFileSync(path.join(root, "packages/ui/src/components", name), "utf8")
    assert.match(src, /\bframe-lg\b/, `${name} must use frame-lg`)
    assert.match(src, /\brounded-inner\b/, `${name} must use rounded-inner`)
  }
  const contextMenu = fs.readFileSync(path.join(root, "packages/ui/src/components/context-menu.tsx"), "utf8")
  assert.match(contextMenu, /\bframe-lg\b/)
  assert.match(contextMenu, /\bframe-p-1\b/)
  const checkbox = fs.readFileSync(path.join(root, "packages/ui/src/components/checkbox.tsx"), "utf8")
  assert.match(checkbox, /\brounded-checkbox\b/)
})

test("default theme uses unified v3.0 achromatic surfaces and fixed primary tokens without accent presets", () => {
  const globalsBlocks = parseBlocks(fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8"))
  const light = mergeVars(globalsBlocks, (s) => s === ":root")
  const dark = mergeVars(globalsBlocks, (s) => s === ".dark")

  assert.equal(light.background, "oklch(100% 0 0)")
  assert.equal(light["surface-recessed"], "oklch(99.1% 0 0)")
  assert.equal(light.shell, "oklch(97.3% 0 0)")
  assert.equal(light.foreground, "oklch(24.3% 0 0)")
  assert.equal(light.primary, "oklch(14% 0 0)")

  assert.equal(dark.background, "oklch(15% 0 0)")
  assert.equal(dark["surface-recessed"], "oklch(17.8% 0 0)")
  assert.equal(dark.shell, "oklch(0% 0 0)")
  assert.equal(dark.card, "oklch(21.3% 0 0)")
  assert.equal(dark.popover, "oklch(25.2% 0 0)")
  assert.equal(dark.foreground, "oklch(95% 0 0)")
  assert.equal(dark.primary, "oklch(96% 0 0)")

  assert.equal(fs.existsSync(path.join(root, "packages/tokens/styles/theme-accents.css")), false)
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  assert.equal(manifest.items.some((i) => i.name === "theme-blue"), false)
})

test("tables use clean horizontal row hairlines, opaque sticky/pinned tokens, and enhanced interactions", () => {
  const simpleTable = fs.readFileSync(path.join(root, "packages/ui/src/components/simple-table.tsx"), "utf8")
  assert.match(simpleTable, /\bframe-xl\b/)
  assert.match(simpleTable, /\bframe-border\b/)
  assert.match(simpleTable, /\bp-px\b/)
  assert.match(simpleTable, /\brounded-inner\b/)
  assert.match(simpleTable, /\bshadow-border\b/)
  assert.match(simpleTable, /color-mix\(in_oklab,var\(--foreground\)_3\.5%,var\(--table-bg\)\)/)
  assert.match(simpleTable, /\buseScrollEdges\b/)
  assert.match(simpleTable, /\bSimpleTableFooter\b/)
  assert.match(simpleTable, /\bSimpleTableCaption\b/)
  assert.match(simpleTable, /\bstickyHeader\b/)
  assert.match(simpleTable, /\bscrollFade\b/)
  assert.match(simpleTable, /\bpinnedEdge\b/)

  const table = fs.readFileSync(path.join(root, "packages/ui/src/components/table.tsx"), "utf8")
  assert.match(table, /viewportClassName="[^"]*\brounded-inner\b/)
  assert.match(table, /\bframe-xl\b/)
  assert.match(table, /\bframe-border\b/)
  assert.match(table, /\bp-px\b/)
  assert.match(table, /\bshadow-border\b/)
  assert.match(table, /color-mix\(in_oklab,var\(--foreground\)_3\.5%,var\(--table-bg\)\)/)
  assert.doesNotMatch(table, /\bborder-e\b/)
  assert.doesNotMatch(table, /\bTableSheetEdge\b/)
  assert.match(table, /data-swipe-selecting/)
  assert.match(table, /data-slot="table-announcer"/)
  assert.match(table, /data-pinned/)

  const dataTable = fs.readFileSync(path.join(root, "packages/ui/src/components/data-table.tsx"), "utf8")
  assert.match(dataTable, /\bpinStart\b/)
  assert.match(dataTable, /\bloadingRows\b/)
  assert.match(dataTable, /data-slot="data-table-announcer"/)
  assert.match(dataTable, /\bclearSearch\b/)

  const comparisonTable = fs.readFileSync(path.join(root, "packages/ui/src/components/comparison-table.tsx"), "utf8")
  assert.match(comparisonTable, /\bframe-xl\b/)
  assert.match(comparisonTable, /\bframe-border\b/)
  assert.match(comparisonTable, /\brounded-inner\b/)
  assert.match(comparisonTable, /\bshadow-border\b/)
  assert.match(comparisonTable, /color-mix\(in_oklab,var\(--foreground\)_3\.5%,var\(--card\)\)/)
  assert.doesNotMatch(comparisonTable, /\bborder-e\b/)

  const schemaTree = fs.readFileSync(path.join(root, "packages/ui/src/components/schema-tree.tsx"), "utf8")
  assert.match(schemaTree, /\bframe-xl\b/)
  assert.match(schemaTree, /\bframe-border\b/)
  assert.match(schemaTree, /\brounded-inner\b/)
  assert.match(schemaTree, /\bshadow-border\b/)
  assert.match(schemaTree, /color-mix\(in_oklab,var\(--foreground\)_3\.5%,var\(--card\)\)/)
  assert.doesNotMatch(schemaTree, /\bborder-e\b/)

  const settings = fs.readFileSync(path.join(root, "packages/ui/src/components/settings-section.tsx"), "utf8")
  assert.match(settings, /\binset-ring\b/)
  assert.doesNotMatch(settings, /\bring-1\s+ring-destructive/)
})

test("carousel keeps flush GPU-composited rounded viewport and steps by scroll position", () => {
  const carousel = fs.readFileSync(path.join(root, "packages/ui/src/components/carousel.tsx"), "utf8")
  assert.match(carousel, /overflow-hidden rounded-compact/)
  assert.doesNotMatch(carousel, /-my-1 w-full/)
  assert.match(carousel, /\[--carousel-gap:calc\(var\(--spacing\)\*3\)\]/)
  assert.match(carousel, /deltaOf/)
  assert.doesNotMatch(carousel, /"flex gap-3"/)

  const published = JSON.parse(fs.readFileSync(path.join(root, "apps/docs/public/r/carousel.json"), "utf8"))
  const publishedContent = published.files[0].content
  assert.match(publishedContent, /overflow-hidden rounded-compact/)
  assert.match(publishedContent, /--carousel-gap/)
})

test("switch supports track icons, pointer drag, and optimistic pending state without ios variant", () => {
  const sw = fs.readFileSync(path.join(root, "packages/ui/src/components/switch.tsx"), "utf8")
  assert.doesNotMatch(sw, /data-variant|\bios:/)
  assert.match(sw, /\bicons\s*=\s*false\b/)
  assert.match(sw, /data-dragging/)
  assert.match(sw, /data-pending/)
  assert.match(sw, /\brounded-full\b/)

  const published = JSON.parse(fs.readFileSync(path.join(root, "apps/docs/public/r/switch.json"), "utf8"))
  assert.ok((published.dependencies ?? []).includes("lucide-react"))
})

test("badge tinted variants use solid same-color fills without contrasting border rings", () => {
  const badge = fs.readFileSync(path.join(root, "packages/ui/src/components/badge.tsx"), "utf8")
  assert.match(badge, /chip:\s*"bg-muted text-foreground/)
  assert.doesNotMatch(badge, /\bshadow-chip\b/)
  assert.doesNotMatch(badge, /\binset-ring-/)
  assert.doesNotMatch(badge, /\bbg-(primary|success|warning|destructive)-subtle\b/)
  for (const role of ["primary", "success", "warning", "destructive"]) {
    assert.match(badge, new RegExp(`${role}:\\s*"bg-${role} text-${role}-foreground`))
  }
  assert.match(badge, /outline:\s*"[^"\n]*shadow-\[inset_0_0_0_1px_var\(--input\)\]/)

  const published = JSON.parse(fs.readFileSync(path.join(root, "apps/docs/public/r/badge.json"), "utf8"))
  const publishedContent = published.files[0].content
  assert.match(publishedContent, /bg-primary text-primary-foreground/)
  assert.doesNotMatch(publishedContent, /\binset-ring-/)
})

test("code blocks and tool results frame nested copy/action buttons concentrically", () => {
  const codeBlock = fs.readFileSync(path.join(root, "packages/ui/src/components/code-block.tsx"), "utf8")
  assert.match(codeBlock, /frame-2xl frame-inset-1\.5/)
  assert.match(codeBlock, /frame-2xl frame-p-1/)
  assert.doesNotMatch(codeBlock, /frame-xl frame-p-1\.5/)
  assert.match(codeBlock, /CodeCopyButton className="rounded-inner"/)

  const agentCodeBlock = fs.readFileSync(path.join(root, "packages/ui/src/components/agent-code-block.tsx"), "utf8")
  assert.match(agentCodeBlock, /frame-2xl frame-inset-1\.5/)
  assert.match(agentCodeBlock, /CodeCopyButton className="rounded-inner"/)

  const commandCopy = fs.readFileSync(path.join(root, "packages/ui/src/components/command-copy.tsx"), "utf8")
  assert.match(commandCopy, /frame-2xl frame-inset-1\.5/)
  assert.match(commandCopy, /frame-2xl frame-p-1/)
  assert.doesNotMatch(commandCopy, /frame-xl frame-p-1\.5/)

  const toolResult = fs.readFileSync(path.join(root, "packages/ui/src/components/tool-result.tsx"), "utf8")
  assert.match(toolResult, /frame-inner frame-inset-1/)
  assert.doesNotMatch(toolResult, /frame-inner[^\n"]*rounded-inner|rounded-inner[^\n"]*frame-inner/)
})

test("global iOS input font-size rule replaces ios-zoom-lock and removed exports stay absent", () => {
  const globals = fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8")
  assert.match(globals, /@supports \(-webkit-touch-callout: none\)/)
  assert.match(globals, /font-size: max\(1rem, 1em\)/)

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const names = new Set(manifest.items.map((item) => item.name))
  assert.equal(names.has("wheel-picker"), false)
  assert.equal(names.has("ios-zoom-lock"), false)
  assert.equal(names.has("animated-sidebar"), false)
  assert.equal(names.has("ai-sidebar"), false)
  assert.equal(names.has("app-shell"), true)

  const button = fs.readFileSync(path.join(root, "packages/ui/src/components/button.tsx"), "utf8")
  assert.doesNotMatch(button, /\bButtonArrow\b/)
  assert.doesNotMatch(button, /\bpill\b/)

  const accordion = fs.readFileSync(path.join(root, "packages/ui/src/components/accordion.tsx"), "utf8")
  assert.match(accordion, /\bps-9\.5\b/)
  assert.doesNotMatch(accordion, /size-7[^"\n]*shadow-raised/)

  const fileTree = fs.readFileSync(path.join(root, "packages/ui/src/components/file-tree.tsx"), "utf8")
  assert.match(fileTree, /data-slot="file-tree-elbow"/)

  for (const removed of [
    "cover-art",
    "og-image",
    "og-image-route",
    "og-image-post-route",
    "version-switcher",
    "endpoint",
    "text-shimmer",
    "text-scramble",
    "magnetic",
    "text-cascade",
    "image-zoom",
    "smooth-scroll",
    "scroll-to",
    "scroll-progress",
    "scroll-reveal",
    "shader-background",
  ]) {
    assert.equal(names.has(removed), false, `${removed} should be removed from registry`)
  }
})

test("app-shell consolidates sidebar and rail primitives after animated-sidebar and ai-sidebar removal", () => {
  const appShell = fs.readFileSync(path.join(root, "packages/ui/src/components/app-shell.tsx"), "utf8")
  assert.doesNotMatch(appShell, /animated-sidebar/)
  assert.match(appShell, /AppShellSidebarTiles/)
  assert.match(appShell, /AppShellSidebarQuickTabs/)
  assert.match(appShell, /AppShellRail/)

  for (const relPath of [
    "packages/ui/src/blocks/chat-app/chat-app.tsx",
    "apps/docs/registry/templates/agent-workspace/parts/workspace-sidebar.tsx",
  ]) {
    const src = fs.readFileSync(path.join(root, relPath), "utf8")
    assert.match(src, /@paneui\/ui\/components\/app-shell/)
    assert.doesNotMatch(src, /animated-sidebar|ai-sidebar/)
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  for (const itemName of ["chat-app", "agent-workspace"]) {
    const item = manifest.items.find((x) => x.name === itemName)
    assert.ok(item && item.registryDependencies.includes("@paneui/app-shell"), `${itemName} must depend on @paneui/app-shell`)
  }
})

test("scaled action-swap width measurement, inset frame hairline overlays, and button action-swap doc merges hold", () => {
  const swap = fs.readFileSync(path.join(root, "packages/ui/src/components/action-swap-blur.tsx"), "utf8")
  assert.match(swap, /borderBoxSize/)
  assert.match(swap, /el\.offsetWidth/)
  assert.doesNotMatch(swap, /getBoundingClientRect\(\)\.width/)

  for (const relPath of [
    "packages/ui/src/components/file-diff.tsx",
    "packages/ui/src/components/edited-files-card.tsx",
    "packages/ui/src/components/agent-code-block.tsx",
  ]) {
    const src = fs.readFileSync(path.join(root, relPath), "utf8")
    assert.match(src, /\bafter:shadow-border\b/, `${relPath} must keep top-layer inset border`)
  }

  const terminal = fs.readFileSync(path.join(root, "packages/ui/src/components/terminal.tsx"), "utf8")
  assert.match(terminal, /for\s*\(\s*let n: HTMLElement \| null = root/)
  assert.doesNotMatch(terminal, /overflow-hidden bg-background py-2/)

  const terminalView = fs.readFileSync(path.join(root, "packages/ui/src/components/terminal-view.tsx"), "utf8")
  assert.doesNotMatch(terminalView, /variant === "default" \? "bg-background/)

  const merges = fs.readFileSync(path.join(root, "apps/docs/lib/doc-merges.ts"), "utf8")
  assert.match(merges, /"action-swap-blur":\s*\{\s*host:\s*"button"/)
  assert.match(merges, /"action-swap-roll":\s*\{\s*host:\s*"button"/)
})

test("agent-workspace acts as bot-free Chat Workspace with standalone Chats, project composer footer, and hover menus", () => {
  const projectSidebar = fs.readFileSync(path.join(root, "packages/ui/src/blocks/project-sidebar/project-sidebar.tsx"), "utf8")
  assert.match(projectSidebar, /\bactions\?:/)
  assert.match(projectSidebar, /\bpreview\?:/)
  assert.match(projectSidebar, /\bpinned\?:/)
  assert.match(projectSidebar, /data-slot="sidebar-chat-actions"/)

  const composer = fs.readFileSync(path.join(root, "packages/ui/src/blocks/agent-composer/agent-composer.tsx"), "utf8")
  assert.match(composer, /\bfooter\?:/)
  assert.match(composer, /data-slot="agent-composer-card"/)
  assert.match(composer, /data-slot="agent-composer-footer"/)

  const store = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-store.ts"), "utf8")
  assert.doesNotMatch(store, /\bINITIAL_BOTS\b|\bCustomBot\b|\bbotId\b/)
  assert.match(store, /\bbranch: "dev"/)
  assert.match(store, /\bbranches: \["dev"/)
  assert.match(store, /projectId:\s*null/)

  const sidebar = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-sidebar.tsx"), "utf8")
  assert.doesNotMatch(sidebar, /pinned-bots-empty|sidebar-bot/)
  assert.match(sidebar, /data-slot="sidebar-new-chat-btn"/)
  assert.match(sidebar, /aria-label="Chats"/)

  const entityMenu = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/entity-menu.tsx"), "utf8")
  assert.match(entityMenu, /Split Right/)
  assert.match(entityMenu, /Split Down/)
  assert.match(entityMenu, /Replace with New/)

  const timeline = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/timeline-view.tsx"), "utf8")
  assert.doesNotMatch(timeline, /<h2>\{thread\.title\}<\/h2>/)

  const settings = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-settings.tsx"), "utf8")
  assert.doesNotMatch(settings, /truncate leading-none|Pinned bots|Import pinned bots/)

  const chatStage = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/chat-stage.tsx"), "utf8")
  assert.match(chatStage, /data-slot="composer-plugins-trigger"/)
  assert.match(chatStage, /Manage Plugins &amp; MCPs/)
  assert.doesNotMatch(chatStage, /\bparentThread\b/)

  const editedFilesCard = fs.readFileSync(path.join(root, "packages/ui/src/components/edited-files-card.tsx"), "utf8")
  assert.match(editedFilesCard, /frame-xl frame-inset-2/)
  assert.doesNotMatch(editedFilesCard, /frame-3xl frame-inset-2/)

  const workspace = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/agent-workspace.tsx"), "utf8")
  assert.match(workspace, /sourceEntries\.slice\(0, cutIdx \+ 1\)/)

  const previews = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/floating-previews.tsx"), "utf8")
  assert.match(previews, /\bbg-shell\b/)
  assert.match(previews, /ring-2 ring-primary\/50/)
})

test("resizable collapse sync, seam-free file/project trees, and updated agent-workspace chrome hold", () => {
  const resizable = fs.readFileSync(path.join(root, "packages/ui/src/components/resizable.tsx"), "utf8")
  assert.match(resizable, /\bcommitCollapsed\b/)
  assert.match(resizable, /\bnotifiedCollapsedRef\b/)
  assert.match(resizable, /resizePair\(start,\s*handleIndex,[^\n]+latest\.nextCollapsed\)/)

  const fileTree = fs.readFileSync(path.join(root, "packages/ui/src/components/file-tree.tsx"), "utf8")
  assert.match(fileTree, /depth === 0 \? guides : \[\.\.\.guides, !isLast\]/)
  assert.doesNotMatch(fileTree, /row\.guides\.slice\(0,\s*-1\)/)
  assert.match(fileTree, /<mask\s+id=\{elbowMaskId\}/)

  const projectSidebar = fs.readFileSync(path.join(root, "packages/ui/src/blocks/project-sidebar/project-sidebar.tsx"), "utf8")
  assert.match(projectSidebar, /<mask\s+id=\{elbowMaskId\}/)
  assert.match(projectSidebar, /style=\{\{ top: 19 \}\}/)

  const sidebar = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-sidebar.tsx"), "utf8")
  assert.match(sidebar, /data-slot="sidebar-brand"/)
  assert.match(sidebar, /data-slot="sidebar-hosts-btn"/)
  assert.doesNotMatch(sidebar, /hosts\.map[\s\S]{0,180}GeneratedAvatar/)
  assert.match(sidebar, /data-slot="sidebar-help-btn"/)
  assert.match(sidebar, /bg-info-subtle text-info-text/)
  assert.match(sidebar, /data-slot="sidebar-settings-btn"/)

  const settings = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-settings.tsx"), "utf8")
  assert.doesNotMatch(settings, /SettingsSidebar\([\s\S]{0,180}onHideSidebar/)
  assert.match(settings, /data-slot="settings-back-btn"[\s\S]{0,160}w-full/)

  const dock = fs.readFileSync(path.join(root, "apps/docs/registry/templates/agent-workspace/parts/workspace-dock.tsx"), "utf8")
  assert.doesNotMatch(dock, /\bpreviews\b/)
})

test("collapsed AppShell rails stay scrollbar-free and circular radius scaling omits squircle overrides", () => {
  const globals = fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8")
  assert.doesNotMatch(globals, /corner-shape:\s*squircle/)

  const appShell = fs.readFileSync(path.join(root, "packages/ui/src/components/app-shell.tsx"), "utf8")
  assert.match(appShell, /"--app-shell-sidebar-icon-width":\s*"3\.25rem"/)
  assert.match(appShell, /data-slot="app-shell-sidebar-content"[\s\S]{0,220}\bscrollbar-none\b/)
  assert.doesNotMatch(appShell, /data-slot="app-shell-sidebar-content"[\s\S]{0,220}\bscrollbar-hover\b/)
  assert.match(appShell, /data-slot="app-shell-sidebar-search"[\s\S]{0,360}size-8 shrink-0[\s\S]{0,280}\[&_svg\]:size-4/)
  assert.doesNotMatch(appShell, /data-slot="app-shell-sidebar-search"[\s\S]{0,260}bg-secondary\/80/)
  assert.match(appShell, /collapsed \? "mx-auto size-8 shrink-0 justify-center px-0" : "h-8 min-w-0 flex-1 gap-2\.5 px-2 text-start"/)
  assert.match(appShell, /collapsed \? "size-8" : "h-10 w-full"/)
  assert.match(appShell, /showLabel \? "h-8 gap-1\.5 px-2\.5" : "size-8"/)
  assert.match(appShell, /\bmx-auto size-8 shrink-0 justify-center px-0\b/)
  assert.doesNotMatch(appShell, /\bring-2 ring-primary\/30\b/)
})

test("cards use uniform shadow-border across all edges instead of bottom-weighted resting shadow-raised", () => {
  const card = fs.readFileSync(path.join(root, "packages/ui/src/components/card.tsx"), "utf8")
  assert.match(card, /default:\s*"bg-card shadow-border"/)
  assert.match(card, /inset:\s*"[^"\n]*\bshadow-border\b/)
  assert.match(card, /data-slot="card-panel"[\s\S]{0,160}\bshadow-border\b/)
  assert.doesNotMatch(card, /\bshadow-raised(?!-hover)\b/)
})

test("global elevation tokens define all four shadow levels with inset hairlines in light and dark modes", () => {
  const insetTokens = ["shadow-border", "shadow-default", "shadow-lg", "shadow-xl"]
  const globalsBlocks = parseBlocks(fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8"))
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const theme = manifest.items.find((item) => item.name === "theme")

  for (const [label, vars] of [
    ["globals.css (:root light)", mergeVars(globalsBlocks, (s) => s === ":root")],
    ["globals.css (.dark)", mergeVars(globalsBlocks, (s) => s === ".dark")],
    ["registry theme (light)", theme.cssVars.light],
    ["registry theme (dark)", theme.cssVars.dark],
  ]) {
    for (const token of insetTokens) {
      assert.ok(vars[token], `${label}: missing --${token}`)
      assert.match(vars[token], /\binset\b/, `${label}: --${token} must carry an inset hairline (${vars[token]})`)
    }
    assert.ok(vars["skeuo-primary"], `${label}: missing --skeuo-primary`)
  }
})

test("refactored docs shell uses unified search, meadow hero home, in-shell catalog showcase routes, and 5-tab QuickTabs sidebar", () => {
  const libDocs = fs.readFileSync(path.join(root, "apps/docs/lib/docs.ts"), "utf8")
  assert.match(libDocs, /export const ORDER = \["Components", "Blocks", "Charts", "Templates"\] as const/)

  const docsPages = fs.readFileSync(path.join(root, "apps/docs/components/docs/docs-pages.ts"), "utf8")
  for (const symbol of ["COMPONENTS_HREF", "BLOCKS_HREF", "CHARTS_HREF", "TEMPLATES_HREF"]) {
    assert.match(docsPages, new RegExp(`\\b${symbol}\\b`))
  }

  const siteSearch = fs.readFileSync(path.join(root, "apps/docs/components/docs/site-search.ts"), "utf8")
  for (const label of ["HOME_TITLE", "GUIDE_PAGES", "COMPONENTS_HREF", "BLOCKS_HREF", "CHARTS_HREF", "TEMPLATES_HREF"]) {
    assert.match(siteSearch, new RegExp(label))
  }

  const baseAstro = fs.readFileSync(path.join(root, "apps/docs/src/layouts/Base.astro"), "utf8")
  assert.match(baseAstro, /\bClientRouter\b/)
  assert.match(baseAstro, /transition:persist="docs-chrome"/)
  assert.match(baseAstro, /\bbg-surface-recessed\b/)
  assert.match(baseAstro, /chrome === "home"/)

  const previewPage = fs.readFileSync(path.join(root, "apps/docs/src/pages/preview.astro"), "utf8")
  assert.match(previewPage, /chrome="bare"/)
  const templatePage = fs.readFileSync(path.join(root, "apps/docs/src/pages/templates/agent-workspace.astro"), "utf8")
  assert.match(templatePage, /chrome="bare"/)
  const templatesCatalog = fs.readFileSync(path.join(root, "apps/docs/src/pages/templates.astro"), "utf8")
  assert.doesNotMatch(templatesCatalog, /chrome="bare"/)

  const siteShell = fs.readFileSync(path.join(root, "apps/docs/components/docs/site-shell.tsx"), "utf8")
  assert.match(siteShell, /\bThemeToggle\b/)
  assert.match(siteShell, /\bSiteCommandPalette\b/)
  assert.match(siteShell, /\bDocsQuickTabs\b/)
  assert.match(siteShell, /\btabHref\b/)
  assert.match(siteShell, /\bprefetchPage\b/)
  assert.match(siteShell, /\bHomeChrome\b/)

  const landingPage = fs.readFileSync(path.join(root, "apps/docs/components/landing/landing-page.tsx"), "utf8")
  for (const token of [
    "PaneuiLogo",
    "Get Started",
    "AgentOnboardButton",
    "home-header",
    "home-hero",
    "MeadowHero",
    "Meadow",
  ]) {
    assert.match(landingPage, new RegExp(token))
  }
  assert.doesNotMatch(landingPage, /home-showcase|ControlsShowcase|ContributionShowcase|FineControlsShowcase/)
  assert.doesNotMatch(landingPage, /entry-gate|GatePhase|data-world-shell/)
  assert.doesNotMatch(landingPage, /\bLazyDemo\b/)
  assert.doesNotMatch(landingPage, /home-category-card/)
  assert.doesNotMatch(landingPage, /FlipTile|data-bento-flip|radial-gradient/)
  assert.doesNotMatch(landingPage, /bento-scroll|bg-foreground\/75|CONTRIBUTION_BARS/)

  const showcasePage = fs.readFileSync(path.join(root, "apps/docs/components/pages/catalog-showcase-page.tsx"), "utf8")
  for (const token of ["LazyDemo", "TemplatePreview", "catalog-showcase-card", 'role="tablist"']) {
    assert.match(showcasePage, new RegExp(token))
  }
  assert.doesNotMatch(showcasePage, /View docs/)
  assert.equal(fs.existsSync(path.join(root, "apps/docs/components/pages/bento-gallery-page.tsx")), false)
  assert.equal(fs.existsSync(path.join(root, "apps/docs/components/pages/bento-gallery-route.tsx")), false)
  for (const astroRoute of ["components.astro", "blocks.astro", "charts.astro", "templates.astro"]) {
    assert.equal(fs.existsSync(path.join(root, "apps/docs/src/pages", astroRoute)), true, `missing src/pages/${astroRoute}`)
  }

  assert.equal(fs.existsSync(path.join(root, "apps/docs/components/pages/components-gallery-page.tsx")), false)
  assert.equal(fs.existsSync(path.join(root, "apps/docs/components/pages/templates-overview-page.tsx")), false)
  const componentsRedirect = fs.readFileSync(path.join(root, "apps/docs/src/pages/docs/components.astro"), "utf8")
  assert.match(componentsRedirect, /window\.location\.replace\("\/components\/"\)/)
  const templatesRedirect = fs.readFileSync(path.join(root, "apps/docs/src/pages/docs/templates.astro"), "utf8")
  assert.match(templatesRedirect, /window\.location\.replace\("\/templates\/"\)/)
  const screensRedirect = fs.readFileSync(path.join(root, "apps/docs/src/pages/screens.astro"), "utf8")
  assert.match(screensRedirect, /window\.location\.replace\("\/templates\/"\)/)

  const componentPage = fs.readFileSync(path.join(root, "apps/docs/components/pages/component-doc-page.tsx"), "utf8")
  assert.match(componentPage, /\bPreviewCodeCard\b/)
  assert.equal(fs.existsSync(path.join(root, "apps/docs/components/docs/component-studio.tsx")), false)

  const docLayout = fs.readFileSync(path.join(root, "apps/docs/components/docs/doc-layout.tsx"), "utf8")
  assert.match(docLayout, /\bOutline\b/)
  assert.match(docLayout, /data-slot="doc-outline"/)
  assert.match(docLayout, /\bdata-md-skip\b/)

  const outlineSrc = fs.readFileSync(path.join(root, "packages/ui/src/components/outline.tsx"), "utf8")
  assert.match(outlineSrc, /<circle/)
  assert.match(outlineSrc, /strokeDasharray/)
  assert.doesNotMatch(outlineSrc, /PLANE|paper plane/i)
})

test("docs tile utility uses unified rounded-3xl shape without squircle and docs nav omits All Components and Templates", () => {
  const docsCss = fs.readFileSync(path.join(root, "apps/docs/styles/globals.css"), "utf8")
  assert.match(docsCss, /@utility tile \{[\s\S]*?--radius-3xl/)
  assert.doesNotMatch(docsCss, /corner-shape:\s*squircle/)

  const docsNav = fs.readFileSync(path.join(root, "apps/docs/components/docs/docs-nav.tsx"), "utf8")
  for (const token of ["AppShellSidebarQuickTabs", "AppShellSidebarQuickTab", "GUIDE_PAGES"]) {
    assert.match(docsNav, new RegExp(`\\b${token}\\b`))
  }
  assert.doesNotMatch(docsNav, /\bOVERVIEW_HREF\b|\bCOMPONENTS_HREF\b|\bTEMPLATES_HREF\b/)
  assert.doesNotMatch(docsNav, /All Components|All Templates/)
  assert.match(docsNav, /h-8 w-full[^\n"]*rounded-control/)
  assert.match(docsNav, /\bbg-fill-active\b/)
  assert.doesNotMatch(docsNav, /bg-card font-medium text-foreground shadow-raised/)

  const siteShell = fs.readFileSync(path.join(root, "apps/docs/components/docs/site-shell.tsx"), "utf8")
  assert.match(siteShell, /data-slot="docs-sidebar-scroll"[\s\S]{0,120}\bpx-3 scrollbar-none\b/)
  assert.doesNotMatch(siteShell, /overflow-y-auto pe-0\.5/)

  const sidebarNav = fs.readFileSync(path.join(root, "packages/ui/src/components/sidebar-nav.tsx"), "utf8")
  assert.match(sidebarNav, /data-slot="sidebar-nav-content"[\s\S]{0,180}\bscrollbar-none\b/)
  assert.doesNotMatch(sidebarNav, /data-slot="sidebar-nav-content"[\s\S]{0,180}\bscrollbar-hover\b/)
})
test("app-shell window frame and inset main surface keep unbroken 1px borders across headers and split panes", () => {
  const appShell = fs.readFileSync(path.join(root, "packages/ui/src/components/app-shell.tsx"), "utf8")
  assert.match(
    appShell,
    /after:pointer-events-none after:absolute after:inset-0 after:z-40 after:rounded-\[inherit\] after:shadow-border/
  )
  assert.match(appShell, /frame-inner frame-border mt-\(--app-shell-band-top\) me-2 mb-2 border border-border bg-background/)
  assert.match(appShell, /rounded-shell shadow-border max-lg:ms-1\.5/)
  assert.match(appShell, /rounded-t-shell bg-background shadow-border/)
  assert.match(
    appShell,
    /\[&:has\(>\[data-slot=sidebar\]\[data-side=left\]\[data-collapsible=offcanvas\]\)>\[data-slot=app-shell-main\]\]:ms-2/
  )
  assert.match(
    appShell,
    /\[&:has\(>\[data-slot=sidebar\]\[data-side=left\]\[data-collapsible=offcanvas\]\)>\[data-slot=app-shell-main\]\]:ms-1\.5/
  )
  assert.doesNotMatch(appShell, /inset-ring-\[0\.5px\]|inset-ring-shell-border/)
})

test("frame-hairline utility keeps 1px inset borders above opaque or interactive children in overflow-hidden frames", () => {
  const globals = fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8")
  assert.match(
    globals,
    /@utility frame-hairline \{[\s\S]*?position:\s*relative;[\s\S]*?&::after \{[\s\S]*?box-shadow:\s*var\(--shadow-border\);[\s\S]*?\}/
  )

  for (const rel of [
    "packages/ui/src/blocks/swipeable-list/swipeable-list.tsx",
    "packages/ui/src/components/settings-section.tsx",
    "packages/ui/src/blocks/email-editor/email-editor.tsx",
  ]) {
    const src = fs.readFileSync(path.join(root, rel), "utf8")
    assert.match(src, /\bframe-hairline\b/, `${rel} should use frame-hairline`)
  }
})

test("global base layer keeps icons inside controls non-interactive and suppresses decorative SVG focus outlines", () => {
  const interactiveSelector =
    ':where(button, a, label, summary, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="switch"], [role="checkbox"], [role="treeitem"]) :where(svg)'
  const focusSelector = ':where(svg[aria-hidden="true"], svg.lucide:not([tabindex])):focus'
  const strokeSelector = ":where(svg.lucide)"

  const globals = fs.readFileSync(path.join(root, "packages/tokens/styles/globals.css"), "utf8")
  assert.ok(globals.includes(interactiveSelector))
  assert.ok(globals.includes(focusSelector))
  assert.ok(globals.includes(strokeSelector))
  assert.match(globals, /:where\(button,[\s\S]*?:where\(svg\) \{\s*pointer-events:\s*none;\s*\}/)
  assert.match(globals, /:where\(svg\[aria-hidden="true"\], svg\.lucide:not\(\[tabindex\]\)\):focus \{\s*outline:\s*none;\s*\}/)

  const publishedTheme = JSON.parse(fs.readFileSync(path.join(root, "apps/docs/public/r/theme.json"), "utf8"))
  const baseLayer = publishedTheme.css?.["@layer base"] ?? {}
  assert.equal(baseLayer[interactiveSelector]?.["pointer-events"], "none")
  assert.equal(baseLayer[focusSelector]?.outline, "none")
  assert.equal(baseLayer[strokeSelector]?.["stroke-width"], "calc(1.75 * var(--icon-stroke-scale, 1))")
})

test("template doc page omits Open template button, docs block uses the inset layout, and lucide-react replaces kubai-icons-react", () => {
  const docPage = fs.readFileSync(path.join(root, "apps/docs/components/pages/component-doc-page.tsx"), "utf8")
  assert.doesNotMatch(docPage, /Open template/)

  const docsLayouts = fs.readFileSync(path.join(root, "apps/docs/registry/templates/docs/parts/layouts.tsx"), "utf8")
  assert.match(docsLayouts, /\bDocsPageLayout\b/)
  assert.doesNotMatch(docsLayouts, /\bShowcaseHomeLayout\b/)
  assert.match(docsLayouts, /\bbg-surface-recessed\b/)
  assert.doesNotMatch(docsLayouts, /\bClassicLayout\b/)

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const categories = [...new Set(manifest.items.filter((i) => !i.meta?.hidden).map((i) => i.meta?.category))]
  assert.deepEqual(new Set(categories), new Set(["Components", "Blocks", "Charts", "Templates"]))
  for (const item of manifest.items) {
    assert.ok(!(item.dependencies ?? []).includes("kubai-icons-react"))
  }
})

test("command group tab bar loads lazily-isolated demos, paints before hydration, and snaps without initial slide", () => {
  const demos = fs.readFileSync(path.join(root, "apps/docs/components/docs/demos.tsx"), "utf8")
  assert.match(demos, /dynamic\(async \(\) =>/)
  assert.match(demos, /virtual:docs-demos/)
  assert.doesNotMatch(demos, /^import\s+\w+Demo\s+from\s+["']@\/registry\/examples\//m)

  const tabs = fs.readFileSync(path.join(root, "packages/ui/src/components/tabs.tsx"), "utf8")
  assert.match(tabs, /\[&:has\(>\[data-slot=tabs-indicator\]\[hidden\]\)>\[data-slot=tabs-tab\]\[data-active\]\]/)
  assert.match(tabs, /data-ready=\{ready \? "" : undefined\}/)

  const cmdCopy = fs.readFileSync(path.join(root, "packages/ui/src/components/command-copy.tsx"), "utf8")
  assert.match(cmdCopy, /data-storage-key=\{storageKey\}/)
  assert.match(cmdCopy, /data-value=\{item\.value\}/)
  assert.match(cmdCopy, /<TabsPanel[^>]*\bkeepMounted\b/)
  assert.match(cmdCopy, /\buseLayoutEffect\b/)

  const baseAstro = fs.readFileSync(path.join(root, "apps/docs/src/layouts/Base.astro"), "utf8")
  assert.match(baseAstro, /\bpackageManagerScript\b/)

  const installCmd = fs.readFileSync(path.join(root, "apps/docs/components/docs/install-command.tsx"), "utf8")
  assert.match(installCmd, /\buseLayoutEffect\b/)

  const docsCss = fs.readFileSync(path.join(root, "apps/docs/styles/globals.css"), "utf8")
  assert.match(docsCss, /@layer base \{[\s\S]*?\[data-slot="tabs-panel"\]\[data-value="bun"\][\s\S]*?display:\s*block !important;/)
})

test("outline renders deterministic SSR rail geometry and docs pages populate static outline items", () => {
  const outlineSrc = fs.readFileSync(path.join(root, "packages/ui/src/components/outline.tsx"), "utf8")
  assert.match(outlineSrc, /\bbuildEstimatedTrack\b/)
  assert.match(outlineSrc, /\bcompileTrack\b/)
  assert.match(outlineSrc, /\buseIsoLayoutEffect\b/)

  const docLayout = fs.readFileSync(path.join(root, "apps/docs/components/docs/doc-layout.tsx"), "utf8")
  assert.match(docLayout, /\bcollectStaticOutline\b/)
  assert.match(docLayout, /\bstaticItems\b/)

  const componentPage = fs.readFileSync(path.join(root, "apps/docs/components/pages/component-doc-page.tsx"), "utf8")
  assert.match(componentPage, /outline=\{outlineItems\}/)
})

test("styling page merges colors/radius/typography/shadows, skill drops checker scripts, and segmented/theme controls share uniform frame-control radii", () => {
  assert.equal(fs.existsSync(path.join(root, "apps/docs/src/pages/docs/styling.astro")), true)
  assert.equal(fs.existsSync(path.join(root, ".agents/skills/paneui-design/scripts")), false)
  assert.equal(fs.existsSync(path.join(root, ".agents/skills/paneui-design/examples")), false)
  for (const oldRoute of ["colors.astro", "typography.astro", "radius.astro", "shadows.astro", "theming.astro"]) {
    const src = fs.readFileSync(path.join(root, "apps/docs/src/pages/docs", oldRoute), "utf8")
    assert.match(src, /window\.location\.replace\("\/docs\/styling\//, `${oldRoute} should redirect to /docs/styling/`)
  }

  const skillPage = fs.readFileSync(path.join(root, "apps/docs/components/pages/skill-page.tsx"), "utf8")
  assert.match(skillPage, /Creating components/)
  assert.match(skillPage, /Composing blocks/)
  assert.match(skillPage, /Building layouts/)
  assert.match(skillPage, /Building pages/)

  const seg = fs.readFileSync(path.join(root, "packages/ui/src/components/segmented-control.tsx"), "utf8")
  assert.match(seg, /sm:\s*"frame-control frame-p-0\.5"/)
  assert.match(seg, /default:\s*"frame-control frame-p-0\.5"/)
  assert.match(seg, /lg:\s*"frame-control frame-p-0\.5"/)

  const themeToggle = fs.readFileSync(path.join(root, "packages/ui/src/components/theme-toggle.tsx"), "utf8")
  assert.match(themeToggle, /data-slot="theme-switch"[\s\S]{0,120}\bframe-control frame-p-0\.5\b/)
  assert.match(themeToggle, /layoutId=\{thumbId\}[\s\S]{0,200}\brounded-inner\b/)
})

test("docs chunk names sanitize filter-list tokens and dynamic shim isolates failed module loads", () => {
  const astroCfg = fs.readFileSync(path.join(root, "apps/docs/astro.config.mjs"), "utf8")
  assert.match(astroCfg, /\bsanitizeChunkNames\b/)
  assert.match(astroCfg, /consent/)

  const dynShim = fs.readFileSync(path.join(root, "apps/docs/shims/dynamic.tsx"), "utf8")
  assert.match(dynShim, /\bDynamicErrorBoundary\b/)
  assert.match(dynShim, /catch\s*\{/)
})

test("upgraded UI primitives expose analytics screen props and web-analytics is registered as a Screen", () => {
  const appShell = fs.readFileSync(path.join(root, "packages/ui/src/components/app-shell.tsx"), "utf8")
  assert.match(appShell, /surface\?:\s*"background"\s*\|\s*"recessed"\s*\|\s*"shell"/)
  assert.match(appShell, /\{shortcut && <Kbd size="sm">\{shortcut\}<\/Kbd>\}/)

  const statCard = fs.readFileSync(path.join(root, "packages/ui/src/components/stat-card.tsx"), "utf8")
  assert.match(statCard, /\bStatCardGroup\b/)
  assert.match(statCard, /\bStatCardRow\b/)
  assert.match(statCard, /variant\?:\s*"badge"\s*\|\s*"inline"/)

  const trendChart = fs.readFileSync(path.join(root, "packages/ui/src/components/trend-chart.tsx"), "utf8")
  assert.match(trendChart, /showGrid\?:\s*boolean/)

  const barList = fs.readFileSync(path.join(root, "packages/ui/src/components/bar-list.tsx"), "utf8")
  assert.match(barList, /size\?:\s*"sm"\s*\|\s*"default"/)
  assert.match(barList, /onSelect\?:/)

  const pagination = fs.readFileSync(path.join(root, "packages/ui/src/components/pagination.tsx"), "utf8")
  assert.match(pagination, /align\?:\s*"center"\s*\|\s*"start"/)

  const simpleTable = fs.readFileSync(path.join(root, "packages/ui/src/components/simple-table.tsx"), "utf8")
  assert.match(simpleTable, /interactive\?:\s*boolean/)

  const settingsSection = fs.readFileSync(path.join(root, "packages/ui/src/components/settings-section.tsx"), "utf8")
  assert.match(settingsSection, /variant\?:\s*"default"\s*\|\s*"eyebrow"/)

  const promptBar = fs.readFileSync(path.join(root, "packages/ui/src/blocks/prompt-bar/prompt-bar.tsx"), "utf8")
  assert.match(promptBar, /variant\?:\s*"default"\s*\|\s*"compact"/)

  const fileUpload = fs.readFileSync(path.join(root, "packages/ui/src/blocks/file-upload/file-upload.tsx"), "utf8")
  assert.match(fileUpload, /size\?:\s*"default"\s*\|\s*"sm"/)

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.json"), "utf8"))
  const entry = manifest.items.find((i) => i.name === "web-analytics")
  assert.ok(entry, "web-analytics should be registered in registry.json")
  assert.equal(entry.meta?.category, "Templates")

  const libDocs = fs.readFileSync(path.join(root, "apps/docs/lib/docs.ts"), "utf8")
  assert.match(libDocs, /TEMPLATE_NAMES = new Set\(\["docs", "agent-workspace", "web-analytics"\]\)/)
  assert.equal(fs.existsSync(path.join(root, "apps/docs/src/pages/templates/web-analytics.astro")), true)
})

test("app-shell uses calm inset framing, flat active navigation, elevated search, and adaptive switcher and user primitives", () => {
  const appShell = fs.readFileSync(path.join(root, "packages/ui/src/components/app-shell.tsx"), "utf8")
  assert.match(appShell, /layout = "inset"/)
  assert.match(appShell, /frame-3xl frame-inset-2 bg-shell/)
  assert.match(appShell, /: "bg-fill-active font-medium text-foreground"/)
  assert.doesNotMatch(appShell, /: "bg-card font-medium text-foreground shadow-raised"/)
  assert.match(appShell, /bg-card shadow-border hover:shadow-raised-hover/)
  assert.match(appShell, /function AppShellSwitcherItem\(/)
  assert.match(appShell, /function AppShellSidebarUser\(/)
  assert.match(appShell, /function AppShellSidebarWidget\(/)
  assert.match(appShell, /hideWhenCollapsed = false/)
  assert.match(appShell, /bordered = true/)

  assert.equal(fs.existsSync(path.join(root, "apps/docs/registry/examples/app-shell/floating.tsx")), false)
  assert.doesNotMatch(appShell, /"floating"/)
})
