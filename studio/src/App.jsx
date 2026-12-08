import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { Type, Square, BadgeCheck, CreditCard, Shapes, TextCursorInput, PanelLeft, PanelTop, ChevronRight, ToggleLeft, ChevronDownSquare, ChevronsDownUp, LayoutGrid } from 'lucide-react'
import SideNav from './components/SideNav.jsx'
import TopNav from './components/TopNav.jsx'
import Landing from './pages/Landing.jsx'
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
import GridsSection from './pages/Grids.jsx'

const groups = [
  {
    id: 'foundations',
    label: 'Foundations',
    items: [
      { id: 'typography', label: 'Typography', icon: Type },
      { id: 'icons', label: 'Icons', icon: Shapes },
      { id: 'grids', label: 'Grids', icon: LayoutGrid },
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
  grids: GridsSection,
}

function DesignSystemLayout({ dark, onToggleTheme }) {
  const navigate = useNavigate()
  const { section } = useParams()

  const active = pages[section] ? section : 'typography'
  const ActivePage = pages[active]

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="flex h-screen flex-col overflow-hidden bg-[#f4f4f2] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <div className="shrink-0 px-4 pt-4">
          <TopNav dark={dark} onToggleTheme={onToggleTheme} />
        </div>

        <div className="flex min-h-0 flex-1">
          <div className="shrink-0 p-4">
            <SideNav
              groups={groups}
              active={active}
              onSelect={(id) => navigate(`/design-system/${id}`)}
              title="AnonUI"
              subtitle="Design system"
              defaultOpenIds={{ foundations: true, components: true, 'navigation-group': true }}
              className="scrollbar-hide flex h-full w-[280px] flex-col overflow-y-auto rounded-2xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]"
            />
          </div>

          <main className="scrollbar-hide min-w-0 flex-1 overflow-y-auto">
            <div className="p-8">
              {ActivePage ? <ActivePage /> : <Navigate to="/design-system/typography" replace />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('anonui-theme') === 'dark')

  function toggleTheme() {
    setDark((v) => {
      const next = !v
      localStorage.setItem('anonui-theme', next ? 'dark' : 'light')
      return next
    })
  }

  return (
    <Routes>
      <Route path="/" element={<Landing dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="/design-system" element={<Navigate to="/design-system/typography" replace />} />
      <Route path="/design-system/:section" element={<DesignSystemLayout dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
