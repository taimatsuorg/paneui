# Review

Every row below traces to a settled decision (`D-###` in [`DECISIONS.md`](DECISIONS.md)) or a recorded incident (`P-###` in [`POSTMORTEMS.md`](POSTMORTEMS.md)). Answer each applicable row with what you ran or inspected (or note why not applicable).

## Every change

| Check | Source |
| --- | --- |
| Default design, icon, and copy rules apply without external conflicting skills (`pnpm design:check` reports 0 errors). | `← D-001, D-003` |
| No raw palette/hex colours, restyled consumer components, `rounded-4xl`/`5xl`, or radii above the cap (`1rem` / `16px`). | `← D-003, D-018` |
| Third-party names or provenance phrases (`inspired by`, `port of`, etc.) appear only in `THIRD_PARTY_NOTICES.md`. | `← D-004` |
| Theme CSS (`globals.css`) is regenerated via `pnpm tokens:gen` (Node `.mjs` generators, zero `.py`) and passes `pnpm tokens:contrast`. | `← D-002, D-012, D-014, D-018` |
| Default `--radius` uses `0.5rem` (`8px`, capped at `--radius-max: 1rem` / `16px`) with circular corners, clamped compact controls, and no `data-accent`, `data-radius`, `data-style="paper"`, squircle overrides, or `@property` rules that break idempotent CLI merges. | `← P-001, P-003, D-012, D-014, D-018` |
| Nested surfaces use `frame-*` + `rounded-inner` (re-check with `pnpm audit:radius` if padding/radii changed) and never combine `frame-inner` + `rounded-inner` on the same element. | `← D-003, P-004` |
| Registry items point at workspace sources, rewrite imports/targets cleanly (`pnpm registry:build`), and pass `pnpm registry:test` (including dynamic `--font-*` upgrade-check tests). | `← D-005, P-002` |
| `packages/core` stays free of DOM/Native imports (`pnpm --filter @paneui/core typecheck`) and docs routes stay clean. | `← D-006, D-014` |
| Docs changes use library chrome components (`SiteShell`, `PreviewCodeCard`, `DocLayout`), run `pnpm docs:gen` / `pnpm build`, and exit 0 on `pnpm docs:md:audit`. | `← D-007, D-018` |
| Brand marks use named `@ridemountainpig/svgl-react` imports via `BrandIcon`; UI icons use `*Icon` named imports from `lucide-react` (`:where(svg.lucide)` stroke tier); registry items use `Components`, `Blocks`, or `Screens`; title/card icons stay bare without `IconChip`. | `← D-008, D-014, D-019, D-020` |
| Homepage `/` stays a sidebar-free 2/3 Hero + 3 entry cards pointing to dedicated sidebar-free Bento views (`/components`, `/blocks`, `/screens`), and `/docs/*` pages render the right-rail node-dot `Outline` (no arrow indicator). | `← D-020` |
| Input zoom protection uses the global iOS `@supports (-webkit-touch-callout: none)` rule in CSS tokens rather than an exported `IosZoomLock` wrapper, with `WheelPicker`, `Button` `shape="pill"`/`ButtonArrow`, and `Accordion` default trigger `IconChip` removed. | `← D-016` |
| Desktop/app sidebars and shells compose self-contained `@paneui/app-shell` primitives (`floating` / `inset` / `split`, `AppShellSidebar*`, `AppShellRail*`) with `@paneui/animated-sidebar` and `@paneui/ai-sidebar` removed. | `← D-017` |
| Interactive controls account for active/dragged bounds (fills, shadows, focus rings) and leave overlay/margin wrappers non-blocking (`pointer-events-none`). | `← P-005` |
| Change targets `dev` (or `hotfix/*` on `main`), follows Conventional Commits, and updated touched module docs alongside code. | `← D-010, D-021` |

## By kind

- **Fix** — Reproduce on the affected surface, fix sibling components/examples sharing the pattern, and add a regression check or test.
- **Feature** — Exercise empty, loading, error, light/dark, and RTL states; add docs content, examples, and registry entry; verify shared `@paneui/core` boundaries where used.
- **Refactor** — Keep public `/r/<name>.json` names, exports, and runtime behaviour unchanged; verify with build + tests.
- **Docs** — Run `pnpm docs:gen`, `pnpm build`, and `pnpm docs:md:audit`; verify all touched links resolve on disk.
- **Dependency** — Document why existing packages cannot serve it, check licence, pin semver range, and record attribution in `THIRD_PARTY_NOTICES.md`.
- **Release** — Bump `packages/cli/package.json`, pass `pnpm cli:test`, tag `cli-vX.Y.Z` so `.github/workflows/release-cli.yml` publishes via OIDC.

## Refuse, or stop the merge, when

- A decision in [`DECISIONS.md`](DECISIONS.md) is reversed without owner approval.
- A generated file (`index.generated.ts`, `examples.generated.tsx`, `public/r/`, token CSS blocks) is left stale or out of sync.
- `pnpm design:check`, `pnpm design:test`, `pnpm registry:test`, `pnpm cli:test`, or `pnpm docs:md:audit` fails on touched scope.
- A claim cites a test or command that was not executed after the final edit.

## UI and visual changes

Inspect rendered output in both light and dark modes (`pnpm dev` or `pnpm build` preview), check the default radius (`0.5rem`, capped at `1rem` / `16px`) across controls, inset containers, and Bento cards, and run `pnpm audit:radius` against a fresh static export whenever nested padding or radii change.
