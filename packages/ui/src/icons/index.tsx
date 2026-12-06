/*
 * PaneUI icon set. Rounded outline icons on a 24x24 grid (the default style).
 *
 * Drawing rules: artwork spans about 2-22 (a full circle is r=10); every shape
 * uses `line` (stroke 1.75, round caps and joins, no fill); `dot` only for small
 * filled dots, `solid` only for brand marks; rect rx 4-5 on cards, soft curves
 * everywhere, no sharp corners except arrowheads; currentColor only;
 * path/circle/rect/ellipse only, no transforms, masks, clips or <g> styling;
 * every detail must survive at 16px.
 *
 * Usage system (full version in .agents/skills/paneui-design/references/icons.md):
 * - Nav / sidebar / palette icons: 16px, muted; active = foreground; bare.
 * - Inline icons inherit size and colour from their button, badge or text.
 * - <Name>FilledIcon: the filled glyph for the active item of a nav without a row fill (tab bar).
 * - Stroke tier: `weight="bold"` or an ancestor's `icon-bold` class thickens line strokes 1.2x
 *   beside semibold or bold text.
 */
import type { CSSProperties, SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number;
  /**
   * Stroke tier. `bold` draws line strokes 1.2x thicker so the glyph matches semibold or bold text
   * beside it. Unset, the icon inherits the tier from an ancestor's `icon-bold` class.
   */
  weight?: "regular" | "bold";
};

const WEIGHT = { regular: 1, bold: 1.12 } as const;

// Line width for the whole glyph, scaled by the weight tier (--icon-stroke-scale). The attribute is the
// fallback for renderers without CSS.
const stroke = (w: number) => ({ strokeWidth: w, style: { strokeWidth: `calc(${w}px * var(--icon-stroke-scale, 1))` } });

function Icon({ size = 16, weight, style, children, ...props }: IconProps & { children: React.ReactNode }) {
  const tier = stroke(1.55);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      data-weight={weight}
      strokeWidth={tier.strokeWidth}
      style={{ ...tier.style, ...(weight ? ({ "--icon-stroke-scale": WEIGHT[weight] } as CSSProperties) : null), ...style }}
      {...props}
    >
      {children}
    </svg>
  );
}

// Round outline stroke: every shape in this style. Its width comes from the <svg> (see `stroke`).
const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Filled silhouette with the same edge as `line` (filled nav glyphs for the active state).
const fillShape = { fill: "currentColor", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", fillRule: "evenodd" } as const;

// Small filled dots (info dot, ellipsis, bullets).
const dot = { fill: "currentColor", stroke: "none" } as const;

// Filled silhouettes, brand marks only.
const solid = { fill: "currentColor", stroke: "none" } as const;

export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M5 12.5l4.5 4.5L19 7" />
  </Icon>
);

export const PlusIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 4v16M4 12h16" />
  </Icon>
);

export const MinusIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 12h16" />
  </Icon>
);

export const XIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6 9l6 6 6-6" />
  </Icon>
);

export const ChevronUpIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6 15l6-6 6 6" />
  </Icon>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M15 6l-6 6 6 6" />
  </Icon>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9 6l6 6-6 6" />
  </Icon>
);

export const ChevronsUpDownIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7.5 8.5L12 4l4.5 4.5M7.5 15.5L12 20l4.5-4.5" />
  </Icon>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
);

export const ArrowLeftIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M20 12H4M10 6l-6 6 6 6" />
  </Icon>
);

export const ArrowUpIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 20V4M6 10l6-6 6 6" />
  </Icon>
);

export const ArrowDownIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 4v16M6 14l6 6 6-6" />
  </Icon>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6.5 17.5l11-11M8 6.5h9.5V16" />
  </Icon>
);

export const ExternalLinkIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10 3.5H7.5a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4V14" />
    <path {...line} d="M14.5 3.5h6v6M20 4l-8.5 8.5" />
  </Icon>
);

export const MenuIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
);

export const ListIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9 6h11M9 12h11M9 18h11" />
    <circle {...dot} cx="4.5" cy="6" r="1.25" />
    <circle {...dot} cx="4.5" cy="12" r="1.25" />
    <circle {...dot} cx="4.5" cy="18" r="1.25" />
  </Icon>
);

export const MoreHorizontalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="5" cy="12" r="1.4" />
    <circle {...dot} cx="12" cy="12" r="1.4" />
    <circle {...dot} cx="19" cy="12" r="1.4" />
  </Icon>
);

export const MoreVerticalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="12" cy="5" r="1.4" />
    <circle {...dot} cx="12" cy="12" r="1.4" />
    <circle {...dot} cx="12" cy="19" r="1.4" />
  </Icon>
);

export const GripVerticalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="9" cy="5.5" r="1.4" />
    <circle {...dot} cx="15" cy="5.5" r="1.4" />
    <circle {...dot} cx="9" cy="12" r="1.4" />
    <circle {...dot} cx="15" cy="12" r="1.4" />
    <circle {...dot} cx="9" cy="18.5" r="1.4" />
    <circle {...dot} cx="15" cy="18.5" r="1.4" />
  </Icon>
);

export const UndoIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8.5 4L4 8.5 8.5 13" />
    <path {...line} d="M4.5 8.5H14a5.5 5.5 0 0 1 0 11h-3.5" />
  </Icon>
);

export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.7 3.6l2.6-.6c.8-.2 1.6.3 1.9.9l1.4 3.3c.3.6.2 1.4-.5 1.9l-1.7 1.4a11.2 11.2 0 0 0 5.1 5.1l1.4-1.7c.5-.6 1.2-.8 1.9-.5l3.3 1.4c.6.3 1.1 1.1.9 1.9l-.6 2.6c-.2.8-.9 1.2-1.7 1.2C9.8 20.4 3.6 14.2 3.5 5.3c0-.8.5-1.5 1.2-1.7z" />
  </Icon>
);

export const CarIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.8 16.5H3.5a1 1 0 0 1-1-1v-2.3a2 2 0 0 1 1.4-1.9l2.3-.8 2.5-3.4A3 3 0 0 1 11.1 6h3.3a3 3 0 0 1 2.3 1.1l2.8 3.4 1.2.3a2 2 0 0 1 1.5 1.9v2.8a1 1 0 0 1-1 1h-1.3M9.2 16.5h5.6" />
    <path {...line} d="M6.4 10.5h13.1M12.5 6.2v4.3" />
    <circle {...line} cx="7" cy="16.5" r="2.2" />
    <circle {...line} cx="17" cy="16.5" r="2.2" />
  </Icon>
);

export const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="11" cy="11" r="8" />
    <path {...line} d="M17 17l4.5 4.5" />
  </Icon>
);

export const FilterIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 6.5h16M7 12h10M10 17.5h4" />
  </Icon>
);

export const SlidersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 7h7.5M18.5 7H21M3 17h2.5M13.5 17H21" />
    <circle {...line} cx="14.5" cy="7" r="2.5" />
    <circle {...line} cx="9.5" cy="17" r="2.5" />
  </Icon>
);

export const SortIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4" />
  </Icon>
);

export const RefreshIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M19.94 11A8 8 0 0 0 5.39 7.5M4.06 13a8 8 0 0 0 14.55 3.5" />
    <path {...line} d="M5.4 3v4.5h4.5M18.6 21v-4.5h-4.5" />
  </Icon>
);

export const LinkIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10.5 7.5l1.6-1.6a4.6 4.6 0 0 1 6.5 6.5L17 14M13.5 16.5l-1.6 1.6a4.6 4.6 0 0 1-6.5-6.5L7 10M9.5 14.5l5-5" />
  </Icon>
);

export const CopyIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="8" y="8" width="13.5" height="13.5" rx="3.5" />
    <path {...line} d="M15.8 4.8A3.5 3.5 0 0 0 12.5 2.5H6A3.5 3.5 0 0 0 2.5 6v6.5a3.5 3.5 0 0 0 2.3 3.3" />
  </Icon>
);

export const UploadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 15V3.5M7.5 8L12 3.5 16.5 8M3.5 15v1.5a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4V15" />
  </Icon>
);

export const DownloadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 3.5V15M7.5 10.5L12 15l4.5-4.5M3.5 15v1.5a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4V15" />
  </Icon>
);

export const CodeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8 6.5L2.5 12 8 17.5M16 6.5l5.5 5.5-5.5 5.5" />
  </Icon>
);

export const TerminalIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.5 6.5L10 12l-5.5 5.5M12.5 18h7" />
  </Icon>
);

export const ClockIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M12 6.5V12l3.5 2.5" />
  </Icon>
);

export const InfoIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M12 16.5v-5" />
    <circle {...dot} cx="12" cy="8" r="1.1" />
  </Icon>
);

export const AlertCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M12 7.5V13" />
    <circle {...dot} cx="12" cy="16.5" r="1.1" />
  </Icon>
);

export const HelpCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M9.2 9.4a2.9 2.9 0 0 1 5.7.8c0 1.9-2.9 2.3-2.9 4.1" />
    <circle {...dot} cx="12" cy="17.3" r="1.1" />
  </Icon>
);

export const CheckCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M8 12.3l2.8 2.8L16.2 9.6" />
  </Icon>
);

export const XCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M9 9l6 6M15 9l-6 6" />
  </Icon>
);

export const WarningIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10 4.4a2.3 2.3 0 0 1 4 0l7.6 13.3a2.3 2.3 0 0 1-2 3.4H4.4a2.3 2.3 0 0 1-2-3.4z" />
    <path {...line} d="M12 9.5v4.5" />
    <circle {...dot} cx="12" cy="17.3" r="1.1" />
  </Icon>
);

export const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M2 12h20M12 2c2.7 2.7 4 6 4 10s-1.3 7.3-4 10c-2.7-2.7-4-6-4-10s1.3-7.3 4-10z" />
  </Icon>
);

export const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2" y="4" width="20" height="16" rx="4.5" />
    <path {...line} d="M6 8.5l4.3 3.1a3 3 0 0 0 3.4 0L18 8.5" />
  </Icon>
);

export const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="4" width="19" height="17.5" rx="4.5" />
    <path {...line} d="M8 2.5v3M16 2.5v3M2.5 9.5h19" />
  </Icon>
);
export const SidebarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M9 3.5v17" />
  </Icon>
);
export const GridIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="3" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect {...line} x="13.5" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect {...line} x="3" y="13.5" width="7.5" height="7.5" rx="2.5" />
    <rect {...line} x="13.5" y="13.5" width="7.5" height="7.5" rx="2.5" />
  </Icon>
);
export const EyeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.6 13.1a2.4 2.4 0 010-2.2C4.6 7 8 5 12 5s7.4 2 9.4 5.9a2.4 2.4 0 010 2.2C19.4 17 16 19 12 19s-7.4-2-9.4-5.9z" />
    <circle {...line} cx="12" cy="12" r="3" />
  </Icon>
);
export const EyeOffIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9.9 5.2A10 10 0 0112 5c4 0 7.4 2 9.4 5.9a2.4 2.4 0 010 2.2 12 12 0 01-1.8 2.6M14.6 18.7A10 10 0 0112 19c-4 0-7.4-2-9.4-5.9a2.4 2.4 0 010-2.2 12 12 0 012.9-3.6M14.1 14.1a3 3 0 01-4.2-4.2" />
    <path {...line} d="M3.5 3.5l17 17" />
  </Icon>
);
export const LoaderIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 3a9 9 0 109 9" />
  </Icon>
);
export const BoldIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7 6.5a2 2 0 012-2h3.5a3.75 3.75 0 010 7.5H7zM7 12h6.5a3.75 3.75 0 010 7.5H9a2 2 0 01-2-2z" />
  </Icon>
);
export const ItalicIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10 4.5h8M6 19.5h8M15 4.5l-6 15" />
  </Icon>
);
export const UnderlineIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7 4v6.5a5 5 0 0010 0V4M5 20.5h14" />
  </Icon>
);
export const StrikethroughIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M17 6.8c-.8-1.5-2.5-2.5-5-2.5-3 0-5 1.6-5 3.7 0 1 .4 1.8 1.2 2.4M4 12h16M7 17.2c.8 1.5 2.6 2.5 5.2 2.5 3 0 5-1.6 5-3.8 0-.6-.1-1.1-.4-1.6" />
  </Icon>
);
export const HighlighterIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M14.6 3.9a2 2 0 0 1 2.8 0l2.7 2.7a2 2 0 0 1 0 2.8L13 16.5 7.5 11z" />
    <path {...line} d="M7.5 11l-1.5 1.5a1.5 1.5 0 0 0-.3 1.7l.5 1.1-2.7 2.7h4.2l.8-.8 1.1.5a1.5 1.5 0 0 0 1.7-.3l1.7-1.9" />
    <path {...line} d="M13.5 20.5h7" />
  </Icon>
);
export const BaselineIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6.5 16l4.6-10.4a1 1 0 011.8 0L17.5 16M8.3 12h7.4M4 20.5h16" />
  </Icon>
);
export const ListOrderedIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10.5 6.5h10M10.5 12h10M10.5 17.5h10M3.8 4.6l1.7-1.1v6" />
    <path {...line} d="M3.7 15a1.7 1.7 0 013.2.8c0 1.6-3.2 2.3-3.2 4.2h3.4" />
  </Icon>
);
export const ListTodoIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="3" y="3.5" width="6.5" height="6.5" rx="2" />
    <path {...line} d="M3.5 17l2 2 3.5-4M13 6.75h8M13 17h8" />
  </Icon>
);
export const QuoteIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 4v16M9 6.5h11M9 12h11M9 17.5h7" />
  </Icon>
);
export const TypeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.5 7.5V6a2 2 0 012-2h11a2 2 0 012 2v1.5M12 4v16M9 20h6" />
  </Icon>
);
export const TableIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M2.5 9.5h19M9.5 9.5v11" />
  </Icon>
);
export const ListCollapseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4 4.5l3 3-3 3M11 7.5h10M11 16.5h10" />
    <circle {...dot} cx="5.5" cy="16.5" r="1.25" />
  </Icon>
);
export const SquareCodeIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="2.5" width="19" height="19" rx="4.5" />
    <path {...line} d="M10 9l-3 3 3 3M14 9l3 3-3 3" />
  </Icon>
);
export const CalloutIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2" y="4" width="20" height="16" rx="4.5" />
    <circle {...dot} cx="7" cy="9.5" r="1.25" />
    <path {...line} d="M10.5 9.5H17M7 14.5h10" />
  </Icon>
);
export const AlignLeftIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 4.5h18M3 9.5h11M3 14.5h18M3 19.5h11" />
  </Icon>
);
export const AlignCenterIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 4.5h18M6.5 9.5h11M3 14.5h18M6.5 19.5h11" />
  </Icon>
);
export const AlignRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 4.5h18M10 9.5h11M3 14.5h18M10 19.5h11" />
  </Icon>
);
export const SmartphoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="5" y="2" width="14" height="20" rx="4" />
    <path {...line} d="M10.5 18h3" />
  </Icon>
);
export const TabletIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="3.5" y="2.5" width="17" height="19" rx="4.5" />
    <path {...line} d="M10.5 18h3" />
  </Icon>
);
export const MaximizeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 8.5V7a4 4 0 014-4h1.5M15.5 3H17a4 4 0 014 4v1.5M21 15.5V17a4 4 0 01-4 4h-1.5M8.5 21H7a4 4 0 01-4-4v-1.5" />
  </Icon>
);
export const PanelBottomIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M2.5 14.5h19" />
  </Icon>
);
export const RectangleHorizontalIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2" y="6" width="20" height="12" rx="4" />
    <path {...line} d="M8.5 12h7" />
  </Icon>
);
export const MoveVerticalIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 3.5v17M8.5 7L12 3.5 15.5 7M8.5 17l3.5 3.5 3.5-3.5" />
  </Icon>
);
export const BracesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8.5 3.5H8a2.5 2.5 0 00-2.5 2.5v3.5C5.5 10.9 4.5 12 3 12c1.5 0 2.5 1.1 2.5 2.5V18A2.5 2.5 0 008 20.5h.5M15.5 3.5h.5A2.5 2.5 0 0118.5 6v3.5c0 1.4 1 2.5 2.5 2.5-1.5 0-2.5 1.1-2.5 2.5V18a2.5 2.5 0 01-2.5 2.5h-.5" />
  </Icon>
);
export const GitBranchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="18" cy="6" r="3" />
    <path {...line} d="M6 3v18M18 9v.5a6.5 6.5 0 01-6.5 6.5H6" />
  </Icon>
);
export const CircleDotIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <circle {...line} cx="12" cy="12" r="3" />
  </Icon>
);
export const GitPullRequestIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="6" cy="5.5" r="2.5" />
    <circle {...line} cx="6" cy="18.5" r="2.5" />
    <circle {...line} cx="18" cy="18.5" r="2.5" />
    <path {...line} d="M6 8v8M18 16V9.5a3 3 0 00-3-3h-4M13.5 4L11 6.5 13.5 9" />
  </Icon>
);
export const PanelRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M15 3.5v17" />
  </Icon>
);
export const CornerDownRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M5 4.5V10a4 4 0 004 4h10.5M15 9.5l4.5 4.5-4.5 4.5" />
  </Icon>
);
export const AsteriskIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 4v16M5.07 8l13.86 8M5.07 16l13.86-8" />
  </Icon>
);
export const ApertureIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="10" />
    <path {...line} d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94" />
  </Icon>
);
export const HeartIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 20.5c-.4 0-.8-.1-1.1-.4C6.3 16.7 2.5 13.5 2.5 9a4.9 4.9 0 0 1 9.5-1.7A4.9 4.9 0 0 1 21.5 9c0 4.5-3.8 7.7-8.4 11.1-.3.3-.7.4-1.1.4z" />
  </Icon>
);
export const StarIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12.82 4.31L14.45 7.73Q14.88 8.64 15.87 8.77L19.63 9.26Q21.51 9.51 20.13 10.82L17.39 13.43Q16.66 14.11 16.84 15.1L17.53 18.82Q17.88 20.69 16.21 19.78L12.88 17.98Q12 17.5 11.12 17.98L7.79 19.78Q6.12 20.69 6.47 18.82L7.16 15.1Q7.34 14.11 6.61 13.43L3.87 10.82Q2.49 9.51 4.37 9.26L8.13 8.77Q9.12 8.64 9.55 7.73L11.18 4.31Q12 2.6 12.82 4.31z" />
  </Icon>
);
export const BoltIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M13.23 3.03L5.4 13.01Q4.6 14.04 5.9 14.04L10.54 14.04Q11.44 14.04 11.28 14.92L10.2 20.71Q9.96 21.99 10.77 20.97L18.6 10.99Q19.4 9.96 18.1 9.96L13.46 9.96Q12.56 9.96 12.72 9.08L13.8 3.29Q14.04 2.01 13.23 3.03z" />
  </Icon>
);
export const SparklesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10.5 3.5c.9 4.3 2.5 5.9 6.8 6.8-4.3.9-5.9 2.5-6.8 6.8-.9-4.3-2.5-5.9-6.8-6.8 4.3-.9 5.9-2.5 6.8-6.8z" />
    <path {...line} d="M18.5 14.5c.4 2 1.1 2.6 3 3-1.9.4-2.6 1.1-3 3-.4-1.9-1-2.6-3-3 2-.4 2.6-1 3-3z" />
  </Icon>
);
export const HomeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 10.6c0-.9.4-1.7 1.1-2.3l5.6-4.6a3.6 3.6 0 0 1 4.6 0l5.6 4.6c.7.6 1.1 1.4 1.1 2.3V18a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 18z" />
    <path {...line} d="M9.5 21.5V17a2.5 2.5 0 0 1 5 0v4.5" />
  </Icon>
);

export const HomeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M3 10.6c0-.9.4-1.7 1.1-2.3l5.6-4.6a3.6 3.6 0 0 1 4.6 0l5.6 4.6c.7.6 1.1 1.4 1.1 2.3V18a3.5 3.5 0 0 1-3.5 3.5H14.5V17a2.5 2.5 0 0 0-5 0v4.5H6.5A3.5 3.5 0 0 1 3 18z" />
  </Icon>
);
export const UserIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="7.5" r="4.5" />
    <path {...line} d="M4 20.5c0-3.3 3.6-6 8-6s8 2.7 8 6" />
  </Icon>
);

export const UserFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...fillShape} cx="12" cy="7.5" r="4.5" />
    <path {...fillShape} d="M4 20.5c0-3.3 3.6-6 8-6s8 2.7 8 6z" />
  </Icon>
);

export const UsersIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="9" cy="7.5" r="4" />
    <path {...line} d="M2.5 20.5c0-3.2 2.9-5.7 6.5-5.7s6.5 2.5 6.5 5.7" />
    <path {...line} d="M15.5 3.7a4 4 0 0 1 0 7.6" />
    <path {...line} d="M18.2 15.2c1.9.8 3.3 2.7 3.3 5.3" />
  </Icon>
);

export const PaletteIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 2.5a9.5 9.5 0 0 0 0 19c1.2 0 2-.8 2-1.9 0-1.3-1-1.7-1-2.8 0-1 .8-1.8 1.8-1.8h2c2.7 0 4.7-2 4.7-4.6C21.5 6.1 17.3 2.5 12 2.5z" />
    <circle {...dot} cx="7.3" cy="12" r="1.3" />
    <circle {...dot} cx="8.6" cy="7.6" r="1.3" />
    <circle {...dot} cx="13.4" cy="6.6" r="1.3" />
  </Icon>
);

export const SettingsIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9.47 4.99Q10.58 4.53 10.7 3.34L10.71 3.16Q10.82 2.07 11.92 2.07L12.08 2.07Q13.18 2.07 13.29 3.16L13.3 3.34Q13.42 4.53 14.53 4.99L15.16 5.25Q16.27 5.71 17.2 4.96L17.34 4.84Q18.19 4.15 18.97 4.92L19.08 5.03Q19.85 5.81 19.16 6.66L19.04 6.8Q18.29 7.73 18.75 8.84L19.01 9.47Q19.47 10.58 20.66 10.7L20.84 10.71Q21.93 10.82 21.93 11.92L21.93 12.08Q21.93 13.18 20.84 13.29L20.66 13.3Q19.47 13.42 19.01 14.53L18.75 15.16Q18.29 16.27 19.04 17.2L19.16 17.34Q19.85 18.19 19.08 18.97L18.97 19.08Q18.19 19.85 17.34 19.16L17.2 19.04Q16.27 18.29 15.16 18.75L14.53 19.01Q13.42 19.47 13.3 20.66L13.29 20.84Q13.18 21.93 12.08 21.93L11.92 21.93Q10.82 21.93 10.71 20.84L10.7 20.66Q10.58 19.47 9.47 19.01L8.84 18.75Q7.73 18.29 6.8 19.04L6.66 19.16Q5.81 19.85 5.03 19.08L4.92 18.97Q4.15 18.19 4.84 17.34L4.96 17.2Q5.71 16.27 5.25 15.16L4.99 14.53Q4.53 13.42 3.34 13.3L3.16 13.29Q2.07 13.18 2.07 12.08L2.07 11.92Q2.07 10.82 3.16 10.71L3.34 10.7Q4.53 10.58 4.99 9.47L5.25 8.84Q5.71 7.73 4.96 6.8L4.84 6.66Q4.15 5.81 4.92 5.03L5.03 4.92Q5.81 4.15 6.66 4.84L6.8 4.96Q7.73 5.71 8.84 5.25z" />
    <circle {...line} cx="12" cy="12" r="3" />
  </Icon>
);

export const SettingsFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M9.47 4.99Q10.58 4.53 10.7 3.34L10.71 3.16Q10.82 2.07 11.92 2.07L12.08 2.07Q13.18 2.07 13.29 3.16L13.3 3.34Q13.42 4.53 14.53 4.99L15.16 5.25Q16.27 5.71 17.2 4.96L17.34 4.84Q18.19 4.15 18.97 4.92L19.08 5.03Q19.85 5.81 19.16 6.66L19.04 6.8Q18.29 7.73 18.75 8.84L19.01 9.47Q19.47 10.58 20.66 10.7L20.84 10.71Q21.93 10.82 21.93 11.92L21.93 12.08Q21.93 13.18 20.84 13.29L20.66 13.3Q19.47 13.42 19.01 14.53L18.75 15.16Q18.29 16.27 19.04 17.2L19.16 17.34Q19.85 18.19 19.08 18.97L18.97 19.08Q18.19 19.85 17.34 19.16L17.2 19.04Q16.27 18.29 15.16 18.75L14.53 19.01Q13.42 19.47 13.3 20.66L13.29 20.84Q13.18 21.93 12.08 21.93L11.92 21.93Q10.82 21.93 10.71 20.84L10.7 20.66Q10.58 19.47 9.47 19.01L8.84 18.75Q7.73 18.29 6.8 19.04L6.66 19.16Q5.81 19.85 5.03 19.08L4.92 18.97Q4.15 18.19 4.84 17.34L4.96 17.2Q5.71 16.27 5.25 15.16L4.99 14.53Q4.53 13.42 3.34 13.3L3.16 13.29Q2.07 13.18 2.07 12.08L2.07 11.92Q2.07 10.82 3.16 10.71L3.34 10.7Q4.53 10.58 4.99 9.47L5.25 8.84Q5.71 7.73 4.96 6.8L4.84 6.66Q4.15 5.81 4.92 5.03L5.03 4.92Q5.81 4.15 6.66 4.84L6.8 4.96Q7.73 5.71 8.84 5.25zM12 8.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 1 0 0-7.2z" />
  </Icon>
);

export const BellIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M5.2 15.6l.3-5.1a6.5 6.5 0 0 1 13 0l.3 5.1 1.1 1.6c.6.9 0 2-1 2H5.1c-1 0-1.6-1.1-1-2z" />
    <path {...line} d="M9.5 21.5h5" />
  </Icon>
);

export const BellFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M5.2 15.6l.3-5.1a6.5 6.5 0 0 1 13 0l.3 5.1 1.1 1.6c.6.9 0 2-1 2H5.1c-1 0-1.6-1.1-1-2z" />
    <path {...line} d="M9.5 21.5h5" />
  </Icon>
);

export const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="3.5" y="10" width="17" height="11.5" rx="4" />
    <path {...line} d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" />
    <path {...line} d="M12 14.5v2.5" />
  </Icon>
);

export const TrashIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M19.5 6l-.7 11.6a4 4 0 0 1-4 3.9H9.2a4 4 0 0 1-4-3.9L4.5 6" />
    <path {...line} d="M3 6h18M8.5 6l.7-2a2 2 0 0 1 1.9-1.5h1.8a2 2 0 0 1 1.9 1.5l.7 2M10 11v5.5M14 11v5.5" />
  </Icon>
);

export const EditIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M16.3 3.9a2.6 2.6 0 0 1 3.7 0l.1.1a2.6 2.6 0 0 1 0 3.7L8.6 19.2a3 3 0 0 1-1.4.8l-3.9 1.1 1.1-3.9a3 3 0 0 1 .8-1.4z" />
    <path {...line} d="M14 6.2l3.8 3.8" />
  </Icon>
);

export const BookmarkIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M5.5 6.5A4 4 0 0 1 9.5 2.5h5a4 4 0 0 1 4 4v13.1c0 1-1.1 1.6-1.9 1L12 17.2l-4.6 3.4c-.8.6-1.9 0-1.9-1z" />
  </Icon>
);

export const FlagIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.5 21.5V4.6c1-.9 2.3-1.4 4-1.4 3.2 0 4.8 2 7.6 2 1.4 0 2.5-.3 3.4-.9.5-.3 1 0 1 .6v9.4c0 .4-.2.7-.5.9-1 .6-2.3.9-3.9.9-2.8 0-4.4-2-7.6-2-1.7 0-3 .4-4 1.2" />
  </Icon>
);

export const TagIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 4.8v5.8c0 .8.3 1.6.9 2.1l8.1 8.1a2.6 2.6 0 0 0 3.6 0l5.8-5.8a2.6 2.6 0 0 0 0-3.6L12.8 3.3c-.6-.6-1.3-.9-2.1-.9H4.9a2.4 2.4 0 0 0-2.4 2.4z" />
    <circle {...line} cx="7.6" cy="7.6" r="1.6" />
  </Icon>
);

export const PinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M 16.6 5.08 A 1.6 1.6 0 0 0 14.16 5.3 L 13.13 6.77 A 3.7 3.7 0 0 1 10.5 8.33 L 7.89 8.62 A 1.6 1.6 0 0 0 6.93 9.08 L 6.72 9.29 A 0.79 0.79 0 0 0 6.72 10.41 L 13.59 17.28 A 0.79 0.79 0 0 0 14.71 17.28 L 14.92 17.07 A 1.6 1.6 0 0 0 15.38 16.11 L 15.67 13.5 A 3.7 3.7 0 0 1 17.23 10.87 L 18.7 9.84 A 1.6 1.6 0 0 0 18.92 7.4 L 16.6 5.08 Z" />
    <path {...line} d="M 10.16 13.84 L 3.72 20.28" />
  </Icon>
);

export const PinFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M 16.6 5.08 A 1.6 1.6 0 0 0 14.16 5.3 L 13.13 6.77 A 3.7 3.7 0 0 1 10.5 8.33 L 7.89 8.62 A 1.6 1.6 0 0 0 6.93 9.08 L 6.72 9.29 A 0.79 0.79 0 0 0 6.72 10.41 L 13.59 17.28 A 0.79 0.79 0 0 0 14.71 17.28 L 14.92 17.07 A 1.6 1.6 0 0 0 15.38 16.11 L 15.67 13.5 A 3.7 3.7 0 0 1 17.23 10.87 L 18.7 9.84 A 1.6 1.6 0 0 0 18.92 7.4 L 16.6 5.08 Z" />
    <path {...line} d="M 10.16 13.84 L 3.72 20.28" />
  </Icon>
);

export const MapPinIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 2.5a7.5 7.5 0 0 0-7.5 7.5c0 4.6 4.5 8.8 6.3 10.4.7.6 1.7.6 2.4 0 1.8-1.6 6.3-5.8 6.3-10.4A7.5 7.5 0 0 0 12 2.5z" />
    <circle {...line} cx="12" cy="10" r="2.75" />
  </Icon>
);

export const MapPinFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M12 2.5a7.5 7.5 0 0 0-7.5 7.5c0 4.6 4.5 8.8 6.3 10.4.7.6 1.7.6 2.4 0 1.8-1.6 6.3-5.8 6.3-10.4A7.5 7.5 0 0 0 12 2.5zM8.25 10a3.75 3.75 0 1 0 7.5 0a3.75 3.75 0 1 0-7.5 0z" />
  </Icon>
);

export const FolderIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 7.5A3.5 3.5 0 0 1 6 4h2.6a2 2 0 0 1 1.6.8l1 1.4a2 2 0 0 0 1.6.8H18a3.5 3.5 0 0 1 3.5 3.5V17a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 17z" />
  </Icon>
);

export const FolderOpenIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 17V7.5A3.5 3.5 0 0 1 6 4h2.6a2 2 0 0 1 1.6.8l1 1.4a2 2 0 0 0 1.6.8H17a3 3 0 0 1 3 3v.5" />
    <path {...line} d="M2.5 17l2.2-5.3A2.8 2.8 0 0 1 7.3 10H20a1.8 1.8 0 0 1 1.7 2.4l-1.8 5.6a3.6 3.6 0 0 1-3.4 2.5H6A3.5 3.5 0 0 1 2.5 17z" />
  </Icon>
);

export const FolderFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M2.5 7.5A3.5 3.5 0 0 1 6 4h2.6a2 2 0 0 1 1.6.8l1 1.4a2 2 0 0 0 1.6.8H18a3.5 3.5 0 0 1 3.5 3.5V17a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 17z" />
  </Icon>
);

export const FileIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M13.6 2.5H8.5a4 4 0 0 0-4 4v11a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4V8.4c0-.5-.2-1-.6-1.4l-3.9-3.9c-.4-.4-.9-.6-1.4-.6z" />
    <path {...line} d="M13.5 2.8V6.5a2 2 0 0 0 2 2h3.7" />
  </Icon>
);

export const ImageIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <circle {...line} cx="8.5" cy="9" r="1.75" />
    <path {...line} d="M21.2 15.6l-3.3-3.3a2 2 0 0 0-2.8 0L6.8 20.4" />
  </Icon>
);

export const CameraIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 9.5A3.5 3.5 0 0 1 6 6h1.5c.6 0 1.2-.3 1.5-.8l.8-1.1c.4-.6 1-.9 1.6-.9h1.2c.6 0 1.2.3 1.6.9l.8 1.1c.3.5.9.8 1.5.8H18a3.5 3.5 0 0 1 3.5 3.5V17a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 17z" />
    <circle {...line} cx="12" cy="13" r="3.75" />
  </Icon>
);

export const ChatIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7 3.5h10a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5h-4l-4.3 3.2c-.7.5-1.7 0-1.7-.8v-2.4A4.5 4.5 0 0 1 2.5 14V8A4.5 4.5 0 0 1 7 3.5z" />
  </Icon>
);

export const ChatFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M7 3.5h10a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5h-4l-4.3 3.2c-.7.5-1.7 0-1.7-.8v-2.4A4.5 4.5 0 0 1 2.5 14V8A4.5 4.5 0 0 1 7 3.5z" />
  </Icon>
);

export const SendIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.6 3.7l15.8 7.2c.9.4.9 1.8 0 2.2L4.6 20.3c-.9.4-1.8-.5-1.4-1.4L6 12 3.2 5.1c-.4-.9.5-1.8 1.4-1.4z" />
    <path {...line} d="M6 12h5.5" />
  </Icon>
);

export const MicIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="8.5" y="2.5" width="7" height="12" rx="3.5" />
    <path {...line} d="M5 11a7 7 0 0 0 14 0" />
    <path {...line} d="M12 18v3.5" />
  </Icon>
);

export const AttachIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M16.5 6.5l-8 8.2a2 2 0 0 0 2.8 2.8l8.1-8.2a4 4 0 0 0-5.7-5.7l-8.1 8.2a6 6 0 0 0 8.5 8.5l8-8.1" />
  </Icon>
);

export const PlayIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M6.5 5.3v13.4c0 1.2 1.3 1.9 2.3 1.3l10.4-6.7c.9-.6.9-2 0-2.6L8.8 4c-1-.6-2.3.1-2.3 1.3z" />
  </Icon>
);

export const PauseIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="5" y="3.5" width="5" height="17" rx="2.25" />
    <rect {...line} x="14" y="3.5" width="5" height="17" rx="2.25" />
  </Icon>
);

export const StopIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="4" y="4" width="16" height="16" rx="4.5" />
  </Icon>
);

export const SkipBackIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M19.5 6.6v10.8c0 1.1-1.2 1.8-2.2 1.2l-8.4-5.4c-.8-.5-.8-1.8 0-2.4l8.4-5.4c1-.6 2.2.1 2.2 1.2z" />
    <path {...line} d="M4.5 5v14" />
  </Icon>
);

export const SkipForwardIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.5 6.6v10.8c0 1.1 1.2 1.8 2.2 1.2l8.4-5.4c.8-.5.8-1.8 0-2.4L6.7 5.4c-1-.6-2.2.1-2.2 1.2z" />
    <path {...line} d="M19.5 5v14" />
  </Icon>
);

export const Volume2Icon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M11.5 4.8v14.4c0 .9-1 1.4-1.7.8l-3.6-3.5H4.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h1.7l3.6-3.5c.7-.6 1.7-.1 1.7.8z" />
    <path {...line} d="M15 8.5a5 5 0 0 1 0 7M18 5.5a9.2 9.2 0 0 1 0 13" />
  </Icon>
);

export const VolumeXIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M11.5 4.8v14.4c0 .9-1 1.4-1.7.8l-3.6-3.5H4.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h1.7l3.6-3.5c.7-.6 1.7-.1 1.7.8z" />
    <path {...line} d="M15.5 9.5l5 5M20.5 9.5l-5 5" />
  </Icon>
);

export const HeadphonesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 16V12a8.5 8.5 0 0 1 17 0v4" />
    <rect {...line} x="3.5" y="13.5" width="5" height="7.5" rx="2.5" />
    <rect {...line} x="15.5" y="13.5" width="5" height="7.5" rx="2.5" />
  </Icon>
);

export const AudioLinesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3 10v4M7.5 6.5v11M12 3.5v17M16.5 7.5v9M21 10v4" />
  </Icon>
);

export const MonitorIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2" y="3" width="20" height="14" rx="4" />
    <path {...line} d="M12 17v4M8 21h8" />
  </Icon>
);

export const SunIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="12" cy="12" r="4" />
    <path {...line} d="M19 12L21.5 12M16.95 16.95L18.72 18.72M12 19L12 21.5M7.05 16.95L5.28 18.72M5 12L2.5 12M7.05 7.05L5.28 5.28M12 5L12 2.5M16.95 7.05L18.72 5.28" />
  </Icon>
);

export const MoonIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M11.4 2.6a7.2 7.2 0 0 0 10 10A9.5 9.5 0 1 1 11.4 2.6z" />
  </Icon>
);

export const CloudIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M17.5 19.5H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z" />
  </Icon>
);

export const LightbulbIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9 16.5c-.3-1.2-1-2.1-1.9-2.9a7 7 0 1 1 9.8 0c-.9.8-1.6 1.7-1.9 2.9" />
    <path {...line} d="M9 19h6M10.2 21.7h3.6" />
  </Icon>
);

export const ThumbsUpIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7.5 10.5v11M7.5 21.5H5A2.5 2.5 0 0 1 2.5 19v-6A2.5 2.5 0 0 1 5 10.5h2.2a2 2 0 0 0 1.8-1.1l2.6-5.4c.3-.6 1-.9 1.6-.7 1.5.5 2.4 2.1 2 3.7l-.7 3h4.2a2.5 2.5 0 0 1 2.4 3.2l-1.9 6.5c-.4 1.1-1.4 1.8-2.5 1.8z" />
  </Icon>
);

export const ThumbsDownIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M 7.5 13.5 v -11 M 7.5 2.5 H 5 A 2.5 2.5 0 0 0 2.5 5 v 6 A 2.5 2.5 0 0 0 5 13.5 h 2.2 a 2 2 0 0 1 1.8 1.1 l 2.6 5.4 c 0.3 0.6 1 0.9 1.6 0.7 1.5 -0.5 2.4 -2.1 2 -3.7 l -0.7 -3 h 4.2 a 2.5 2.5 0 0 0 2.4 -3.2 l -1.9 -6.5 c -0.4 -1.1 -1.4 -1.8 -2.5 -1.8 z" />
  </Icon>
);

export const CartIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 3h1.4c.9 0 1.7.6 1.9 1.5l2 9.3a2.5 2.5 0 0 0 2.4 2h7.9a2.5 2.5 0 0 0 2.4-1.9l1.3-5.4a1.5 1.5 0 0 0-1.5-1.9H5.4" />
    <circle {...line} cx="9.5" cy="20" r="1.5" />
    <circle {...line} cx="17.5" cy="20" r="1.5" />
  </Icon>
);

export const CreditCardIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2" y="4.5" width="20" height="15" rx="4" />
    <path {...line} d="M2 9.5h20M6.5 15h3" />
  </Icon>
);

export const ShieldIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M11.2 2.8l-6 2.3c-.8.3-1.2 1-1.2 1.8v4.9c0 4.6 3.3 8.1 7.3 9.5.5.2 1 .2 1.4 0 4-1.4 7.3-4.9 7.3-9.5V6.9c0-.8-.5-1.5-1.2-1.8l-6-2.3c-.5-.2-1.1-.2-1.6 0z" />
  </Icon>
);

export const KeyIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...line} cx="7.5" cy="16.5" r="5" />
    <path {...line} d="M11 13L20.5 3.5M15.5 8.5l3 3M18.5 5.5l2.5 2.5" />
  </Icon>
);

export const LogOutIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9.5 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.5" />
    <path {...line} d="M15.5 7.5L20 12l-4.5 4.5M20 12H9.5" />
  </Icon>
);

export const DatabaseIcon = (p: IconProps) => (
  <Icon {...p}>
    <ellipse {...line} cx="12" cy="5.5" rx="8" ry="3" />
    <path {...line} d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
    <path {...line} d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  </Icon>
);

export const ChartIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="13" width="4" height="8" rx="2" />
    <rect {...line} x="10" y="3" width="4" height="18" rx="2" />
    <rect {...line} x="17.5" y="8.5" width="4" height="12.5" rx="2" />
  </Icon>
);

export const BotIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 6.5V3.5" />
    <rect {...line} x="3" y="6.5" width="18" height="14" rx="4.5" />
    <path {...line} d="M9 12v2.5M15 12v2.5" />
  </Icon>
);

export const TerminalSquareIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="2.5" width="19" height="19" rx="5" />
    <path {...line} d="M7.5 9l3 3-3 3M13 15h3.5" />
  </Icon>
);

export const ShapesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M11.19 3.88Q12 2.5 12.81 3.88L15.79 8.92Q16.6 10.3 15 10.3L9 10.3Q7.4 10.3 8.21 8.92z" />
    <rect {...line} x="2.5" y="13.5" width="7.5" height="7.5" rx="2.25" />
    <circle {...line} cx="17.5" cy="17.25" r="3.9" />
  </Icon>
);

export const NavigationIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M19.7 3.53Q21 3 20.47 4.3L14.33 19.3Q13.8 20.6 13.4 19.26L11.69 13.56Q11.4 12.6 10.44 12.31L4.74 10.6Q3.4 10.2 4.7 9.67z" />
  </Icon>
);

export const ServerIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="2.75" width="19" height="7.5" rx="3.5" />
    <rect {...line} x="2.5" y="13.75" width="19" height="7.5" rx="3.5" />
    <circle {...dot} cx="6.75" cy="6.5" r="1.2" />
    <circle {...dot} cx="6.75" cy="17.5" r="1.2" />
  </Icon>
);

export const InboxIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M2.5 13h4.2c.6 0 1.1.4 1.3.9l.5 1.4c.2.5.7.9 1.3.9h4.4c.6 0 1.1-.4 1.3-.9l.5-1.4c.2-.5.7-.9 1.3-.9h4.2" />
  </Icon>
);

export const InboxFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...fillShape} d="M2.5 13h4.2c.6 0 1.1.4 1.3.9l.5 1.4c.2.5.7.9 1.3.9h4.4c.6 0 1.1-.4 1.3-.9l.5-1.4c.2-.5.7-.9 1.3-.9h4.2V16a4.5 4.5 0 0 1-4.5 4.5H7A4.5 4.5 0 0 1 2.5 16z" />
  </Icon>
);

export const CalendarDaysIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="4" width="19" height="17.5" rx="4.5" />
    <path {...line} d="M8 2.5v3M16 2.5v3M2.5 9.5h19" />
    <circle {...dot} cx="7.5" cy="13.5" r="1.1" />
    <circle {...dot} cx="12" cy="13.5" r="1.1" />
    <circle {...dot} cx="16.5" cy="13.5" r="1.1" />
    <circle {...dot} cx="7.5" cy="17.25" r="1.1" />
    <circle {...dot} cx="12" cy="17.25" r="1.1" />
    <circle {...dot} cx="16.5" cy="17.25" r="1.1" />
  </Icon>
);

export const CalendarDaysFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8 2.5v3M16 2.5v3" />
    <path {...fillShape} d="M7 4h10a4.5 4.5 0 0 1 4.5 4.5V17a4.5 4.5 0 0 1-4.5 4.5H7A4.5 4.5 0 0 1 2.5 17V8.5A4.5 4.5 0 0 1 7 4zM7.5 11.6a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8zM12 11.6a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8zM16.5 11.6a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8zM7.5 15.35a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8zM12 15.35a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8zM16.5 15.35a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8z" />
  </Icon>
);

export const HistoryIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 12a9.5 9.5 0 1 0 2.8-6.7L2.5 8" />
    <path {...line} d="M2.5 3.5V8H7" />
    <path {...line} d="M12 7v5l3.5 2" />
  </Icon>
);

export const ClipboardListIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="4" y="4" width="16" height="17.5" rx="4" />
    <rect {...line} x="8.5" y="2.5" width="7" height="4" rx="1.75" />
    <circle {...dot} cx="8.5" cy="11.5" r="1.1" />
    <circle {...dot} cx="8.5" cy="16" r="1.1" />
    <path {...line} d="M11.5 11.5h4.5M11.5 16h4.5" />
  </Icon>
);

/** The PaneUI mark: a solid circle carved with a single unified geometric P silhouette. */
export const PaneuiLogoIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M6.5 20.352A10 10 0 1 1 9.5 21.682V17H12A5.5 5.5 0 1 0 6.5 11.5Z" />
  </Icon>
);

/** The PaneUI mark in one colour (the mark is single-ink already; kept for existing imports). */
export const PaneuiLogoMonoIcon = PaneuiLogoIcon;

export const GithubIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.14 2.67 c 1.03 0 2.75 1.2 3.61 2.06 a 14.45 14.45 0 0 1 5.5 0 c 0.86 -0.86 2.58 -2.06 3.61 -2.06 0.52 1.38 0.69 3.1 0.34 4.47 1.03 1.2 1.55 2.58 1.55 4.13 0 3.78 -2.24 5.68 -5.68 6.19 0.52 0.69 0.69 1.55 0.69 2.58 v 1.89 H 9.23 v -1.89 c 0 -1.03 0.17 -1.89 0.69 -2.58 -3.44 -0.52 -5.68 -2.41 -5.68 -6.19 0 -1.55 0.52 -2.92 1.55 -4.13 -0.34 -1.38 -0.17 -3.1 0.34 -4.47 z" />
    <path {...line} d="M 9.23 21.07 c -2.24 0 -3.44 -0.69 -4.3 -1.89" />
  </Icon>
);
export const Columns2Icon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M12 3.5v17" />
  </Icon>
);
export const Rows2Icon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...line} d="M2.5 12h19" />
  </Icon>
);
export const Heading1Icon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 5.5v13M11.5 5.5v13M3.5 12h8M16 10l3-2v10.5" />
  </Icon>
);
export const Heading2Icon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 5.5v13M11.5 5.5v13M3.5 12h8M15.5 10a2.5 2.5 0 015 .6c0 2.6-5 4.4-5 7.9h5" />
  </Icon>
);
export const Heading3Icon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 5.5v13M11.5 5.5v13M3.5 12h8M15.5 8.5h4.5l-2.6 3.6a3 3 0 11-2.2 5.6" />
  </Icon>
);
export const LibraryIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.25" y="3" width="4.25" height="18" rx="1.75" />
    <rect {...line} x="8.75" y="5.5" width="4.25" height="15.5" rx="1.75" />
    <path {...line} d="M8.75 10h4.25" />
    <path {...line} d="M16.27 4.07L17.05 3.90A1.6 1.6 0 0 1 18.95 5.13L21.81 18.63A1.6 1.6 0 0 1 20.58 20.53L19.80 20.70A1.6 1.6 0 0 1 17.90 19.46L15.03 5.97A1.6 1.6 0 0 1 16.27 4.07z" />
  </Icon>
);
export const PlugIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9 2.5v4M15 2.5v4M12 17v4.5" />
    <path {...line} d="M7.5 6.5h9A1.5 1.5 0 0 1 18 8v3a6 6 0 0 1-12 0V8a1.5 1.5 0 0 1 1.5-1.5z" />
  </Icon>
);
export const RssIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M4.5 11a8.5 8.5 0 0 1 8.5 8.5M4.5 4.5a15 15 0 0 1 15 15" />
    <circle {...fillShape} cx="5.75" cy="18.25" r="1.25" />
  </Icon>
);
export const LanguagesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M2.5 5.5h10M7.5 3v2.5M10.5 5.5c-.6 3.6-2.9 6.6-6.5 8.5M5.5 8.5c1.2 2.3 3.1 4 5.5 5" />
    <path {...line} d="M12.5 21l4.25-9.5L21 21M13.9 18h5.7" />
  </Icon>
);
export const BlocksIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M10.5 5H6.5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-4H10.5zM3.5 14h7v7" />
    <rect {...line} x="13.75" y="2.75" width="7.5" height="7.5" rx="2.25" />
  </Icon>
);
export const PuzzleIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 10a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 1 1 4 0h2a2.5 2.5 0 0 1 2.5 2.5v2a2.5 2.5 0 1 1 0 4v2a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z" />
  </Icon>
);
export const MessageSquareIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M7 3.5h10a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5H8.3l-4.1 3.2c-.7.5-1.7 0-1.7-.8V8A4.5 4.5 0 0 1 7 3.5z" />
  </Icon>
);
export const ScrollTextIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M19 16.5V6a3 3 0 0 0-3-3H4.5M10 8.5h5.5M10 12.5h5.5" />
    <path {...line} d="M9 21h9.5a3 3 0 0 0 3-3v-.5a.5.5 0 0 0-.5-.5H12a.5.5 0 0 0-.5.5v1a2.5 2.5 0 0 1-5 0V5a2 2 0 0 0-4 0v2a.5.5 0 0 0 .5.5h3.5" />
  </Icon>
);

export const AlertCircleFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 13.02 7.4 L 13.02 12.6 A 1.02 1.02 0 0 1 10.98 12.6 L 10.98 7.4 A 1.02 1.02 0 0 1 13.02 7.4 Z M 10.65 16.5 a 1.35 1.35 0 1 0 2.7 0 a 1.35 1.35 0 1 0 -2.7 0 z" />
  </Icon>
);

export const AlignCenterFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="2.75" y="3.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="6.25" y="8.15" width="11.5" height="2.7" rx="1.35" />
    <rect {...solid} x="2.75" y="13.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="6.25" y="18.15" width="11.5" height="2.7" rx="1.35" />
  </Icon>
);

export const AlignLeftFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="2.75" y="3.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="2.75" y="8.15" width="11.5" height="2.7" rx="1.35" />
    <rect {...solid} x="2.75" y="13.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="2.75" y="18.15" width="11.5" height="2.7" rx="1.35" />
  </Icon>
);

export const AlignRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="2.75" y="3.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="9.75" y="8.15" width="11.5" height="2.7" rx="1.35" />
    <rect {...solid} x="2.75" y="13.15" width="18.5" height="2.7" rx="1.35" />
    <rect {...solid} x="9.75" y="18.15" width="11.5" height="2.7" rx="1.35" />
  </Icon>
);

export const ApertureFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 15.5 13.7 L 19.22 20.14 A 10.88 10.88 0 0 1 10.28 22.74 Z" />
    <path {...solid} d="M 12.28 15.88 L 8.56 22.32 A 10.88 10.88 0 0 1 1.84 15.88 Z" />
    <path {...solid} d="M 8.78 14.18 L 1.35 14.18 A 10.88 10.88 0 0 1 3.56 5.14 Z" />
    <path {...solid} d="M 8.5 10.3 L 4.78 3.86 A 10.88 10.88 0 0 1 13.72 1.26 Z" />
    <path {...solid} d="M 11.72 8.12 L 15.44 1.68 A 10.88 10.88 0 0 1 22.16 8.12 Z" />
    <path {...solid} d="M 15.22 9.82 L 22.65 9.82 A 10.88 10.88 0 0 1 20.44 18.86 Z" />
  </Icon>
);

export const ArrowDownFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.45 3.8 L 13.45 13.4 A 1.45 1.45 0 0 1 10.55 13.4 L 10.55 3.8 A 1.45 1.45 0 0 1 13.45 3.8 Z" />
    <path {...solid} d="M 12.99 19.3 Q 12 20.8 11.01 19.3 L 7.29 13.7 Q 6.3 12.2 8.1 12.2 L 15.9 12.2 Q 17.7 12.2 16.71 13.7 Z" />
  </Icon>
);

export const ArrowLeftFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 20.2 13.45 L 10.6 13.45 A 1.45 1.45 0 0 1 10.6 10.55 L 20.2 10.55 A 1.45 1.45 0 0 1 20.2 13.45 Z" />
    <path {...solid} d="M 4.7 12.99 Q 3.2 12 4.7 11.01 L 10.3 7.29 Q 11.8 6.3 11.8 8.1 L 11.8 15.9 Q 11.8 17.7 10.3 16.71 Z" />
  </Icon>
);

export const ArrowRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 3.8 10.55 L 13.4 10.55 A 1.45 1.45 0 0 1 13.4 13.45 L 3.8 13.45 A 1.45 1.45 0 0 1 3.8 10.55 Z" />
    <path {...solid} d="M 19.3 11.01 Q 20.8 12 19.3 12.99 L 13.7 16.71 Q 12.2 17.7 12.2 15.9 L 12.2 8.1 Q 12.2 6.3 13.7 7.29 Z" />
  </Icon>
);

export const ArrowUpFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 10.55 20.2 L 10.55 10.6 A 1.45 1.45 0 0 1 13.45 10.6 L 13.45 20.2 A 1.45 1.45 0 0 1 10.55 20.2 Z" />
    <path {...solid} d="M 11.01 4.7 Q 12 3.2 12.99 4.7 L 16.71 10.3 Q 17.7 11.8 15.9 11.8 L 8.1 11.8 Q 6.3 11.8 7.29 10.3 Z" />
  </Icon>
);

export const ArrowUpRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.77 17.17 L 11.97 9.97 A 1.45 1.45 0 0 1 14.03 12.03 L 6.83 19.23 A 1.45 1.45 0 0 1 4.77 17.17 Z" />
    <path {...solid} d="M 16.93 5.71 Q 18.6 5.4 18.29 7.07 L 17.08 13.49 Q 16.76 15.16 15.56 13.96 L 10.04 8.44 Q 8.84 7.24 10.51 6.92 Z" />
  </Icon>
);

export const AsteriskFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.5 4 L 13.5 20 A 1.5 1.5 0 0 1 10.5 20 L 10.5 4 A 1.5 1.5 0 0 1 13.5 4 Z" />
    <path {...solid} d="M 5.82 6.7 L 19.68 14.7 A 1.5 1.5 0 0 1 18.18 17.3 L 4.32 9.3 A 1.5 1.5 0 0 1 5.82 6.7 Z" />
    <path {...solid} d="M 4.32 14.7 L 18.18 6.7 A 1.5 1.5 0 0 1 19.68 9.3 L 5.82 17.3 A 1.5 1.5 0 0 1 4.32 14.7 Z" />
  </Icon>
);

export const AttachFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 7.5 2 H 16.5 A 5.5 5.5 0 0 1 22 7.5 V 16.5 A 5.5 5.5 0 0 1 16.5 22 H 7.5 A 5.5 5.5 0 0 1 2 16.5 V 7.5 A 5.5 5.5 0 0 1 7.5 2 Z M 16.2 7.7 L 8.91 15 L 8.81 15.14 L 8.74 15.34 L 8.72 15.55 L 8.75 15.77 L 8.84 15.96 L 8.97 16.13 L 9.14 16.26 L 9.33 16.35 L 9.55 16.38 L 9.76 16.36 L 9.96 16.29 L 10.1 16.19 L 17 9.3 L 17.41 8.89 L 17.68 8.48 L 17.86 8.02 L 17.94 7.53 L 17.91 7.04 L 17.78 6.57 L 17.56 6.13 L 17.25 5.75 L 16.87 5.44 L 16.43 5.22 L 15.96 5.09 L 15.47 5.06 L 14.98 5.14 L 14.52 5.32 L 14.11 5.59 L 13.7 6 L 7.01 12.7 L 6.53 13.28 L 6.18 13.95 L 5.97 14.68 L 5.9 15.43 L 5.98 16.18 L 6.2 16.9 L 6.56 17.56 L 7.05 18.14 L 7.63 18.62 L 8.3 18.97 L 9.03 19.18 L 9.78 19.25 L 10.53 19.17 L 11.25 18.95 L 11.91 18.59 L 12.5 18.09 L 18 12.6 A 0.85 0.85 0 0 1 19.2 13.8 L 13.7 19.31 L 12.87 19.99 L 11.91 20.51 L 10.87 20.84 L 9.79 20.95 L 8.71 20.85 L 7.66 20.55 L 6.7 20.04 L 5.85 19.36 L 5.16 18.52 L 4.64 17.56 L 4.31 16.52 L 4.2 15.44 L 4.3 14.36 L 4.6 13.31 L 5.11 12.35 L 5.79 11.5 L 12.5 4.8 L 13.04 4.27 L 13.75 3.8 L 14.54 3.5 L 15.37 3.37 L 16.22 3.41 L 17.04 3.63 L 17.79 4.01 L 18.45 4.55 L 18.99 5.21 L 19.37 5.96 L 19.59 6.78 L 19.63 7.63 L 19.5 8.46 L 19.2 9.25 L 18.73 9.96 L 18.2 10.5 L 11.3 17.41 L 10.74 17.8 L 10.13 18.02 L 9.5 18.08 L 8.86 17.98 L 8.27 17.73 L 7.77 17.33 L 7.37 16.83 L 7.12 16.24 L 7.02 15.6 L 7.08 14.97 L 7.3 14.36 L 7.69 13.8 L 15 6.5 A 0.85 0.85 0 0 1 16.2 7.7 Z" />
  </Icon>
);

export const AudioLinesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.35 9.6 L 4.35 14.4 A 1.35 1.35 0 0 1 1.65 14.4 L 1.65 9.6 A 1.35 1.35 0 0 1 4.35 9.6 Z" />
    <path {...solid} d="M 8.85 6.2 L 8.85 17.8 A 1.35 1.35 0 0 1 6.15 17.8 L 6.15 6.2 A 1.35 1.35 0 0 1 8.85 6.2 Z" />
    <path {...solid} d="M 13.35 3.2 L 13.35 20.8 A 1.35 1.35 0 0 1 10.65 20.8 L 10.65 3.2 A 1.35 1.35 0 0 1 13.35 3.2 Z" />
    <path {...solid} d="M 17.85 7.2 L 17.85 16.8 A 1.35 1.35 0 0 1 15.15 16.8 L 15.15 7.2 A 1.35 1.35 0 0 1 17.85 7.2 Z" />
    <path {...solid} d="M 22.35 9.6 L 22.35 14.4 A 1.35 1.35 0 0 1 19.65 14.4 L 19.65 9.6 A 1.35 1.35 0 0 1 22.35 9.6 Z" />
  </Icon>
);

export const BaselineFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 5.2 15.6 L 9.7 4.7 A 2.4 2.4 0 0 1 14.3 4.7 L 18.8 15.6 A 1.45 1.45 0 0 1 16.1 16.7 L 15.1 14.2 H 8.9 L 7.9 16.7 A 1.45 1.45 0 0 1 5.2 15.6 Z M 12.0 7.6 L 10.1 11.7 H 13.9 Z" />
    <rect {...solid} x="3.2" y="19.1" width="17.6" height="2.9" rx="1.45" />
  </Icon>
);

export const BlocksFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.95 4.5 H 7.75 A 2.2 2.2 0 0 1 9.95 6.7 V 9.5 A 2.2 2.2 0 0 1 7.75 11.7 H 4.95 A 2.2 2.2 0 0 1 2.75 9.5 V 6.7 A 2.2 2.2 0 0 1 4.95 4.5 Z" />
    <path {...solid} d="M 4.95 13.3 H 7.75 A 2.2 2.2 0 0 1 9.95 15.5 V 18.3 A 2.2 2.2 0 0 1 7.75 20.5 H 4.95 A 2.2 2.2 0 0 1 2.75 18.3 V 15.5 A 2.2 2.2 0 0 1 4.95 13.3 Z" />
    <path {...solid} d="M 13.75 13.3 H 16.55 A 2.2 2.2 0 0 1 18.75 15.5 V 18.3 A 2.2 2.2 0 0 1 16.55 20.5 H 13.75 A 2.2 2.2 0 0 1 11.55 18.3 V 15.5 A 2.2 2.2 0 0 1 13.75 13.3 Z" />
    <rect {...fillShape} x="13.75" y="2.75" width="7.5" height="7.5" rx="2.25" />
  </Icon>
);

export const BoldFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 5.7 6.5 A 3.2 3.2 0 0 1 8.9 3.3 H 12.6 A 4.9 4.9 0 0 1 16.6 11.7 A 4.9 4.9 0 0 1 13.6 20.7 H 8.9 A 3.2 3.2 0 0 1 5.7 17.5 Z M 9.7 6.2 H 11.5 A 1.9 1.9 0 0 1 13.4 8.1 V 8.1 A 1.9 1.9 0 0 1 11.5 10 H 9.7 A 0.7 0.7 0 0 1 9 9.3 V 6.9 A 0.7 0.7 0 0 1 9.7 6.2 Z M 9.7 12.6 H 12.1 A 2.2 2.2 0 0 1 14.3 14.8 V 14.8 A 2.2 2.2 0 0 1 12.1 17 H 9.7 A 0.7 0.7 0 0 1 9 16.3 V 13.3 A 0.7 0.7 0 0 1 9.7 12.6 Z" />
  </Icon>
);

export const BoltFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M13.23 3.03L5.4 13.01Q4.6 14.04 5.9 14.04L10.54 14.04Q11.44 14.04 11.28 14.92L10.2 20.71Q9.96 21.99 10.77 20.97L18.6 10.99Q19.4 9.96 18.1 9.96L13.46 9.96Q12.56 9.96 12.72 9.08L13.8 3.29Q14.04 2.01 13.23 3.03z" />
  </Icon>
);

export const BookmarkFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M5.5 6.5A4 4 0 0 1 9.5 2.5h5a4 4 0 0 1 4 4v13.1c0 1-1.1 1.6-1.9 1L12 17.2l-4.6 3.4c-.8.6-1.9 0-1.9-1z" />
  </Icon>
);

export const BotFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M12 6.5V3.5" />
    <path {...solid} fillRule="evenodd" d="M 7.5 5.63 H 16.5 A 5.38 5.38 0 0 1 21.88 11 V 16 A 5.38 5.38 0 0 1 16.5 21.38 H 7.5 A 5.38 5.38 0 0 1 2.13 16 V 11 A 5.38 5.38 0 0 1 7.5 5.63 Z M 10.1 11.8 L 10.1 14.8 A 1.1 1.1 0 0 1 7.9 14.8 L 7.9 11.8 A 1.1 1.1 0 0 1 10.1 11.8 Z M 16.1 11.8 L 16.1 14.8 A 1.1 1.1 0 0 1 13.9 14.8 L 13.9 11.8 A 1.1 1.1 0 0 1 16.1 11.8 Z" />
  </Icon>
);

export const BracesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.6 4.85 L 8.04 4.85 L 7.82 4.86 L 7.64 4.91 L 7.48 4.98 L 7.32 5.07 L 7.19 5.19 L 7.07 5.32 L 6.98 5.48 L 6.91 5.64 L 6.86 5.82 L 6.85 6.01 L 6.85 9.51 L 6.81 10.1 L 6.68 10.69 L 6.46 11.24 L 6.16 11.76 L 5.78 12.22 L 5.33 12.61 L 4.81 12.93 L 4.24 13.16 L 3.64 13.3 L 3.1 13.35 A 1.35 1.35 0 0 1 2.9 10.65 L 3.23 10.63 L 3.43 10.59 L 3.59 10.52 L 3.73 10.44 L 3.85 10.33 L 3.94 10.21 L 4.03 10.07 L 4.09 9.91 L 4.13 9.72 L 4.15 9.49 L 4.15 5.99 L 4.2 5.4 L 4.34 4.81 L 4.57 4.25 L 4.89 3.74 L 5.28 3.28 L 5.74 2.89 L 6.25 2.57 L 6.81 2.34 L 7.4 2.2 L 7.96 2.15 L 8.6 2.15 A 1.35 1.35 0 0 1 8.6 4.85 Z" />
    <path {...solid} d="M 8.6 21.85 L 7.96 21.85 L 7.4 21.8 L 6.81 21.66 L 6.25 21.43 L 5.74 21.11 L 5.28 20.72 L 4.89 20.26 L 4.57 19.75 L 4.34 19.19 L 4.2 18.6 L 4.15 18.01 L 4.15 14.51 L 4.13 14.28 L 4.09 14.09 L 4.03 13.93 L 3.94 13.79 L 3.85 13.67 L 3.73 13.56 L 3.59 13.48 L 3.43 13.41 L 3.23 13.37 L 2.9 13.35 A 1.35 1.35 0 0 1 3.1 10.65 L 3.64 10.7 L 4.24 10.84 L 4.81 11.07 L 5.33 11.39 L 5.78 11.78 L 6.16 12.24 L 6.46 12.76 L 6.68 13.31 L 6.81 13.9 L 6.85 14.49 L 6.85 17.99 L 6.86 18.18 L 6.91 18.36 L 6.98 18.52 L 7.07 18.68 L 7.19 18.81 L 7.32 18.93 L 7.48 19.02 L 7.64 19.09 L 7.82 19.14 L 8.04 19.15 L 8.6 19.15 A 1.35 1.35 0 0 1 8.6 21.85 Z" />
    <path {...solid} d="M 15.4 2.15 L 16.04 2.15 L 16.6 2.2 L 17.19 2.34 L 17.75 2.57 L 18.26 2.89 L 18.72 3.28 L 19.11 3.74 L 19.43 4.25 L 19.66 4.81 L 19.8 5.4 L 19.85 5.99 L 19.85 9.49 L 19.87 9.72 L 19.91 9.91 L 19.97 10.07 L 20.06 10.21 L 20.15 10.33 L 20.27 10.44 L 20.41 10.52 L 20.57 10.59 L 20.77 10.63 L 21.1 10.65 A 1.35 1.35 0 0 1 20.9 13.35 L 20.36 13.3 L 19.76 13.16 L 19.19 12.93 L 18.67 12.61 L 18.22 12.22 L 17.84 11.76 L 17.54 11.24 L 17.32 10.69 L 17.19 10.1 L 17.15 9.51 L 17.15 6.01 L 17.14 5.82 L 17.09 5.64 L 17.02 5.48 L 16.93 5.32 L 16.81 5.19 L 16.68 5.07 L 16.52 4.98 L 16.36 4.91 L 16.18 4.86 L 15.96 4.85 L 15.4 4.85 A 1.35 1.35 0 0 1 15.4 2.15 Z" />
    <path {...solid} d="M 15.4 19.15 L 15.96 19.15 L 16.18 19.14 L 16.36 19.09 L 16.52 19.02 L 16.68 18.93 L 16.81 18.81 L 16.93 18.68 L 17.02 18.52 L 17.09 18.36 L 17.14 18.18 L 17.15 17.99 L 17.15 14.49 L 17.19 13.9 L 17.32 13.31 L 17.54 12.76 L 17.84 12.24 L 18.22 11.78 L 18.67 11.39 L 19.19 11.07 L 19.76 10.84 L 20.36 10.7 L 20.9 10.65 A 1.35 1.35 0 0 1 21.1 13.35 L 20.77 13.37 L 20.57 13.41 L 20.41 13.48 L 20.27 13.56 L 20.15 13.67 L 20.06 13.79 L 19.97 13.93 L 19.91 14.09 L 19.87 14.28 L 19.85 14.51 L 19.85 18.01 L 19.8 18.6 L 19.66 19.19 L 19.43 19.75 L 19.11 20.26 L 18.72 20.72 L 18.26 21.11 L 17.75 21.43 L 17.19 21.66 L 16.6 21.8 L 16.04 21.85 L 15.4 21.85 A 1.35 1.35 0 0 1 15.4 19.15 Z" />
  </Icon>
);

export const CalendarFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8 2.5v3M16 2.5v3" />
    <path {...solid} d="M 4.38 3.13 H 19.63 A 2.75 2.75 0 0 1 22.38 5.88 V 7.63 A 1 1 0 0 1 21.38 8.63 H 2.63 A 1 1 0 0 1 1.63 7.63 V 5.88 A 2.75 2.75 0 0 1 4.38 3.13 Z" />
    <path {...solid} d="M 2.63 10.3 H 21.38 A 1 1 0 0 1 22.38 11.3 V 17 A 5.38 5.38 0 0 1 17 22.38 H 7 A 5.38 5.38 0 0 1 1.63 17 V 11.3 A 1 1 0 0 1 2.63 10.3 Z" />
  </Icon>
);

export const CalloutFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 6.5 3.13 H 17.5 A 5.38 5.38 0 0 1 22.88 8.5 V 15.5 A 5.38 5.38 0 0 1 17.5 20.88 H 6.5 A 5.38 5.38 0 0 1 1.13 15.5 V 8.5 A 5.38 5.38 0 0 1 6.5 3.13 Z M 5.55 9.5 a 1.45 1.45 0 1 0 2.9 0 a 1.45 1.45 0 1 0 -2.9 0 z M 11 8.58 L 16.8 8.58 A 0.92 0.92 0 0 1 16.8 10.42 L 11 10.42 A 0.92 0.92 0 0 1 11 8.58 Z M 7 13.58 L 16.8 13.58 A 0.92 0.92 0 0 1 16.8 15.42 L 7 15.42 A 0.92 0.92 0 0 1 7 13.58 Z" />
  </Icon>
);

export const CameraFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.625 9.5 A 4.375 4.375 0 0 1 6 5.125 H 7.5 C 7.82 5.125 8.12 4.98 8.3 4.72 L 9.1 3.62 C 9.64 2.82 10.5 2.325 11.4 2.325 H 12.6 C 13.5 2.325 14.36 2.82 14.9 3.62 L 15.7 4.72 C 15.88 4.98 16.18 5.125 16.5 5.125 H 18 A 4.375 4.375 0 0 1 22.375 9.5 V 17 A 4.375 4.375 0 0 1 18 21.375 H 6 A 4.375 4.375 0 0 1 1.625 17 Z M 8.15 13 a 3.85 3.85 0 1 0 7.7 0 a 3.85 3.85 0 1 0 -7.7 0 z" />
  </Icon>
);

export const CarFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.625 13.2 A 2.8 2.8 0 0 1 3.5 10.5 L 5.6 9.7 L 8.0 6.5 A 3.8 3.8 0 0 1 11.1 5.125 H 14.4 A 3.8 3.8 0 0 1 17.3 6.5 L 20.0 9.8 L 21.1 10.1 A 2.8 2.8 0 0 1 22.875 12.7 V 15.5 A 1.875 1.875 0 0 1 21.0 17.375 H 20.5 A 3.6 3.6 0 0 0 13.5 17.375 H 10.5 A 3.6 3.6 0 0 0 3.5 17.375 A 1.875 1.875 0 0 1 1.625 15.5 Z M 7.7 10.3 Q 6.8 10.3 7.34 9.58 L 8.56 7.92 Q 9.1 7.2 10 7.2 L 10.7 7.2 Q 11.6 7.2 11.6 8.1 L 11.6 9.4 Q 11.6 10.3 10.7 10.3 Z M 13.4 8.1 Q 13.4 7.2 14.3 7.2 L 15 7.2 Q 15.9 7.2 16.45 7.91 L 17.75 9.59 Q 18.3 10.3 17.4 10.3 L 14.3 10.3 Q 13.4 10.3 13.4 9.4 Z" />
    <circle {...dot} cx="7" cy="16.8" r="2.3" />
    <circle {...dot} cx="17" cy="16.8" r="2.3" />
  </Icon>
);

export const CartFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2" d="M2.5 3h1.4c.9 0 1.7.6 1.9 1.5l.55 2.5" />
    <path {...fillShape} d="M5.6 7.0H20.3a1.5 1.5 0 0 1 1.5 1.9l-1.3 5.4a2.5 2.5 0 0 1-2.4 1.9h-7.9a2.5 2.5 0 0 1-2.4-2z" />
    <circle {...dot} cx="9.5" cy="20" r="1.85" />
    <circle {...dot} cx="17.5" cy="20" r="1.85" />
  </Icon>
);

export const ChartFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="2.5" y="13" width="4" height="8" rx="2" />
    <rect {...fillShape} x="10" y="3" width="4" height="18" rx="2" />
    <rect {...fillShape} x="17.5" y="8.5" width="4" height="12.5" rx="2" />
  </Icon>
);

export const CheckCircleFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 8.54 11.56 L 10.69 13.71 L 15.55 8.76 A 1.05 1.05 0 0 1 17.05 10.24 L 11.45 15.94 A 1.05 1.05 0 0 1 9.96 15.94 L 7.06 13.04 A 1.05 1.05 0 0 1 8.54 11.56 Z" />
  </Icon>
);

export const CheckFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.07 11.33 L 9.45 14.7 L 17.88 5.58 A 1.8 1.8 0 0 1 20.52 8.02 L 10.82 18.52 A 1.8 1.8 0 0 1 8.23 18.57 L 3.53 13.87 A 1.8 1.8 0 0 1 6.07 11.33 Z" />
  </Icon>
);

export const ChevronDownFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.17 15.44 Q 12 16.8 10.83 15.44 L 5.77 9.56 Q 4.6 8.2 6.4 8.2 L 17.6 8.2 Q 19.4 8.2 18.23 9.56 Z" />
  </Icon>
);

export const ChevronLeftFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.56 13.17 Q 7.2 12 8.56 10.83 L 14.44 5.77 Q 15.8 4.6 15.8 6.4 L 15.8 17.6 Q 15.8 19.4 14.44 18.23 Z" />
  </Icon>
);

export const ChevronRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 15.44 13.17 Q 16.8 12 15.44 10.83 L 9.56 5.77 Q 8.2 4.6 8.2 6.4 L 8.2 17.6 Q 8.2 19.4 9.56 18.23 Z" />
  </Icon>
);

export const ChevronsUpDownFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 12.93 4.55 Q 12 3.5 11.07 4.55 L 7.53 8.55 Q 6.6 9.6 8 9.6 L 16 9.6 Q 17.4 9.6 16.47 8.55 Z" />
    <path {...solid} d="M 12.93 19.45 Q 12 20.5 11.07 19.45 L 7.53 15.45 Q 6.6 14.4 8 14.4 L 16 14.4 Q 17.4 14.4 16.47 15.45 Z" />
  </Icon>
);

export const ChevronUpFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.17 8.56 Q 12 7.2 10.83 8.56 L 5.77 14.44 Q 4.6 15.8 6.4 15.8 L 17.6 15.8 Q 19.4 15.8 18.23 14.44 Z" />
  </Icon>
);

export const CircleDotFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 5.8 12 a 6.2 6.2 0 1 0 12.4 0 a 6.2 6.2 0 1 0 -12.4 0 z" />
    <circle {...solid} cx="12" cy="12" r="3.3" />
  </Icon>
);

export const ClipboardListFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 10.4 1.8 H 13.6 A 2.1 2.1 0 0 1 15.7 3.9 V 4.3 A 2.1 2.1 0 0 1 13.6 6.4 H 10.4 A 2.1 2.1 0 0 1 8.3 4.3 V 3.9 A 2.1 2.1 0 0 1 10.4 1.8 Z" />
    <path {...solid} fillRule="evenodd" d="M 7.1 3.4 A 0.7 0.7 0 0 1 7.3 4.0 V 4.7 A 3.2 3.2 0 0 0 10.5 7.9 H 13.5 A 3.2 3.2 0 0 0 16.7 4.7 V 4.0 A 0.7 0.7 0 0 1 16.9 3.4 A 4.6 4.6 0 0 1 20.9 8.0 V 17.5 A 4.8 4.8 0 0 1 16.1 22.3 H 7.9 A 4.8 4.8 0 0 1 3.1 17.5 V 8.0 A 4.6 4.6 0 0 1 7.1 3.4 Z M 7.1 12 a 1.3 1.3 0 1 0 2.6 0 a 1.3 1.3 0 1 0 -2.6 0 z M 7.1 16.6 a 1.3 1.3 0 1 0 2.6 0 a 1.3 1.3 0 1 0 -2.6 0 z M 11.6 11.1 L 16.2 11.1 A 0.9 0.9 0 0 1 16.2 12.9 L 11.6 12.9 A 0.9 0.9 0 0 1 11.6 11.1 Z M 11.6 15.7 L 16.2 15.7 A 0.9 0.9 0 0 1 16.2 17.5 L 11.6 17.5 A 0.9 0.9 0 0 1 11.6 15.7 Z" />
  </Icon>
);

export const ClockFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 13 6.6 L 13 11.48 L 16.17 13.68 A 1 1 0 0 1 15.03 15.32 L 11.43 12.82 A 1 1 0 0 1 11 12 L 11 6.6 A 1 1 0 0 1 13 6.6 Z" />
  </Icon>
);

export const CloudFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M17.5 19.5H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z" />
  </Icon>
);

export const CodeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 9.32 7.28 L 4.75 12 L 9.32 16.72 A 1.55 1.55 0 0 1 7.08 18.88 L 1.48 13.08 A 1.55 1.55 0 0 1 1.48 10.92 L 7.08 5.12 A 1.55 1.55 0 0 1 9.32 7.28 Z" />
    <path {...solid} d="M 16.92 5.12 L 22.52 10.92 A 1.55 1.55 0 0 1 22.52 13.08 L 16.92 18.88 A 1.55 1.55 0 0 1 14.68 16.72 L 19.25 12 L 14.68 7.28 A 1.55 1.55 0 0 1 16.92 5.12 Z" />
  </Icon>
);

export const Columns2FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.39 2.63 H 10.15 A 1 1 0 0 1 11.15 3.63 V 20.38 A 1 1 0 0 1 10.15 21.38 H 6.39 A 4.76 4.76 0 0 1 1.63 16.61 V 7.39 A 4.76 4.76 0 0 1 6.39 2.63 Z" />
    <path {...solid} d="M 13.85 2.63 H 17.61 A 4.76 4.76 0 0 1 22.38 7.39 V 16.61 A 4.76 4.76 0 0 1 17.61 21.38 H 13.85 A 1 1 0 0 1 12.85 20.38 V 3.63 A 1 1 0 0 1 13.85 2.63 Z" />
  </Icon>
);

export const CopyFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 12 8.2 H 18.2 A 3.8 3.8 0 0 1 22 12 V 18.2 A 3.8 3.8 0 0 1 18.2 22 H 12 A 3.8 3.8 0 0 1 8.2 18.2 V 12 A 3.8 3.8 0 0 1 12 8.2 Z" />
    <path {...solid} d="M 5.8 2 H 12 A 3.8 3.8 0 0 1 15.8 5.8 V 5.9 A 0.6 0.6 0 0 1 15.2 6.5 H 11.8 A 5.3 5.3 0 0 0 6.5 11.8 V 15.2 A 0.6 0.6 0 0 1 5.9 15.8 H 5.8 A 3.8 3.8 0 0 1 2 12 V 5.8 A 3.8 3.8 0 0 1 5.8 2 Z" />
  </Icon>
);

export const CornerDownRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.4 4.5 L 6.4 9.99 L 6.43 10.41 L 6.53 10.8 L 6.68 11.18 L 6.9 11.53 L 7.16 11.84 L 7.47 12.1 L 7.82 12.32 L 8.2 12.47 L 8.59 12.57 L 9.01 12.6 L 14.2 12.6 A 1.4 1.4 0 0 1 14.2 15.4 L 8.99 15.4 L 8.16 15.33 L 7.33 15.14 L 6.55 14.81 L 5.83 14.37 L 5.18 13.82 L 4.63 13.17 L 4.19 12.45 L 3.86 11.67 L 3.67 10.84 L 3.6 10.01 L 3.6 4.5 A 1.4 1.4 0 0 1 6.4 4.5 Z" />
    <path {...solid} d="M 19.34 13.24 Q 20.4 14 19.34 14.76 L 14.46 18.24 Q 13.4 19 13.4 17.7 L 13.4 10.3 Q 13.4 9 14.46 9.76 Z" />
  </Icon>
);

export const CreditCardFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 3.58 3.63 H 20.43 A 2.45 2.45 0 0 1 22.88 6.08 V 7.63 A 0.9 0.9 0 0 1 21.98 8.53 H 2.03 A 0.9 0.9 0 0 1 1.13 7.63 V 6.08 A 2.45 2.45 0 0 1 3.58 3.63 Z" />
    <path {...solid} fillRule="evenodd" d="M 2.03 10.33 H 21.98 A 0.9 0.9 0 0 1 22.88 11.23 V 15.5 A 4.88 4.88 0 0 1 18 20.38 H 6 A 4.88 4.88 0 0 1 1.13 15.5 V 11.23 A 0.9 0.9 0 0 1 2.03 10.33 Z M 6.5 14.35 L 9.6 14.35 A 0.95 0.95 0 0 1 9.6 16.25 L 6.5 16.25 A 0.95 0.95 0 0 1 6.5 14.35 Z" />
  </Icon>
);

export const DatabaseFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 3.2 5.6 A 8.8 3.3 0 1 0 20.8 5.6 A 8.8 3.3 0 1 0 3.2 5.6 Z" />
    <path {...solid} d="M 3.2 8.9 C 3.2 10.7 7.1 11.9 12 11.9 C 16.9 11.9 20.8 10.7 20.8 8.9 V 12.2 C 20.8 14.0 16.9 15.2 12 15.2 C 7.1 15.2 3.2 14.0 3.2 12.2 Z" />
    <path {...solid} d="M 3.2 15.1 C 3.2 16.9 7.1 18.1 12 18.1 C 16.9 18.1 20.8 16.9 20.8 15.1 V 18.4 C 20.8 20.2 16.9 21.6 12 21.6 C 7.1 21.6 3.2 20.2 3.2 18.4 Z" />
  </Icon>
);

export const DownloadFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.45 3.8 L 13.45 11.6 A 1.45 1.45 0 0 1 10.55 11.6 L 10.55 3.8 A 1.45 1.45 0 0 1 13.45 3.8 Z" />
    <path {...solid} d="M 12.8 14.78 Q 12 15.8 11.2 14.78 L 7.6 10.22 Q 6.8 9.2 8.1 9.2 L 15.9 9.2 Q 17.2 9.2 16.4 10.22 Z" />
    <path {...solid} d="M 4.8 14.5 L 4.8 16.48 L 4.83 16.92 L 4.93 17.33 L 5.09 17.73 L 5.32 18.09 L 5.59 18.41 L 5.91 18.68 L 6.27 18.91 L 6.67 19.07 L 7.08 19.17 L 7.51 19.2 L 16.49 19.2 L 16.92 19.17 L 17.33 19.07 L 17.73 18.91 L 18.09 18.68 L 18.41 18.41 L 18.68 18.09 L 18.91 17.73 L 19.07 17.33 L 19.17 16.92 L 19.2 16.48 L 19.2 14.5 A 1.3 1.3 0 0 1 21.8 14.5 L 21.8 16.52 L 21.73 17.33 L 21.54 18.14 L 21.22 18.91 L 20.79 19.62 L 20.25 20.25 L 19.62 20.79 L 18.91 21.22 L 18.14 21.54 L 17.33 21.73 L 16.51 21.8 L 7.49 21.8 L 6.67 21.73 L 5.86 21.54 L 5.09 21.22 L 4.38 20.79 L 3.75 20.25 L 3.21 19.62 L 2.78 18.91 L 2.46 18.14 L 2.27 17.33 L 2.2 16.52 L 2.2 14.5 A 1.3 1.3 0 0 1 4.8 14.5 Z" />
  </Icon>
);

export const EditFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 15.36 5.96 Q 14.1 4.7 15.36 3.44 L 15.64 3.16 Q 16.9 1.9 18.16 3.16 L 20.84 5.84 Q 22.1 7.1 20.84 8.36 L 20.56 8.64 Q 19.3 9.9 18.04 8.64 Z" />
    <path {...solid} d="M 13.0 5.8 L 18.2 11.0 L 9.0 20.2 C 8.4 20.8 7.6 21.2 6.8 21.4 L 3.4 22.3 C 2.4 22.6 1.4 21.6 1.7 20.6 L 2.6 17.2 C 2.8 16.4 3.2 15.6 3.8 15.0 Z" />
  </Icon>
);

export const ExternalLinkFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.5 4.0 H 10.6 A 1.1 1.1 0 0 1 11.7 5.1 V 7.8 A 4.5 4.5 0 0 0 16.2 12.3 H 18.9 A 1.1 1.1 0 0 1 20.0 13.4 V 16.8 A 4.4 4.4 0 0 1 15.6 21.2 H 6.8 A 4.4 4.4 0 0 1 2.4 16.8 V 8.4 A 4.4 4.4 0 0 1 6.8 4.0 Z" />
    <path {...solid} d="M 9.85 12.25 L 15.25 6.85 A 1.35 1.35 0 0 1 17.15 8.75 L 11.75 14.15 A 1.35 1.35 0 0 1 9.85 12.25 Z" />
    <path {...solid} d="M 19.72 3.21 Q 21 3 20.79 4.28 L 19.79 10.48 Q 19.59 11.77 18.67 10.85 L 13.15 5.33 Q 12.23 4.41 13.52 4.21 Z" />
  </Icon>
);

export const EyeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.85 13.5 A 3.28 3.28 0 0 1 1.85 10.5 C 4.02 6.26 7.72 4.12 12 4.12 C 16.28 4.12 19.98 6.26 22.15 10.5 A 3.28 3.28 0 0 1 22.15 13.5 C 19.98 17.74 16.28 19.88 12 19.88 C 7.72 19.88 4.02 17.74 1.85 13.5 Z M 7.85 12 a 4.15 4.15 0 1 0 8.3 0 a 4.15 4.15 0 1 0 -8.3 0 z" />
    <circle {...dot} cx="12" cy="12" r="2.0" />
  </Icon>
);

export const EyeOffFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 7.8 4.8 C 9.2 4.3 10.6 4.12 12 4.12 C 16.28 4.12 19.98 6.26 22.15 10.5 A 3.28 3.28 0 0 1 22.15 13.5 C 21.4 15.0 20.4 16.2 19.3 17.2 A 0.7 0.7 0 0 1 18.3 17.2 L 15.9 14.8 A 4.15 4.15 0 0 0 10.2 9.1 L 7.6 6.5 A 0.75 0.75 0 0 1 7.8 4.8 Z" />
    <path {...solid} d="M 4.7 6.8 A 0.7 0.7 0 0 1 5.7 6.8 L 8.1 9.2 A 4.15 4.15 0 0 0 13.8 14.9 L 16.4 17.5 A 0.75 0.75 0 0 1 16.2 19.2 C 14.8 19.7 13.4 19.88 12 19.88 C 7.72 19.88 4.02 17.74 1.85 13.5 A 3.28 3.28 0 0 1 1.85 10.5 C 2.6 9.0 3.6 7.8 4.7 6.8 Z" />
    <path {...solid} d="M 4.24 2.76 L 21.24 19.76 A 1.05 1.05 0 0 1 19.76 21.24 L 2.76 4.24 A 1.05 1.05 0 0 1 4.24 2.76 Z" />
  </Icon>
);

export const FileFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.5 1.625 H 12.2 A 0.7 0.7 0 0 1 12.9 2.325 V 6.5 A 2.9 2.9 0 0 0 15.8 9.4 H 19.675 A 0.7 0.7 0 0 1 20.375 10.1 V 17.5 A 4.875 4.875 0 0 1 15.5 22.375 H 8.5 A 4.875 4.875 0 0 1 3.625 17.5 V 6.5 A 4.875 4.875 0 0 1 8.5 1.625 Z" />
    <path {...solid} d="M 14.5 2.0 A 0.7 0.7 0 0 1 15.6 1.75 L 20.2 6.35 A 0.7 0.7 0 0 1 19.7 7.5 H 15.8 A 1.3 1.3 0 0 1 14.5 6.2 Z" />
  </Icon>
);

export const FilterFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.8 4.9 H 19.2 A 1.6 1.6 0 0 1 20.8 6.5 V 6.5 A 1.6 1.6 0 0 1 19.2 8.1 H 4.8 A 1.6 1.6 0 0 1 3.2 6.5 V 6.5 A 1.6 1.6 0 0 1 4.8 4.9 Z" />
    <path {...solid} d="M 7.8 10.4 H 16.2 A 1.6 1.6 0 0 1 17.8 12 V 12 A 1.6 1.6 0 0 1 16.2 13.6 H 7.8 A 1.6 1.6 0 0 1 6.2 12 V 12 A 1.6 1.6 0 0 1 7.8 10.4 Z" />
    <path {...solid} d="M 10.8 15.9 H 13.2 A 1.6 1.6 0 0 1 14.8 17.5 V 17.5 A 1.6 1.6 0 0 1 13.2 19.1 H 10.8 A 1.6 1.6 0 0 1 9.2 17.5 V 17.5 A 1.6 1.6 0 0 1 10.8 15.9 Z" />
  </Icon>
);

export const FlagFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2" d="M4.5 21.5V4.6" />
    <path {...fillShape} d="M4.5 4.6c1-.9 2.3-1.4 4-1.4 3.2 0 4.8 2 7.6 2 1.4 0 2.5-.3 3.4-.9.5-.3 1 0 1 .6v9.4c0 .4-.2.7-.5.9-1 .6-2.3.9-3.9.9-2.8 0-4.4-2-7.6-2-1.7 0-3 .4-4 1.2z" />
  </Icon>
);

export const FolderOpenFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 1.8 11.4 V 7.5 A 4.3 4.3 0 0 1 6.1 3.2 H 8.6 A 2.6 2.6 0 0 1 10.8 4.4 L 11.7 5.7 A 1.4 1.4 0 0 0 12.9 6.3 H 17.0 A 3.6 3.6 0 0 1 20.5 8.8 A 0.7 0.7 0 0 1 19.8 9.6 H 7.2 A 4.2 4.2 0 0 0 3.3 12.0 L 2.9 13.0 A 0.7 0.7 0 0 1 1.8 11.4 Z" />
    <path {...solid} d="M 1.9 17.4 L 4.3 11.8 A 3.2 3.2 0 0 1 7.3 9.8 H 20.2 A 2.1 2.1 0 0 1 22.2 12.6 L 20.4 18.3 A 4.1 4.1 0 0 1 16.5 21.2 H 5.6 A 3.9 3.9 0 0 1 1.9 17.4 Z" />
  </Icon>
);

export const GitBranchFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2.2" d="M6 3v18M18 9v.5a6.5 6.5 0 01-6.5 6.5H6" />
    <circle {...fillShape} cx="18" cy="6" r="3.1" />
  </Icon>
);

export const GitPullRequestFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2" d="M6 8v8M18 16V9.5a3 3 0 00-3-3h-1.2" />
    <path {...solid} d="M 11.29 7 Q 10.6 6.5 11.29 6 L 14.31 3.8 Q 15 3.3 15 4.15 L 15 8.85 Q 15 9.7 14.31 9.2 Z" />
    <circle {...fillShape} cx="6" cy="5.5" r="2.6" />
    <circle {...fillShape} cx="6" cy="18.5" r="2.6" />
    <circle {...fillShape} cx="18" cy="18.5" r="2.6" />
  </Icon>
);

export const GlobeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.23 1.8 L 6.76 2.47 L 5.69 3.14 L 4.85 3.81 L 4.14 4.48 L 3.55 5.15 L 3.05 5.82 L 2.62 6.49 L 2.26 7.16 L 1.96 7.83 L 1.7 8.5 L 1.5 9.17 L 1.34 9.84 L 1.23 10.51 L 1.16 11.18 L 6.99 11.18 L 7.02 10.51 L 7.06 9.84 L 7.12 9.17 L 7.2 8.5 L 7.3 7.83 L 7.42 7.16 L 7.56 6.49 L 7.72 5.82 L 7.92 5.15 L 8.15 4.48 L 8.42 3.81 L 8.74 3.14 L 9.16 2.47 L 9.72 1.8 Z" />
    <path {...solid} d="M 15.77 1.8 L 17.24 2.47 L 18.31 3.14 L 19.15 3.81 L 19.86 4.48 L 20.45 5.15 L 20.95 5.82 L 21.38 6.49 L 21.74 7.16 L 22.04 7.83 L 22.3 8.5 L 22.5 9.17 L 22.66 9.84 L 22.77 10.51 L 22.84 11.18 L 17.01 11.18 L 16.98 10.51 L 16.94 9.84 L 16.88 9.17 L 16.8 8.5 L 16.7 7.83 L 16.58 7.16 L 16.44 6.49 L 16.28 5.82 L 16.08 5.15 L 15.85 4.48 L 15.58 3.81 L 15.26 3.14 L 14.84 2.47 L 14.28 1.8 Z" />
    <path {...solid} d="M 12 1.13 L 12.59 1.75 L 13.14 2.38 L 13.54 3.01 L 13.87 3.64 L 14.13 4.27 L 14.36 4.9 L 14.55 5.52 L 14.72 6.15 L 14.86 6.78 L 14.99 7.41 L 15.09 8.04 L 15.18 8.67 L 15.25 9.29 L 15.3 9.92 L 15.34 10.55 L 15.37 11.18 L 8.63 11.18 L 8.66 10.55 L 8.7 9.92 L 8.75 9.29 L 8.82 8.67 L 8.91 8.04 L 9.01 7.41 L 9.14 6.78 L 9.28 6.15 L 9.45 5.52 L 9.64 4.9 L 9.87 4.27 L 10.13 3.64 L 10.46 3.01 L 10.86 2.38 L 11.41 1.75 L 12 1.13 Z" />
    <path {...solid} d="M 8.23 22.2 L 6.76 21.53 L 5.69 20.86 L 4.85 20.19 L 4.14 19.52 L 3.55 18.85 L 3.05 18.18 L 2.62 17.51 L 2.26 16.84 L 1.96 16.17 L 1.7 15.5 L 1.5 14.83 L 1.34 14.16 L 1.23 13.49 L 1.16 12.82 L 6.99 12.82 L 7.02 13.49 L 7.06 14.16 L 7.12 14.83 L 7.2 15.5 L 7.3 16.17 L 7.42 16.84 L 7.56 17.51 L 7.72 18.18 L 7.92 18.85 L 8.15 19.52 L 8.42 20.19 L 8.74 20.86 L 9.16 21.53 L 9.72 22.2 Z" />
    <path {...solid} d="M 15.77 22.2 L 17.24 21.53 L 18.31 20.86 L 19.15 20.19 L 19.86 19.52 L 20.45 18.85 L 20.95 18.18 L 21.38 17.51 L 21.74 16.84 L 22.04 16.17 L 22.3 15.5 L 22.5 14.83 L 22.66 14.16 L 22.77 13.49 L 22.84 12.82 L 17.01 12.82 L 16.98 13.49 L 16.94 14.16 L 16.88 14.83 L 16.8 15.5 L 16.7 16.17 L 16.58 16.84 L 16.44 17.51 L 16.28 18.18 L 16.08 18.85 L 15.85 19.52 L 15.58 20.19 L 15.26 20.86 L 14.84 21.53 L 14.28 22.2 Z" />
    <path {...solid} d="M 12 22.87 L 12.59 22.25 L 13.14 21.62 L 13.54 20.99 L 13.87 20.36 L 14.13 19.73 L 14.36 19.1 L 14.55 18.48 L 14.72 17.85 L 14.86 17.22 L 14.99 16.59 L 15.09 15.96 L 15.18 15.33 L 15.25 14.71 L 15.3 14.08 L 15.34 13.45 L 15.37 12.82 L 8.63 12.82 L 8.66 13.45 L 8.7 14.08 L 8.75 14.71 L 8.82 15.33 L 8.91 15.96 L 9.01 16.59 L 9.14 17.22 L 9.28 17.85 L 9.45 18.48 L 9.64 19.1 L 9.87 19.73 L 10.13 20.36 L 10.46 20.99 L 10.86 21.62 L 11.41 22.25 L 12 22.87 Z" />
  </Icon>
);

export const GridFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="3" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect {...fillShape} x="13.5" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect {...fillShape} x="3" y="13.5" width="7.5" height="7.5" rx="2.5" />
    <rect {...fillShape} x="13.5" y="13.5" width="7.5" height="7.5" rx="2.5" />
  </Icon>
);

export const GripVerticalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="9" cy="5.5" r="2.1" />
    <circle {...dot} cx="15" cy="5.5" r="2.1" />
    <circle {...dot} cx="9" cy="12" r="2.1" />
    <circle {...dot} cx="15" cy="12" r="2.1" />
    <circle {...dot} cx="9" cy="18.5" r="2.1" />
    <circle {...dot} cx="15" cy="18.5" r="2.1" />
  </Icon>
);

export const Heading1FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.85 5.5 L 4.85 18.5 A 1.35 1.35 0 0 1 2.15 18.5 L 2.15 5.5 A 1.35 1.35 0 0 1 4.85 5.5 Z" />
    <path {...solid} d="M 12.65 5.5 L 12.65 18.5 A 1.35 1.35 0 0 1 9.95 18.5 L 9.95 5.5 A 1.35 1.35 0 0 1 12.65 5.5 Z" />
    <path {...solid} d="M 3.5 10.7 L 11.3 10.7 A 1.3 1.3 0 0 1 11.3 13.3 L 3.5 13.3 A 1.3 1.3 0 0 1 3.5 10.7 Z" />
    <path {...solid} d="M 15.42 8.7 L 18.22 6.7 A 1.35 1.35 0 0 1 20.35 7.8 L 20.35 18.5 A 1.35 1.35 0 0 1 17.65 18.5 L 17.65 10.42 L 16.98 10.9 A 1.35 1.35 0 0 1 15.42 8.7 Z" />
  </Icon>
);

export const Heading2FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.85 5.5 L 4.85 18.5 A 1.35 1.35 0 0 1 2.15 18.5 L 2.15 5.5 A 1.35 1.35 0 0 1 4.85 5.5 Z" />
    <path {...solid} d="M 12.35 5.5 L 12.35 18.5 A 1.35 1.35 0 0 1 9.65 18.5 L 9.65 5.5 A 1.35 1.35 0 0 1 12.35 5.5 Z" />
    <path {...solid} d="M 3.5 10.7 L 11 10.7 A 1.3 1.3 0 0 1 11 13.3 L 3.5 13.3 A 1.3 1.3 0 0 1 3.5 10.7 Z" />
    <path {...solid} d="M 14.33 9.46 L 14.62 8.75 L 15.16 8 L 15.86 7.4 L 16.68 6.98 L 17.58 6.77 L 18.5 6.78 L 19.4 7.01 L 20.21 7.45 L 20.89 8.06 L 21.41 8.82 L 21.74 9.68 L 21.85 10.63 L 21.7 11.64 L 21.31 12.55 L 20.78 13.34 L 20.17 14.03 L 19.54 14.66 L 18.9 15.27 L 18.29 15.85 L 17.75 16.42 L 17.32 16.96 L 17 17.49 L 16.81 17.99 L 16.74 18.66 A 1.3 1.3 0 0 1 14.16 18.34 L 14.29 17.38 L 14.65 16.37 L 15.18 15.49 L 15.79 14.71 L 16.45 14.02 L 17.1 13.38 L 17.73 12.8 L 18.28 12.25 L 18.73 11.74 L 19.03 11.29 L 19.2 10.92 L 19.25 10.57 L 19.21 10.3 L 19.11 10.02 L 18.94 9.78 L 18.72 9.58 L 18.45 9.43 L 18.16 9.36 L 17.86 9.36 L 17.57 9.43 L 17.31 9.56 L 17.08 9.76 L 16.9 10 L 16.74 10.42 A 1.3 1.3 0 0 1 14.33 9.46 Z" />
    <path {...solid} d="M 15.45 17.2 L 20.6 17.2 A 1.3 1.3 0 0 1 20.6 19.8 L 15.45 19.8 A 1.3 1.3 0 0 1 15.45 17.2 Z" />
  </Icon>
);

export const Heading3FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.85 5.5 L 4.85 18.5 A 1.35 1.35 0 0 1 2.15 18.5 L 2.15 5.5 A 1.35 1.35 0 0 1 4.85 5.5 Z" />
    <path {...solid} d="M 12.35 5.5 L 12.35 18.5 A 1.35 1.35 0 0 1 9.65 18.5 L 9.65 5.5 A 1.35 1.35 0 0 1 12.35 5.5 Z" />
    <path {...solid} d="M 3.5 10.7 L 11 10.7 A 1.3 1.3 0 0 1 11 13.3 L 3.5 13.3 A 1.3 1.3 0 0 1 3.5 10.7 Z" />
    <path {...line} strokeWidth="2.7" d="M15.4 8.5h4.6l-2.6 3.5a3 3 0 11-2.2 5.6" />
  </Icon>
);

export const HeadphonesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M3.5 16V12a8.5 8.5 0 0 1 17 0v4" />
    <rect {...fillShape} x="3.5" y="13.5" width="5" height="7.5" rx="2.5" />
    <rect {...fillShape} x="15.5" y="13.5" width="5" height="7.5" rx="2.5" />
  </Icon>
);

export const HeartFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M12 20.5c-.4 0-.8-.1-1.1-.4C6.3 16.7 2.5 13.5 2.5 9a4.9 4.9 0 0 1 9.5-1.7A4.9 4.9 0 0 1 21.5 9c0 4.5-3.8 7.7-8.4 11.1-.3.3-.7.4-1.1.4z" />
  </Icon>
);

export const HelpCircleFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 8.26 9.02 L 8.51 8.22 L 9.01 7.41 L 9.69 6.75 L 10.51 6.27 L 11.43 6.01 L 12.38 5.99 L 13.31 6.2 L 14.16 6.64 L 14.87 7.27 L 15.41 8.05 L 15.73 8.95 L 15.83 9.9 L 15.69 10.84 L 15.36 11.64 L 15.24 11.77 L 15.03 12.13 L 14.65 12.53 L 14.26 12.84 L 13.9 13.09 L 13.58 13.3 L 13.33 13.49 L 13.16 13.65 L 13.06 13.78 L 13 13.9 L 12.97 14.22 A 0.98 0.98 0 0 1 11.03 13.98 L 11.1 13.42 L 11.35 12.82 L 11.69 12.34 L 12.08 11.98 L 12.45 11.7 L 12.8 11.47 L 13.09 11.27 L 13.32 11.09 L 13.47 10.93 L 13.66 10.63 L 13.58 10.81 L 13.8 10.31 L 13.87 9.85 L 13.82 9.38 L 13.66 8.95 L 13.4 8.56 L 13.05 8.25 L 12.64 8.04 L 12.19 7.94 L 11.72 7.95 L 11.27 8.08 L 10.87 8.31 L 10.54 8.63 L 10.3 9.03 L 10.13 9.59 A 0.98 0.98 0 0 1 8.26 9.02 Z M 10.7 17.4 a 1.3 1.3 0 1 0 2.6 0 a 1.3 1.3 0 1 0 -2.6 0 z" />
  </Icon>
);

export const HighlighterFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 14.59 4.11 Q 16 2.7 17.41 4.11 L 19.89 6.59 Q 21.3 8 19.89 9.41 L 14.61 14.69 Q 13.2 16.1 11.79 14.69 L 9.31 12.21 Q 7.9 10.8 9.31 9.39 Z" />
    <path {...solid} d="M 7.0 11.7 L 12.3 17.0 L 11.2 18.1 C 10.5 18.8 9.4 18.9 8.6 18.4 L 7.6 19.4 H 3.3 L 5.9 16.8 L 5.4 15.6 C 5.1 14.8 5.3 13.8 5.9 13.2 Z" />
    <rect {...solid} x="13.0" y="19.1" width="8.2" height="2.8" rx="1.4" />
  </Icon>
);

export const HistoryFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.68 4.68 A 10.35 10.35 0 1 1 2.05 9.15 A 1.15 1.15 0 0 1 4.26 9.78 A 8.05 8.05 0 1 0 6.31 6.31 A 1.15 1.15 0 0 1 4.68 4.68 Z" />
    <path {...solid} d="M 3.49 8.47 Q 2.7 9 2.45 8.08 L 1.29 3.75 Q 1.05 2.84 1.94 3.17 L 7.09 5.09 Q 7.98 5.42 7.2 5.95 Z" />
    <path {...solid} d="M 13.15 7 L 13.15 11.33 L 16.07 13 A 1.15 1.15 0 0 1 14.93 15 L 11.43 13 A 1.15 1.15 0 0 1 10.85 12 L 10.85 7 A 1.15 1.15 0 0 1 13.15 7 Z" />
  </Icon>
);

export const ImageFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 7 2.63 H 17 A 5.38 5.38 0 0 1 22.38 8 V 16 A 5.38 5.38 0 0 1 17 21.38 H 7 A 5.38 5.38 0 0 1 1.63 16 V 8 A 5.38 5.38 0 0 1 7 2.63 Z M 6.5 8.8 a 1.9 1.9 0 1 0 3.8 0 a 1.9 1.9 0 1 0 -3.8 0 z M 5.83 19.93 L 14.23 11.52 L 14.45 11.43 L 14.75 11.18 L 15.29 10.89 L 15.89 10.71 L 16.5 10.65 L 17.11 10.71 L 17.71 10.89 L 18.25 11.18 L 18.74 11.59 L 22.29 15.35 A 0.95 0.95 0 0 1 20.91 16.65 L 17.37 12.9 L 17.19 12.76 L 16.98 12.65 L 16.74 12.57 L 16.5 12.55 L 16.26 12.57 L 16.02 12.65 L 15.81 12.76 L 15.44 13.06 L 15.57 12.88 L 7.17 21.27 A 0.95 0.95 0 0 1 5.83 19.93 Z" />
  </Icon>
);

export const InfoFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 13.02 11.5 L 13.02 16.6 A 1.02 1.02 0 0 1 10.98 16.6 L 10.98 11.5 A 1.02 1.02 0 0 1 13.02 11.5 Z M 10.65 7.7 a 1.35 1.35 0 1 0 2.7 0 a 1.35 1.35 0 1 0 -2.7 0 z" />
  </Icon>
);

export const ItalicFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 9.5 3.05 L 18.5 3.05 A 1.45 1.45 0 0 1 18.5 5.95 L 9.5 5.95 A 1.45 1.45 0 0 1 9.5 3.05 Z" />
    <path {...solid} d="M 5.5 18.05 L 14.5 18.05 A 1.45 1.45 0 0 1 14.5 20.95 L 5.5 20.95 A 1.45 1.45 0 0 1 5.5 18.05 Z" />
    <path {...solid} d="M 15.92 4.97 L 10.92 19.97 A 1.5 1.5 0 0 1 8.08 19.03 L 13.08 4.03 A 1.5 1.5 0 0 1 15.92 4.97 Z" />
  </Icon>
);

export const KeyFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.63 16.5 a 5.88 5.88 0 1 0 11.75 0 a 5.88 5.88 0 1 0 -11.75 0 z M 4.95 17.2 a 1.85 1.85 0 1 0 3.7 0 a 1.85 1.85 0 1 0 -3.7 0 z" />
    <path {...line} strokeWidth="2.3" d="M11 13L20.5 3.5M15.5 8.5l3 3M18.5 5.5l2.5 2.5" />
  </Icon>
);

export const LanguagesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2.1" d="M2.5 5.2h9M7.0 2.8v2.4M9.8 5.2c-.5 3.3-2.5 6.0-5.8 7.8M5.0 7.9c1.0 2.0 2.7 3.5 4.8 4.4" />
    <path {...solid} fillRule="evenodd" d="M 13.8 10.2 H 18.8 A 3.2 3.2 0 0 1 22 13.4 V 18.4 A 3.2 3.2 0 0 1 18.8 21.6 H 13.8 A 3.2 3.2 0 0 1 10.6 18.4 V 13.4 A 3.2 3.2 0 0 1 13.8 10.2 Z M 13.2 18.8 L 15.5 13.1 A 0.8 0.8 0 0 1 17.1 13.1 L 19.4 18.8 A 0.75 0.75 0 1 1 18.0 19.4 L 17.3 17.8 H 15.3 L 14.6 19.4 A 0.75 0.75 0 1 1 13.2 18.8 Z M 16.3 15.0 L 15.7 16.5 H 16.9 Z" />
  </Icon>
);

export const LibraryFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="2.25" y="3" width="4.25" height="18" rx="1.75" />
    <path {...solid} fillRule="evenodd" d="M 10.4 4.65 H 11.4 A 2.5 2.5 0 0 1 13.9 7.15 V 19.35 A 2.5 2.5 0 0 1 11.4 21.85 H 10.4 A 2.5 2.5 0 0 1 7.9 19.35 V 7.15 A 2.5 2.5 0 0 1 10.4 4.65 Z M 7.6 9.1 L 14.2 9.1 A 0.9 0.9 0 0 1 14.2 10.9 L 7.6 10.9 A 0.9 0.9 0 0 1 7.6 9.1 Z" />
    <path {...fillShape} d="M16.27 4.07L17.05 3.90A1.6 1.6 0 0 1 18.95 5.13L21.81 18.63A1.6 1.6 0 0 1 20.58 20.53L19.80 20.70A1.6 1.6 0 0 1 17.90 19.46L15.03 5.97A1.6 1.6 0 0 1 16.27 4.07z" />
  </Icon>
);

export const LightbulbFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M9 16.5c-.3-1.2-1-2.1-1.9-2.9a7 7 0 1 1 9.8 0c-.9.8-1.6 1.7-1.9 2.9z" />
    <path {...line} strokeWidth="2" d="M9 19.1h6M10.2 21.7h3.6" />
  </Icon>
);

export const LinkFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 13.3 3.9 A 5.3 5.3 0 0 1 20.8 11.4 L 17.6 14.6 A 1.3 1.3 0 0 1 15.8 12.8 L 19.0 9.6 A 2.7 2.7 0 0 0 15.2 5.8 L 12.0 9.0 A 1.3 1.3 0 0 1 10.2 7.2 Z" />
    <path {...solid} d="M 10.7 20.1 A 5.3 5.3 0 0 1 3.2 12.6 L 6.4 9.4 A 1.3 1.3 0 0 1 8.2 11.2 L 5.0 14.4 A 2.7 2.7 0 0 0 8.8 18.2 L 12.0 15.0 A 1.3 1.3 0 0 1 13.8 16.8 Z" />
    <path {...solid} d="M 7.97 13.97 L 13.97 7.97 A 1.45 1.45 0 0 1 16.03 10.03 L 10.03 16.03 A 1.45 1.45 0 0 1 7.97 13.97 Z" />
  </Icon>
);

export const ListCollapseFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 7.19 8.08 Q 8 7.5 7.19 6.92 L 4.21 4.78 Q 3.4 4.2 3.4 5.2 L 3.4 9.8 Q 3.4 10.8 4.21 10.22 Z" />
    <rect {...solid} x="10.6" y="6.0" width="10.6" height="3.0" rx="1.5" />
    <circle {...dot} cx="5.5" cy="16.5" r="1.9" />
    <rect {...solid} x="10.6" y="15.0" width="10.6" height="3.0" rx="1.5" />
  </Icon>
);

export const ListFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="4.5" cy="6" r="1.9" />
    <rect {...solid} x="8.6" y="4.55" width="12.2" height="2.9" rx="1.45" />
    <circle {...dot} cx="4.5" cy="12" r="1.9" />
    <rect {...solid} x="8.6" y="10.55" width="12.2" height="2.9" rx="1.45" />
    <circle {...dot} cx="4.5" cy="18" r="1.9" />
    <rect {...solid} x="8.6" y="16.55" width="12.2" height="2.9" rx="1.45" />
  </Icon>
);

export const ListOrderedFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 3.07 3.9 L 4.77 2.7 A 1.1 1.1 0 0 1 6.5 3.6 L 6.5 9.4 A 1.1 1.1 0 0 1 4.3 9.4 L 4.3 5.72 L 4.33 5.7 A 1.1 1.1 0 0 1 3.07 3.9 Z" />
    <path {...solid} d="M 2.55 15.23 L 2.81 14.64 L 3.33 14.02 L 3.99 13.57 L 4.76 13.33 L 5.57 13.32 L 6.34 13.54 L 7.02 13.97 L 7.55 14.58 L 7.88 15.3 L 8 16.13 L 7.84 16.97 L 7.43 17.67 L 6.93 18.2 L 6.4 18.63 L 5.89 19 L 5.42 19.33 L 5.05 19.62 L 4.82 19.86 L 4.72 20.01 L 4.68 20.31 A 1.1 1.1 0 0 1 2.52 19.89 L 2.66 19.23 L 3.07 18.53 L 3.57 18 L 4.1 17.57 L 4.61 17.2 L 5.08 16.87 L 5.45 16.58 L 5.68 16.34 L 5.78 16.19 L 5.8 16.07 L 5.78 15.93 L 5.7 15.77 L 5.59 15.64 L 5.44 15.55 L 5.28 15.51 L 5.11 15.51 L 4.94 15.56 L 4.8 15.65 L 4.69 15.79 L 4.57 16.09 A 1.1 1.1 0 0 1 2.55 15.23 Z" />
    <path {...solid} d="M 3.6 19 L 7.1 19 A 1.1 1.1 0 0 1 7.1 21.2 L 3.6 21.2 A 1.1 1.1 0 0 1 3.6 19 Z" />
    <rect {...solid} x="10.2" y="5.1" width="10.8" height="2.8" rx="1.4" />
    <rect {...solid} x="10.2" y="10.6" width="10.8" height="2.8" rx="1.4" />
    <rect {...solid} x="10.2" y="16.1" width="10.8" height="2.8" rx="1.4" />
  </Icon>
);

export const ListTodoFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="3" y="3.5" width="6.5" height="6.5" rx="2" />
    <path {...solid} d="M 4.18 15.92 L 5.44 17.17 L 8.26 13.97 A 1.25 1.25 0 0 1 10.14 15.63 L 6.44 19.83 A 1.25 1.25 0 0 1 4.62 19.88 L 2.42 17.68 A 1.25 1.25 0 0 1 4.18 15.92 Z" />
    <rect {...solid} x="12.5" y="5.25" width="8.9" height="3.0" rx="1.5" />
    <rect {...solid} x="12.5" y="15.5" width="8.9" height="3.0" rx="1.5" />
  </Icon>
);

export const LoaderFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 22.6 12 A 10.6 10.6 0 1 1 12 1.4 A 1.7 1.7 0 0 1 12 4.8 A 7.2 7.2 0 1 0 19.2 12 A 1.7 1.7 0 0 1 22.6 12 Z" />
  </Icon>
);

export const LockFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2" d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" />
    <path {...solid} fillRule="evenodd" d="M 7.5 9.13 H 16.5 A 4.88 4.88 0 0 1 21.38 14 V 17.5 A 4.88 4.88 0 0 1 16.5 22.38 H 7.5 A 4.88 4.88 0 0 1 2.63 17.5 V 14 A 4.88 4.88 0 0 1 7.5 9.13 Z M 12 13.1 A 1.55 1.55 0 0 1 13.0 15.8 L 12.9 17.6 A 0.9 0.9 0 0 1 11.1 17.6 L 11.0 15.8 A 1.55 1.55 0 0 1 12 13.1 Z" />
  </Icon>
);

export const LogOutFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 6.2 2.4 H 9.6 A 1.4 1.4 0 0 1 11 3.8 V 20.2 A 1.4 1.4 0 0 1 9.6 21.6 H 6.2 A 3.8 3.8 0 0 1 2.4 17.8 V 6.2 A 3.8 3.8 0 0 1 6.2 2.4 Z" />
    <path {...solid} d="M 7.5 10.55 L 15.2 10.55 A 1.45 1.45 0 0 1 15.2 13.45 L 7.5 13.45 A 1.45 1.45 0 0 1 7.5 10.55 Z" />
    <path {...solid} d="M 20.08 11.17 Q 21.2 12 20.08 12.83 L 15.32 16.37 Q 14.2 17.2 14.2 15.8 L 14.2 8.2 Q 14.2 6.8 15.32 7.63 Z" />
  </Icon>
);

export const MailFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 6.5 3.13 H 17.5 A 5.38 5.38 0 0 1 22.88 8.5 V 15.5 A 5.38 5.38 0 0 1 17.5 20.88 H 6.5 A 5.38 5.38 0 0 1 1.13 15.5 V 8.5 A 5.38 5.38 0 0 1 6.5 3.13 Z M 6.05 7.42 L 10.85 10.82 L 11.05 10.95 L 11.27 11.05 L 11.51 11.12 L 11.75 11.16 L 12 11.18 L 12.25 11.16 L 12.49 11.12 L 12.73 11.05 L 12.95 10.95 L 13.15 10.82 L 17.95 7.42 A 0.95 0.95 0 0 1 19.05 8.98 L 14.25 12.38 L 13.83 12.63 L 13.39 12.83 L 12.94 12.96 L 12.47 13.05 L 12 13.08 L 11.53 13.05 L 11.06 12.96 L 10.61 12.83 L 10.17 12.63 L 9.75 12.38 L 4.95 8.98 A 0.95 0.95 0 0 1 6.05 7.42 Z" />
  </Icon>
);

export const MaximizeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 2.6 4 Q 2.6 2.6 4 2.6 L 8.2 2.6 Q 9.6 2.6 8.61 3.59 L 3.59 8.61 Q 2.6 9.6 2.6 8.2 Z" />
    <path {...solid} d="M 20 2.6 Q 21.4 2.6 21.4 4 L 21.4 8.2 Q 21.4 9.6 20.41 8.61 L 15.39 3.59 Q 14.4 2.6 15.8 2.6 Z" />
    <path {...solid} d="M 21.4 20 Q 21.4 21.4 20 21.4 L 15.8 21.4 Q 14.4 21.4 15.39 20.41 L 20.41 15.39 Q 21.4 14.4 21.4 15.8 Z" />
    <path {...solid} d="M 4 21.4 Q 2.6 21.4 2.6 20 L 2.6 15.8 Q 2.6 14.4 3.59 15.39 L 8.61 20.41 Q 9.6 21.4 8.2 21.4 Z" />
  </Icon>
);

export const MenuFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="3.1" y="4.4" width="17.8" height="3.2" rx="1.6" />
    <rect {...solid} x="3.1" y="10.4" width="17.8" height="3.2" rx="1.6" />
    <rect {...solid} x="3.1" y="16.4" width="17.8" height="3.2" rx="1.6" />
  </Icon>
);

export const MessageSquareFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M7 3.5h10a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5H8.3l-4.1 3.2c-.7.5-1.7 0-1.7-.8V8A4.5 4.5 0 0 1 7 3.5z" />
  </Icon>
);

export const MicFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="8.5" y="2.5" width="7" height="12" rx="3.5" />
    <path {...line} strokeWidth="2" d="M5 11a7 7 0 0 0 14 0M12 18v3.5" />
  </Icon>
);

export const MinusFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="3.2" y="10.1" width="17.6" height="3.8" rx="1.9" />
  </Icon>
);

export const MonitorFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="2" y="3" width="20" height="14" rx="4" />
    <path {...line} d="M12 17v4M8 21h8" />
  </Icon>
);

export const MoonFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M11.4 2.6a7.2 7.2 0 0 0 10 10A9.5 9.5 0 1 1 11.4 2.6z" />
  </Icon>
);

export const MoreHorizontalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="5" cy="12" r="2.25" />
    <circle {...dot} cx="12" cy="12" r="2.25" />
    <circle {...dot} cx="19" cy="12" r="2.25" />
  </Icon>
);

export const MoreVerticalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...dot} cx="12" cy="5" r="2.25" />
    <circle {...dot} cx="12" cy="12" r="2.25" />
    <circle {...dot} cx="12" cy="19" r="2.25" />
  </Icon>
);

export const MoveVerticalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 11.25 3.74 Q 12 2.8 12.75 3.74 L 15.85 7.66 Q 16.6 8.6 15.4 8.6 L 8.6 8.6 Q 7.4 8.6 8.15 7.66 Z" />
    <path {...solid} d="M 13.4 7.5 L 13.4 16.5 A 1.4 1.4 0 0 1 10.6 16.5 L 10.6 7.5 A 1.4 1.4 0 0 1 13.4 7.5 Z" />
    <path {...solid} d="M 12.75 20.26 Q 12 21.2 11.25 20.26 L 8.15 16.34 Q 7.4 15.4 8.6 15.4 L 15.4 15.4 Q 16.6 15.4 15.85 16.34 Z" />
  </Icon>
);

export const NavigationFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M19.7 3.53Q21 3 20.47 4.3L14.33 19.3Q13.8 20.6 13.4 19.26L11.69 13.56Q11.4 12.6 10.44 12.31L4.74 10.6Q3.4 10.2 4.7 9.67z" />
  </Icon>
);

export const PaletteFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 12 1.625 A 10.375 10.375 0 0 0 12 22.375 C 13.68 22.375 14.875 21.2 14.875 19.6 C 14.875 18.0 13.875 17.5 13.875 16.8 C 13.875 16.3 14.3 15.875 14.8 15.875 H 16.8 C 20.0 15.875 22.375 13.5 22.375 10.4 C 22.375 5.6 17.8 1.625 12 1.625 Z M 5.75 12 a 1.55 1.55 0 1 0 3.1 0 a 1.55 1.55 0 1 0 -3.1 0 z M 7.05 7.6 a 1.55 1.55 0 1 0 3.1 0 a 1.55 1.55 0 1 0 -3.1 0 z M 11.85 6.6 a 1.55 1.55 0 1 0 3.1 0 a 1.55 1.55 0 1 0 -3.1 0 z" />
  </Icon>
);

export const PanelBottomFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...fillShape} d="M 2.5 14.5 H 21.5 V 16.0 A 4.5 4.5 0 0 1 17 20.5 H 7 A 4.5 4.5 0 0 1 2.5 16.0 Z" />
  </Icon>
);

export const PanelRightFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...fillShape} d="M 15 3.5 H 17 A 4.5 4.5 0 0 1 21.5 8 V 16 A 4.5 4.5 0 0 1 17 20.5 H 15 Z" />
  </Icon>
);

export const PauseFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="5" y="3.5" width="5" height="17" rx="2.25" />
    <rect {...fillShape} x="14" y="3.5" width="5" height="17" rx="2.25" />
  </Icon>
);

export const PhoneFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M4.7 3.6l2.6-.6c.8-.2 1.6.3 1.9.9l1.4 3.3c.3.6.2 1.4-.5 1.9l-1.7 1.4a11.2 11.2 0 0 0 5.1 5.1l1.4-1.7c.5-.6 1.2-.8 1.9-.5l3.3 1.4c.6.3 1.1 1.1.9 1.9l-.6 2.6c-.2.8-.9 1.2-1.7 1.2C9.8 20.4 3.6 14.2 3.5 5.3c0-.8.5-1.5 1.2-1.7z" />
  </Icon>
);

export const PlayFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M6.5 5.3v13.4c0 1.2 1.3 1.9 2.3 1.3l10.4-6.7c.9-.6.9-2 0-2.6L8.8 4c-1-.6-2.3.1-2.3 1.3z" />
  </Icon>
);

export const PlugFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M9 2.5v4M15 2.5v4M12 17v4.5" />
    <path {...fillShape} d="M7.5 6.5h9A1.5 1.5 0 0 1 18 8v3a6 6 0 0 1-12 0V8a1.5 1.5 0 0 1 1.5-1.5z" />
  </Icon>
);

export const PlusFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 10.15 5 A 1.85 1.85 0 0 1 13.85 5 L 13.85 10.15 L 19 10.15 A 1.85 1.85 0 0 1 19 13.85 L 13.85 13.85 L 13.85 19 A 1.85 1.85 0 0 1 10.15 19 L 10.15 13.85 L 5 13.85 A 1.85 1.85 0 0 1 5 10.15 L 10.15 10.15 Z" />
  </Icon>
);

export const PuzzleFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M3.5 10a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 1 1 4 0h2a2.5 2.5 0 0 1 2.5 2.5v2a2.5 2.5 0 1 1 0 4v2a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z" />
  </Icon>
);

export const QuoteFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...solid} x="2.7" y="3.2" width="3.2" height="17.6" rx="1.6" />
    <rect {...solid} x="8.6" y="5.1" width="12.2" height="2.8" rx="1.4" />
    <rect {...solid} x="8.6" y="10.6" width="12.2" height="2.8" rx="1.4" />
    <rect {...solid} x="8.6" y="16.1" width="8.2" height="2.8" rx="1.4" />
  </Icon>
);

export const RectangleHorizontalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 6 5.13 H 18 A 4.88 4.88 0 0 1 22.88 10 V 14 A 4.88 4.88 0 0 1 18 18.88 H 6 A 4.88 4.88 0 0 1 1.13 14 V 10 A 4.88 4.88 0 0 1 6 5.13 Z M 8.5 11.02 L 15.5 11.02 A 0.98 0.98 0 0 1 15.5 12.98 L 8.5 12.98 A 0.98 0.98 0 0 1 8.5 11.02 Z" />
  </Icon>
);

export const RefreshFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.11 7.07 A 9.3 9.3 0 0 1 21.21 10.71 A 1.3 1.3 0 0 1 18.63 11.07 A 6.7 6.7 0 0 0 6.32 8.45 A 1.3 1.3 0 0 1 4.11 7.07 Z" />
    <path {...solid} d="M 19.89 16.93 A 9.3 9.3 0 0 1 2.79 13.29 A 1.3 1.3 0 0 1 5.37 12.93 A 6.7 6.7 0 0 0 17.68 15.55 A 1.3 1.3 0 0 1 19.89 16.93 Z" />
    <path {...solid} d="M 5.59 8.24 Q 4.6 8.4 4.73 7.41 L 5.3 2.94 Q 5.43 1.95 6.15 2.65 L 10.3 6.69 Q 11.02 7.39 10.03 7.55 Z" />
    <path {...solid} d="M 18.41 15.76 Q 19.4 15.6 19.27 16.59 L 18.7 21.06 Q 18.57 22.05 17.85 21.35 L 13.7 17.31 Q 12.98 16.61 13.97 16.45 Z" />
  </Icon>
);

export const RocketFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 21.1 3.9 A 1.8 1.8 0 0 0 19.3 2.1 C 15.9 1.9 12.4 3.4 9.8 6.6 L 6.7 11.0 A 2.8 2.8 0 0 0 7.3 14.9 L 8.5 16.1 A 2.8 2.8 0 0 0 12.4 16.7 L 16.8 13.6 C 20.0 11.0 21.5 7.5 21.1 3.9 Z M 12.45 9.6 a 1.95 1.95 0 1 0 3.9 0 a 1.95 1.95 0 1 0 -3.9 0 z" />
    <path {...fillShape} d="M9.7 9.1L6.2 8.7a2.2 2.2 0 0 0-2.1 1.9l-.7 3 4.1-1.4z" />
    <path {...fillShape} d="M14.9 14.3l.4 3.5a2.2 2.2 0 0 1-1.9 2.1l-3 .7 1.4-4.1z" />
    <path {...fillShape} d="M7.6 15c-1.8 1.6-2.9 3.3-2.6 4 .7.3 2.4-.8 4-2.6z" />
  </Icon>
);

export const RocketIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M20.4 4.6a1 1 0 0 0-1-1c-3.2-.2-6.4 1.2-8.8 4.2l-3.1 4.4a2 2 0 0 0 .4 2.7l1.2 1.2a2 2 0 0 0 2.7.4l4.4-3.1c3-2.4 4.4-5.6 4.2-8.8z" />
    <path {...line} d="M9.7 9.1L6.2 8.7a2.2 2.2 0 0 0-2.1 1.9l-.7 3 4.1-1.4" />
    <path {...line} d="M14.9 14.3l.4 3.5a2.2 2.2 0 0 1-1.9 2.1l-3 .7 1.4-4.1" />
    <path {...line} d="M7.6 15c-1.8 1.6-2.9 3.3-2.6 4 .7.3 2.4-.8 4-2.6" />
    <circle {...line} cx="14.4" cy="9.6" r="1.6" />
  </Icon>
);

export const Rows2FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 5.89 2.63 H 18.11 A 4.26 4.26 0 0 1 22.38 6.89 V 10.15 A 1 1 0 0 1 21.38 11.15 H 2.63 A 1 1 0 0 1 1.63 10.15 V 6.89 A 4.26 4.26 0 0 1 5.89 2.63 Z" />
    <path {...solid} d="M 2.63 12.85 H 21.38 A 1 1 0 0 1 22.38 13.85 V 17.11 A 4.26 4.26 0 0 1 18.11 21.38 H 5.89 A 4.26 4.26 0 0 1 1.63 17.11 V 13.85 A 1 1 0 0 1 2.63 12.85 Z" />
  </Icon>
);

export const RssFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 7.5 2 H 16.5 A 5.5 5.5 0 0 1 22 7.5 V 16.5 A 5.5 5.5 0 0 1 16.5 22 H 7.5 A 5.5 5.5 0 0 1 2 16.5 V 7.5 A 5.5 5.5 0 0 1 7.5 2 Z M 5.45 16.8 a 1.75 1.75 0 1 0 3.5 0 a 1.75 1.75 0 1 0 -3.5 0 z M 6.4 10.85 A 6.75 6.75 0 0 1 13.15 17.6 A 0.95 0.95 0 0 1 11.25 17.6 A 4.85 4.85 0 0 0 6.4 12.75 A 0.95 0.95 0 0 1 6.4 10.85 Z M 6.4 6.45 A 11.15 11.15 0 0 1 17.55 17.6 A 0.95 0.95 0 0 1 15.65 17.6 A 9.25 9.25 0 0 0 6.4 8.35 A 0.95 0.95 0 0 1 6.4 6.45 Z" />
  </Icon>
);

export const ScrollTextFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 3.05 2.2 H 3.9 A 0.8 0.8 0 0 1 4.7 3 V 6.8 A 0.8 0.8 0 0 1 3.9 7.6 H 3.05 A 1.65 1.65 0 0 1 1.4 5.95 V 3.85 A 1.65 1.65 0 0 1 3.05 2.2 Z" />
    <path {...solid} fillRule="evenodd" d="M 6.4 2.2 H 16.2 A 3.7 3.7 0 0 1 19.9 5.9 V 15.6 A 0.7 0.7 0 0 1 19.2 16.3 H 12.0 A 2.4 2.4 0 0 0 9.6 18.7 V 19.5 A 2.4 2.4 0 0 1 7.2 21.9 A 1.7 1.7 0 0 1 5.5 20.2 V 3.1 A 0.9 0.9 0 0 1 6.4 2.2 Z M 10 7.25 L 15.6 7.25 A 0.95 0.95 0 0 1 15.6 9.15 L 10 9.15 A 0.95 0.95 0 0 1 10 7.25 Z M 10 11.25 L 15.6 11.25 A 0.95 0.95 0 0 1 15.6 13.15 L 10 13.15 A 0.95 0.95 0 0 1 10 11.25 Z" />
    <path {...solid} d="M 11.4 17.8 H 21.1 A 1.3 1.3 0 0 1 22.4 19.1 C 22.4 20.9 20.9 22.1 18.7 22.1 H 9.5 A 3.4 3.4 0 0 0 10.6 19.5 V 18.6 A 0.8 0.8 0 0 1 11.4 17.8 Z" />
  </Icon>
);

export const SearchFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 2.13 11 a 8.88 8.88 0 1 0 17.75 0 a 8.88 8.88 0 1 0 -17.75 0 z M 4.9 9.36 A 6.32 6.32 0 0 1 9.9 4.78 A 1.12 1.12 0 0 1 10.29 6.98 A 4.08 4.08 0 0 0 7.06 9.94 A 1.12 1.12 0 0 1 4.9 9.36 Z" />
    <path {...solid} d="M 18.09 16.11 L 22.29 20.31 A 1.4 1.4 0 0 1 20.31 22.29 L 16.11 18.09 A 1.4 1.4 0 0 1 18.09 16.11 Z" />
  </Icon>
);

export const SendFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.4 2.8 L 21.1 10.4 A 1.75 1.75 0 0 1 21.1 13.6 L 4.4 21.2 A 1.65 1.65 0 0 1 2.1 19.0 L 4.7 12.9 H 11.4 A 0.9 0.9 0 0 0 11.4 11.1 H 4.7 L 2.1 5.0 A 1.65 1.65 0 0 1 4.4 2.8 Z" />
  </Icon>
);

export const ServerFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 6 1.88 H 18 A 4.38 4.38 0 0 1 22.38 6.25 V 6.75 A 4.38 4.38 0 0 1 18 11.13 H 6 A 4.38 4.38 0 0 1 1.63 6.75 V 6.25 A 4.38 4.38 0 0 1 6 1.88 Z M 5.15 6.5 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0 z" />
    <path {...solid} fillRule="evenodd" d="M 6 12.88 H 18 A 4.38 4.38 0 0 1 22.38 17.25 V 17.75 A 4.38 4.38 0 0 1 18 22.13 H 6 A 4.38 4.38 0 0 1 1.63 17.75 V 17.25 A 4.38 4.38 0 0 1 6 12.88 Z M 5.15 17.5 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0 z" />
  </Icon>
);

export const ShapesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M11.19 3.88Q12 2.5 12.81 3.88L15.79 8.92Q16.6 10.3 15 10.3L9 10.3Q7.4 10.3 8.21 8.92z" />
    <rect {...fillShape} x="2.5" y="13.5" width="7.5" height="7.5" rx="2.25" />
    <circle {...fillShape} cx="17.5" cy="17.25" r="3.9" />
  </Icon>
);

export const ShieldFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M11.2 2.8l-6 2.3c-.8.3-1.2 1-1.2 1.8v4.9c0 4.6 3.3 8.1 7.3 9.5.5.2 1 .2 1.4 0 4-1.4 7.3-4.9 7.3-9.5V6.9c0-.8-.5-1.5-1.2-1.8l-6-2.3c-.5-.2-1.1-.2-1.6 0z" />
  </Icon>
);

export const SidebarFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...line} x="2.5" y="3.5" width="19" height="17" rx="4.5" />
    <path {...fillShape} d="M 7 3.5 H 9 V 20.5 H 7 A 4.5 4.5 0 0 1 2.5 16 V 8 A 4.5 4.5 0 0 1 7 3.5 Z" />
  </Icon>
);

export const SkipBackFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M19.5 6.6v10.8c0 1.1-1.2 1.8-2.2 1.2l-8.4-5.4c-.8-.5-.8-1.8 0-2.4l8.4-5.4c1-.6 2.2.1 2.2 1.2z" />
    <rect {...solid} x="3.5" y="4.2" width="2.4" height="15.6" rx="1.2" />
  </Icon>
);

export const SkipForwardFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M4.5 6.6v10.8c0 1.1 1.2 1.8 2.2 1.2l8.4-5.4c.8-.5.8-1.8 0-2.4L6.7 5.4c-1-.6-2.2.1-2.2 1.2z" />
    <rect {...solid} x="18.1" y="4.2" width="2.4" height="15.6" rx="1.2" />
  </Icon>
);

export const SlidersFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} strokeWidth="2" d="M3 7h7.5M18.5 7H21M3 17h2.5M13.5 17H21" />
    <circle {...fillShape} cx="14.5" cy="7" r="2.6" />
    <circle {...fillShape} cx="9.5" cy="17" r="2.6" />
  </Icon>
);

export const SmartphoneFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 9 1.13 H 15 A 4.88 4.88 0 0 1 19.88 6 V 18 A 4.88 4.88 0 0 1 15 22.88 H 9 A 4.88 4.88 0 0 1 4.13 18 V 6 A 4.88 4.88 0 0 1 9 1.13 Z M 10.2 17.08 L 13.8 17.08 A 0.92 0.92 0 0 1 13.8 18.92 L 10.2 18.92 A 0.92 0.92 0 0 1 10.2 17.08 Z" />
  </Icon>
);

export const SortFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 7.33 4.07 Q 8 3.2 8.67 4.07 L 11.53 7.83 Q 12.2 8.7 11.1 8.7 L 4.9 8.7 Q 3.8 8.7 4.47 7.83 Z" />
    <path {...solid} d="M 9.25 8 L 9.25 20 A 1.25 1.25 0 0 1 6.75 20 L 6.75 8 A 1.25 1.25 0 0 1 9.25 8 Z" />
    <path {...solid} d="M 17.25 4 L 17.25 16 A 1.25 1.25 0 0 1 14.75 16 L 14.75 4 A 1.25 1.25 0 0 1 17.25 4 Z" />
    <path {...solid} d="M 16.67 19.93 Q 16 20.8 15.33 19.93 L 12.47 16.17 Q 11.8 15.3 12.9 15.3 L 19.1 15.3 Q 20.2 15.3 19.53 16.17 Z" />
  </Icon>
);

export const SparklesFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M10.5 3.5c.9 4.3 2.5 5.9 6.8 6.8-4.3.9-5.9 2.5-6.8 6.8-.9-4.3-2.5-5.9-6.8-6.8 4.3-.9 5.9-2.5 6.8-6.8z" />
    <path {...fillShape} d="M18.5 14.5c.4 2 1.1 2.6 3 3-1.9.4-2.6 1.1-3 3-.4-1.9-1-2.6-3-3 2-.4 2.6-1 3-3z" />
  </Icon>
);

export const SquareCodeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 7 1.63 H 17 A 5.38 5.38 0 0 1 22.38 7 V 17 A 5.38 5.38 0 0 1 17 22.38 H 7 A 5.38 5.38 0 0 1 1.63 17 V 7 A 5.38 5.38 0 0 1 7 1.63 Z M 10.27 9.47 L 7.74 12 L 10.27 14.53 A 0.95 0.95 0 0 1 8.93 15.87 L 5.73 12.67 A 0.95 0.95 0 0 1 5.73 11.33 L 8.93 8.13 A 0.95 0.95 0 0 1 10.27 9.47 Z M 15.07 8.13 L 18.27 11.33 A 0.95 0.95 0 0 1 18.27 12.67 L 15.07 15.87 A 0.95 0.95 0 0 1 13.73 14.53 L 16.26 12 L 13.73 9.47 A 0.95 0.95 0 0 1 15.07 8.13 Z" />
  </Icon>
);

export const StarFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M12.82 4.31L14.45 7.73Q14.88 8.64 15.87 8.77L19.63 9.26Q21.51 9.51 20.13 10.82L17.39 13.43Q16.66 14.11 16.84 15.1L17.53 18.82Q17.88 20.69 16.21 19.78L12.88 17.98Q12 17.5 11.12 17.98L7.79 19.78Q6.12 20.69 6.47 18.82L7.16 15.1Q7.34 14.11 6.61 13.43L3.87 10.82Q2.49 9.51 4.37 9.26L8.13 8.77Q9.12 8.64 9.55 7.73L11.18 4.31Q12 2.6 12.82 4.31z" />
  </Icon>
);

export const StopFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect {...fillShape} x="4" y="4" width="16" height="16" rx="4.5" />
  </Icon>
);

export const StrikethroughFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 15.82 7.46 L 15.6 7.05 L 15.38 6.76 L 15.12 6.5 L 14.83 6.27 L 14.48 6.07 L 14.07 5.89 L 13.61 5.75 L 13.1 5.64 L 12.53 5.57 L 11.92 5.55 L 11.15 5.59 L 10.48 5.7 L 9.91 5.87 L 9.42 6.08 L 9.03 6.32 L 8.72 6.58 L 8.5 6.84 L 8.36 7.1 L 8.28 7.35 L 8.25 7.55 L 8.33 7.98 A 1.35 1.35 0 0 1 5.67 8.42 L 5.55 7.65 L 5.64 6.79 L 5.89 6.01 L 6.28 5.3 L 6.81 4.67 L 7.45 4.13 L 8.18 3.68 L 9 3.32 L 9.89 3.06 L 10.86 2.9 L 11.88 2.85 L 12.73 2.88 L 13.53 2.97 L 14.29 3.13 L 15.02 3.36 L 15.7 3.66 L 16.33 4.03 L 16.91 4.48 L 17.42 4.99 L 17.86 5.58 L 18.18 6.14 A 1.35 1.35 0 0 1 15.82 7.46 Z" />
    <path {...solid} d="M 18.35 15.86 L 18.31 16.68 L 18.1 17.58 L 17.74 18.41 L 17.23 19.17 L 16.6 19.82 L 15.86 20.36 L 15.02 20.79 L 14.11 21.1 L 13.13 21.29 L 12.12 21.35 L 11.24 21.32 L 10.41 21.21 L 9.63 21.04 L 8.89 20.8 L 8.19 20.48 L 7.56 20.09 L 6.98 19.63 L 6.47 19.11 L 6.03 18.52 L 5.72 17.95 A 1.35 1.35 0 0 1 8.08 16.65 L 8.31 17.06 L 8.53 17.36 L 8.79 17.63 L 9.1 17.88 L 9.46 18.09 L 9.87 18.28 L 10.34 18.44 L 10.86 18.55 L 11.45 18.62 L 12.08 18.65 L 12.8 18.61 L 13.43 18.49 L 13.98 18.3 L 14.44 18.06 L 14.83 17.78 L 15.13 17.46 L 15.37 17.12 L 15.53 16.74 L 15.63 16.32 L 15.65 15.74 A 1.35 1.35 0 0 1 18.35 15.86 Z" />
    <rect {...solid} x="3.1" y="10.6" width="17.8" height="2.8" rx="1.4" />
  </Icon>
);

export const SunFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...fillShape} cx="12" cy="12" r="4.3" />
    <path {...line} strokeWidth="2" d="M19 12L21.5 12M16.95 16.95L18.72 18.72M12 19L12 21.5M7.05 16.95L5.28 18.72M5 12L2.5 12M7.05 7.05L5.28 5.28M12 5L12 2.5M16.95 7.05L18.72 5.28" />
  </Icon>
);

export const TableFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.63 2.63 H 19.38 A 3 3 0 0 1 22.38 5.63 V 7.63 A 1 1 0 0 1 21.38 8.63 H 2.63 A 1 1 0 0 1 1.63 7.63 V 5.63 A 3 3 0 0 1 4.63 2.63 Z" />
    <path {...solid} d="M 2.63 10.35 H 7.63 A 1 1 0 0 1 8.63 11.35 V 20.38 A 1 1 0 0 1 7.63 21.38 H 5.13 A 3.5 3.5 0 0 1 1.63 17.88 V 11.35 A 1 1 0 0 1 2.63 10.35 Z" />
    <path {...solid} d="M 11.35 10.35 H 21.38 A 1 1 0 0 1 22.38 11.35 V 16 A 5.38 5.38 0 0 1 17 21.38 H 11.35 A 1 1 0 0 1 10.35 20.38 V 11.35 A 1 1 0 0 1 11.35 10.35 Z" />
  </Icon>
);

export const TabletFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 8 1.63 H 16 A 5.38 5.38 0 0 1 21.38 7 V 17 A 5.38 5.38 0 0 1 16 22.38 H 8 A 5.38 5.38 0 0 1 2.63 17 V 7 A 5.38 5.38 0 0 1 8 1.63 Z M 10.2 17.08 L 13.8 17.08 A 0.92 0.92 0 0 1 13.8 18.92 L 10.2 18.92 A 0.92 0.92 0 0 1 10.2 17.08 Z" />
  </Icon>
);

export const TagFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.625 4.8 V 10.6 C 1.625 11.63 2.04 12.66 2.78 13.39 L 10.88 21.49 A 3.475 3.475 0 0 0 15.72 21.49 L 21.52 15.69 A 3.475 3.475 0 0 0 21.52 10.85 L 13.42 2.75 C 12.69 2.02 11.66 1.625 10.6 1.625 H 4.9 A 3.275 3.275 0 0 0 1.625 4.8 Z M 5.65 7.6 a 1.95 1.95 0 1 0 3.9 0 a 1.95 1.95 0 1 0 -3.9 0 z" />
  </Icon>
);

export const TerminalFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 5.61 5.35 L 11.31 10.85 A 1.6 1.6 0 0 1 11.31 13.15 L 5.61 18.65 A 1.6 1.6 0 0 1 3.39 16.35 L 7.9 12 L 3.39 7.65 A 1.6 1.6 0 0 1 5.61 5.35 Z" />
    <rect {...solid} x="11.5" y="16.2" width="8.6" height="3.2" rx="1.6" />
  </Icon>
);

export const TerminalSquareFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 7.5 1.63 H 16.5 A 5.88 5.88 0 0 1 22.38 7.5 V 16.5 A 5.88 5.88 0 0 1 16.5 22.38 H 7.5 A 5.88 5.88 0 0 1 1.63 16.5 V 7.5 A 5.88 5.88 0 0 1 7.5 1.63 Z M 7.59 8.31 L 10.59 11.31 A 0.98 0.98 0 0 1 10.59 12.69 L 7.59 15.69 A 0.98 0.98 0 0 1 6.21 14.31 L 8.51 12 L 6.21 9.69 A 0.98 0.98 0 0 1 7.59 8.31 Z M 12.8 14.02 L 16.8 14.02 A 0.98 0.98 0 0 1 16.8 15.98 L 12.8 15.98 A 0.98 0.98 0 0 1 12.8 14.02 Z" />
  </Icon>
);

export const ThumbsDownFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.18 1.63 H 5.82 A 0.9 0.9 0 0 1 6.73 2.53 V 13.48 A 0.9 0.9 0 0 1 5.82 14.38 H 4.18 A 2.55 2.55 0 0 1 1.63 11.83 V 4.18 A 2.55 2.55 0 0 1 4.18 1.63 Z" />
    <path {...solid} d="M 8.4 2.5 A 0.9 0.9 0 0 1 9.3 1.625 H 19.6 A 3.375 3.375 0 0 1 22.85 5.95 L 20.95 12.45 A 3.4 3.4 0 0 1 17.6 14.9 H 15.0 L 15.65 17.4 A 3.6 3.6 0 0 1 13.0 21.9 C 11.9 22.2 10.7 21.7 10.2 20.7 L 8.4 16.9 Z" />
  </Icon>
);

export const ThumbsUpFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.18 9.63 H 5.82 A 0.9 0.9 0 0 1 6.73 10.53 V 21.48 A 0.9 0.9 0 0 1 5.82 22.38 H 4.18 A 2.55 2.55 0 0 1 1.63 19.83 V 12.18 A 2.55 2.55 0 0 1 4.18 9.63 Z" />
    <path {...solid} d="M 8.4 21.5 A 0.9 0.9 0 0 0 9.3 22.375 H 19.6 A 3.375 3.375 0 0 0 22.85 18.05 L 20.95 11.55 A 3.4 3.4 0 0 0 17.6 9.1 H 15.0 L 15.65 6.6 A 3.6 3.6 0 0 0 13.0 2.1 C 11.9 1.8 10.7 2.3 10.2 3.3 L 8.4 7.1 Z" />
  </Icon>
);

export const TrashFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...line} d="M8.5 6l.7-2a2 2 0 0 1 1.9-1.5h1.8a2 2 0 0 1 1.9 1.5l.7 2" />
    <rect {...solid} x="2.2" y="4.9" width="19.6" height="2.4" rx="1.2" />
    <path {...solid} fillRule="evenodd" d="M 4.1 8.6 H 19.9 L 19.2 17.8 A 4.4 4.4 0 0 1 14.8 22.0 H 9.2 A 4.4 4.4 0 0 1 4.8 17.8 Z M 10.75 11.4 L 10.75 17.6 A 0.95 0.95 0 0 1 8.85 17.6 L 8.85 11.4 A 0.95 0.95 0 0 1 10.75 11.4 Z M 15.15 11.4 L 15.15 17.6 A 0.95 0.95 0 0 1 13.25 17.6 L 13.25 11.4 A 0.95 0.95 0 0 1 15.15 11.4 Z" />
  </Icon>
);

export const TypeFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 4.5 2.75 L 19.5 2.75 A 1.45 1.45 0 0 1 19.5 5.65 L 4.5 5.65 A 1.45 1.45 0 0 1 4.5 2.75 Z" />
    <path {...solid} d="M 5.95 4.2 L 5.95 7.4 A 1.45 1.45 0 0 1 3.05 7.4 L 3.05 4.2 A 1.45 1.45 0 0 1 5.95 4.2 Z" />
    <path {...solid} d="M 20.95 4.2 L 20.95 7.4 A 1.45 1.45 0 0 1 18.05 7.4 L 18.05 4.2 A 1.45 1.45 0 0 1 20.95 4.2 Z" />
    <path {...solid} d="M 13.45 4.2 L 13.45 19.8 A 1.45 1.45 0 0 1 10.55 19.8 L 10.55 4.2 A 1.45 1.45 0 0 1 13.45 4.2 Z" />
    <path {...solid} d="M 8.8 18.35 L 15.2 18.35 A 1.45 1.45 0 0 1 15.2 21.25 L 8.8 21.25 A 1.45 1.45 0 0 1 8.8 18.35 Z" />
  </Icon>
);

export const UnderlineFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.45 4 L 8.45 10.48 L 8.52 11.19 L 8.72 11.86 L 9.05 12.47 L 9.49 13.01 L 10.03 13.45 L 10.64 13.78 L 11.31 13.98 L 12 14.05 L 12.69 13.98 L 13.36 13.78 L 13.97 13.45 L 14.51 13.01 L 14.95 12.47 L 15.28 11.86 L 15.48 11.19 L 15.55 10.48 L 15.55 4 A 1.45 1.45 0 0 1 18.45 4 L 18.45 10.52 L 18.33 11.76 L 17.96 12.97 L 17.36 14.08 L 16.56 15.06 L 15.58 15.86 L 14.47 16.46 L 13.26 16.83 L 12 16.95 L 10.74 16.83 L 9.53 16.46 L 8.42 15.86 L 7.44 15.06 L 6.64 14.08 L 6.04 12.97 L 5.67 11.76 L 5.55 10.52 L 5.55 4 A 1.45 1.45 0 0 1 8.45 4 Z" />
    <rect {...solid} x="4.2" y="19.1" width="15.6" height="2.9" rx="1.45" />
  </Icon>
);

export const UndoFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 8.5 7.15 L 14.02 7.15 L 15.19 7.25 L 16.34 7.56 L 17.43 8.07 L 18.4 8.75 L 19.25 9.6 L 19.93 10.58 L 20.44 11.66 L 20.75 12.81 L 20.85 14 L 20.75 15.19 L 20.44 16.34 L 19.93 17.43 L 19.25 18.4 L 18.4 19.25 L 17.43 19.93 L 16.34 20.44 L 15.19 20.75 L 14.03 20.85 L 10.5 20.85 A 1.35 1.35 0 0 1 10.5 18.15 L 13.97 18.15 L 14.72 18.09 L 15.42 17.9 L 16.08 17.59 L 16.67 17.18 L 17.18 16.67 L 17.59 16.08 L 17.9 15.42 L 18.09 14.72 L 18.15 14 L 18.09 13.28 L 17.9 12.58 L 17.59 11.93 L 17.18 11.33 L 16.67 10.82 L 16.08 10.41 L 15.42 10.1 L 14.72 9.91 L 13.98 9.85 L 8.5 9.85 A 1.35 1.35 0 0 1 8.5 7.15 Z" />
    <path {...solid} d="M 4.16 9.22 Q 3.2 8.5 4.16 7.78 L 8.64 4.42 Q 9.6 3.7 9.6 4.9 L 9.6 12.1 Q 9.6 13.3 8.64 12.58 Z" />
  </Icon>
);

export const UploadFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 11.2 4.22 Q 12 3.2 12.8 4.22 L 16.4 8.78 Q 17.2 9.8 15.9 9.8 L 8.1 9.8 Q 6.8 9.8 7.6 8.78 Z" />
    <path {...solid} d="M 13.45 8.2 L 13.45 15.8 A 1.45 1.45 0 0 1 10.55 15.8 L 10.55 8.2 A 1.45 1.45 0 0 1 13.45 8.2 Z" />
    <path {...solid} d="M 4.8 14.5 L 4.8 16.48 L 4.83 16.92 L 4.93 17.33 L 5.09 17.73 L 5.32 18.09 L 5.59 18.41 L 5.91 18.68 L 6.27 18.91 L 6.67 19.07 L 7.08 19.17 L 7.51 19.2 L 16.49 19.2 L 16.92 19.17 L 17.33 19.07 L 17.73 18.91 L 18.09 18.68 L 18.41 18.41 L 18.68 18.09 L 18.91 17.73 L 19.07 17.33 L 19.17 16.92 L 19.2 16.48 L 19.2 14.5 A 1.3 1.3 0 0 1 21.8 14.5 L 21.8 16.52 L 21.73 17.33 L 21.54 18.14 L 21.22 18.91 L 20.79 19.62 L 20.25 20.25 L 19.62 20.79 L 18.91 21.22 L 18.14 21.54 L 17.33 21.73 L 16.51 21.8 L 7.49 21.8 L 6.67 21.73 L 5.86 21.54 L 5.09 21.22 L 4.38 20.79 L 3.75 20.25 L 3.21 19.62 L 2.78 18.91 L 2.46 18.14 L 2.27 17.33 L 2.2 16.52 L 2.2 14.5 A 1.3 1.3 0 0 1 4.8 14.5 Z" />
  </Icon>
);

export const UsersFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle {...solid} cx="9" cy="7.5" r="4.5" />
    <path {...solid} d="M 1.6 20.5 C 1.6 16.7 5.0 14.0 9 14.0 C 13.0 14.0 16.4 16.7 16.4 20.5 A 0.9 0.9 0 0 1 15.5 21.4 H 2.5 A 0.9 0.9 0 0 1 1.6 20.5 Z" />
    <path {...solid} d="M 14.8 3.1 A 4.4 4.4 0 0 1 14.8 11.9 A 0.9 0.9 0 0 1 14.1 10.6 A 5.8 5.8 0 0 0 14.1 4.4 A 0.9 0.9 0 0 1 14.8 3.1 Z" />
    <path {...solid} d="M 15.6 15.1 C 16.9 16.4 17.8 18.2 18.0 20.5 A 0.9 0.9 0 0 0 18.9 21.4 H 21.5 A 0.9 0.9 0 0 0 22.4 20.5 C 22.4 17.5 20.6 15.1 18.2 14.1 C 17.2 13.7 16.0 14.1 15.6 15.1 Z" />
  </Icon>
);

export const Volume2FilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M11.5 4.8v14.4c0 .9-1 1.4-1.7.8l-3.6-3.5H4.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h1.7l3.6-3.5c.7-.6 1.7-.1 1.7.8z" />
    <path {...line} d="M15 8.5a5 5 0 0 1 0 7M18 5.5a9.2 9.2 0 0 1 0 13" />
  </Icon>
);

export const VolumeXFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...fillShape} d="M11.5 4.8v14.4c0 .9-1 1.4-1.7.8l-3.6-3.5H4.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h1.7l3.6-3.5c.7-.6 1.7-.1 1.7.8z" />
    <path {...line} strokeWidth="2" d="M15.5 9.5l5 5M20.5 9.5l-5 5" />
  </Icon>
);

export const WarningFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 10.56 4.81 Q 12 2.3 13.44 4.81 L 21.36 18.59 Q 22.8 21.1 19.9 21.1 L 4.1 21.1 Q 1.2 21.1 2.64 18.59 Z M 12.98 9.5 L 12.98 13.8 A 0.98 0.98 0 0 1 11.02 13.8 L 11.02 9.5 A 0.98 0.98 0 0 1 12.98 9.5 Z M 10.72 17.3 a 1.28 1.28 0 1 0 2.56 0 a 1.28 1.28 0 1 0 -2.56 0 z" />
  </Icon>
);

export const XCircleFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} fillRule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z M 13.94 8.56 A 1.06 1.06 0 0 1 15.44 10.06 L 13.5 12 L 15.44 13.94 A 1.06 1.06 0 0 1 13.94 15.44 L 12 13.5 L 10.06 15.44 A 1.06 1.06 0 0 1 8.56 13.94 L 10.5 12 L 8.56 10.06 A 1.06 1.06 0 0 1 10.06 8.56 L 12 10.5 Z" />
  </Icon>
);

export const XFilledIcon = (p: IconProps) => (
  <Icon {...p}>
    <path {...solid} d="M 15.54 5.92 A 1.8 1.8 0 0 1 18.08 8.46 L 14.55 12 L 18.08 15.54 A 1.8 1.8 0 0 1 15.54 18.08 L 12 14.55 L 8.46 18.08 A 1.8 1.8 0 0 1 5.92 15.54 L 9.45 12 L 5.92 8.46 A 1.8 1.8 0 0 1 8.46 5.92 L 12 9.45 Z" />
  </Icon>
);
