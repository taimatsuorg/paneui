import type * as React from "react"

import {
  AppWindowIcon,
  BlocksIcon,
  BookmarkIcon,
  FileTextIcon,
  FolderIcon,
  GridIcon,
  HomeIcon,
  LayersIcon,
  PaletteIcon,
  ScanIcon,
  ShapesIcon,
  SparklesIcon,
  SquareTerminalIcon,
  TypeIcon,
} from "lucide-react"

type IconComponent = React.ComponentType<{ className?: string; size?: number }>

/** One icon per docs category (sidebar, command palette). */
export const categoryIcons: Record<string, IconComponent> = {
  Components: ShapesIcon,
  Blocks: BlocksIcon,
  Screens: AppWindowIcon,
}

/** Components overview link. */
export const ComponentsIcon: IconComponent = GridIcon

/** Guide and foundation pages, keyed by href (see docs-pages.ts). */
export const guideIcons: Record<string, IconComponent> = {
  "/": GridIcon,
  "/components": ShapesIcon,
  "/blocks": BlocksIcon,
  "/screens": AppWindowIcon,
  "/docs": HomeIcon,
  "/docs/installation": SquareTerminalIcon,
  "/docs/cli": FolderIcon,
  "/docs/skill": SparklesIcon,
  "/docs/changelog": BookmarkIcon,
  "/docs/colors": PaletteIcon,
  "/docs/typography": TypeIcon,
  "/docs/radius": ScanIcon,
  "/docs/shadows": LayersIcon,
  "/docs/docs": FileTextIcon,
}

export const categorySlug = (category: string) => category.toLowerCase().replace(/\s+/g, "-")
