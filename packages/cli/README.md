# PaneUI

Find, install and update [PaneUI](https://paneui.dev) components.
Installed source files are yours to edit.

```bash
npx @taimatsu/paneui@latest init            # register @paneui in components.json, install the theme
npx @taimatsu/paneui@latest add button card # add items
npx @taimatsu/paneui@latest update          # reinstall the theme and every installed item
```

Requires Node.js 18.17 or later and a project the shadcn CLI supports (React, Tailwind CSS 4).

## Commands

| Command | What it does |
| --- | --- |
| `init` | Runs `shadcn init` if there is no `components.json`, registers `@paneui`, installs the theme. `--no-theme`; arguments after `--` go to `shadcn init`. |
| `add <items...>` | Runs `shadcn add` for the items and records them in `paneui.json`. Accepts `button`, `@paneui/button` or an item URL. `--overwrite`, `--yes`, `--path`, `--dry-run`. |
| `search [query]` | Matches name, title, description and category. `--category`, `--type`, `--all` (include hidden items), `--limit`, `--json`. |
| `list` | Every item, same options as `search`. |
| `info <item>` | Dependencies, files and where they install, and the install commands. `--json`. |
| `update` | Reinstalls the theme, then every recorded or detected item and installed template with `--overwrite`, then your icon style. `--dry-run` shows changed files and the commands; `--theme-only`; `--yes`; `--no-templates`; `--no-detect`. |
| `theme` | Reinstalls the unified theme. `--list` shows theme info. |

Every command takes `--cwd <dir>` and `--registry <url>`.

## How update finds your items

`add` writes `paneui.json` next to `components.json`.
For one release, the CLI also reads the previous configuration filename.
New writes always use `paneui.json`:


```json
{
  "items": ["button", "card"],
  "icons": "icons-custom"
}
```

Without it, `update` looks for each registry item's files where the shadcn CLI would have written them
(using your `components.json` aliases and `tsconfig.json` paths) and counts an item as installed when
the local files share at least half their lines with the registry version. The icon style is read from
`components/icons.tsx`. Installed page templates are included: reinstalling one replaces its routes, so pass `--no-templates` to leave them untouched.

`update` replaces files whole. Commit first and review the diff; `--dry-run` lists what would change.

## With the shadcn CLI

`init` adds this to `components.json`, so `npx shadcn@latest add @paneui/<name>` works too:

```json
{ "registries": { "@paneui": "https://paneui.dev/r/{name}.json" } }
```

Items added with the shadcn CLI are not in `paneui.json`, but `update` still finds them.

## Configuration

| Setting | Default |
| --- | --- |
| Registry: `--registry`, then `$PANEUI_REGISTRY`, then `registries["@paneui"]` in components.json | `https://paneui.dev/r` |
| shadcn command: `$PANEUI_SHADCN` | `npx --yes shadcn@latest` |
| Colours: `NO_COLOR`, `FORCE_COLOR` | on in a terminal |

## Development

```bash
pnpm --filter @taimatsu/paneui build
pnpm --filter @taimatsu/paneui test   # builds, then runs node:test against a mock registry
node packages/cli/dist/index.js search chart
```

Releases publish from the `cli-v*` tags (`.github/workflows/release-cli.yml`).

## License

MIT
