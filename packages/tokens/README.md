# Design values

Owns generated Web theme stylesheets (`styles/`).

## Generators

Run `pnpm tokens:gen` from the repository root after editing generator sources:

- `tooling/scripts/gen-theme.mjs` (using `theme-roles.mjs` and `theme-color.mjs`): writes the unified light and dark theme token blocks in `styles/globals.css`, `OG_IMAGE_TOKENS` via `tooling/scripts/gen-og-tokens.mjs`, and the `theme` registry entry.

Do not edit generated CSS token blocks by hand. Verify every token pair passes contrast targets with `pnpm tokens:contrast`. Self-hosted fonts live in `styles/fonts.css`.

## Radius scale

The base `--radius` is fixed at `0.5rem` (`8px`) with derived circular tokens capped at `--radius-max: 1rem` (`16px`). Compact control radii clamp via `--radius-control-md` (`0.5rem` cap) and `--radius-control-sm` (`0.375rem` cap).
