import type * as React from "react"

import {
  ZapIcon,
  BookmarkIcon,
  BotIcon,
  ChartBarIcon,
  CopyIcon,
  SquarePenIcon,
  FileIcon,
  FolderIcon,
  GridIcon,
  HomeIcon,
  InboxIcon,
  LayersIcon,
  MonitorIcon,
  NavigationIcon,
  PaletteIcon,
  ScanIcon,
  ServerIcon,
  ShapesIcon,
  SparklesIcon,
  SquareTerminalIcon,
  TypeIcon,
} from "kubai-icons-react/line"

import { ICONS_HREF } from "./docs-pages"

type IconComponent = React.ComponentType<{ className?: string; size?: number }>

/** One icon per docs category (sidebar, command palette). */
export const categoryIcons: Record<string, IconComponent> = {
  Templates: MonitorIcon,
  Foundations: SparklesIcon,
  Forms: SquarePenIcon,
  Overlays: CopyIcon,
  Display: ShapesIcon,
  Navigation: NavigationIcon,
  Text: FileIcon,
  Motion: ZapIcon,
  Data: ServerIcon,
  Agents: BotIcon,
  Charts: ChartBarIcon,
  Blocks: InboxIcon,
}

/** Components overview link. */
export const ComponentsIcon: IconComponent = GridIcon

/** Guide and foundation pages, keyed by href (see docs-pages.ts). */
export const guideIcons: Record<string, IconComponent> = {
  "/": GridIcon,
  "/docs": HomeIcon,
  "/docs/installation": SquareTerminalIcon,
  "/docs/cli": FolderIcon,
  "/docs/skill": SparklesIcon,
  "/docs/changelog": BookmarkIcon,
  "/docs/colors": PaletteIcon,
  "/docs/typography": TypeIcon,
  "/docs/radius": ScanIcon,
  "/docs/shadows": LayersIcon,
  [ICONS_HREF]: ShapesIcon,
}

export const categorySlug = (category: string) => category.toLowerCase().replace(/\s+/g, "-")
