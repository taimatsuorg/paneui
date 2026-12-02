# Design values

Owns generated Web theme stylesheets (`styles/`).

## Generators

Run `pnpm tokens:gen` from the repository root after editing generator sources:

- `tooling/scripts/gen-theme.mjs` (using `theme-roles.mjs` and `theme-color.mjs`): writes the default colour token blocks and accent presets in `styles/globals.css`, `styles/theme-accents.css`, docs accent metadata, `accent-picker.tsx`, and theme registry entries.

Do not edit generated CSS token blocks by hand. Verify every accent preset and mode passes contrast targets with `pnpm tokens:contrast`. Self-hosted fonts live in `styles/fonts.css`.

## Radius scale

The base `--radius` is fixed at `0.5rem` (`m`), with derived tokens clamped at `--radius-max: 1rem` (`16px`).
