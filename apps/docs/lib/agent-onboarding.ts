export const AGENT_ONBOARDING_PROMPT = `Set up PaneUI for this repo using the design skill (https://paneui.dev/skills/paneui-design/SKILL.md), the docs (https://paneui.dev/docs), and \`npx shadcn@latest\`.

Inspect my app, components.json, Tailwind setup, tokens, routes, data layer, existing components, and brand. Tell me what you will reuse and confirm the plan once before editing.

Then:

1. Add the @paneui registry with \`https://paneui.dev/r/{name}.json\`. Install @paneui/theme and the design skill with \`npx skills add taimatsuorg/paneui --skill paneui-design\`, using my existing package manager.
2. Read the skill and relevant component docs. Install suitable PaneUI items with \`npx shadcn@latest add @paneui/<actual-item-name>\`; do not duplicate existing primitives.
3. Build one polished page using my routes, data, and conventions. Include relevant loading, empty, error, and populated states. Follow PaneUI rules for tokens, density, Base UI, icons, radii, focus, responsiveness, reduced motion, and light/dark modes. Match my brand through CSS variables.
4. Keep source editable and follow my localization and state patterns. Do not invent backend services, expose secrets, or change unrelated, CI, release, or deployment files.
5. Run the repo's typecheck, relevant lint, tests, and build, plus generated-artifact and Markdown audits when applicable. Fix failures caused by your changes.

Report the preview route, changed files, installed items, check results, and anything left for me. Never delete or overwrite existing work without asking.`
