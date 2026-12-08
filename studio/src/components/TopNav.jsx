import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Box, Github, Layers, Menu, Moon, Search, Star, Sun, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'
import { searchEntries } from '../design-system/registry/selectors.js'
import { siteLinks } from '../design-system/registry/siteLinks.js'

const links = [
  { label: 'Components', to: '/design-system', icon: Box, active: true },
  { label: 'Docs', to: '/design-system', icon: BookOpen },
  { label: 'Examples', href: '#', icon: Layers },
]

function SearchResults({ query, onSelect }) {
  const results = useMemo(() => searchEntries(query, { limit: 6 }), [query])
  if (!query.trim()) return null
  return (
    <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-xl border border-[#d9dcda] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.08)] dark:border-[#2a2f33] dark:bg-[#14171a]">
      {results.length > 0 ? (
        <div className="p-1.5">
          {results.map((item) => (
            <button
              key={item.slug}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelect(item)}
              className="flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#f7f7f5] dark:hover:bg-[#1c2023]"
            >
              <div>
                <p className="text-[13px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.name}</p>
                <p className="mt-0.5 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">{item.description}</p>
              </div>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.04em] text-[#7a8288] dark:text-[#8f989f]">{item.categoryLabel}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="px-3 py-3 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">No components found.</p>
      )}
    </div>
  )
}

export default function TopNav({ dark = false, onToggleTheme, className = 'rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]' }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileQuery, setMobileQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [mobileFocused, setMobileFocused] = useState(false)
  const navigate = useNavigate()

  function goTo(item) {
    setQuery('')
    setMobileQuery('')
    setOpen(false)
    setFocused(false)
    setMobileFocused(false)
    navigate(item.to)
  }

  return (
    <nav className={className}>
      <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
            <img src={anonuiMask} alt="AnonUI logo" className="h-8 w-8 rounded-lg" />
            <span>AnonUI</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const Icon = link.icon
              const classNameLink = `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                link.active
                  ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                  : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
              }`
              return link.to ? (
                <Link key={link.label} to={link.to} className={classNameLink}>
                  <Icon size={15} strokeWidth={1.8} />
                  <span>{link.label}</span>
                </Link>
              ) : (
                <a key={link.label} href={link.href} className={classNameLink}>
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('')
                if (e.key === 'Enter') {
                  const first = searchEntries(query, { limit: 1 })[0]
                  if (first) goTo(first)
                }
              }}
              placeholder="Search..."
              className="h-9 w-[180px] rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[13px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#9ea5a8] focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] xl:w-[220px] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:hover:border-[#5a6268] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
            />
            {focused ? <SearchResults query={query} onSelect={goTo} /> : null}
          </div>

          <a
            href={siteLinks.github.href}
            target="_blank"
            rel="noreferrer"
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

          {onToggleTheme ? (
            <button
              type="button"
              onClick={onToggleTheme}
              className="hidden h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] lg:inline-flex dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
          ) : null}

          <Link to="/design-system" className="hidden h-9 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] lg:inline-flex dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
            Get started
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={siteLinks.github.href}
            target="_blank"
            rel="noreferrer"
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
                  value={mobileQuery}
                  onChange={(e) => setMobileQuery(e.target.value)}
                  onFocus={() => setMobileFocused(true)}
                  onBlur={() => setMobileFocused(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setMobileQuery('')
                    if (e.key === 'Enter') {
                      const first = searchEntries(mobileQuery, { limit: 1 })[0]
                      if (first) goTo(first)
                    }
                  }}
                  placeholder="Search..."
                  className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[14px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                />
                {mobileFocused ? <SearchResults query={mobileQuery} onSelect={goTo} /> : null}
              </div>

              <div className="mt-3 flex flex-col gap-1 md:mt-0">
                {links.map((link) => {
                  const Icon = link.icon
                  const classNameLink = `inline-flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                    link.active
                      ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                      : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                  }`
                  return link.to ? (
                    <Link key={link.label} to={link.to} className={classNameLink} onClick={() => setOpen(false)}>
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{link.label}</span>
                    </Link>
                  ) : (
                    <a key={link.label} href={link.href} className={classNameLink}>
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{link.label}</span>
                    </a>
                  )
                })}
              </div>

              <div className="mt-3 space-y-2 border-t border-[#e6e7e5] pt-3 dark:border-[#2a2f33]">
                <a
                  href={siteLinks.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-between rounded-lg border border-[#d5d9d7] px-3 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                >
                  <span className="inline-flex items-center gap-2"><Github size={16} /> GitHub</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">
                    <Star size={11} className="fill-current" />
                    2.4k
                  </span>
                </a>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {onToggleTheme ? (
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#d5d9d7] px-4 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                    >
                      {dark ? <Sun size={15} /> : <Moon size={15} />}
                      {dark ? 'Light mode' : 'Dark mode'}
                    </button>
                  ) : null}
                  <Link to="/design-system" onClick={() => setOpen(false)} className="inline-flex items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                    Get started
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
