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
  entries.push({ name:m[1], slug:m[2], category:m[3], status:m[4], visibility:m[5], docsPath:m[6], block:m[0] })
}

const errors = []
const slugs = new Set()
for (const e of entries) {
  if (slugs.has(e.slug)) errors.push(`Duplicate slug: ${e.slug}`)
  slugs.add(e.slug)
  if (e.docsPath !== `/components/${e.slug}`) errors.push(`${e.slug}: docsPath mismatch (${e.docsPath})`)
  const pageMatch = e.block.match(/page:\s*([A-Za-z0-9_]+)/)
  if (!pageMatch) errors.push(`${e.slug}: missing page ref`)
  const sourceMatches = [...e.block.matchAll(/path:\s*'([^']+)'/g)].map(x=>x[1]).filter(p=>p.startsWith('studio/'))
  for (const sp of sourceMatches) {
    const abs = path.join(repoRoot, sp)
    if (!fs.existsSync(abs)) errors.push(`${e.slug}: missing source file ${sp}`)
  }
  const isFoundation = ['typography','icons','grids'].includes(e.slug)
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
}

const rawImports = [...reg.matchAll(/import\s+\w+\s+from\s+'([^']+\?raw)'/g)].map(x=>x[1])
for (const imp of rawImports) {
  // resolve relative to registry file
  const abs = path.resolve(path.dirname(registryPath), imp.replace('?raw',''))
  if (!fs.existsSync(abs)) errors.push(`Missing raw import target: ${imp}`)
}

// catch accidental source sharing (e.g. Accordion pointing to Dropdown.jsx)
const sourceOwners = new Map()
for (const e of entries) {
  const sourceMatches = [...e.block.matchAll(/path:\s*'([^']+)'/g)].map(x=>x[1]).filter(p=>p.startsWith('studio/'))
  for (const sp of sourceMatches) {
    const base = path.basename(sp)
    const owners = sourceOwners.get(base) || []
    owners.push(e.slug)
    sourceOwners.set(base, owners)
    // dependency sanity check
    const abs = path.join(repoRoot, sp)
    if (fs.existsSync(abs)) {
      const src = fs.readFileSync(abs,'utf8')
      if (src.includes("from 'motion/react'") && !e.block.includes("'motion'")) {
        errors.push(`${e.slug}: source uses motion/react but dependency not declared`)
      }
      if (src.includes("from 'lucide-react'") && !e.block.includes("'lucide-react'")) {
        // lucide icons are common peer-like import; warn only if not mentioned anywhere (allow)
      }
    }
  }
}
for (const [base, owners] of sourceOwners.entries()) {
  const unique = [...new Set(owners)]
  if (unique.length > 1) errors.push(`Source file ${base} is referenced by multiple entries: ${unique.join(', ')}`)
}

console.log(`Registry entries: ${entries.length}`)
console.log(`Approved public: ${entries.filter(e=>e.status==='approved'&&e.visibility==='public').length}`)
console.log(`Errors: ${errors.length}`)
for (const err of errors) console.log(`- ${err}`)
process.exit(errors.length ? 1 : 0)
