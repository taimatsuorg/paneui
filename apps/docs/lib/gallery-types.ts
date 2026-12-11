export const WIDE_DEMOS = new Set([
  "file-diff",
  "heat-calendar",
  "agent-workspace",
  "docs",
  "web-analytics",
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

/** One gallery card: the demo's name, title, and subgroup. */
export type GalleryItem = { name: string; title: string; group: string }
/** One gallery section: the category and its cards. */
export type GalleryGroup = { category: string; items: GalleryItem[] }

/** Everything the Bento component stream needs, computed at build time in src/pages/index.astro. */
export type ComponentsGalleryData = {
  groups: GalleryGroup[]
  /** Number of registry items. */
  total: number
}
