# PaneUI

React components you own and edit.

[Docs and previews](https://paneui.dev)

## Install

Start in a React project with Tailwind CSS 4:

```bash
npx @taimatsu/paneui@latest init
npx @taimatsu/paneui@latest add button card
```

The CLI writes source files into your project and records installs in `paneui.json`.

You can also register the namespace in `components.json`:

```json
{ "registries": { "@paneui": "https://paneui.dev/r/{name}.json" } }
```

```bash
npx shadcn@latest add @paneui/theme @paneui/button
```

See the [CLI guide](packages/cli/README.md) for updates and theme options.

## Templates

Start an app from a template:

```bash
pnpm dlx shadcn@latest init -d -n my-app https://paneui.dev/r/saas.json
```

[Browse templates](https://paneui.dev/#templates).

## Development

```bash
pnpm install
pnpm typecheck
pnpm design:check
pnpm design:test
pnpm registry:test
pnpm cli:test
pnpm docs:gen
```

Applications live in `apps/`; shared source and distribution packages live in `packages/`.
The desktop app installs separately in `apps/desktop`.

Read [AGENTS.md](AGENTS.md) and [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) before making changes.

## Workspace

| Path | Responsibility |
| --- | --- |
| `apps/docs` | Web docs, live examples and templates ([docs](apps/docs/README.md)) |
| `apps/desktop` | Desktop shell with its own install ([docs](apps/desktop/README.md)) |
| `packages/ui` | Web component source ([docs](packages/ui/README.md)) |
| `packages/tokens` | Design values and theme styles ([docs](packages/tokens/README.md)) |
| `packages/core` | Platform-independent React state and hooks ([docs](packages/core/README.md)) |
| `packages/registry` | Registry metadata and source publication ([docs](packages/registry/README.md)) |
| `packages/cli` | Component installer ([docs](packages/cli/README.md)) |
| `tooling` | Generators, checks and shared configuration ([docs](tooling/README.md)) |

```bash
pnpm dev              # Web docs
pnpm typecheck        # Check all workspace packages
pnpm registry:test    # Verify registry source portability
```

## Deployment

Cloudflare Pages connects directly to this Git repository and builds the docs
site and registry on each push in one Pages project.
Set it up once in the Cloudflare dashboard:

1. Open **Workers & Pages**, create a **Pages** project, and choose **Connect to
   Git**. Authorize access to this repository and select it.
2. Configure the build:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | `None` |
   | Root directory | Repository root (leave empty) |
   | Build command | `pnpm build:cloudflare` |
   | Build output directory | `apps/docs/out` |

3. Set these environment variables for both production and preview builds:

   | Variable | Value |
   | --- | --- |
   | `NODE_VERSION` | `24` (matches `.node-version`) |
   | `PNPM_VERSION` | `12.9.1` (match `packageManager` in `package.json`) |
   | `SITE_URL` | `https://paneui.dev` (your production domain) |

4. Save and deploy. The build generates registry files, exports the site to
   `apps/docs/out/`, and generates and audits the Markdown docs. Pushes to `main` update
   production; enable preview branches to deploy other branches automatically.

One project publishes the complete `apps/docs/out` directory. No
global SPA rewrite is added, so missing Web routes retain the Web 404 page.

To build and preview the exported site locally:

```bash
pnpm build:cloudflare
pnpm dlx wrangler@4 pages dev apps/docs/out
```

See the [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/)
and [build environment settings](https://developers.cloudflare.com/pages/configuration/build-image/).

## License

[MIT](LICENSE), © 2026 Wang Qinyang.
See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for notices.
