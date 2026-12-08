import { ArrowRight, BadgeCheck, ChevronDownSquare, ChevronsDownUp, CreditCard, LayoutGrid, MousePointerClick, PanelLeft, PanelTop, Shapes, TextCursorInput, ToggleLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const items = [
  { name: 'Buttons', note: 'Actions and links', to: '/design-system/buttons', icon: MousePointerClick },
  { name: 'Inputs', note: 'Fields and forms', to: '/design-system/inputs', icon: TextCursorInput },
  { name: 'Cards', note: 'Content blocks', to: '/design-system/cards', icon: CreditCard },
  { name: 'Badges', note: 'Small labels', to: '/design-system/badges', icon: BadgeCheck },
  { name: 'Tabs', note: 'Switch views', to: '/design-system/tabs', icon: PanelTop },
  { name: 'Controls', note: 'Toggles and checks', to: '/design-system/controls', icon: ToggleLeft },
  { name: 'Navigation', note: 'Menus and sidebars', to: '/design-system/navigation', icon: PanelLeft },
  { name: 'Dropdown', note: 'Simple menus', to: '/design-system/dropdown', icon: ChevronDownSquare },
  { name: 'Accordion', note: 'Show and hide', to: '/design-system/accordion', icon: ChevronsDownUp },
  { name: 'Breadcrumbs', note: 'Page paths', to: '/design-system/breadcrumbs', icon: ChevronRight },
  { name: 'Grids', note: 'Layouts', to: '/design-system/grids', icon: LayoutGrid },
  { name: 'Icons', note: 'SVG set', to: '/design-system/icons', icon: Shapes },
]

export default function WhatsInside() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">WHAT’S INSIDE</p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[44px] dark:text-[#f3f4f2]">
            The pieces so far.
          </h2>
          <p className="mt-4 text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
            A small set of components, built one at a time. Each one has its own page in the system.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                to={item.to}
                className="group flex flex-col items-center rounded-xl border border-[#d9dcda] bg-[#fcfcfb] px-5 py-6 text-center transition-colors duration-150 hover:border-[#b9c1be] dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#4a5258]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e3e5e3] bg-[#f7f7f5] text-[#4f575d] dark:border-[#343a3f] dark:bg-[#101214] dark:text-[#c7ced2]">
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <p className="mt-4 text-[15px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.name}</p>
                <p className="mt-1 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">{item.note}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5f676d] dark:text-[#a7afb5]">
                  Open
                  <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
