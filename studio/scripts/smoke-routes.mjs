import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'

const root = process.cwd()
const studioRoot = fs.existsSync(path.join(root, 'src')) ? root : path.join(root, 'studio')
const registryPath = path.join(studioRoot, 'src/design-system/registry/componentRegistry.js')
const reg = fs.readFileSync(registryPath, 'utf8')
const slugs = [...reg.matchAll(/slug:\s*'([^']+)'/g)].map(m=>m[1])
const routes = ['/', '/components', ...slugs.map(s=>`/components/${s}`)]

const port = 4179
const server = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort'], {
  cwd: studioRoot,
  stdio: ['ignore', 'pipe', 'pipe'],
  shell: process.platform === 'win32'
})

let out = ''
server.stdout.on('data', d => { out += d.toString() })
server.stderr.on('data', d => { out += d.toString() })

async function waitForReady() {
  const start = Date.now()
  while (Date.now() - start < 30000) {
    if (out.includes('Local:') || out.includes(String(port))) return
    await new Promise(r=>setTimeout(r, 250))
  }
  throw new Error('Preview server did not start\n' + out)
}

try {
  await waitForReady()
  const base = `http://localhost:${port}`
  let failed = 0
  for (const route of routes) {
    try {
      const res = await fetch(base + route)
      const text = await res.text()
      const ok = res.status === 200 && text.includes('<div id="root">')
      console.log(`${ok ? 'OK' : 'FAIL'} ${res.status} ${route}`)
      if (!ok) failed++
    } catch (e) {
      console.log(`FAIL ERR ${route} ${e.message}`)
      failed++
    }
  }
  console.log(`Checked ${routes.length} routes. Failures: ${failed}`)
  process.exit(failed ? 1 : 0)
} finally {
  server.kill()
}
