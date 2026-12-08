const items = [
  { type: 'button' },
  { type: 'input' },
  { type: 'card' },
  { type: 'badge' },
  { type: 'toggle' },
  { type: 'card2' },
]

function MiniItem({ type }) {
  if (type === 'button') {
    return (
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="mb-3 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Button</p>
        <div className="flex gap-2">
          <div className="h-9 rounded-lg bg-[#16181a] px-4 text-[13px] leading-9 text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Primary</div>
          <div className="h-9 rounded-lg border border-[#d5d9d7] px-4 text-[13px] leading-9 text-[#3f464b] dark:border-[#3a4045] dark:text-[#d7dcdf]">Secondary</div>
        </div>
      </div>
    )
  }

  if (type === 'input') {
    return (
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="mb-2 text-[12px] font-medium text-[#3f464b] dark:text-[#d7dcdf]">Email</p>
        <div className="h-10 rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] px-3 text-[13px] leading-10 text-[#8a9197] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#7f888e]">
          name@example.com
        </div>
      </div>
    )
  }

  if (type === 'card') {
    return (
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Project notes</p>
        <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">A small card with a title and a short description.</p>
      </div>
    )
  }

  if (type === 'badge') {
    return (
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="mb-3 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Status</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md border border-[#d7dad8] bg-[#f3f4f2] px-2.5 py-1 text-[12px] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]">Draft</span>
          <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2.5 py-1 text-[12px] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">Active</span>
          <span className="rounded-md border border-[#ddd5bf] bg-[#f8f4e8] px-2.5 py-1 text-[12px] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]">Pending</span>
        </div>
      </div>
    )
  }

  if (type === 'toggle') {
    return (
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Notifications</p>
            <p className="mt-1 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Email updates</p>
          </div>
          <div className="h-6 w-11 rounded-full bg-[#16181a] p-0.5 dark:bg-[#f3f4f2]">
            <div className="ml-auto h-5 w-5 rounded-full bg-white dark:bg-[#111315]" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-[#eceeed] dark:bg-[#23282c]" />
        <div>
          <p className="text-[13px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Amit</p>
          <p className="text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Designer</p>
        </div>
      </div>
    </div>
  )
}

function Column({ direction = 'up' }) {
  const doubled = [...items, ...items]
  return (
    <div className="h-[520px] overflow-hidden">
      <div className={direction === 'up' ? 'marquee-up flex flex-col gap-4' : 'marquee-down flex flex-col gap-4'}>
        {doubled.map((item, i) => (
          <MiniItem key={`${item.type}-${i}`} type={item.type} />
        ))}
      </div>
    </div>
  )
}

export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="mx-auto grid h-full max-w-[1400px] grid-cols-2 gap-4 px-6 opacity-55 sm:opacity-70 lg:grid-cols-3 dark:opacity-35">
        <div className="hidden lg:block">
          <Column direction="down" />
        </div>
        <Column direction="up" />
        <Column direction="down" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(247,247,245,0.92)_0%,rgba(247,247,245,0.78)_28%,rgba(247,247,245,0.35)_58%,rgba(247,247,245,0.9)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(15,17,19,0.92)_0%,rgba(15,17,19,0.78)_28%,rgba(15,17,19,0.35)_58%,rgba(15,17,19,0.92)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f7f7f5] to-transparent dark:from-[#0f1113]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7f7f5] to-transparent dark:from-[#0f1113]" />
    </div>
  )
}
