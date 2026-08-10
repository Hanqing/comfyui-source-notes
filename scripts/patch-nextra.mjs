import { readFile, writeFile } from 'node:fs/promises'

// Nextra 4.6.1 currently validates LayoutPropsSchema after destructuring
// children, although the schema still requires that field. Keep the fix local
// and deterministic so npm ci behaves the same on CI and on a developer machine.
const file = new URL('../node_modules/nextra-theme-docs/dist/layout.js', import.meta.url)
let source = await readFile(file, 'utf8')
const broken = 'LayoutPropsSchema.safeParse(themeConfig)'
const fixed = 'LayoutPropsSchema.safeParse({ children, ...themeConfig })'

if (source.includes(broken) && !source.includes(fixed)) {
  source = source.replace(broken, fixed)
  await writeFile(file, source)
}
