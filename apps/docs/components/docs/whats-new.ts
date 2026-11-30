/**
 * Items added in the latest releases, newest first. The sidebar marks them "New" and its footer
 * links to the changelog entry. Keep in step with components/pages/changelog-page.tsx; drop entries
 * older than about two weeks.
 */
export const WHATS_NEW = {
  /** Changelog anchor of the release that added them. */
  href: "/docs/changelog#2026-10-16-docs-from-the-library",
  items: [] as readonly string[],
} as const

const NEW = new Set<string>(WHATS_NEW.items)
export const isNew = (name: string) => NEW.has(name)
