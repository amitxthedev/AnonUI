export default function BadgesSection() {
  const base = 'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium leading-none tracking-[0.01em]'
  const dot = 'h-1.5 w-1.5 rounded-full'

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
            <span className={`${base} border-[#d7dad8] bg-[#f3f4f2] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]`}>Default</span>
            <span className={`${base} border-[#cfdad3] bg-[#eef5f1] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]`}>Active</span>
            <span className={`${base} border-[#ddd5bf] bg-[#f8f4e8] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]`}>Pending</span>
            <span className={`${base} border-[#e2cfcf] bg-[#fbf1f1] text-[#7a3a3a] dark:border-[#5a3434] dark:bg-[#241717] dark:text-[#e7bcbc]`}>Error</span>
            <span className={`${base} border-[#cfd7df] bg-[#f1f5f8] text-[#3f5668] dark:border-[#344655] dark:bg-[#161d23] dark:text-[#bfd3e3]`}>Info</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">With dot</p>
          <div className="flex flex-wrap gap-3">
            <span className={`${base} border-[#d7dad8] bg-white text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]`}><span className={`${dot} bg-[#7b848a]`}></span>Draft</span>
            <span className={`${base} border-[#d7dad8] bg-white text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]`}><span className={`${dot} bg-[#4f8a63]`}></span>Published</span>
            <span className={`${base} border-[#d7dad8] bg-white text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]`}><span className={`${dot} bg-[#c29a3a]`}></span>Review</span>
            <span className={`${base} border-[#d7dad8] bg-white text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]`}><span className={`${dot} bg-[#c45a5a]`}></span>Blocked</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Outline / solid</p>
          <div className="flex flex-wrap gap-3">
            <span className={`${base} border-[#bfc5c3] bg-transparent text-[#3f464b] dark:border-[#4a5258] dark:text-[#d7dcdf]`}>Outline</span>
            <span className={`${base} border-[#16181a] bg-[#16181a] text-white dark:border-[#f2f3f1] dark:bg-[#f2f3f1] dark:text-[#121416]`}>Solid</span>
            <span className={`${base} border-[#d7dad8] bg-[#f8f8f7] text-[#4f575d] font-mono dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#b8c0c6]`}>v0.1.0</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Usage</p>
          <div className="space-y-3 text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Typography system</span>
              <span className={`${base} border-[#cfdad3] bg-[#eef5f1] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]`}>Approved</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Button component</span>
              <span className={`${base} border-[#ddd5bf] bg-[#f8f4e8] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]`}>In review</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e4e6e4] px-4 py-3 dark:border-[#2a2f33]">
              <span>Icon set</span>
              <span className={`${base} border-[#d7dad8] bg-[#f3f4f2] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]`}>Draft</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
