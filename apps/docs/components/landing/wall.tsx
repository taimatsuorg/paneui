"use client"

import { ComponentsGallery, type ComponentsGalleryData } from "@/components/pages/components-gallery-page"
import { useT } from "@/lib/site-locale"

import { AccentControls } from "./features"
import { FRAME } from "./landing-chrome"

/**
 * The homepage gallery stage: heading aligned vertically with the accent controls,
 * followed by the full categorized live component preview wall.
 */
export function Wall({ gallery }: { gallery: ComponentsGalleryData }) {
  const t = useT()
  return (
    <section id="components" aria-labelledby="wall-title" className="flex scroll-mt-16 flex-col gap-6">
      <div className={`${FRAME} flex flex-col gap-4 md:flex-row md:items-center md:justify-between`}>
        <h2 id="wall-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t({ en: "One install, and it already looks like this", zh: "装上就是这个样子" })}
        </h2>
        <AccentControls className="shrink-0" />
      </div>
      <div className={FRAME}>
        <ComponentsGallery data={gallery} variant="landing" />
      </div>
    </section>
  )
}
