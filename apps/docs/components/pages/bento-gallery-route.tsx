"use client"

import type { GalleryItem } from "@/lib/gallery-types"
import { BentoGalleryPage, type GalleryCategory } from "@/components/pages/bento-gallery-page"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"

export default function BentoGalleryRoute({
  site,
  category,
  items,
  categories,
}: {
  site: SiteProps
  category: GalleryCategory
  items: GalleryItem[]
  categories: { category: string; count: number }[]
}) {
  return (
    <SiteRoot {...site}>
      <BentoGalleryPage category={category} items={items} categories={categories} />
    </SiteRoot>
  )
}
