import { ArrowRight, BadgeCheck, ChevronDownSquare, ChevronsDownUp, CreditCard, LayoutGrid, MousePointerClick, PanelLeft, PanelTop, Shapes, TextCursorInput, ToggleLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NestedFrame } from './ArchitecturalGrid.jsx'

const columns = [
  {
    id: 'left',
    items: [
      { name: 'Buttons', note: 'Actions and links', to: '/design-system/buttons', icon: MousePointerClick },
      { name: 'Inputs', note: 'Fields and forms', to: '/design-system/inputs', icon: TextCursorInput },
      { name: 'Cards', note: 'Content blocks', to: '/design-system/cards', icon: CreditCard },
      { name: 'Badges', note: 'Small labels', to: '/design-system/badges', icon: BadgeCheck },
    ],
  },
  {
    id: 'center',
    offset: 'xl:pt-14',
    items: [
      { name: 'Tabs', note: 'Switch views', to: '/design-system/tabs', icon: PanelTop },
      { name: 'Controls', note: 'Toggles and checks', to: '/design-system/controls', icon: ToggleLeft },
      { name: 'Navigation', note: 'Menus and sidebars', to: '/design-system/navigation', icon: PanelLeft },
      { name: 'Dropdown', note: 'Simple menus', to: '/design-system/dropdown', icon: ChevronDownSquare },
    ],
  },
  {
    id: 'right',
    offset: 'xl:pt-8',
    items: [
      { name: 'Accordion', note: 'Show and hide', to: '/design-system/accordion', icon: ChevronsDownUp },
      { name: 'Breadcrumbs', note: 'Page paths', to: '/design-system/breadcrumbs', icon: ChevronRight },
      { name: 'Grids', note: 'Layouts', to: '/design-system/grids', icon: LayoutGrid },
      { name: 'Icons', note: 'SVG set', to: '/design-system/icons', icon: Shapes },
    ],
  },
]

export default function WhatsInside() {
  return (
    <section className="relative -mx-2 overflow-hidden rounded-b-[36px] bg-[#eefaff] px-4 py-16 sm:-mx-4 sm:px-6 sm:py-20 dark:bg-[#10243a]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#eefaff] dark:to-[#10243a]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,transparent,black)]" />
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

        <div className="relative mt-12 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute bottom-0 left-[33.333%] top-0 border-l border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
            <div className="absolute bottom-0 left-[66.666%] top-0 border-l border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {columns.map((column) => (
              <div key={column.id} className={`flex flex-col px-5 pb-6 pt-6 sm:px-6 ${column.offset || ''}`}>
                {column.items.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={item.name}>
                      <Link
                        to={item.to}
                        className="group relative block h-[220px] overflow-hidden rounded-xl bg-[#fcfcfb] dark:bg-[#14171a]"
                      >
                        <div
                          className="absolute bottom-0 left-1/2 flex h-[72%] w-[72%] -translate-x-1/2 flex-col rounded-t-xl bg-[linear-gradient(180deg,#eaf8ff_0%,#bfe8fb_100%)] px-5 py-5 transition-[height] duration-300 ease-out group-hover:h-[82%] dark:bg-[linear-gradient(180deg,#183b57_0%,#10243a_100%)]"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/70 text-[#123f66] dark:bg-white/10 dark:text-[#d7ecfb]">
                            <Icon size={18} strokeWidth={1.8} />
                          </div>
                          <p className="mt-4 text-[16px] font-medium text-[#123f66] dark:text-[#f3f4f2]">{item.name}</p>
                          <p className="mt-1 text-[13px] leading-6 text-[#355a74] dark:text-[#c7dceb]">{item.note}</p>
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] font-medium text-[#123f66] dark:text-[#eef7ff]">
                            Open
                            <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>

                      {index < column.items.length - 1 ? (
                        <div className="-mx-5 flex h-8 items-center sm:-mx-6">
                          <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
