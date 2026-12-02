import test from "node:test";
import assert from "node:assert/strict";
import {
  bodyToJsxLines,
  canonicalBody,
  mergeIconsIntoSource,
  renderIconComponent,
  validateCloudIcon,
} from "./sync-icons-from-cloud.mjs";

const GEN_COMPONENT_RE =
  /export const ([A-Za-z0-9]+Icon)\s*=\s*\([^)]*\)\s*=>\s*\(\s*<Icon\b[^>]*>([\s\S]*?)<\/Icon>\s*\);/;

function genNormalizeBody(raw) {
  return raw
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

test("bodyToJsxLines maps PaneUI spreads cleanly and preserves evenodd on solid", () => {
  const lineJsx = bodyToJsxLines(
    '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14" />',
  );
  assert.deepEqual(lineJsx, ['<path {...line} strokeWidth="2" d="M5 12h14" />']);

  const fillShapeJsx = bodyToJsxLines(
    '<path fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd" d="M4 4h16v16H4z" />',
  );
  assert.deepEqual(fillShapeJsx, ['<path {...fillShape} d="M4 4h16v16H4z" />']);

  const dotJsx = bodyToJsxLines('<circle fill="currentColor" stroke="none" cx="12" cy="12" r="2" />');
  assert.deepEqual(dotJsx, ['<circle {...dot} cx="12" cy="12" r="2" />']);

  const solidCutoutJsx = bodyToJsxLines(
    '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm-3 7l6 6m0-6l-6 6" />',
  );
  assert.deepEqual(solidCutoutJsx, [
    '<path {...solid} fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm-3 7l6 6m0-6l-6 6" />',
  ]);

  const primaryJsx = bodyToJsxLines(
    '<path fill="var(--primary, currentColor)" stroke="none" d="M2 2h4v4H2z" />',
  );
  assert.deepEqual(primaryJsx, [
    '<path fill="var(--primary, currentColor)" stroke="none" d="M2 2h4v4H2z" />',
  ]);
  assert.ok(!primaryJsx[0].includes("...accent"));
});

test("renderIconComponent round-trips cleanly through gen-icons-catalog parser rules", () => {
  const cases = [
    {
      name: "xcircle-filled",
      component: "XCircleFilledIcon",
      variant: "filled",
      source: "mcp",
      body: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M 1.13 12 a 10.88 10.88 0 1 0 21.75 0 a 10.88 10.88 0 1 0 -21.75 0 z" />',
    },
    {
      name: "heart-filled",
      component: "HeartFilledIcon",
      variant: "filled",
      source: "mcp",
      body: '<path fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd" d="M12 20s-8-5-8-11a4 4 0 0 1 8 0 4 4 0 0 1 8 0c0 6-8 11-8 11z" />',
    },
    {
      name: "volume-x-filled",
      component: "VolumeXFilledIcon",
      variant: "filled",
      source: "mcp",
      body: '<path fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd" d="M11.5 5v14L6 15H4v-6h2l5.5-4z" /><path stroke="currentColor" stroke-width="2" d="M15.5 9.5l5 5M20.5 9.5l-5 5" />',
    },
  ];

  for (const icon of cases) {
    const tsx = renderIconComponent(icon);
    const match = tsx.match(GEN_COMPONENT_RE);
    assert.ok(match, `componentRegex must match ${icon.component}`);
    assert.equal(match[1], icon.component);
    const catalogBody = genNormalizeBody(match[2]);
    assert.equal(canonicalBody(catalogBody), canonicalBody(icon.body));
  }
});

test("mergeIconsIntoSource handles add, unchanged, mcp update, builtin preservation, aliases, addOnly, and overwrite", () => {
  const baseSource = [
    `export const CheckIcon = (p: IconProps) => (`,
    `  <Icon {...p}>`,
    `    <path {...line} d="M5 12.5l4.5 4.5L19 7" />`,
    `  </Icon>`,
    `);`,
    ``,
    `export const PaneuiLogoIcon = (p: IconProps) => (`,
    `  <Icon {...p}>`,
    `    <rect {...solid} x="2" y="2" width="20" height="20" rx="4" />`,
    `  </Icon>`,
    `);`,
    ``,
    `export const PaneuiLogoMonoIcon = PaneuiLogoIcon;`,
    ``,
    `export const RocketIcon = (p: IconProps) => (`,
    `  <Icon {...p}>`,
    `    <path {...line} d="M4 12h8" />`,
    `  </Icon>`,
    `);`,
    ``,
  ].join("\n");

  const cloudIcons = [
    {
      name: "check",
      component: "CheckIcon",
      variant: "outline",
      source: "builtin",
      body: '<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7" />',
    },
    {
      name: "paneui-logo",
      component: "PaneuiLogoIcon",
      variant: "outline",
      source: "builtin",
      body: '<rect fill="currentColor" stroke="none" x="2" y="2" width="18" height="18" rx="4" />',
    },
    {
      name: "paneui-logo-mono",
      component: "PaneuiLogoMonoIcon",
      variant: "outline",
      source: "builtin",
      body: '<rect fill="currentColor" stroke="none" x="2" y="2" width="18" height="18" rx="4" />',
    },
    {
      name: "rocket",
      component: "RocketIcon",
      variant: "outline",
      source: "mcp",
      body: '<path stroke="currentColor" d="M4 12h14" />',
    },
    {
      name: "check-filled",
      component: "CheckFilledIcon",
      variant: "filled",
      source: "mcp",
      body: '<path fill="currentColor" stroke="none" d="M5 12l4 4L19 6" />',
    },
  ];

  // Default mode: appends CheckFilledIcon, updates mcp RocketIcon, preserves builtin CheckIcon (unchanged) & PaneuiLogoIcon (differing builtin) & PaneuiLogoMonoIcon (alias)
  const merged = mergeIconsIntoSource(baseSource, cloudIcons);
  assert.deepEqual(merged.added, ["CheckFilledIcon"]);
  assert.deepEqual(merged.updated, ["RocketIcon"]);
  assert.equal(merged.unchanged, 1);
  assert.deepEqual(merged.preservedBuiltin, ["PaneuiLogoIcon"]);
  assert.deepEqual(merged.skippedAliases, ["PaneuiLogoMonoIcon"]);
  assert.ok(merged.source.includes('d="M4 12h14"'));
  assert.ok(merged.source.includes("export const PaneuiLogoMonoIcon = PaneuiLogoIcon;"));
  assert.ok(merged.source.includes('width="20"'));
  assert.ok(merged.source.includes("export const CheckFilledIcon = (p: IconProps) => ("));

  // --add-only mode: skips RocketIcon update too
  const addOnly = mergeIconsIntoSource(baseSource, cloudIcons, { addOnly: true });
  assert.deepEqual(addOnly.added, ["CheckFilledIcon"]);
  assert.deepEqual(addOnly.updated, []);
  assert.deepEqual(addOnly.skipped, ["PaneuiLogoIcon", "PaneuiLogoMonoIcon", "RocketIcon"]);
  assert.ok(addOnly.source.includes('d="M4 12h8"'));

  // --overwrite mode: updates differing builtin and alias too
  const overwrite = mergeIconsIntoSource(baseSource, cloudIcons, { overwrite: true });
  assert.deepEqual(overwrite.updated, ["PaneuiLogoIcon", "PaneuiLogoMonoIcon", "RocketIcon"]);
  assert.ok(overwrite.source.includes('width="18"'));
  assert.ok(!overwrite.source.includes("export const PaneuiLogoMonoIcon = PaneuiLogoIcon;"));
});

test("validateCloudIcon accepts single-char icon names and rejects unsafe or malformed payloads", () => {
  const valid = {
    name: "safe-icon",
    component: "SafeIcon",
    variant: "filled",
    source: "mcp",
    body: '<path fill="currentColor" stroke="none" d="M2 2h20v20H2z" />',
  };
  assert.equal(validateCloudIcon(valid).component, "SafeIcon");
  assert.equal(
    validateCloudIcon({
      name: "x",
      component: "XIcon",
      variant: "outline",
      source: "builtin",
      body: '<path stroke="currentColor" d="M6 6l12 12M18 6L6 18" />',
    }).component,
    "XIcon",
  );

  const badPayloads = [
    { ...valid, component: "BadIcon = () => null; export const XIcon" },
    { ...valid, name: "Bad_Name" },
    { ...valid, body: '<script>alert(1)</script><path d="M0 0h1" />' },
    { ...valid, body: '<path onload="alert(1)" d="M0 0h1" />' },
    { ...valid, body: '<path fill="javascript:alert(1)" d="M0 0h1" />' },
    { ...valid, body: '<foreignObject width="10" height="10" />' },
    { ...valid, body: '<g><path d="M0 0h1" /></g>' },
    { ...valid, body: '<path fill="currentColor" d="M0 0{expr}" />' },
    { ...valid, body: '<path fill="red" d="M0 0h1" />' },
  ];

  for (const bad of badPayloads) {
    assert.throws(() => validateCloudIcon(bad), /Error|Disallowed|Invalid|forbidden|Unsafe|self-closing/i);
  }
});
