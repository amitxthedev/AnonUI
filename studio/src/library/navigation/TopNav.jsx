import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Box, Layers, Menu, Moon, Search, Sun, X } from 'lucide-react'

const DefaultLink = ({ href, className, children, ...props }) => (
  <a href={href || '#'} className={className} {...props}>{children}</a>
)

export default function TopNav({
  brand = { name: 'AnonUI', href: '#', icon: null },
  links = [
    { label: 'Components', href: '#', icon: Box, active: true },
    { label: 'Docs', href: '#', icon: BookOpen },
    { label: 'Examples', href: '#', icon: Layers },
  ],
  search,
  actions = [],
  primaryAction = null,
  renderLink,
  className = 'rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]',
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileQuery, setMobileQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [mobileFocused, setMobileFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const LinkComponent = renderLink || DefaultLink

  const results = useMemo(() => {
    if (!search?.getResults) return []
    const q = focused ? query : mobileFocused ? mobileQuery : ''
    return q.trim() ? search.getResults(q) : []
  }, [search, query, mobileQuery, focused, mobileFocused])

  const activeQuery = focused ? query : mobileQuery
  const showResults = (focused && query.trim()) || (mobileFocused && mobileQuery.trim())

  function selectResult(item) {
    setQuery('')
    setMobileQuery('')
    setOpen(false)
    setFocused(false)
    setMobileFocused(false)
    setActiveIndex(0)
    if (search?.onSelect) search.onSelect(item)
  }

  function handleSearchKeyDown(e) {
    if (e.key === 'Escape') {
      setOpen(false); setFocused(false); setMobileFocused(false); setActiveIndex(0); return
    }
    if (!showResults) return
    if (e.key === 'ArrowDown') {
      e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0))); return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); return
    }
    if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault(); selectResult(results[activeIndex])
    }
  }

  function renderSearchResults() {
    if (!showResults) return null
    return (
      <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-xl border border-[#d9dcda] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.08)] dark:border-[#2a2f33] dark:bg-[#14171a]" role="listbox" aria-label="Search results">
        <div className="flex items-center justify-between border-b border-[#eceeed] px-3 py-2 dark:border-[#23282c]">
          <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#7a8288] dark:text-[#8f989f]">Results</p>
          <p className="font-mono text-[10px] text-[#7a8288] dark:text-[#8f989f]">{results.length}</p>
        </div>
        {results.length > 0 ? (
          <div className="p-1.5">
            {results.map((item, index) => (
              <button
                key={item.id || item.slug || item.label}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectResult(item)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${index === activeIndex ? 'bg-[#f3f3f1] dark:bg-[#1d2124]' : 'hover:bg-[#f7f7f5] dark:hover:bg-[#1c2023]'}`}
              >
                <div>
                  <p className="text-[13px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.label || item.name}</p>
                  {item.description ? <p className="mt-0.5 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">{item.description}</p> : null}
                </div>
                {item.meta ? <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.04em] text-[#7a8288] dark:text-[#8f989f]">{item.meta}</span> : null}
              </button>
            ))}
          </div>
        ) : (
          <p className="px-3 py-3 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">{search?.emptyText || 'No results found.'}</p>
        )}
      </div>
    )
  }

  const brandIcon = brand.icon
  const BrandIcon = typeof brandIcon === 'function' ? brandIcon : null

  return (
    <nav className={`@container ${className}`} onKeyDown={(e)=>{ if(e.key==='Escape'){ setOpen(false); setFocused(false); setMobileFocused(false); setActiveIndex(0); } }}>
      <div className="flex min-h-14 items-center justify-between gap-3 px-3 @sm:min-h-16 @sm:px-5">
        <div className="flex min-w-0 items-center gap-4 @xl:gap-6">
          <LinkComponent href={brand.href || '#'} to={brand.to} className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
            {typeof brandIcon === 'string' ? (
              <img src={brandIcon} alt={`${brand.name || 'Brand'} logo`} className="h-8 w-8 rounded-lg" />
            ) : BrandIcon ? (
              <BrandIcon />
            ) : brandIcon ? (
              brandIcon
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16181a] text-[12px] font-semibold text-white dark:bg-[#f3f4f2] dark:text-[#111315]">A</span>
            )}
            <span className="truncate">{brand.name || 'AnonUI'}</span>
          </LinkComponent>

          <div className="hidden items-center gap-1 @xl:flex">
            {links.map((link) => {
              const Icon = link.icon
              const cls = `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                link.active
                  ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                  : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
              }`
              return (
                <LinkComponent key={link.label} href={link.href || '#'} to={link.to} className={cls} aria-current={link.active ? 'page' : undefined}>
                  {Icon ? <Icon size={15} strokeWidth={1.8} /> : null}
                  <span>{link.label}</span>
                </LinkComponent>
              )
            })}
          </div>
        </div>

        <div className="hidden min-w-0 shrink-0 items-center gap-2 @xl:flex @xl:gap-3">
          {search ? (
            <div className="relative hidden min-w-0 @xl:block">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
              <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveIndex(0) }}
                onKeyDown={handleSearchKeyDown}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={search.placeholder || 'Search...'}
                className="h-9 w-[180px] min-w-0 @2xl:w-[220px] rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[13px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#9ea5a8] focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:hover:border-[#5a6268] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
              />
              {focused ? renderSearchResults() : null}
            </div>
          ) : null}

          {actions.map((action) => {
            const Icon = action.icon
            const cls = `hidden h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] ${action.mobileVisible ? 'inline-flex @xl:hidden' : '@xl:inline-flex'} dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2']`
            if (action.onClick) {
              return (
                <button key={action.label} type="button" onClick={action.onClick} className={cls} aria-label={action.ariaLabel || action.label} aria-pressed={typeof action.ariaPressed === 'boolean' ? action.ariaPressed : undefined} title={action.title || action.label}>
                  {Icon ? <Icon size={15} /> : null}
                  <span>{action.label}</span>
                  {action.badge ? <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">{action.badge}</span> : null}
                </button>
              )
            }
            return (
              <LinkComponent key={action.label} href={action.href || '#'} to={action.to} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined} className={cls} aria-label={action.ariaLabel || action.label} title={action.title || action.label}>
                {Icon ? <Icon size={15} /> : null}
                <span className={action.hideLabelOnCompact ? 'hidden xl:inline' : ''}>{action.label}</span>
                {action.badge ? <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">{action.badge}</span> : null}
              </LinkComponent>
            )
          })}

          {primaryAction ? (
            primaryAction.onClick ? (
              <button type="button" onClick={primaryAction.onClick} className="hidden h-9 shrink-0 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] @xl:inline-flex dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                {primaryAction.label}
              </button>
            ) : (
              <LinkComponent href={primaryAction.href || '#'} to={primaryAction.to} className="hidden h-9 shrink-0 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] @xl:inline-flex dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
                {primaryAction.label}
              </LinkComponent>
            )
          ) : null}
        </div>

        <div className="flex items-center gap-2 @xl:hidden">
          {actions.filter((a) => a.mobileVisible).map((action) => {
            const Icon = action.icon
            const mobileCls = "inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#d5d9d7] px-2.5 text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
            const content = <>{Icon ? <Icon size={16} /> : null}{action.showLabelOnMobile ? <span className="hidden min-[420px]:inline text-[13px] font-medium">{action.label}</span> : null}</>
            if (action.onClick) {
              return <button key={action.label} type="button" onClick={action.onClick} className={mobileCls} aria-label={action.ariaLabel || action.label} aria-pressed={typeof action.ariaPressed === 'boolean' ? action.ariaPressed : undefined} title={action.title || action.label}>{content}</button>
            }
            return <LinkComponent key={action.label} href={action.href || '#'} to={action.to} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined} className={mobileCls} aria-label={action.ariaLabel || action.label} title={action.title || action.label}>{content}</LinkComponent>
          })}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d9d7] text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="topnav-mobile"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="topnav-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#e6e7e5] @xl:hidden dark:border-[#2a2f33]"
          >
            <div className="px-4 py-4 sm:px-5">
              {search ? (
                <div className="relative @xl:hidden">
                  <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                  <input
                    type="text"
                    value={mobileQuery}
                    onChange={(e) => { setMobileQuery(e.target.value); setActiveIndex(0) }}
              onKeyDown={handleSearchKeyDown}
                    onFocus={() => setMobileFocused(true)}
                    onBlur={() => setMobileFocused(false)}
                    placeholder={search.placeholder || 'Search...'}
                    className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] py-2 pl-9 pr-3 text-[14px] text-[#16181a] placeholder:text-[#9aa2a8] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#7f8a90] focus:ring-[3px] focus:ring-[#e6ecee] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]"
                  />
                  {mobileFocused ? renderSearchResults() : null}
                </div>
              ) : null}

              <div className="mt-3 flex flex-col gap-1 md:mt-0">
                {links.map((link) => {
                  const Icon = link.icon
                  const cls = `inline-flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                    link.active
                      ? 'bg-[#f3f3f1] text-[#16181a] dark:bg-[#1c2023] dark:text-[#f3f4f2]'
                      : 'text-[#5f676d] hover:bg-[#f7f7f5] hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                  }`
                  return (
                    <LinkComponent key={link.label} href={link.href || '#'} to={link.to} className={cls} onClick={() => setOpen(false)}>
                      {Icon ? <Icon size={16} strokeWidth={1.8} /> : null}
                      <span>{link.label}</span>
                    </LinkComponent>
                  )
                })}
              </div>

              {(actions.length > 0 || primaryAction) ? (
                <div className="mt-3 space-y-2 border-t border-[#e6e7e5] pt-3 dark:border-[#2a2f33]">
                  {actions.filter((action) => !action.mobileVisible).map((action) => {
                    const Icon = action.icon
                    const cls = "inline-flex w-full items-center justify-between rounded-lg border border-[#d5d9d7] px-3 py-2.5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                    const inner = <><span className="inline-flex items-center gap-2">{Icon ? <Icon size={16} /> : null}{action.label}</span>{action.badge ? <span className="inline-flex items-center gap-1 rounded-md bg-[#f3f3f1] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:bg-[#1c2023] dark:text-[#a7afb5]">{action.badge}</span> : null}</>
                    if (action.onClick) return <button key={action.label} type="button" onClick={() => { action.onClick(); setOpen(false) }} className={cls}>{inner}</button>
                    return <LinkComponent key={action.label} href={action.href || '#'} to={action.to} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined} className={cls} onClick={() => setOpen(false)}>{inner}</LinkComponent>
                  })}
                  {primaryAction ? (
                    primaryAction.onClick ? (
                      <button type="button" onClick={() => { primaryAction.onClick(); setOpen(false) }} className="inline-flex w-full items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">{primaryAction.label}</button>
                    ) : (
                      <LinkComponent href={primaryAction.href || '#'} to={primaryAction.to} onClick={() => setOpen(false)} className="inline-flex w-full items-center justify-center rounded-lg bg-[#16181a] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">{primaryAction.label}</LinkComponent>
                    )
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
