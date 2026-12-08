import { ArrowRight, Bell, Check, ChevronDown, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

function PreviewCard({ title, to, children }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-[#d9dcda] bg-white p-5 transition-colors hover:border-[#b8bfbd] dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#4a5258]"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
        <ArrowRight size={15} className="text-[#7a8288] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#8f989f]" />
      </div>
      {children}
    </Link>
  )
}

export default function ComponentsPreview() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
        <div className="max-w-[520px]">
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">COMPONENTS</p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[44px] dark:text-[#f3f4f2]">
            The small pieces
            <span className="block text-[#5f676d] dark:text-[#a7afb5]">that make a product.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
            Buttons, inputs, cards, menus, tabs. The basics are here, built to look calm and work well together.
          </p>
          <Link to="/design-system" className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[#16181a] underline decoration-[#b8bfbd] underline-offset-4 hover:decoration-[#16181a] dark:text-[#f3f4f2] dark:decoration-[#5f676d] dark:hover:decoration-[#f3f4f2]">
            Browse all components
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <PreviewCard title="Cards" to="/design-system/cards">
            <div className="rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Project notes</p>
                <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2 py-1 text-[11px] font-medium text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">Active</span>
              </div>
              <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">A simple place for content and actions.</p>
            </div>
          </PreviewCard>

          <PreviewCard title="Inputs" to="/design-system/inputs">
            <p className="mb-2 text-[13px] font-medium text-[#1f2428] dark:text-[#eef0ee]">Search</p>
            <div className="flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] px-3 dark:border-[#3a4045] dark:bg-[#101214]">
              <Search size={15} className="text-[#7a8288] dark:text-[#8f989f]" />
              <span className="text-[14px] text-[#9aa2a8] dark:text-[#6f787e]">Search components...</span>
            </div>
          </PreviewCard>

          <PreviewCard title="Controls" to="/design-system/controls">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-[#5f676d] dark:text-[#9aa3aa]" />
                  <span className="text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">Email updates</span>
                </div>
                <div className="h-6 w-11 rounded-full bg-[#16181a] p-0.5 dark:bg-[#f3f4f2]">
                  <div className="ml-auto h-5 w-5 rounded-full bg-white dark:bg-[#111315]" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-[#5f676d] dark:text-[#9aa3aa]" />
                  <span className="text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">Product news</span>
                </div>
                <div className="h-6 w-11 rounded-full border border-[#c7cdcb] bg-[#dfe3e1] p-0.5 dark:border-[#4a5258] dark:bg-[#2a2f33]">
                  <div className="h-5 w-5 rounded-full bg-white shadow-sm dark:bg-[#f3f4f2]" />
                </div>
              </div>
            </div>
          </PreviewCard>

          <PreviewCard title="Buttons" to="/design-system/buttons">
            <div className="flex flex-wrap gap-2">
              <button className="inline-flex h-10 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Save changes</button>
              <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-4 text-[14px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]">
                Options
                <ChevronDown size={15} />
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-md border border-[#d7dad8] bg-[#f3f4f2] px-2.5 py-1 text-[12px] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]">Draft</span>
              <span className="rounded-md border border-[#ddd5bf] bg-[#f8f4e8] px-2.5 py-1 text-[12px] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]">In review</span>
            </div>
          </PreviewCard>
        </div>
      </div>
    </section>
  )
}
