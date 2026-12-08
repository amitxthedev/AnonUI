import { ArrowRight, Bell, ChevronDown, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

function PreviewCard({ title, to, children }) {
  return (
    <Link
      to={to}
      className="group overflow-hidden rounded-2xl border border-[#d9dcda] bg-[#fcfcfb] transition-colors duration-150 hover:border-[#b9c1be] dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#4a5258]"
    >
      <div className="relative overflow-hidden border-b border-[#e7e8e6] px-5 py-6 dark:border-[#2a2f33]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 scale-110 blur-2xl">
          <div className="h-1/4 bg-[#0b1f33]" />
          <div className="h-1/4 bg-[#123f66]" />
          <div className="h-1/4 bg-[#37c6ff]" />
          <div className="h-1/4 bg-[#eefaff]" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/45 dark:bg-[#101214]/45" />
        <div className="relative min-h-[170px]">{children}</div>
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
        <span className="flex h-7 w-7 items-center justify-center rounded-md text-[#7a8288] transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#8f989f]">
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  )
}

export default function ComponentsPreview() {
  return (
    <section className="relative -mx-2 overflow-hidden rounded-b-[36px] bg-[#f7f7f5] px-4 py-16 sm:-mx-4 sm:px-6 sm:py-20 dark:bg-[#0f1113]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#f7f7f5] dark:to-[#0f1113]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,transparent,black)]" />
      <div className="relative">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PreviewCard title="Cards" to="/design-system/cards">
            <div className="mx-auto max-w-[280px] rounded-xl border border-[#e3e5e3] bg-white p-4 shadow-sm dark:border-[#343a3f] dark:bg-[#14171a]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Project notes</p>
                  <p className="mt-1 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Updated 2 hours ago</p>
                </div>
                <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2 py-1 text-[11px] font-medium text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">Active</span>
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">
                Keep the copy short and leave room for the action.
              </p>
            </div>
          </PreviewCard>

          <PreviewCard title="Inputs" to="/design-system/inputs">
            <div className="mx-auto max-w-[300px] rounded-xl border border-[#e3e5e3] bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-[#343a3f] dark:bg-[#14171a]/90">
              <p className="mb-2 text-[12px] font-medium text-[#3f464b] dark:text-[#d7dcdf]">Email address</p>
              <div className="flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-3 dark:border-[#3a4045] dark:bg-[#101214]">
                <Search size={15} className="text-[#7a8288] dark:text-[#8f989f]" />
                <span className="text-[14px] text-[#9aa2a8] dark:text-[#6f787e]">name@domain.com</span>
              </div>
              <p className="mt-3 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Helper text sits right below the field.</p>
            </div>
          </PreviewCard>

          <PreviewCard title="Buttons" to="/design-system/buttons">
            <div className="flex min-h-[170px] items-center justify-center">
              <div className="rounded-xl border border-[#e3e5e3] bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-[#343a3f] dark:bg-[#14171a]/90">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button className="inline-flex h-10 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Save changes</button>
                  <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-4 text-[14px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]">
                    Options
                    <ChevronDown size={15} />
                  </button>
                </div>
              </div>
            </div>
          </PreviewCard>

          <PreviewCard title="Badges" to="/design-system/badges">
            <div className="flex min-h-[170px] items-center justify-center">
              <div className="rounded-xl border border-[#e3e5e3] bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-[#343a3f] dark:bg-[#14171a]/90">
                <div className="flex max-w-[260px] flex-wrap justify-center gap-2">
                  <span className="rounded-md border border-[#d7dad8] bg-white px-2.5 py-1 text-[12px] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">Draft</span>
                  <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2.5 py-1 text-[12px] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">Active</span>
                  <span className="rounded-md border border-[#ddd5bf] bg-[#f8f4e8] px-2.5 py-1 text-[12px] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]">In review</span>
                  <span className="rounded-md border border-[#e1cfcf] bg-[#fbf2f2] px-2.5 py-1 text-[12px] text-[#7a4646] dark:border-[#5a3a3a] dark:bg-[#211717] dark:text-[#e7caca]">Blocked</span>
                </div>
              </div>
            </div>
          </PreviewCard>

          <PreviewCard title="Tabs" to="/design-system/tabs">
            <div className="mx-auto max-w-[300px] rounded-xl border border-[#e3e5e3] bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-[#343a3f] dark:bg-[#14171a]/90">
              <div className="flex gap-5 border-b border-[#e1e3e1] text-[13px] dark:border-[#2f3539]">
                <span className="border-b-2 border-[#16181a] pb-2 font-medium text-[#16181a] dark:border-[#f3f4f2] dark:text-[#f3f4f2]">Overview</span>
                <span className="pb-2 text-[#6b7278] dark:text-[#9aa3aa]">Activity</span>
                <span className="pb-2 text-[#6b7278] dark:text-[#9aa3aa]">Settings</span>
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-2.5 w-full rounded-full bg-[#e7e8e6] dark:bg-[#2a2f33]" />
                <div className="h-2.5 w-4/5 rounded-full bg-[#eceeed] dark:bg-[#23282c]" />
                <div className="h-2.5 w-2/3 rounded-full bg-[#eceeed] dark:bg-[#23282c]" />
              </div>
            </div>
          </PreviewCard>

          <PreviewCard title="Controls" to="/design-system/controls">
            <div className="mx-auto max-w-[300px] space-y-4 pt-2">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e3e5e3] bg-white px-4 py-3 dark:border-[#343a3f] dark:bg-[#14171a]">
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-[#5f676d] dark:text-[#9aa3aa]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#3f464b] dark:text-[#d7dcdf]">Email updates</p>
                    <p className="text-[11px] text-[#7a8288] dark:text-[#8f989f]">Product changes</p>
                  </div>
                </div>
                <div className="h-6 w-11 rounded-full bg-[#16181a] p-0.5 dark:bg-[#f3f4f2]">
                  <div className="ml-auto h-5 w-5 rounded-full bg-white dark:bg-[#111315]" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e3e5e3] bg-white px-4 py-3 dark:border-[#343a3f] dark:bg-[#14171a]">
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-[#5f676d] dark:text-[#9aa3aa]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#3f464b] dark:text-[#d7dcdf]">Product news</p>
                    <p className="text-[11px] text-[#7a8288] dark:text-[#8f989f]">Occasional updates</p>
                  </div>
                </div>
                <div className="h-6 w-11 rounded-full border border-[#c7cdcb] bg-[#dfe3e1] p-0.5 dark:border-[#4a5258] dark:bg-[#2a2f33]">
                  <div className="h-5 w-5 rounded-full bg-white shadow-sm dark:bg-[#f3f4f2]" />
                </div>
              </div>
            </div>
          </PreviewCard>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[45%] items-end justify-center rounded-b-2xl bg-[linear-gradient(to_bottom,rgba(247,247,245,0)_0%,rgba(247,247,245,0.72)_34%,rgba(247,247,245,0.96)_100%)] backdrop-blur-[1.5px] dark:bg-[linear-gradient(to_bottom,rgba(15,17,19,0)_0%,rgba(15,17,19,0.72)_34%,rgba(15,17,19,0.96)_100%)]">
          <div className="pointer-events-auto pb-5">
            <Link
              to="/design-system"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white shadow-sm transition-colors hover:bg-[#2a2d30] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#e6e7e5]"
            >
              View all components
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
