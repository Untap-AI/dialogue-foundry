const { rmSync } = require('fs')
const { join } = require('path')

// Render packages the app with `pnpm deploy` right after this build. pnpm fails there if it finds
// the packages this build used, or a render_deploy folder restored from Render's cache.
if (process.env.RENDER) {
  const root = join(__dirname, '../../..')

  for (const folder of ['node_modules', 'render_deploy']) {
    rmSync(join(root, folder), { recursive: true, force: true })
  }
}
