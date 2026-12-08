import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Box, ChevronDown, FileText, Folder, FolderOpen, LayoutGrid, Settings } from 'lucide-react'
import anonuiMask from '../assets/anonui-mask.svg'

const sideGroups = [
  {
    id: 'getting-started',
    label: 'Getting started',
    icon: Folder,
    iconOpen: FolderOpen,
    items: [
      { label: 'Introduction', icon: FileText },
      { label: 'Installation', icon: FileText },
      { label: 'Setup', icon: Settings },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    icon: Folder,
    iconOpen: FolderOpen,
    items: [
      { label: 'Buttons', icon: Box },
      { label: 'Cards', icon: LayoutGrid },
      { label: 'Inputs', icon: FileText },
      { label: 'Badges', icon: FileText },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    icon: Folder,
    iconOpen: FolderOpen,
    items: [
      { label: 'Icons', icon: FileText },
      { label: 'Themes', icon: FileText },
    ],
  },
]

export default function SideNav() {
  const [openGroups, setOpenGroups] = useState({ 'getting-started': true, components: true, resources: false })
  const [active, setActive] = useState('Introduction')

  function toggle(id) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="w-full max-w-[320px] rounded-xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="mb-3 flex items-center gap-2.5 border-b border-[#e6e7e5] px-2 pb-3 dark:border-[#2a2f33]">
        <img src={anonuiMask} alt="AnonUI logo" className="h-8 w-8 rounded-lg" />
        <div>
          <p className="text-[14px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">AnonUI</p>
          <p className="text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Docs</p>
        </div>
      </div>

      <div className="space-y-1">
        {sideGroups.map((group) => {
          const isOpen = !!openGroups[group.id]
          const GroupIcon = isOpen ? group.iconOpen : group.icon
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggle(group.id)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] font-medium text-[#2d3236] transition-colors hover:bg-[#f6f6f4] dark:text-[#dfe4e7] dark:hover:bg-[#1c2023]"
                aria-expanded={isOpen}
              >
                <GroupIcon size={16} strokeWidth={1.7} className="shrink-0 text-[#5f676d] dark:text-[#9aa3aa]" />
                <span className="flex-1">{group.label}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 0 : -90 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex text-[#7a8288] dark:text-[#8f989f]"
                >
                  <ChevronDown size={15} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-[#e3e5e3] pl-3 dark:border-[#31373c]">
                      {group.items.map((item) => {
                        const Icon = item.icon
                        const isActive = active === item.label
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setActive(item.label)}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                              isActive
                                ? 'bg-[#f2f3f1] font-medium text-[#16181a] dark:bg-[#1d2124] dark:text-[#f3f4f2]'
                                : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                            }`}
                          >
                            <Icon size={14} strokeWidth={1.7} className="shrink-0" />
                            <span>{item.label}</span>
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
