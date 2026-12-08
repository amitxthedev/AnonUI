import anonuiMask from '../assets/anonui-mask.svg'

export default function Sidebar({ groups, active, onSelect }) {
  return (
    <aside className="flex h-screen w-[272px] shrink-0 flex-col border-r border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="border-b border-[#e6e7e5] px-5 py-5 dark:border-[#2a2f33]">
        <div className="flex items-center gap-3">
          <img src={anonuiMask} alt="AnonUI logo" className="h-10 w-10 rounded-xl" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.08em] text-[#6b7278] dark:text-[#9aa3aa]">ANONUI</p>
            <h1 className="mt-0.5 text-[18px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">Design system</h1>
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">Components built one by one.</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7a8288] dark:text-[#8f989f]">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive = active === item.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelect(item.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[14px] transition-colors ${
                        isActive
                          ? 'bg-[#16181a] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]'
                          : 'text-[#3f464b] hover:bg-[#f4f4f2] hover:text-[#16181a] dark:text-[#cfd5d9] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.8} className={isActive ? '' : 'text-[#6b7278] dark:text-[#9aa3aa]'} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-[#e6e7e5] px-5 py-4 dark:border-[#2a2f33]">
        <p className="text-[12px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">More components next.</p>
      </div>
    </aside>
  )
}
