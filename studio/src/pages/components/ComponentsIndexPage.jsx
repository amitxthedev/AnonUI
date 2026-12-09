import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRoutableEntries } from '../../design-system/registry/selectors.js'
import { categoryRegistry } from '../../design-system/registry/categoryRegistry.js'

export default function ComponentsIndexPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const entries = getRoutableEntries().filter((e) => e.status !== 'experimental')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) => {
      if (category !== 'all' && e.category !== category) return false
      if (!q) return true
      return [e.name, e.description, e.categoryLabel, ...(e.tags || [])].join(' ').toLowerCase().includes(q)
    })
  }, [entries, query, category])
  const cats = categoryRegistry.filter((c) => entries.some((e) => e.category === c.id))

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Components</p>
        <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141618] dark:text-[#f3f4f2]">Components</h1>
        <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">Browse real, copy-source React + Tailwind components. Each page includes a live preview, source, and usage notes.</p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Filter components..." aria-label="Filter components" className="h-10 w-full max-w-sm rounded-lg border border-[#d5d9d7] bg-white px-3 text-[14px] text-[#1a1d1f] placeholder:text-[#8a9197] outline-none focus:border-[#9aa3aa] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2] dark:placeholder:text-[#6f777d]" />
        <div className="flex flex-wrap gap-2" aria-label="Category filters">
          <button type="button" onClick={()=>setCategory('all')} aria-pressed={category==='all'} className={`h-9 rounded-lg px-3 text-[13px] font-medium ${category==='all'?'bg-[#16181a] text-white dark:bg-[#f3f4f2] dark:text-[#121416]':'border border-[#d5d9d7] text-[#4f575d] dark:border-[#3a4045] dark:text-[#c6ccd1]'}`}>All</button>
          {cats.map((c)=> (
            <button key={c.id} type="button" onClick={()=>setCategory(c.id)} aria-pressed={category===c.id} className={`h-9 rounded-lg px-3 text-[13px] font-medium ${category===c.id?'bg-[#16181a] text-white dark:bg-[#f3f4f2] dark:text-[#121416]':'border border-[#d5d9d7] text-[#4f575d] dark:border-[#3a4045] dark:text-[#c6ccd1]'}`}>
              {c.label}
            </button>
          ))}
        </div>
        {(query || category!=='all') ? <button type="button" onClick={()=>{setQuery(''); setCategory('all')}} className="h-9 rounded-lg px-3 text-[13px] font-medium text-[#5f676d] underline decoration-[#c8cdcb] underline-offset-4 dark:text-[#a7afb5]">Clear filters</button> : null}
      </div>
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.05em] text-[#7a8288] dark:text-[#8f989f]">{filtered.length} result{filtered.length===1?'':'s'}</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((entry) => (
          <Link key={entry.slug} to={entry.docsPath || `/components/${entry.slug}`} className="group rounded-2xl border border-[#d9dcda] bg-white p-5 transition-colors hover:bg-[#fafaf8] dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:bg-[#181c20]">
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">{entry.categoryLabel}</p>
              <span className="rounded-md bg-[#f3f3f1] px-2 py-1 font-mono text-[10px] text-[#666e74] dark:bg-[#1d2124] dark:text-[#9aa3aa]">{entry.status}</span>
            </div>
            <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[#141618] dark:text-[#f3f4f2]">{entry.name}</h2>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">{entry.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(entry.dependencies || []).slice(0,3).map((dep)=>(<span key={dep} className="rounded-md border border-[#e3e5e3] px-2 py-1 font-mono text-[10px] text-[#6b7278] dark:border-[#343a3f] dark:text-[#9aa3aa]">{dep}</span>))}
              {(entry.docs?.props?.length) ? <span className="rounded-md border border-[#e3e5e3] px-2 py-1 font-mono text-[10px] text-[#6b7278] dark:border-[#343a3f] dark:text-[#9aa3aa]">props</span> : null}
              {(entry.sourceFiles?.length) ? <span className="rounded-md border border-[#e3e5e3] px-2 py-1 font-mono text-[10px] text-[#6b7278] dark:border-[#343a3f] dark:text-[#9aa3aa]">source</span> : null}
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 ? <p className="mt-6 text-[14px] text-[#6b7278] dark:text-[#9aa3aa]">No components match this filter.</p> : null}
    </div>
  )
}
