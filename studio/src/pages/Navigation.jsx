import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  BookOpen,
  Box,
  ChevronDown,
  FileText,
  Folder,
  FolderOpen,
  Github,
  Layers,
  LayoutGrid,
  Menu,
  Search,
  Settings,
  Star,
  X,
} from 'lucide-react'
import anonuiMask from '../assets/anonui-mask.svg'

const links = [
  { label: 'Components', href: '#', icon: Box, active: true },
  { label: 'Docs', href: '#', icon: BookOpen },
  { label: 'Examples', href: '#', icon: Layers },
]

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

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function SideNavDemo() {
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

export default function NavigationSection() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Navigation</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          A top bar and a side menu for moving around a site or app.
        </p>
      </div>

      <div>
        <SectionLabel>Top navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-3 sm:p-5 dark:border-[#2a2f33] dark:bg-[#101214]">
          <nav className="rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-4 lg:gap-6">
                <a href="#" className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                  <img src={anonuiMask} alt="AnonUI logo" className="h-8 w-8 rounded-lg" />
                  <span>AnonUI</span>
                </a>

                <div className="hidden items-center gap-1 lg:flex">
                  {links.map((link) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                          link.active
                            ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                            : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                        }`}
                      >
                        <Icon size={15} strokeWidth={1.8} />
                        <span>{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>

              <div className="hidden items-center gap-2 md:flex lg:gap-3">
                <div className="relative hidden md:block">
                  <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="h-9 w-[180px] rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[13px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#9ea5a8] focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] xl:w-[220px] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:hover:border-[#5a6268] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                  />
                </div>

                <a
                  href="#"
                  className="hidden h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] lg:inline-flex dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]"
                >
                  <Github size={15} />
                  <span className="hidden xl:inline">Star</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">
                    <Star size={11} className="fill-current" />
                    2.4k
                  </span>
                </a>

                <div className="hidden h-6 w-px bg-[#e1e3e1] lg:block dark:bg-[#2f3539]" />

                <a href="#" className="hidden rounded-lg px-3 py-2 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] hover:text-[#16181a] lg:block dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]">
                  Sign in
                </a>
                <a href="#" className="hidden h-9 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] lg:inline-flex dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                  Get started
                </a>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <a
                  href="#"
                  className="hidden h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] sm:inline-flex md:hidden dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                >
                  <Github size={15} />
                  <span className="font-mono text-[11px]">2.4k</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d9d7] text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                  aria-label={open ? 'Close menu' : 'Open menu'}
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id="mobile-nav"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-[#e6e7e5] lg:hidden dark:border-[#2a2f33]"
                >
                  <div className="px-4 py-4 sm:px-5">
                    <div className="relative md:hidden">
                      <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                      <input
                        type="text"
                        placeholder="Search..."
                        className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[14px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                      />
                    </div>

                    <div className="mt-3 flex flex-col gap-1 md:mt-0">
                      {links.map((link) => {
                        const Icon = link.icon
                        return (
                          <a
                            key={link.label}
                            href={link.href}
                            className={`inline-flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                              link.active
                                ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                                : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                            }`}
                          >
                            <Icon size={16} strokeWidth={1.8} />
                            <span>{link.label}</span>
                          </a>
                        )
                      })}
                    </div>

                    <div className="mt-3 space-y-2 border-t border-[#e6e7e5] pt-3 dark:border-[#2a2f33]">
                      <a
                        href="#"
                        className="inline-flex w-full items-center justify-between rounded-lg border border-[#d5d9d7] px-3 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                      >
                        <span className="inline-flex items-center gap-2"><Github size={16} /> GitHub</span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">
                          <Star size={11} className="fill-current" />
                          2.4k
                        </span>
                      </a>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <a href="#" className="inline-flex items-center justify-center rounded-lg border border-[#d5d9d7] px-4 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
                          Sign in
                        </a>
                        <a href="#" className="inline-flex items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                          Get started
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
          <p className="mt-4 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
            Resize the preview to check desktop, tablet, and mobile layouts.
          </p>
        </div>
      </div>

      <div>
        <SectionLabel>Side navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-4 sm:p-6 dark:border-[#2a2f33] dark:bg-[#101214]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <SideNavDemo />
            <div className="min-w-0 flex-1 rounded-xl border border-dashed border-[#cfd4d2] bg-white px-5 py-6 dark:border-[#3a4045] dark:bg-[#14171a]">
              <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Collapsible sidebar</p>
              <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                Groups open and close smoothly. Folder icons switch between closed and open, and the active page is highlighted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
