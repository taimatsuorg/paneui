"use client"

import { useDocsChrome } from "./chrome"
import { Article } from "./article"
import { ArticleFooter, ArticleHeader, ArticlePreviewCard } from "./article-chrome"
import { Brand, DocsThemeSwitch, GitHubLinkButton, MobileDocsBar, SearchTrigger } from "./chrome"
import { DocsNav } from "./docs-nav"
import { DEFAULT_PAGE_ID } from "./site"

/** Persistent bg-shell sidebar + inset rounded single-column content pane (matches PaneUI /docs/*). */
export function DocsPageLayout() {
  const { selectPage } = useDocsChrome()

  return (
    <div className="flex min-h-dvh flex-col bg-shell text-foreground md:flex-row">
      <MobileDocsBar />

      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-2.5 bg-shell py-3 md:flex">
        <div className="flex items-center justify-between gap-2 px-3">
          <Brand onClick={() => selectPage(DEFAULT_PAGE_ID)} />
          <GitHubLinkButton />
        </div>

        <div className="px-3">
          <SearchTrigger />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y">
          <DocsNav />
        </div>

        <div className="flex items-center justify-between gap-2 px-3 pt-1">
          <DocsThemeSwitch />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 overflow-x-clip bg-surface-recessed shadow-raised md:my-1.5 md:me-1.5 md:rounded-shell">
          <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10 md:px-10 md:py-12">
            <ArticleHeader />
            <ArticlePreviewCard />
            <Article />
            <ArticleFooter />
          </article>
        </main>
      </div>
    </div>
  )
}
