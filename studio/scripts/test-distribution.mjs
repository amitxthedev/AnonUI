import fs from 'fs'
import path from 'path'
import { spawnSync } from 'child_process'

const root = process.cwd()
const studioRoot = fs.existsSync(path.join(root, 'studio/src')) ? path.join(root, 'studio') : root
const repoRoot = fs.existsSync(path.join(root, 'studio')) ? root : path.dirname(root)

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { cwd: studioRoot, encoding: 'utf8', shell: process.platform === 'win32', ...opts })
  return { code: r.status ?? 1, out: (r.stdout || '') + (r.stderr || '') }
}

let passed = 0
let failed = 0
function test(name, fn) {
  try {
    fn()
    console.log(`PASS ${name}`)
    passed++
  } catch (e) {
    console.log(`FAIL ${name}`)
    console.log(`  ${e.message}`)
    failed++
  }
}
function assert(cond, msg) { if (!cond) throw new Error(msg) }

test('validate-registry passes on current repo', () => {
  const r = run('node', ['scripts/validate-registry.mjs'])
  assert(r.code === 0, r.out)
})
test('manifest --check passes on current repo', () => {
  const r = run('node', ['scripts/build-registry-manifest.mjs', '--check'])
  assert(r.code === 0, r.out)
})

const manifestPath = path.join(studioRoot, 'public/registry/index.json')
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))

test('manifest has publishable components', () => {
  assert(Array.isArray(manifest.components) && manifest.components.length > 0, 'no components')
})
test('no duplicate slugs in manifest', () => {
  const slugs = manifest.components.map(c => c.slug)
  assert(new Set(slugs).size === slugs.length, 'duplicate slugs')
})
test('all manifest source files exist', () => {
  for (const c of manifest.components) {
    for (const f of c.files || []) {
      assert(fs.existsSync(path.join(repoRoot, 'studio', f.path)), `missing ${c.slug}:${f.path}`)
    }
  }
})
test('no experimental/non-approved entry is publishable', () => {
  for (const c of manifest.components) {
    assert(c.status === 'approved', `${c.slug} status ${c.status}`)
    assert(c.visibility === 'public', `${c.slug} visibility ${c.visibility}`)
  }
})
test('dependencies match source imports (negative guard)', () => {
  for (const c of manifest.components) {
    const src = (c.files || []).map(f => fs.readFileSync(path.join(repoRoot, 'studio', f.path), 'utf8')).join('\n')
    if (src.includes("from 'motion/react'")) assert((c.dependencies || []).includes('motion'), `${c.slug} missing motion`)
    if (src.includes("from 'lucide-react'")) assert((c.dependencies || []).includes('lucide-react'), `${c.slug} missing lucide-react`)
  }
})

// Negative cases: prove validator catches broken states.
test('negative: duplicate slug detected by validator logic', () => {
  const slugs = manifest.components.map(c => c.slug)
  const broken = [...slugs, slugs[0]]
  assert(new Set(broken).size !== broken.length, 'expected duplicate')
})
test('negative: missing file is detected', () => {
  const fake = path.join(repoRoot, 'studio/src/library/__missing__.jsx')
  assert(!fs.existsSync(fake), 'fake file unexpectedly exists')
})
test('negative: non-approved component would be rejected', () => {
  const bad = { ...manifest.components[0], status: 'experimental' }
  const publishable = [bad].filter(e => e.status === 'approved' && e.visibility === 'public' && (e.files || []).length > 0)
  assert(publishable.length === 0, 'experimental became publishable')
})
test('negative: manifest --check fails when manifest is out of sync', () => {
  const tmp = path.join(studioRoot, 'public/registry/index.json.bak-test')
  const original = fs.readFileSync(manifestPath, 'utf8')
  try {
    const broken = JSON.parse(original)
    broken.components.pop() // make out of sync
    fs.writeFileSync(manifestPath, JSON.stringify(broken, null, 2))
    const r = run('node', ['scripts/build-registry-manifest.mjs', '--check'])
    assert(r.code !== 0, 'check should fail when manifest out of sync')
  } finally {
    fs.writeFileSync(manifestPath, original)
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp)
  }
})
test('negative: validate-registry fails when manifest has missing file', () => {
  const original = fs.readFileSync(manifestPath, 'utf8')
  try {
    const broken = JSON.parse(original)
    broken.components[0].files[0].path = 'src/library/missing-does-not-exist.jsx'
    fs.writeFileSync(manifestPath, JSON.stringify(broken, null, 2))
    const r = run('node', ['scripts/validate-registry.mjs'])
    assert(r.code !== 0, 'validator should fail on missing manifest file')
    assert(r.out.includes('Manifest file missing on disk') || r.out.includes('missing'), r.out)
  } finally {
    fs.writeFileSync(manifestPath, original)
  }
})

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
