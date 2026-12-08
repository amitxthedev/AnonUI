import Badge from '../library/badges/Badge.jsx'

export default function BadgesSection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">badges / exploration</p>
        <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Badges</h3>
        <p className="mt-3 max-w-[720px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Small status labels for metadata and state. Simple, readable, and restrained.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Basic</p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Active</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="danger">Error</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">With dot</p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline" dot="default">Draft</Badge>
            <Badge variant="outline" dot="success">Published</Badge>
            <Badge variant="outline" dot="warning">Review</Badge>
            <Badge variant="outline" dot="danger">Blocked</Badge>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Outline / solid</p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline">Outline</Badge>
            <Badge variant="solid">Solid</Badge>
            <Badge variant="muted" className="font-mono">v0.1.0</Badge>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Usage</p>
          <div className="space-y-3 text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Typography system</span>
              <Badge variant="success">Approved</Badge>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Button component</span>
              <Badge variant="warning">In review</Badge>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Icon set</span>
              <Badge variant="default">Draft</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
