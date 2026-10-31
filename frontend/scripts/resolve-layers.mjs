// Resolve `modules.json` layer paths for both Docker and Vercel.
//
// The committed file stores Docker mount paths (`/module_layers/<name>/frontend`).
// Those directories exist in compose and in Dockerfile.prod. A Vercel build
// whose Root Directory is `frontend` does not have that mount. When the
// Docker path is absent, the same entry is resolved to the sibling checkout
// `../backend/app/modules/<name>/frontend`.
//
// A listed layer that cannot be found throws. Nuxt only warns ("Cannot
// extend config") and would otherwise publish the host routes alone.
import { existsSync, readFileSync } from 'node:fs'
import { isAbsolute, join, resolve } from 'node:path'

const MARKER = '/module_layers/'

function layerDirectory(frontendRoot, layer) {
  return isAbsolute(layer) ? layer : resolve(frontendRoot, layer)
}

function isLayer(dir) {
  return existsSync(join(dir, 'nuxt.config.ts'))
}

/**
 * @param {string} frontendRoot Directory that contains `modules.json`.
 * @param {string} layer Path stored in `modules.json`.
 * @returns {string} Path Nuxt should extend. Existing entries keep their
 * original spelling so Docker absolutes and `./module_layers` relatives
 * stay stable.
 */
export function resolveLayerPath(frontendRoot, layer) {
  const direct = layerDirectory(frontendRoot, layer)
  if (isLayer(direct)) return layer

  const idx = layer.indexOf(MARKER)
  if (idx !== -1) {
    const rest = layer.slice(idx + MARKER.length)
    const candidates = [
      resolve(frontendRoot, '..', 'backend', 'app', 'modules', rest),
      resolve(frontendRoot, 'module_layers', rest)
    ]
    const found = candidates.find(candidate => isLayer(candidate))
    if (found) return found
  }

  throw new Error(
    `[layers] Module layer not found: ${layer}. `
    + 'Docker provides this path via the /module_layers mount. '
    + 'On Vercel, keep Root Directory as frontend and enable '
    + '"Include source files outside of the Root Directory in the Build Step" '
    + 'so backend/app/modules is uploaded with the build.'
  )
}

/**
 * @param {string} frontendRoot
 * @returns {{ layers: string[], names: string[], routes: Record<string, string> }}
 */
export function loadResolvedLayers(frontendRoot) {
  const path = join(frontendRoot, 'modules.json')
  if (!existsSync(path)) {
    return { layers: [], names: [], routes: {} }
  }
  const payload = JSON.parse(readFileSync(path, 'utf8'))
  const modules = Array.isArray(payload.modules) ? payload.modules : []
  const routes = {}
  for (const mod of modules) {
    for (const route of mod.routes ?? []) routes[route] = mod.name
  }
  const listed = Array.isArray(payload.layers) ? payload.layers : []
  return {
    layers: listed.map(layer => resolveLayerPath(frontendRoot, layer)),
    names: modules.map(mod => mod.name),
    routes
  }
}
