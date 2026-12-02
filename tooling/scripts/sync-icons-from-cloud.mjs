#!/usr/bin/env node
/**
 * Syncs icons from the live PaneUI cloud catalog (`https://icons.paneui.dev/api/icons`)
 * into `packages/ui/src/icons/index.tsx` and regenerates the worker seed catalog.
 *
 * Usage:
 *   pnpm icons:sync [--dry-run] [--add-only] [--overwrite] [--no-catalog] [--url=<api-url>]
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const DEFAULT_API_URL = "https://icons.paneui.dev/api/icons";
export const USER_AGENT = "PaneUI-Icons-Sync/1.0";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const ICONS_SOURCE_PATH = path.join(ROOT, "packages/ui/src/icons/index.tsx");
const GEN_CATALOG_PATH = path.join(__dirname, "gen-icons-catalog.mjs");

export const NAME_RE = /^[a-z][a-z0-9-]{0,48}$/;
export const COMPONENT_RE = /^[A-Z][A-Za-z0-9]{0,60}Icon$/;

export const ALLOWED_TAGS = new Set([
  "path",
  "circle",
  "rect",
  "ellipse",
  "line",
  "polyline",
  "polygon",
]);

export const ALLOWED_ATTRS = new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "width",
  "height",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "fill-rule",
  "clip-rule",
  "opacity",
]);

export const ALLOWED_FILL_STROKE = new Set([
  "currentColor",
  "none",
  "var(--primary, currentColor)",
]);

const NUMERIC_ATTRS = new Set([
  "stroke-width",
  "opacity",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "width",
  "height",
]);

const FORBIDDEN_PATTERNS = [
  /<\s*script\b/i,
  /<\s*foreignobject\b/i,
  /<\s*style\b/i,
  /<\s*iframe\b/i,
  /<\s*object\b/i,
  /<\s*embed\b/i,
  /<\s*image\b/i,
  /<\s*use\b/i,
  /<\s*link\b/i,
  /\bon[a-z]+\s*=/i,
  /javascript:/i,
  /data:/i,
  /xlink:href/i,
  /\bhref\s*=/i,
  /url\s*\(/i,
  /expression\s*\(/i,
];

const SVG_TO_JSX_ATTR = {
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
};

const JSX_ATTR_ORDER = [
  "fill",
  "stroke",
  "fill-rule",
  "clip-rule",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "opacity",
  "d",
  "cx",
  "cy",
  "r",
  "x",
  "y",
  "width",
  "height",
  "rx",
  "ry",
  "x1",
  "y1",
  "x2",
  "y2",
  "points",
];

const NUMBER_RE = /^-?(?:\d+\.?\d*|\.\d+)$/;
const PATH_DATA_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]+$/;
const POINTS_DATA_RE = /^[0-9.,\s+-]+$/;
const UNSAFE_VALUE_RE = /["'<>{}`\r\n]/;

function validateAttrValue(attrName, rawValue) {
  if (!ALLOWED_ATTRS.has(attrName)) {
    throw new Error(`Disallowed SVG attribute "${attrName}".`);
  }
  const value = String(rawValue).trim();
  if (!value || UNSAFE_VALUE_RE.test(value)) {
    throw new Error(`Unsafe value for SVG attribute "${attrName}".`);
  }
  if (attrName === "fill" || attrName === "stroke") {
    if (!ALLOWED_FILL_STROKE.has(value)) {
      throw new Error(`Disallowed ${attrName} value "${value}".`);
    }
    return value;
  }
  if (attrName === "fill-rule" || attrName === "clip-rule") {
    if (value !== "evenodd" && value !== "nonzero") {
      throw new Error(`Invalid ${attrName} value "${value}".`);
    }
    return value;
  }
  if (attrName === "stroke-linecap") {
    if (value !== "round" && value !== "butt" && value !== "square") {
      throw new Error(`Invalid stroke-linecap value "${value}".`);
    }
    return value;
  }
  if (attrName === "stroke-linejoin") {
    if (value !== "round" && value !== "miter" && value !== "bevel") {
      throw new Error(`Invalid stroke-linejoin value "${value}".`);
    }
    return value;
  }
  if (NUMERIC_ATTRS.has(attrName)) {
    if (!NUMBER_RE.test(value)) {
      throw new Error(`Invalid numeric value "${value}" for "${attrName}".`);
    }
    return value;
  }
  if (attrName === "d" && !PATH_DATA_RE.test(value)) {
    throw new Error(`Invalid SVG path data in "${attrName}".`);
  }
  if (attrName === "points" && !POINTS_DATA_RE.test(value)) {
    throw new Error(`Invalid SVG points data in "${attrName}".`);
  }
  return value;
}

function expandJsxSpreads(rawBody) {
  return String(rawBody ?? "")
    .trim()
    .replace(/\{\.\.\.line\}/g, 'stroke="currentColor"')
    .replace(/\{\.\.\.fillShape\}/g, 'fill="currentColor" stroke="currentColor" fill-rule="evenodd"')
    .replace(/\{\.\.\.dot\}/g, 'fill="currentColor" stroke="none"')
    .replace(/\{\.\.\.solid\}/g, 'fill="currentColor" stroke="none"')
    .replace(/\{\.\.\.accent\}/g, 'fill="var(--primary, currentColor)"')
    .replace(/\bfillRule=/g, "fill-rule=")
    .replace(/\bclipRule=/g, "clip-rule=")
    .replace(/\bstrokeWidth=/g, "stroke-width=")
    .replace(/\bstrokeLinecap=/g, "stroke-linecap=")
    .replace(/\bstrokeLinejoin=/g, "stroke-linejoin=")
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function parsePrimitives(rawBody, { allowJsxSpreads = false } = {}) {
  const source = allowJsxSpreads ? expandJsxSpreads(rawBody) : String(rawBody ?? "").trim();
  if (!source) {
    throw new Error("SVG body must not be empty.");
  }
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(source)) {
      throw new Error(`SVG body matched forbidden pattern: ${pattern}`);
    }
  }
  if (source.replace(/<[^>]+>/g, "").trim().length > 0) {
    throw new Error("Unexpected text content outside SVG primitive elements.");
  }

  const elementRe = /<([a-zA-Z0-9-]+)([^>]*?)(\/?)>/g;
  const primitives = [];
  let cursor = 0;

  for (const match of source.matchAll(elementRe)) {
    const gap = source.slice(cursor, match.index).trim();
    if (gap.length > 0) {
      throw new Error(`Unexpected token in SVG body: "${gap}"`);
    }
    cursor = match.index + match[0].length;

    const [, rawTag, rawAttrs, selfClosing] = match;
    if (selfClosing !== "/") {
      throw new Error(`SVG element <${rawTag}> must be self-closing.`);
    }
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      throw new Error(`SVG element <${tag}> is not allowed.`);
    }
    if (primitives.length >= 64) {
      throw new Error("Too many SVG primitives (max 64).");
    }

    const attrs = new Map();
    const attrSrc = rawAttrs.trim();
    const attrRe = /([a-zA-Z][a-zA-Z0-9-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    for (const a of attrSrc.matchAll(attrRe)) {
      const attrName = a[1].toLowerCase();
      const attrVal = validateAttrValue(attrName, a[2] ?? a[3] ?? "");
      attrs.set(attrName, attrVal);
    }
    const leftover = attrSrc.replace(attrRe, "").trim();
    if (leftover.length > 0) {
      throw new Error(`Malformed attributes on <${tag}>: "${leftover}"`);
    }
    primitives.push({ tag, attrs });
  }

  if (source.slice(cursor).trim().length > 0 || primitives.length === 0) {
    throw new Error("SVG body must contain valid self-closing primitive elements only.");
  }
  return primitives;
}

/**
 * Validates a remote catalog icon payload before code generation.
 */
export function validateCloudIcon(icon) {
  if (!icon || typeof icon !== "object" || Array.isArray(icon)) {
    throw new Error("Icon entry must be an object.");
  }
  const name = typeof icon.name === "string" ? icon.name.trim() : "";
  if (!NAME_RE.test(name)) {
    throw new Error(`Invalid icon name "${icon.name}".`);
  }
  const component = typeof icon.component === "string" ? icon.component.trim() : "";
  if (!COMPONENT_RE.test(component)) {
    throw new Error(`Invalid component name "${icon.component}" for icon "${name}".`);
  }
  const variant = icon.variant === "filled" ? "filled" : icon.variant === "outline" ? "outline" : null;
  if (!variant) {
    throw new Error(`Invalid variant "${icon.variant}" for icon "${name}".`);
  }
  const source = icon.source === undefined ? "mcp" : icon.source;
  if (typeof source !== "string" || !/^[a-z0-9_-]{1,32}$/i.test(source)) {
    throw new Error(`Invalid source "${icon.source}" for icon "${name}".`);
  }
  if (typeof icon.body !== "string") {
    throw new Error(`Missing SVG body string for icon "${name}".`);
  }
  const primitives = parsePrimitives(icon.body, { allowJsxSpreads: false });
  return { name, component, variant, source, body: icon.body.trim(), primitives };
}

/**
 * Normalizes SVG or PaneUI JSX icon body markup into a canonical form for diff checks.
 */
export function canonicalBody(rawBody) {
  const primitives = parsePrimitives(rawBody, { allowJsxSpreads: true });
  return primitives
    .map(({ tag, attrs }) => {
      const normalized = new Map(attrs);
      if (normalized.get("stroke-linecap") === "round") normalized.delete("stroke-linecap");
      if (normalized.get("stroke-linejoin") === "round") normalized.delete("stroke-linejoin");
      if (normalized.get("fill") === "none" && normalized.has("stroke")) normalized.delete("fill");
      const serializedAttrs = [...normalized.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");
      return `<${tag} ${serializedAttrs} />`;
    })
    .join("");
}

function toJsxAttrName(attrName) {
  return SVG_TO_JSX_ATTR[attrName] ?? attrName;
}

/**
 * Converts a validated cloud SVG body string into idiomatic PaneUI JSX element lines.
 */
export function bodyToJsxLines(body) {
  const primitives = parsePrimitives(body, { allowJsxSpreads: false });

  return primitives.map(({ tag, attrs }) => {
    const fill = attrs.get("fill");
    const stroke = attrs.get("stroke");
    const omitted = new Set();
    let spread = null;

    if (stroke === "currentColor" && (!fill || fill === "none")) {
      spread = "{...line}";
      omitted.add("fill");
      omitted.add("stroke");
      if (attrs.get("stroke-linecap") === "round") omitted.add("stroke-linecap");
      if (attrs.get("stroke-linejoin") === "round") omitted.add("stroke-linejoin");
    } else if (fill === "currentColor" && stroke === "currentColor") {
      spread = "{...fillShape}";
      omitted.add("fill");
      omitted.add("stroke");
      if (attrs.get("stroke-linecap") === "round") omitted.add("stroke-linecap");
      if (attrs.get("stroke-linejoin") === "round") omitted.add("stroke-linejoin");
      if (attrs.get("fill-rule") === "evenodd") omitted.add("fill-rule");
    } else if (fill === "currentColor" && (stroke === "none" || !stroke)) {
      const isSmallDot =
        tag === "circle" &&
        !attrs.has("fill-rule") &&
        attrs.has("r") &&
        Number(attrs.get("r")) <= 2.5;
      spread = isSmallDot ? "{...dot}" : "{...solid}";
      omitted.add("fill");
      omitted.add("stroke");
    }

    const orderedKeys = [
      ...JSX_ATTR_ORDER.filter((k) => attrs.has(k) && !omitted.has(k)),
      ...[...attrs.keys()].filter((k) => !JSX_ATTR_ORDER.includes(k) && !omitted.has(k)).sort(),
    ];

    const parts = [];
    if (spread) parts.push(spread);
    for (const k of orderedKeys) {
      parts.push(`${toJsxAttrName(k)}="${attrs.get(k)}"`);
    }
    return `<${tag} ${parts.join(" ")} />`;
  });
}

/**
 * Renders a validated cloud icon record as a TSX component export matching `packages/ui/src/icons/index.tsx`.
 */
export function renderIconComponent(icon) {
  const validated = validateCloudIcon(icon);
  const lines = bodyToJsxLines(validated.body);
  return [
    `export const ${validated.component} = (p: IconProps) => (`,
    `  <Icon {...p}>`,
    ...lines.map((line) => `    ${line}`),
    `  </Icon>`,
    `);`,
  ].join("\n");
}

function parseLocalExports(source) {
  const componentRe =
    /export const ([A-Za-z0-9]+Icon)\s*=\s*\([^)]*\)\s*=>\s*\(\s*<Icon\b[^>]*>([\s\S]*?)<\/Icon>\s*\);/g;
  const aliasRe = /export const ([A-Za-z0-9]+Icon)\s*=\s*([A-Za-z0-9]+Icon);/g;

  const entries = new Map();
  for (const match of source.matchAll(componentRe)) {
    const [, component, rawBody] = match;
    entries.set(component, {
      component,
      body: rawBody.trim(),
      isAlias: false,
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  for (const match of source.matchAll(aliasRe)) {
    const [, component, target] = match;
    const ref = entries.get(target);
    entries.set(component, {
      component,
      body: ref ? ref.body : null,
      isAlias: true,
      target,
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  return entries;
}

/**
 * Merges validated cloud icons into `packages/ui/src/icons/index.tsx` source text.
 */
export function mergeIconsIntoSource(source, cloudIcons, options = {}) {
  const { addOnly = false, overwrite = false } = options;
  if (!Array.isArray(cloudIcons)) {
    throw new Error("Cloud catalog icons must be an array.");
  }

  const seenComponents = new Set();
  const validatedIcons = cloudIcons.map((icon) => {
    const validated = validateCloudIcon(icon);
    if (seenComponents.has(validated.component)) {
      throw new Error(`Duplicate component "${validated.component}" in cloud catalog.`);
    }
    seenComponents.add(validated.component);
    return validated;
  });

  const localEntries = parseLocalExports(source);
  const replacements = [];
  const toAppend = [];

  const added = [];
  const updated = [];
  const skipped = [];
  const skippedAliases = [];
  const preservedBuiltin = [];
  let unchanged = 0;

  for (const icon of validatedIcons) {
    const local = localEntries.get(icon.component);
    if (!local) {
      added.push(icon.component);
      toAppend.push(icon);
      continue;
    }

    const cloudCanon = canonicalBody(icon.body);
    const localCanon = local.body ? canonicalBody(local.body) : null;
    if (localCanon === cloudCanon) {
      unchanged++;
      continue;
    }

    if (addOnly) {
      skipped.push(icon.component);
      continue;
    }

    if (local.isAlias && !overwrite) {
      skippedAliases.push(icon.component);
      continue;
    }

    if (!overwrite && icon.source !== "mcp") {
      preservedBuiltin.push(icon.component);
      continue;
    }

    updated.push(icon.component);
    replacements.push({
      start: local.start,
      end: local.end,
      text: renderIconComponent(icon),
    });
  }

  let nextSource = source;
  replacements.sort((a, b) => b.start - a.start);
  for (const r of replacements) {
    nextSource = nextSource.slice(0, r.start) + r.text + nextSource.slice(r.end);
  }

  if (toAppend.length > 0) {
    toAppend.sort((a, b) => a.component.localeCompare(b.component));
    const block = toAppend.map((icon) => renderIconComponent(icon)).join("\n\n");
    nextSource = `${nextSource.trimEnd()}\n\n${block}\n`;
  }

  return {
    source: nextSource,
    added,
    updated,
    unchanged,
    skipped,
    skippedAliases,
    preservedBuiltin,
  };
}

function parseCliArgs(argv) {
  const args = {
    url: DEFAULT_API_URL,
    dryRun: false,
    addOnly: false,
    overwrite: false,
    catalog: true,
    help: false,
  };

  for (const arg of argv) {
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--add-only") args.addOnly = true;
    else if (arg === "--overwrite") args.overwrite = true;
    else if (arg === "--no-catalog") args.catalog = false;
    else if (arg === "--help" || arg === "-h") args.help = true;
    else if (arg.startsWith("--url=")) args.url = arg.slice("--url=".length).trim();
    else throw new Error(`Unknown option: ${arg}`);
  }
  return args;
}

function formatNamePreview(names, limit = 8) {
  if (names.length === 0) return "none";
  if (names.length <= limit) return names.join(", ");
  return `${names.slice(0, limit).join(", ")}, ... (+${names.length - limit} more)`;
}

async function runCli(argv) {
  const opts = parseCliArgs(argv);
  if (opts.help) {
    console.log(
      [
        "Usage: sync-icons-from-cloud.mjs [options]",
        "",
        "Options:",
        `  --url=<url>    Cloud catalog endpoint (default: ${DEFAULT_API_URL})`,
        "  --dry-run      Fetch, validate, and report changes without writing files",
        "  --add-only     Only append missing icons; never update existing components",
        "  --overwrite    Overwrite differing local components including builtin ones",
        "  --no-catalog   Skip regenerating apps/icons-worker/src/catalog.generated.json",
        "  -h, --help     Show this help text",
      ].join("\n"),
    );
    return;
  }

  const res = await fetch(opts.url, {
    headers: {
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${opts.url}: HTTP ${res.status}`);
  }
  const payload = await res.json();
  if (!payload || !Array.isArray(payload.icons)) {
    throw new Error(`Invalid response from ${opts.url}: expected { icons: [...] }.`);
  }

  const currentSource = fs.readFileSync(ICONS_SOURCE_PATH, "utf8");
  const result = mergeIconsIntoSource(currentSource, payload.icons, {
    addOnly: opts.addOnly,
    overwrite: opts.overwrite,
  });

  console.log(
    `icons:sync (${opts.dryRun ? "dry-run" : "apply"}): cloud=${payload.icons.length}, ` +
      `added=${result.added.length}, updated=${result.updated.length}, unchanged=${result.unchanged}, ` +
      `preservedBuiltin=${result.preservedBuiltin.length}, skipped=${result.skipped.length}, ` +
      `skippedAliases=${result.skippedAliases.length}`,
  );
  if (result.added.length > 0) {
    console.log(`  to add: ${formatNamePreview(result.added)}`);
  }
  if (result.updated.length > 0) {
    console.log(`  to update: ${formatNamePreview(result.updated)}`);
  }

  if (opts.dryRun) return;

  if (result.added.length > 0 || result.updated.length > 0) {
    fs.writeFileSync(ICONS_SOURCE_PATH, result.source, "utf8");
    console.log(`icons:sync: wrote ${path.relative(ROOT, ICONS_SOURCE_PATH)}`);
    if (opts.catalog) {
      execFileSync(process.execPath, [GEN_CATALOG_PATH], { stdio: "inherit" });
    }
  } else {
    console.log("icons:sync: local icons already up to date.");
  }
}

const isEntry =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isEntry) {
  runCli(process.argv.slice(2)).catch((err) => {
    console.error(`icons:sync error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  });
}
