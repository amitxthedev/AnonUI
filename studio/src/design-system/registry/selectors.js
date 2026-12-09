import { componentRegistry } from './componentRegistry.js'
import { categoryRegistry, categoryMap } from './categoryRegistry.js'

const STATUS_ORDER = { approved: 0, experimental: 1, draft: 2, deprecated: 3 }

function byOrder(a, b) {
  const catA = categoryMap[a.category]?.order ?? 999
  const catB = categoryMap[b.category]?.order ?? 999
  if (catA !== catB) return catA - catB
  if ((a.order ?? 999) !== (b.order ?? 999)) return (a.order ?? 999) - (b.order ?? 999)
  return (a.name || '').localeCompare(b.name || '')
}

export function isPublicEntry(entry) {
  return entry?.status === 'approved' && entry?.visibility === 'public'
}

export function isDevDiscoverableEntry(entry) {
  if (!entry || entry.visibility === 'hidden') return false
  if (entry.status === 'approved') return true
  // Experimental/draft/deprecated are discoverable in development only.
  return import.meta.env.DEV && ['experimental', 'draft', 'deprecated'].includes(entry.status)
}

export function isRoutableEntry(entry) {
  return isDevDiscoverableEntry(entry) && !!entry.slug && !!entry.page
}

export function getAllEntries() {
  return [...componentRegistry].sort(byOrder)
}

export function getPublicEntries() {
  return getAllEntries().filter(isPublicEntry)
}

export function getDiscoverableEntries() {
  return getAllEntries().filter(isDevDiscoverableEntry)
}

export function getRoutableEntries() {
  return getAllEntries().filter(isRoutableEntry)
}

export function getEntryBySlug(slug) {
  return componentRegistry.find((entry) => entry.slug === slug) || null
}

export function getPublicEntryBySlug(slug) {
  const entry = getEntryBySlug(slug)
  return entry && isPublicEntry(entry) ? entry : null
}

export function getRoutableEntryBySlug(slug) {
  const entry = getEntryBySlug(slug)
  return entry && isRoutableEntry(entry) ? entry : null
}

export function getEntriesByCategory(categoryId, { publicOnly = true } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source.filter((entry) => entry.category === categoryId)
}

export function getNavGroups({ publicOnly = !import.meta.env.DEV, canonical = false } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  const groups = [...categoryRegistry]
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((category) => ({
      id: category.id,
      label: category.label,
      description: category.description,
      defaultOpen: category.defaultOpen ?? true,
      items: source
        .filter((entry) => entry.category === category.id)
        .sort(byOrder)
        .map((entry) => ({
          id: entry.slug,
          label: entry.name,
          icon: entry.icon,
          status: entry.status,
          to: canonical ? getCanonicalDocPath(entry) : getDesignSystemPath(entry),
        })),
    }))
    .filter((group) => group.items.length > 0)

  return [
    {
      id: 'installation',
      label: 'Installation',
      description: 'Install and use AnonUI.',
      defaultOpen: true,
      items: [
        {
          id: 'getting-started',
          label: 'Getting started',
          status: 'approved',
          to: '/getting-started',
        },
      ],
    },
    ...groups,
  ]
}

export function getFooterGroups({ publicOnly = true, canonical = false } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return [...categoryRegistry]
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((category) => ({
      title: category.label,
      links: source
        .filter((entry) => entry.category === category.id)
        .sort(byOrder)
        .map((entry) => ({
          label: entry.name,
          to: canonical ? getCanonicalDocPath(entry) : getDesignSystemPath(entry),
          status: entry.status,
        })),
    }))
    .filter((group) => group.links.length > 0)
}

export function getComponentCount({ publicOnly = true } = {}) {
  return (publicOnly ? getPublicEntries() : getDiscoverableEntries()).length
}

export function getCategoryCounts({ publicOnly = true } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source.reduce((acc, entry) => {
    acc[entry.category] = (acc[entry.category] || 0) + 1
    return acc
  }, {})
}

export function getSearchIndex({ publicOnly = !import.meta.env.DEV } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source.map((entry) => ({
    name: entry.name,
    slug: entry.slug,
    description: entry.description || '',
    category: entry.category,
    categoryLabel: categoryMap[entry.category]?.label || entry.category,
    keywords: entry.keywords || [],
    to: entry.docs?.path || `/design-system/${entry.slug}`,
    status: entry.status,
  }))
}

export function getCanonicalDocPath(entry) {
  return entry?.docsPath || `/components/${entry?.slug || ''}`
}

export function getDesignSystemPath(entry) {
  return entry?.docs?.path || `/design-system/${entry?.slug || ''}`
}

export function getComponentDocsEntries({ publicOnly = !import.meta.env.DEV } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source.filter((entry) => !!entry.slug)
}

export function searchEntries(query, { publicOnly = !import.meta.env.DEV, limit = 8, canonical = true } = {}) {
  const q = (query || '').trim().toLowerCase()
  if (!q) return []
  const index = getSearchIndex({ publicOnly })
  return index
    .filter((item) => {
      const hay = [item.name, item.slug, item.description, item.categoryLabel, ...(item.keywords || [])]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
    .map((item) => {
      const entry = getEntryBySlug(item.slug)
      return { ...item, to: canonical ? getCanonicalDocPath(entry) : getDesignSystemPath(entry) }
    })
    .slice(0, limit)
}

export function getRelatedEntries(slug, { publicOnly = !import.meta.env.DEV, limit = 4, canonical = false } = {}) {
  const entry = getEntryBySlug(slug)
  if (!entry) return []
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source
    .filter((item) => item.slug !== slug && item.category === entry.category)
    .sort(byOrder)
    .slice(0, limit)
    .map((item) => ({ ...item, to: canonical ? getCanonicalDocPath(item) : getDesignSystemPath(item) }))
}

export function getFeaturedEntries(key = 'componentsPreview', { publicOnly = true } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source
    .filter((entry) => {
      if (key === 'componentsPreview') return !!entry.preview?.featured
      if (key === 'whatsInside') return true
      return !!entry.preview?.[key]
    })
    .sort((a, b) => {
      if (key === 'componentsPreview') {
        return (a.preview?.featuredOrder ?? 999) - (b.preview?.featuredOrder ?? 999)
      }
      return byOrder(a, b)
    })
}

export function getInstallRegistry({ publicOnly = true } = {}) {
  const source = publicOnly ? getPublicEntries() : getDiscoverableEntries()
  return source.map((entry) => ({
    name: entry.name,
    slug: entry.slug,
    installable: !!entry.install?.installable,
    package: entry.install?.package || null,
    registryId: entry.install?.registryId || null,
    dependencies: entry.install?.dependencies || [],
    status: entry.status,
  }))
}

export function validateRegistry() {
  const issues = []
  const seen = new Set()
  const validCategories = new Set(categoryRegistry.map((c) => c.id))
  const validStatuses = new Set(['draft', 'experimental', 'approved', 'deprecated'])
  const validVisibility = new Set(['public', 'hidden'])

  for (const entry of componentRegistry) {
    const label = entry?.slug || entry?.name || '(unknown)'
    if (!entry?.name) issues.push(`${label}: missing name`)
    if (!entry?.slug) issues.push(`${label}: missing slug`)
    if (!entry?.category || !validCategories.has(entry.category)) issues.push(`${label}: invalid/missing category`)
    if (!entry?.page) issues.push(`${label}: missing page reference`)
    if (!validStatuses.has(entry.status)) issues.push(`${label}: invalid status`)
    if (!validVisibility.has(entry.visibility)) issues.push(`${label}: invalid visibility`)
    if (entry?.slug) {
      if (seen.has(entry.slug)) issues.push(`${label}: duplicate slug`)
      seen.add(entry.slug)
    }
    if (entry?.docs?.path && entry.docs.path !== `/design-system/${entry.slug}`) {
      issues.push(`${label}: docs.path does not match slug route`)
    }
  }

  for (const entry of componentRegistry) {
    for (const rel of entry.related || []) {
      if (!componentRegistry.some((e) => e.slug === rel)) issues.push(`${entry.slug}: related slug not found (${rel})`)
    }
  }

  return issues
}
