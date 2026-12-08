import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Components', href: '#', active: true },
  { label: 'Docs', href: '#' },
  { label: 'Examples', href: '#' },
  { label: 'Pricing', href: '#' },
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
          A simple top bar for moving around a site or app.
        </p>
      </div>

      <div>
        <SectionLabel>Top navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-4 sm:p-6 dark:border-[#2a2f33] dark:bg-[#101214]">
          <nav className="rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
              <div className="flex items-center gap-8">
                <a href="#" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#16181a] font-mono text-[12px] text-white dark:bg-[#f3f4f2] dark:text-[#111315]">A</span>
                  <span>AnonUI</span>
                </a>

                <div className="hidden items-center gap-1 md:flex">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className={`rounded-lg px-3 py-2 text-[14px] transition-colors ${
                        link.active
                          ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                          : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <a href="#" className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] hover:text-[#16181a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]">
                  Sign in
                </a>
                <a href="#" className="inline-flex items-center rounded-lg bg-[#16181a] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                  Get started
                </a>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d9d7] text-[#3f464b] transition-colors hover:bg-[#f3f3f1] md:hidden dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {open && (
              <div className="border-t border-[#e6e7e5] px-4 py-3 md:hidden dark:border-[#2a2f33]">
                <div className="flex flex-col gap-1">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className={`rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                        link.active
                          ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                          : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="mt-3 flex flex-col gap-2 border-t border-[#e6e7e5] pt-3 dark:border-[#2a2f33]">
                  <a href="#" className="rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
                    Sign in
                  </a>
                  <a href="#" className="inline-flex items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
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
