import { useState } from 'react'
import { BookOpen, Box, Github, Layers, Menu, Search, Star, X } from 'lucide-react'

const links = [
  { label: 'Components', href: '#', icon: Box, active: true },
  { label: 'Docs', href: '#', icon: BookOpen },
  { label: 'Examples', href: '#', icon: Layers },
]

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

export default function NavigationSection() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Navigation</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          A top bar with brand, links, search, and actions.
        </p>
      </div>

      <div>
        <SectionLabel>Top navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-4 sm:p-6 dark:border-[#2a2f33] dark:bg-[#101214]">
          <nav className="rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-5">
              <div className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d5d9d7] bg-[#f7f7f5] font-mono text-[12px] text-[#16181a] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#f3f4f2]">A</span>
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

              <div className="hidden items-center gap-3 lg:flex">
                <div className="relative">
                  <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="h-9 w-[220px] rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[13px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#9ea5a8] focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:hover:border-[#5a6268] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                  />
                </div>

                <a
                  href="#"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]"
                >
                  <Github size={15} />
                  <span>Star</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">
                    <Star size={11} className="fill-current" />
                    2.4k
                  </span>
                </a>

                <div className="h-6 w-px bg-[#e1e3e1] dark:bg-[#2f3539]" />

                <a href="#" className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] hover:text-[#16181a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]">
                  Sign in
                </a>
                <a href="#" className="inline-flex h-9 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                  Get started
                </a>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d9d7] text-[#3f464b] transition-colors hover:bg-[#f3f3f1] lg:hidden dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {open && (
              <div className="border-t border-[#e6e7e5] px-4 py-4 lg:hidden dark:border-[#2a2f33]">
                <div className="relative">
                  <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[14px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                  />
                </div>

                <div className="mt-3 flex flex-col gap-1">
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
                  <a href="#" className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
                    Sign in
                  </a>
                  <a href="#" className="inline-flex w-full items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                    Get started
                  </a>
                </div>
              </div>
            )}
          </nav>
          <p className="mt-4 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
            Resize the window to see the mobile menu.
          </p>
        </div>
      </div>
    </div>
  )
}
