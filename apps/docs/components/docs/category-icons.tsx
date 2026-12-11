import type * as React from "react"

import {
  AppWindowIcon,
  BlocksIcon,
  BookmarkIcon,
  BookOpenIcon,
  ChartColumnIcon,
  FileTextIcon,
  FolderIcon,
  GridIcon,
  PaletteIcon,
  ShapesIcon,
  SparklesIcon,
  SquareTerminalIcon,
} from "lucide-react"

type IconComponent = React.ComponentType<{ className?: string; size?: number }>

/** One icon per docs category (sidebar, command palette). */
export const categoryIcons: Record<string, IconComponent> = {
  Components: ShapesIcon,
  Blocks: BlocksIcon,
  Charts: ChartColumnIcon,
  Templates: AppWindowIcon,
}

/** Components overview link. */
export const ComponentsIcon: IconComponent = GridIcon

/** Guide pages, keyed by href (see docs-pages.ts). */
export const guideIcons: Record<string, IconComponent> = {
  "/": GridIcon,
  "/components": ShapesIcon,
  "/blocks": BlocksIcon,
  "/charts": ChartColumnIcon,
  "/templates": AppWindowIcon,
  "/docs": BookOpenIcon,
  "/docs/installation": SquareTerminalIcon,
  "/docs/styling": PaletteIcon,
  "/docs/cli": FolderIcon,
  "/docs/skill": SparklesIcon,
  "/docs/changelog": BookmarkIcon,
  "/docs/docs": FileTextIcon,
}

export const categorySlug = (category: string) => category.toLowerCase().replace(/\s+/g, "-")
