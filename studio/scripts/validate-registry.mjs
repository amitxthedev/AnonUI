import fs from 'fs'
import path from 'path'

const root = process.cwd()
const studioRoot = fs.existsSync(path.join(root, 'src')) ? root : path.join(root, 'studio')
const repoRoot = fs.existsSync(path.join(root, 'studio')) ? root : path.dirname(root)
const registryPath = path.join(studioRoot, 'src/design-system/registry/componentRegistry.js')
const docPagePath = path.join(studioRoot, 'src/pages/components/ComponentDocPage.jsx')
const reg = fs.readFileSync(registryPath, 'utf8')
const doc = fs.readFileSync(docPagePath, 'utf8')

const entries = []
const blockRe = /\{[\s\S]*?name:\s*'([^']+)'[\s\S]*?slug:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?status:\s*'([^']+)'[\s\S]*?visibility:\s*'([^']+)'[\s\S]*?docsPath:\s*'([^']+)'[\s\S]*?\n  \},/g
let m
while ((m = blockRe.exec(reg))) {
  entries.push({ name: m[1], slug: m[2], category: m[3], status: m[4], visibility: m[5], docsPath: m[6], block: m[0] })
}

const errors = []
const slugs = new Set()
const seenRegistryIds = new Set()
for (const e of entries) {
  if (slugs.has(e.slug)) errors.push(`Duplicate slug: ${e.slug}`)
  slugs.add(e.slug)
  if (e.docsPath !== `/components/${e.slug}`) errors.push(`${e.slug}: docsPath mismatch (${e.docsPath})`)
  const pageMatch = e.block.match(/page:\s*([A-Za-z0-9_]+)/)
  if (!pageMatch) errors.push(`${e.slug}: missing page ref`)
  const ridMatch = e.block.match(/registryId:\s*'([^']+)'/)
  const rid = ridMatch ? ridMatch[1] : null
  if (rid) {
    if (seenRegistryIds.has(rid)) errors.push(`Duplicate registryId: ${rid}`)
    seenRegistryIds.add(rid)
  }
  const sourceMatches = [...e.block.matchAll(/path:\s*'([^']+)'/g)].map(x => x[1]).filter(p => p.startsWith('studio/'))
  for (const sp of sourceMatches) {
    const abs = path.join(repoRoot, sp)
    if (!fs.existsSync(abs)) errors.push(`${e.slug}: missing source file ${sp}`)
  }
  const isFoundation = ['typography', 'icons', 'grids'].includes(e.slug)
  const hasSource = sourceMatches.length > 0
  const inPreviewMap = doc.includes(`'${e.slug}':`)
  if (e.status === 'approved' && e.visibility === 'public' && !isFoundation) {
    if (!hasSource) errors.push(`${e.slug}: approved public component missing sourceFiles`)
    if (!inPreviewMap) errors.push(`${e.slug}: missing preview map entry in ComponentDocPage.jsx`)
  }
  if (isFoundation) {
    if (hasSource) errors.push(`${e.slug}: foundation should not fake sourceFiles`)
    if (inPreviewMap) errors.push(`${e.slug}: foundation should not be in previewMap`)
  }
  if (e.status !== 'approved' && hasSource && e.visibility === 'public') {
    // experimental/draft with source is allowed only if not accidentally publishable in manifest; checked below
  }
}

const rawImports = [...reg.matchAll(/import\s+\w+\s+from\s+'([^']+\?raw)'/g)].map(x => x[1])
for (const imp of rawImports) {
  const abs = path.resolve(path.dirname(registryPath), imp.replace('?raw', ''))
  if (!fs.existsSync(abs)) errors.push(`Missing raw import target: ${imp}`)
}

// catch accidental source sharing and dependency declaration drift
const sourceOwners = new Map()
for (const e of entries) {
  const sourceMatches = [...e.block.matchAll(/path:\s*'([^']+)'/g)].map(x => x[1]).filter(p => p.startsWith('studio/'))
  for (const sp of sourceMatches) {
    const base = path.basename(sp)
    const owners = sourceOwners.get(base) || []
    owners.push(e.slug)
    sourceOwners.set(base, owners)
    const abs = path.join(repoRoot, sp)
    if (fs.existsSync(abs)) {
      const src = fs.readFileSync(abs, 'utf8')
      if (src.includes("from 'motion/react'") && !e.block.includes("'motion'")) {
        errors.push(`${e.slug}: source uses motion/react but dependency not declared`)
      }
      if (src.includes("from 'lucide-react'") && !e.block.includes("'lucide-react'")) {
        errors.push(`${e.slug}: source uses lucide-react but dependency not declared`)
      }
    }
  }
}
for (const [base, owners] of sourceOwners.entries()) {
  const unique = [...new Set(owners)]
  if (unique.length > 1) errors.push(`Source file ${base} is referenced by multiple entries: ${unique.join(', ')}`)
}

// Manifest consistency checks
const manifestPaths = [
  path.join(studioRoot, 'public/registry/index.json'),
  path.join(repoRoot, 'registry/index.json'),
  path.join(studioRoot, 'src/design-system/registry/manifest.generated.json'),
]
const manifests = manifestPaths.filter(p => fs.existsSync(p)).map(p => ({ p, data: JSON.parse(fs.readFileSync(p, 'utf8')) }))
if (manifests.length === 0) {
  errors.push('Missing generated registry manifest (run build-registry-manifest.mjs)')
} else {
  const publishable = entries.filter(e => e.status === 'approved' && e.visibility === 'public' && [...e.block.matchAll(/path:\s*'([^']+)'/g)].some(x => x[1].startsWith('studio/')))
  const expectedSlugs = publishable.map(e => e.slug).sort()
  for (const { p, data } of manifests) {
    const gotSlugs = (data.components || []).map(c => c.slug).sort()
    if (JSON.stringify(gotSlugs) !== JSON.stringify(expectedSlugs)) {
      errors.push(`Manifest publishable set mismatch: ${path.relative(repoRoot,p)} expected [${expectedSlugs.join(',')}] got [${gotSlugs.join(',')}]`)
    }
    for (const c of (data.components || [])) {
      if (c.status !== 'approved' || c.visibility !== 'public') errors.push(`Manifest contains non-publishable component: ${c.slug}`)
      for (const f of (c.files || [])) {
        const abs = path.join(repoRoot, 'studio', f.path)
        if (!fs.existsSync(abs)) errors.push(`Manifest file missing on disk: ${c.slug} -> ${f.path}`)
      }
      // dependency sanity from actual source
      const sourceText = (c.files || []).map(f => {
        const abs = path.join(repoRoot, 'studio', f.path)
        return fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : ''
      }).join('\n')
      if (sourceText.includes("from 'motion/react'") && !(c.dependencies || []).includes('motion')) errors.push(`Manifest ${c.slug} missing motion dependency`)
      if (sourceText.includes("from 'lucide-react'") && !(c.dependencies || []).includes('lucide-react')) errors.push(`Manifest ${c.slug} missing lucide-react dependency`)
      if ((c.internalDependencies || []).length) {
        for (const dep of c.internalDependencies) {
          if (!data.components.some(x => x.slug === dep || x.registryId === dep)) errors.push(`Manifest ${c.slug} has unresolved internalDependency: ${dep}`)
        }
      }
    }
  }
  // reproducibility: all manifests same except generatedAt
  const norm = (d) => { const c = JSON.parse(JSON.stringify(d)); delete c.generatedAt; return JSON.stringify(c) }
  const unique = [...new Set(manifests.map(m => norm(m.data)))]
  if (unique.length !== 1) errors.push('Generated manifests are not consistent across output locations')
}

console.log(`Registry entries: ${entries.length}`)
console.log(`Approved public: ${entries.filter(e => e.status === 'approved' && e.visibility === 'public').length}`)
console.log(`Errors: ${errors.length}`)
for (const err of errors) console.log(`- ${err}`)
process.exit(errors.length ? 1 : 0)
