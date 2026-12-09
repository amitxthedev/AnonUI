import { ChevronRight } from 'lucide-react'

export function Breadcrumbs({ items = [], separator }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={index} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <a href={item.href} className="inline-flex items-center gap-2 text-[14px] text-[#5f676d] transition-colors hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:text-[#f3f4f2]">
                  {item.icon ? <item.icon size={15} strokeWidth={1.8} /> : null}
                  <span>{item.label}</span>
                </a>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className={`inline-flex items-center gap-2 text-[14px] ${isLast ? 'font-medium text-[#16181a] dark:text-[#f3f4f2]' : 'text-[#5f676d] dark:text-[#a7afb5]'}`}>
                  {item.icon ? <item.icon size={15} strokeWidth={1.8} /> : null}
                  <span>{item.label}</span>
                </span>
              )}
              {!isLast ? (separator || <ChevronRight size={14} className="shrink-0 text-[#9aa2a8] dark:text-[#6f787e]" aria-hidden="true" />) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
