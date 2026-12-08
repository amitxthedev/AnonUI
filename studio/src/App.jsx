import { useState } from 'react'
import { Moon, Sun, Type, Square, BadgeCheck, CreditCard, Shapes, TextCursorInput, PanelLeft, PanelTop, ChevronRight, ToggleLeft, ChevronDownSquare, ChevronsDownUp } from 'lucide-react'
import anonuiMask from './assets/anonui-mask.svg'
import TypographySection from './pages/Typography.jsx'
import ButtonsSection from './pages/Buttons.jsx'
import BadgesSection from './pages/Badges.jsx'
import IconsSection from './pages/Icons.jsx'
import CardsSection from './pages/Cards.jsx'
import InputsSection from './pages/Inputs.jsx'
import NavigationSection from './pages/Navigation.jsx'
import TabsSection from './pages/Tabs.jsx'
import BreadcrumbsSection from './pages/Breadcrumbs.jsx'
import ControlsSection from './pages/Controls.jsx'
import DropdownSection from './pages/Dropdown.jsx'
import AccordionSection from './pages/Accordion.jsx'

const groups = [
  {
    label: 'Foundations',
    items: [
      { id: 'typography', label: 'Typography', icon: Type },
      { id: 'icons', label: 'Icons', icon: Shapes },
    ],
  },
  {
    label: 'Components',
    items: [
      { id: 'buttons', label: 'Buttons', icon: Square },
      { id: 'badges', label: 'Badges', icon: BadgeCheck },
      { id: 'cards', label: 'Cards', icon: CreditCard },
      { id: 'inputs', label: 'Inputs', icon: TextCursorInput },
      { id: 'controls', label: 'Controls', icon: ToggleLeft },
      { id: 'dropdown', label: 'Dropdown', icon: ChevronDownSquare },
      { id: 'accordion', label: 'Accordion', icon: ChevronsDownUp },
    ],
  },
  {
    label: 'Navigation',
    items: [
      { id: 'navigation', label: 'Navbars', icon: PanelLeft },
      { id: 'tabs', label: 'Tabs', icon: PanelTop },
      { id: 'breadcrumbs', label: 'Breadcrumbs', icon: ChevronRight },
    ],
  },
]

const items = groups.flatMap((g) => g.items)

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('anonui-theme') === 'dark')
  const [active, setActive] = useState('typography')

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="h-screen overflow-hidden bg-[#f4f4f2] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <div className="flex h-screen">
          <aside className="flex h-screen w-[272px] shrink-0 flex-col border-r border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="border-b border-[#e6e7e5] px-5 py-5 dark:border-[#2a2f33]">
              <div className="flex items-center gap-3">
                <img src={anonuiMask} alt="AnonUI logo" className="h-10 w-10 rounded-xl" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.08em] text-[#6b7278] dark:text-[#9aa3aa]">ANONUI</p>
                  <h1 className="mt-0.5 text-[18px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">Design system</h1>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">Components built one by one.</p>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <div className="space-y-5">
                {groups.map((group) => (
                  <div key={group.label}>
                    <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7a8288] dark:text-[#8f989f]">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon
                        const isActive = active === item.id
                        return (
                          <button
                            key={item.id}
                            onClick={() => setActive(item.id)}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[14px] transition-colors ${
                              isActive
                                ? 'bg-[#16181a] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]'
                                : 'text-[#3f464b] hover:bg-[#f4f4f2] hover:text-[#16181a] dark:text-[#cfd5d9] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]'
                            }`}
                          >
                            <Icon size={16} strokeWidth={1.8} className={isActive ? '' : 'text-[#6b7278] dark:text-[#9aa3aa]'} />
                            <span>{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </nav>

            <div className="border-t border-[#e6e7e5] px-5 py-4 dark:border-[#2a2f33]">
              <p className="text-[12px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">More components next.</p>
            </div>
          </aside>

          <main className="min-w-0 flex-1 overflow-y-auto">
            <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#d9dcda] bg-white/90 px-8 py-4 backdrop-blur dark:border-[#2a2f33] dark:bg-[#14171a]/95">
              <div>
                <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">SYSTEM DESIGN</p>
                <h2 className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">{items.find(i => i.id === active)?.label}</h2>
              </div>
              <button
                onClick={() => setDark((v) => {
                  const next = !v
                  localStorage.setItem('anonui-theme', next ? 'dark' : 'light')
                  return next
                })}
                className="inline-flex items-center gap-2 rounded-lg border border-[#cfd4d2] bg-white px-3 py-2 text-[13px] font-medium text-[#1a1d1f] hover:bg-[#f5f5f3] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2] dark:hover:bg-[#1c2023]"
              >
                {dark ? <Sun size={15} /> : <Moon size={15} />}
                {dark ? 'Light mode' : 'Dark mode'}
              </button>
            </header>

            <div className="p-8">
              {active === 'typography' ? (
                <TypographySection />
              ) : active === 'buttons' ? (
                <ButtonsSection />
              ) : active === 'badges' ? (
                <BadgesSection />
              ) : active === 'icons' ? (
                <IconsSection />
              ) : active === 'cards' ? (
                <CardsSection />
              ) : active === 'inputs' ? (
                <InputsSection />
              ) : active === 'navigation' ? (
                <NavigationSection />
              ) : active === 'tabs' ? (
                <TabsSection />
              ) : active === 'breadcrumbs' ? (
                <BreadcrumbsSection />
              ) : active === 'controls' ? (
                <ControlsSection />
              ) : active === 'dropdown' ? (
                <DropdownSection />
              ) : active === 'accordion' ? (
                <AccordionSection />
              ) : (
                <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
                  <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">{active}</p>
                  <h3 className="mt-3 text-[32px] font-semibold tracking-[-0.02em]">{items.find(i => i.id === active)?.label}</h3>
                  <p className="mt-3 max-w-[640px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                    This section is ready to build. Tell me what you want for this component and I’ll create it properly.
                  </p>
                  <div className="mt-8 rounded-2xl border border-dashed border-[#cfd4d2] bg-[#fafaf9] p-10 text-center dark:border-[#3a4045] dark:bg-[#101214]">
                    <p className="text-[14px] font-medium text-[#3f454a] dark:text-[#d7dcdf]">No design yet</p>
                    <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">Waiting for your direction. Typography/fonts stay IBM Plex Sans + IBM Plex Mono.</p>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
