# PaneUI

React component registry (`@paneui/*`), Astro docs site, and `@taimatsu/paneui` CLI in a pnpm workspace.

Read [`.agents/skills/paneui-design/SKILL.md`](.agents/skills/paneui-design/SKILL.md) before creating components or composing blocks, layouts, and pages.

## Workspace

- `packages/ui` — Web components, blocks, and utilities (`lucide-react` icons, Base UI primitives)
- `packages/tokens` — Unified CSS theme tokens (`styles/globals.css`)
- `packages/core` — Platform-independent types and state
- `packages/registry` — `registry.json` manifest, source rewriter, and tests
- `packages/cli` — `@taimatsu/paneui` npm CLI
- `apps/docs` — Astro docs site, demos, examples, templates, and `/docs/*.md`
- `tooling` — Theme, docs, and registry generators

## Commands

| Task | Command |
| --- | --- |
| Dev server | `pnpm dev` |
| Regenerate | `pnpm tokens:gen`, `pnpm docs:gen`, `pnpm registry:build` |
| Tests & contrast | `pnpm registry:test && pnpm cli:test && pnpm test:locales && pnpm test:labels && pnpm test:highlight && pnpm tokens:contrast` |
| Typecheck | `pnpm typecheck` |
| Lint changed | `pnpm exec eslint <changed-files>` |
| Build & MD audit | `pnpm build && pnpm docs:md:audit` |

## Conventions

- Make the smallest complete change and regenerate derived artifacts (`docs:gen`, `registry:build`, `tokens:gen`) whenever their inputs change.
- Follow [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) for branches (`dev`) and commits.
- Ask the owner before changing `.github/workflows/*`, CLI releases (`cli-v*`), direct `main` commits, or `THIRD_PARTY_NOTICES.md`.
