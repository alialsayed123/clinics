// Fail the production build before Nuxt starts when a module layer listed
// in modules.json cannot be resolved. Nuxt itself only warns and continues.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'

import { loadResolvedLayers } from './resolve-layers.mjs'

const frontendRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const modulesJson = join(frontendRoot, 'modules.json')

if (!existsSync(modulesJson)) {
  console.error('[layers] frontend/modules.json is missing. Refusing to build host pages only.')
  process.exit(1)
}

const { layers, names } = loadResolvedLayers(frontendRoot)
if (layers.length === 0) {
  console.error('[layers] frontend/modules.json lists no module layers. Refusing to build host pages only.')
  process.exit(1)
}

console.log(`[layers] ${layers.length} module layers resolved (${names.join(', ')})`)
for (const layer of layers) console.log(`[layers] ${layer}`)
