import { useState } from 'react'
import { Type, Square, BadgeCheck, CreditCard, Shapes, TextCursorInput, PanelLeft, PanelTop, ChevronRight, ToggleLeft, ChevronDownSquare, ChevronsDownUp } from 'lucide-react'
import SideNav from './components/SideNav.jsx'
import TopBar from './components/TopBar.jsx'
import TopNav from './components/TopNav.jsx'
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
    id: 'foundations',
    label: 'Foundations',
    items: [
      { id: 'typography', label: 'Typography', icon: Type },
      { id: 'icons', label: 'Icons', icon: Shapes },
    ],
  },
  {
    id: 'components',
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
    id: 'navigation-group',
    label: 'Navigation',
    items: [
      { id: 'navigation', label: 'Navigation', icon: PanelLeft },
      { id: 'tabs', label: 'Tabs', icon: PanelTop },
      { id: 'breadcrumbs', label: 'Breadcrumbs', icon: ChevronRight },
    ],
  },
]

const items = groups.flatMap((g) => g.items)

const pages = {
  typography: TypographySection,
  buttons: ButtonsSection,
  badges: BadgesSection,
  icons: IconsSection,
  cards: CardsSection,
  inputs: InputsSection,
  navigation: NavigationSection,
  tabs: TabsSection,
  breadcrumbs: BreadcrumbsSection,
  controls: ControlsSection,
  dropdown: DropdownSection,
  accordion: AccordionSection,
}

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('anonui-theme') === 'dark')
  const [active, setActive] = useState('typography')

  const ActivePage = pages[active]
  const title = items.find((i) => i.id === active)?.label || 'Design system'

  function toggleTheme() {
    setDark((v) => {
      const next = !v
      localStorage.setItem('anonui-theme', next ? 'dark' : 'light')
      return next
    })
  }

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="h-screen overflow-hidden bg-[#f4f4f2] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <div className="flex h-screen">
          <SideNav
            groups={groups}
            active={active}
            onSelect={setActive}
            title="AnonUI"
            subtitle="Design system"
            defaultOpenIds={{ foundations: true, components: true, 'navigation-group': true }}
            className="flex h-screen w-[280px] shrink-0 flex-col overflow-y-auto border-r border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]"
          />

          <main className="min-w-0 flex-1 overflow-y-auto">
            <div className="border-b border-[#d9dcda] bg-white/90 px-8 py-4 backdrop-blur dark:border-[#2a2f33] dark:bg-[#14171a]/95">
              <TopNav />
            </div>
            <TopBar title={title} dark={dark} onToggleTheme={toggleTheme} />
            <div className="p-8">
              {ActivePage ? (
                <ActivePage />
              ) : (
                <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
                  <p className="text-[14px] text-[#5f676d] dark:text-[#a7afb5]">This section is not ready yet.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
