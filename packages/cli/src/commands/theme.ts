import { CLI_NAME } from "../meta.js"
import { runShadcn } from "../shadcn.js"
import { CliError, log } from "../ui.js"
import { address, context, emptyLock, type CommonOptions } from "../context.js"

export interface ThemeOptions extends CommonOptions {
  list?: boolean
  yes?: boolean
  dryRun?: boolean
}

/** Reinstalls the unified theme. */
export async function theme(accent: string | undefined, opts: ThemeOptions) {
  const { project, registry, lock } = context(opts)

  if (opts.list) {
    log.info("PaneUI uses a single unified theme with light and dark modes.")
    return
  }
  if (accent) {
    throw new CliError(`PaneUI uses a single unified theme; accent presets were removed. Run \`${CLI_NAME} theme\` to reinstall the theme.`)
  }
  if (!project.hasComponentsJson()) throw new CliError(`No components.json in ${project.cwd}. Run \`${CLI_NAME} init\` first.`)

  // The theme also ships lib/utils.ts, so a reinstall needs --overwrite or shadcn stops at that prompt.
  const flags = ["--overwrite", ...(opts.yes ? ["--yes"] : []), ...(opts.dryRun ? ["--dry-run"] : [])]
  await runShadcn(["add", address(project, registry, "theme"), ...flags], { cwd: project.cwd })
  if (opts.dryRun) return

  const next = emptyLock(registry, lock)
  project.writeLockfile(next)
  log.ok("Theme installed")
}
