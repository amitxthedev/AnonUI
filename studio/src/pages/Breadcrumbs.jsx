import { ChevronRight, Home } from 'lucide-react'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function CrumbLink({ href = '#', children }) {
  return (
    <a
      href={href}
      className="text-[14px] text-[#5f676d] transition-colors hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:text-[#f3f4f2]"
    >
      {children}
    </a>
  )
}

function Sep() {
  return <ChevronRight size={14} className="shrink-0 text-[#9aa2a8] dark:text-[#6f787e]" aria-hidden="true" />
}

export default function BreadcrumbsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Breadcrumbs</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Breadcrumbs show where someone is and make it easy to go back.
        </p>
      </div>

      <div className="grid gap-8">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Basic</SectionLabel>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li className="flex items-center gap-2">
                <CrumbLink>Home</CrumbLink>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <CrumbLink>Components</CrumbLink>
                <Sep />
              </li>
              <li>
                <span aria-current="page" className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">
                  Cards
                </span>
              </li>
            </ol>
          </nav>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>With home icon</SectionLabel>
          <nav aria-label="Breadcrumb with icon">
            <ol className="flex flex-wrap items-center gap-2">
              <li className="flex items-center gap-2">
                <a href="#" className="inline-flex items-center gap-2 text-[14px] text-[#5f676d] transition-colors hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:text-[#f3f4f2]">
                  <Home size={15} strokeWidth={1.8} />
                  <span>Home</span>
                </a>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <CrumbLink>Library</CrumbLink>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <CrumbLink>Navigation</CrumbLink>
                <Sep />
              </li>
              <li>
                <span aria-current="page" className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">
                  Breadcrumbs
                </span>
              </li>
            </ol>
          </nav>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Long path</SectionLabel>
          <nav aria-label="Long breadcrumb">
            <ol className="flex flex-wrap items-center gap-y-2 gap-x-2">
              <li className="flex items-center gap-2">
                <CrumbLink>Home</CrumbLink>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex h-7 items-center rounded-md border border-[#d9dcda] bg-[#f7f7f5] px-2 text-[13px] text-[#5f676d] transition-colors hover:bg-[#f0f0ee] hover:text-[#16181a] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5] dark:hover:bg-[#202528] dark:hover:text-[#f3f4f2]"
                  aria-label="Show more breadcrumb items"
                >
                  ...
                </button>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <CrumbLink>Components</CrumbLink>
                <Sep />
              </li>
              <li className="flex items-center gap-2">
                <CrumbLink>Navigation</CrumbLink>
                <Sep />
              </li>
              <li>
                <span aria-current="page" className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">
                  Breadcrumb item
                </span>
              </li>
            </ol>
          </nav>
          <p className="mt-4 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
            Use an ellipsis when the path gets too long.
          </p>
        </div>
      </div>
    </div>
  )
}
