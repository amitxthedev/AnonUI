import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getCategoryCounts, getRelatedEntries } from '../registry/selectors.js'
import { categoryMap } from '../registry/categoryRegistry.js'

function StatusPill({ status }) {
  const styles = {
    approved: 'border-[#cfdad3] bg-[#eef5f1] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]',
    experimental: 'border-[#ddd5bf] bg-[#f8f4e8] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]',
    draft: 'border-[#d7dad8] bg-[#f3f3f1] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#a7afb5]',
    deprecated: 'border-[#e1cfcf] bg-[#fbf2f2] text-[#7a4646] dark:border-[#5a3a3a] dark:bg-[#211717] dark:text-[#e7caca]',
  }
  return (
    <span className={`inline-flex rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.04em] ${styles[status] || styles.draft}`}>
      {status}
    </span>
  )
}

export default function DesignSystemDoc({ entry, children }) {
  const related = getRelatedEntries(entry.slug)
  const category = categoryMap[entry.category]
  const counts = getCategoryCounts({ publicOnly: !import.meta.env.DEV })
  const categoryCount = counts[entry.category] || 0
  const install = entry.install || {}

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-[#d9dcda] bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.04em] text-[#5f676d] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#9aa3aa]">
          {category?.label || entry.category}
        </span>
        <StatusPill status={entry.status} />
        <span className="text-[12px] text-[#7a8288] dark:text-[#8f989f]">
          {categoryCount} in {category?.label || entry.category}
        </span>
      </div>

      {children}

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Installation</p>
          {install.installable ? (
            <div className="mt-3">
              <p className="text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">Registry ID: <span className="font-mono text-[12px]">{install.registryId || entry.slug}</span></p>
              {install.package ? <p className="mt-2 font-mono text-[12px] text-[#5f676d] dark:text-[#a7afb5]">{install.package}</p> : null}
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                Install the package, or copy the source from the component page.
              </p>
              <pre className="overflow-x-auto rounded-lg bg-[#f6f6f4] p-3 font-mono text-[12px] text-[#3f464b] dark:bg-[#101214] dark:text-[#d7dcdf]"><code>npm install @anonui-library/ui</code></pre>
            </div>
          )}
          <p className="mt-4 text-[12px] text-[#7a8288] dark:text-[#8f989f]">
            Status: {entry.status} · Visibility: {entry.visibility}
          </p>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Related components</p>
          {related.length > 0 ? (
            <div className="mt-3 space-y-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={item.docs?.path || `/design-system/${item.slug}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[#e3e5e3] px-3 py-2.5 text-[14px] text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] dark:border-[#31373c] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]"
                >
                  <span>{item.name}</span>
                  <ArrowRight size={14} className="text-[#7a8288] dark:text-[#8f989f]" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">No related components yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
