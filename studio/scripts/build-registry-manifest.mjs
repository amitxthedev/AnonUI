import fs from 'fs'
import path from 'path'

const cwd = process.cwd()
const studioRoot = fs.existsSync(path.join(cwd, 'studio/src')) ? path.join(cwd, 'studio') : (fs.existsSync(path.join(cwd, 'src')) ? cwd : cwd)
const repoRoot = fs.existsSync(path.join(cwd, 'studio')) ? cwd : path.dirname(cwd)
const registryPath = path.join(studioRoot, 'src/design-system/registry/componentRegistry.js')
const src = fs.readFileSync(registryPath, 'utf8')

// crude but stable parse by splitting entry blocks
const norm = src.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
const blocks = norm.split(/\n  \{\n/).slice(1).map(b => '{\n' + b.split(/\n  \},/)[0] + '\n}')
function pick(re, s) { const m = s.match(re); return m ? m[1] : null }

const entries = []
for (const b of blocks) {
  const name = pick(/name:\s*'([^']+)'/, b)
  const slug = pick(/slug:\s*'([^']+)'/, b)
  if (!name || !slug) continue
  const category = pick(/category:\s*'([^']+)'/, b)
  const description = pick(/description:\s*'([^']+)'/, b)
  const status = pick(/status:\s*'([^']+)'/, b)
  const visibility = pick(/visibility:\s*'([^']+)'/, b)
  const docsPath = pick(/docsPath:\s*'([^']+)'/, b)
  const registryIdRaw = pick(/registryId:\s*'([^']+)'/, b)
  const depsBlock = b.match(/dependencies:\s*\[([^\]]*)\]/)
  const dependencies = depsBlock ? [...depsBlock[1].matchAll(/'([^']+)'/g)].map(m => m[1]) : []
  const sourceFiles = [...b.matchAll(/\{\s*name:\s*'([^']+)',\s*path:\s*'([^']+)'/g)].map(m => ({ name: m[1], path: m[2] }))
  entries.push({ name, slug, category, description, status, visibility, docsPath, registryId: registryIdRaw || null, dependencies, sourceFiles })
}

const publishable = entries.filter(e => e.status === 'approved' && e.visibility === 'public' && e.sourceFiles.length > 0)
const checkMode = process.argv.includes('--check')
const manifest = {
  $schema: 'https://anonui.local/schema/registry.json',
  name: 'anonui',
  version: '0.0.0',
  generatedAt: new Date().toISOString(),
  distribution: { primary: 'copy-source', registry: 'static-json', npm: { published: false, packageName: null } },
  components: publishable.map(e => {
    const files = e.sourceFiles.map(f => {
      const abs = path.join(repoRoot, f.path)
      const raw = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null
      const content = raw ? raw.replace(/\r\n/g, '\n') : null
      return { name: f.name, path: f.path.replace(/^studio\//, ''), target: `src/components/anonui/${f.name}`, size: content ? Buffer.byteLength(content, 'utf8') : null, content }
    })
    const all = files.map(f => f.content || '').join('\n')
    const deps = new Set(e.dependencies)
    if (all.includes("from 'motion/react'")) deps.add('motion')
    if (all.includes("from 'lucide-react'")) deps.add('lucide-react')
    return {
      name: e.name,
      slug: e.slug,
      registryId: e.registryId || e.slug,
      category: e.category,
      description: e.description,
      status: e.status,
      visibility: e.visibility,
      version: '0.0.0',
      docsPath: e.docsPath,
      dependencies: [...deps].sort(),
      peerDependencies: ['react', 'react-dom'],
      internalDependencies: [],
      files: files.map(({ content, ...rest }) => rest),
      tailwind: { required: true, version: '>=4.0.0', contentHint: 'Include copied component files in Tailwind @source/content scanning.' },
      css: { required: [], recommended: ['focus-visible outline', 'prefers-reduced-motion baseline'] },
      install: {
        copySource: { supported: true, notes: 'Copy listed files into your project and adjust import paths as needed.' },
        registry: { supported: true, manifest: `/registry/components/${e.slug}.json` },
        npm: { supported: false, package: null }
      }
    }
  })
}

function normalizeForCheck(obj){
  const copy = JSON.parse(JSON.stringify(obj))
  delete copy.generatedAt
  return JSON.stringify(copy, null, 2)
}

const targets = [
  path.join(studioRoot, 'public/registry'),
  path.join(repoRoot, 'registry'),
]
const srcTarget = path.join(studioRoot, 'src/design-system/registry')

if (checkMode) {
  let ok = true
  for (const outDir of targets) {
    const p = path.join(outDir, 'index.json')
    if (!fs.existsSync(p)) { console.error(`Missing manifest: ${p}`); ok = false; continue }
    const existing = JSON.parse(fs.readFileSync(p,'utf8'))
    if (normalizeForCheck(existing) !== normalizeForCheck(manifest)) {
      console.error(`Manifest out of date: ${p}`)
      ok = false
    }
  }
  const srcManifest = path.join(srcTarget, 'manifest.generated.json')
  if (!fs.existsSync(srcManifest)) { console.error(`Missing manifest: ${srcManifest}`); ok = false }
  else {
    const existing = JSON.parse(fs.readFileSync(srcManifest,'utf8'))
    if (normalizeForCheck(existing) !== normalizeForCheck(manifest)) { console.error(`Manifest out of date: ${srcManifest}`); ok = false }
  }
  if (!ok) process.exit(1)
  console.log(`Manifest check passed: ${manifest.components.length} publishable components`)
} else {
  for (const outDir of targets) {
    const compDir = path.join(outDir, 'components')
    fs.mkdirSync(compDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(manifest, null, 2))
    for (const c of manifest.components) fs.writeFileSync(path.join(compDir, `${c.slug}.json`), JSON.stringify(c, null, 2))
  }
  fs.mkdirSync(srcTarget, { recursive: true })
  fs.writeFileSync(path.join(srcTarget, 'manifest.generated.json'), JSON.stringify(manifest, null, 2))
  // keep local package workspace proof in sync (source files only)
  const pkgSrc = path.join(repoRoot, 'packages/anonui/src')
  fs.mkdirSync(pkgSrc, { recursive: true })
  for (const c of manifest.components) {
    for (const f of c.files) {
      const abs = path.join(repoRoot, 'studio', f.path)
      if (fs.existsSync(abs)) fs.copyFileSync(abs, path.join(pkgSrc, f.name))
    }
  }
  console.log(`Wrote manifest: ${manifest.components.length} publishable components`)
}
for (const c of manifest.components) console.log(`- ${c.slug} (${c.files.length} files) deps=[${c.dependencies.join(',')}]`)
