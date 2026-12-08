import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const items = [
  { name: 'Buttons', note: 'Actions and links', to: '/design-system/buttons' },
  { name: 'Inputs', note: 'Fields and forms', to: '/design-system/inputs' },
  { name: 'Cards', note: 'Content blocks', to: '/design-system/cards' },
  { name: 'Badges', note: 'Small labels', to: '/design-system/badges' },
  { name: 'Tabs', note: 'Switch views', to: '/design-system/tabs' },
  { name: 'Controls', note: 'Toggles and checks', to: '/design-system/controls' },
  { name: 'Navigation', note: 'Menus and sidebars', to: '/design-system/navigation' },
  { name: 'Dropdown', note: 'Simple menus', to: '/design-system/dropdown' },
  { name: 'Accordion', note: 'Show and hide', to: '/design-system/accordion' },
  { name: 'Breadcrumbs', note: 'Page paths', to: '/design-system/breadcrumbs' },
  { name: 'Grids', note: 'Layouts', to: '/design-system/grids' },
  { name: 'Icons', note: 'SVG set', to: '/design-system/icons' },
]

export default function WhatsInside() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="max-w-[560px]">
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">WHAT’S INSIDE</p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[44px] dark:text-[#f3f4f2]">
            The pieces so far.
          </h2>
          <p className="mt-4 text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
            A small set of components, built one at a time. Each one has its own page in the system.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#d9dcda] bg-[#fcfcfb] px-4 py-4 transition-colors duration-150 hover:border-[#b9c1be] dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#4a5258]"
            >
              <div>
                <p className="text-[15px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.name}</p>
                <p className="mt-1 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">{item.note}</p>
              </div>
              <ArrowRight size={15} className="shrink-0 text-[#7a8288] transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#8f989f]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
