#!/usr/bin/env node
/**
 * Expand every documented demo into an installable, hidden registry item:
 * the default demo is <component>-1, followed by docs examples in their authored order.
 * The source manifest stays curated; registry.generated.json is the build input.
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const manifestPath = path.join(root, "packages/registry/registry.json")
const registry = JSON.parse(fs.readFileSync(manifestPath, "utf8"))
const ns = `@${registry.name}`

const readDoc = (name) => {
  const file = path.join(root, `apps/docs/content/docs/${name}.ts`)
  if (!fs.existsSync(file)) return undefined
  const source = fs.readFileSync(file, "utf8")
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const module = { exports: {} }
  new Function("exports", "require", "module", output)(module.exports, () => ({}), module)
  return module.exports.default
}

const packageName = (specifier) => specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0]
const unique = (values) => [...new Set(values)]
const variants = []

for (const item of registry.items) {
  if (!["registry:ui", "registry:block"].includes(item.type) || item.meta?.category === "Templates") continue
  const doc = readDoc(item.name)
  const defaultPath = `apps/docs/registry/examples/${item.name}-demo.tsx`
  const sources = []
  if (fs.existsSync(path.join(root, defaultPath))) sources.push({ path: defaultPath, title: "Default" })
  for (const example of doc?.examples ?? []) {
    const file = `apps/docs/registry/examples/${item.name}/${example.id}.tsx`
    if (!fs.existsSync(path.join(root, file))) throw new Error(`${item.name}: missing example ${file}`)
    sources.push({ path: file, title: example.title?.en ?? example.id })
  }

  for (const [index, source] of sources.entries()) {
    const name = `${item.name}-${index + 1}`
    const code = fs.readFileSync(path.join(root, source.path), "utf8")
    const imports = ts.preProcessFile(code).importedFiles.map((entry) => entry.fileName)
    const dependencies = [...(item.dependencies ?? [])]
    const registryDependencies = [`${ns}/${item.name}`]
    const files = [{ path: source.path, type: "registry:component", target: `components/${name}.tsx` }]
    let needsLocale = false

    for (const specifier of imports) {
      if (specifier === "@/lib/site-locale") {
        needsLocale = true
        continue
      }
      const component = specifier.match(/^@paneui\/ui\/components\/([^/]+)/)?.[1]
      const block = specifier.match(/^@paneui\/ui\/blocks\/([^/]+)/)?.[1]
      if (component || block) {
        registryDependencies.push(`${ns}/${component ?? block}`)
        continue
      }
      if (specifier === "@paneui/ui/lib/utils") {
        registryDependencies.push(`${ns}/utils`)
        continue
      }
      if (specifier.startsWith(".") || specifier.startsWith("@paneui/ui/")) continue
      if (specifier.startsWith("@/")) throw new Error(`${name}: non-portable import ${specifier}`)
      if (specifier === "react" || specifier === "react-dom" || specifier.startsWith("react/")) continue
      dependencies.push(packageName(specifier))
    }

    if (needsLocale) {
      registryDependencies.push(`${ns}/locale-provider`)
      files.push({ path: "packages/registry/files/variant-locale.tsx", type: "registry:component", target: "lib/variant-locale.tsx" })
    }

    variants.push({
      name,
      type: "registry:block",
      title: `${item.title ?? item.name} ${index + 1}`,
      description: `${source.title} variant of ${item.title ?? item.name}.`,
      dependencies: unique(dependencies).sort(),
      registryDependencies: unique(registryDependencies),
      files,
      meta: { ...(item.meta ?? {}), hidden: true, variantOf: item.name, variant: index + 1 },
    })
  }
}

const generated = { ...registry, items: [...registry.items, ...variants] }
const generatedPath = path.join(root, "packages/registry/registry.generated.json")
fs.writeFileSync(generatedPath, JSON.stringify(generated, null, 2) + "\n")

// Remove published variants whose source demo was renamed or deleted.
const names = new Set(variants.map((item) => item.name))
const outputDir = path.join(root, "apps/docs/public/r")
for (const file of fs.readdirSync(outputDir)) {
  if (!file.endsWith(".json") || file === "registry.json") continue
  const item = JSON.parse(fs.readFileSync(path.join(outputDir, file), "utf8"))
  if (item.meta?.variantOf && !names.has(item.name)) fs.rmSync(path.join(outputDir, file))
}

console.log(`registry-variants: ${variants.length} installable variants from ${new Set(variants.map((item) => item.meta.variantOf)).size} components`)
