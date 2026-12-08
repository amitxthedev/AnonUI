import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, FileText, Folder, FolderOpen } from 'lucide-react'

export default function SideNav({
  groups = [],
  active,
  onSelect,
  title = 'AnonUI',
  subtitle = 'Docs',
  brandIcon,
  className = 'w-full max-w-[320px] rounded-xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]',
  defaultOpenIds,
}) {
  const initialOpen = defaultOpenIds || groups.reduce((acc, g, i) => ({ ...acc, [g.id]: g.defaultOpen ?? i < 2 }), {})
  const [openGroups, setOpenGroups] = useState(initialOpen)
  const [internalActive, setInternalActive] = useState(groups[0]?.items?.[0]?.id || groups[0]?.items?.[0]?.label)
  const current = active ?? internalActive

  function toggle(id) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function handleSelect(item) {
    const value = item.id || item.label
    if (onSelect) onSelect(value)
    else setInternalActive(value)
  }

  return (
    <div className={className}>
      <div className="mb-3 flex items-center gap-2.5 border-b border-[#e6e7e5] px-2 pb-3 dark:border-[#2a2f33]">
        {brandIcon ? (
          typeof brandIcon === 'string' ? <img src={brandIcon} alt={`${title} logo`} className="h-8 w-8 rounded-lg" /> : brandIcon
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16181a] text-[12px] font-semibold text-white dark:bg-[#f3f4f2] dark:text-[#111315]">A</div>
        )}
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
          <p className="truncate text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-1">
        {groups.map((group) => {
          const isOpen = !!openGroups[group.id]
          const GroupIcon = isOpen ? (group.iconOpen || FolderOpen) : (group.icon || Folder)
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggle(group.id)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] font-medium text-[#2d3236] transition-colors hover:bg-[#f6f6f4] dark:text-[#dfe4e7] dark:hover:bg-[#1c2023]"
                aria-expanded={isOpen}
              >
                <GroupIcon size={16} strokeWidth={1.7} className="shrink-0 text-[#5f676d] dark:text-[#9aa3aa]" />
                <span className="min-w-0 flex-1 truncate">{group.label}</span>
                <span className="mr-1 font-mono text-[10px] text-[#8a9197] dark:text-[#8f989f]">{group.items?.length || 0}</span>
                <motion.span animate={{ rotate: isOpen ? 0 : -90 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }} className="inline-flex text-[#7a8288] dark:text-[#8f989f]">
                  <ChevronDown size={15} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-[#e3e5e3] pl-3 dark:border-[#31373c]">
                      {(group.items || []).map((item) => {
                        const Icon = item.icon || FileText
                        const value = item.id || item.label
                        const isActive = current === value
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => handleSelect(item)}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                              isActive
                                ? 'bg-[#f2f3f1] font-medium text-[#16181a] dark:bg-[#1d2124] dark:text-[#f3f4f2]'
                                : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                            }`}
                          >
                            <Icon size={14} strokeWidth={1.7} className="shrink-0" />
                            <span className="min-w-0 flex-1 truncate">{item.label}</span>
                            {item.status && item.status !== 'approved' ? (
                              <span className="font-mono text-[9px] uppercase tracking-[0.04em] text-[#8a9197] dark:text-[#8f989f]">{item.status}</span>
                            ) : null}
                          </button>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
