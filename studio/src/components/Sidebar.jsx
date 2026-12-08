import anonuiMask from '../assets/anonui-mask.svg'

export default function Sidebar({ items, active, onSelect }) {
  return (
    <aside className="flex h-screen w-[260px] shrink-0 flex-col overflow-hidden border-r border-[#d9dcda] bg-white px-4 py-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="mb-8 px-2">
        <div className="flex items-center gap-3">
          <img src={anonuiMask} alt="AnonUI logo" className="h-9 w-9 rounded-xl" />
          <div>
            <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">ANONUI</p>
            <h1 className="text-[20px] font-semibold tracking-[-0.02em]">System Design</h1>
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">Build components one by one.</p>
      </div>

      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#141618] text-white dark:bg-[#f3f4f2] dark:text-[#111315]'
                  : 'text-[#2d3236] hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]'
              }`}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-8 border-t border-[#e6e7e5] pt-4 dark:border-[#2a2f33]">
        <p className="px-2 font-mono text-[11px] text-[#6b7278] dark:text-[#9aa3aa]">More coming: forms, tables, overlays, motion...</p>
      </div>
    </aside>
  )
}
