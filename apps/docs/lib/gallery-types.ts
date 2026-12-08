export const WIDE_DEMOS = new Set([
  "file-diff",
  "heat-calendar",
  "saas",
  "vscode",
  "team-chat",
  "muse-bot",
  "agent-workspace",
  "docs",
  "blog",
  "chat",
  "prompt-bar",
  "recommendation-card",
  "task-row",
  "chat-app",
  "table",
  "table-editable",
  "table-async",
  "app-shell",
  "candlestick-chart",
])

/** One gallery card: the demo's name and its live preview. */
export type GalleryItem = { name: string; title: string }
/** One gallery section: the category and its cards, in registry order. */
export type GalleryGroup = { category: string; items: GalleryItem[] }

/** Everything the Bento component stream needs, computed at build time in src/pages/index.astro. */
export type ComponentsGalleryData = {
  groups: GalleryGroup[]
  /** Number of registry items. */
  total: number
}
