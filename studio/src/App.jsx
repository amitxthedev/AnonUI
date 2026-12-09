import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import SideNav from './components/SideNav.jsx'
import TopNav from './components/TopNav.jsx'
import Landing from './pages/Landing.jsx'
import ComponentDocPage from './pages/components/ComponentDocPage.jsx'
import DesignSystemDoc from './design-system/docs/DesignSystemDoc.jsx'
import GettingStarted from './pages/GettingStarted.jsx'
import TypographySpecimen from './pages/prototypes/TypographySpecimen.jsx'
import ColorSpecimen from './pages/prototypes/ColorSpecimen.jsx'
import SpacingSpecimen from './pages/prototypes/SpacingSpecimen.jsx'
import SurfacesSpecimen from './pages/prototypes/SurfacesSpecimen.jsx'
import MotionSpecimen from './pages/prototypes/MotionSpecimen.jsx'
import IconographySpecimen from './pages/prototypes/IconographySpecimen.jsx'
import {
  getNavGroups,
  getRoutableEntryBySlug,
  getRoutableEntries,
  validateRegistry,
} from './design-system/registry/selectors.js'

function DocsLayout({ dark, onToggleTheme, basePath = '/design-system', canonical = false, activeId, children }) {
  const navigate = useNavigate()
  const { slug } = useParams()
  const groups = getNavGroups({ canonical })
  const routable = getRoutableEntries()
  const fallback = routable[0]?.slug || 'typography'
  const entry = slug ? getRoutableEntryBySlug(slug) : null
  const active = activeId || entry?.slug || (slug || '')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  function handleNavSelect(id) {
    const item = groups.flatMap((g) => g.items || []).find((it) => (it.id || it.label) === id)
    if (item?.to) navigate(item.to)
    else navigate(`${basePath}/${id}`)
    setMobileNavOpen(false)
  }

  const nav = (
    <SideNav
      groups={groups}
      active={active}
      onSelect={handleNavSelect}
      title="AnonUI"
      subtitle={basePath === '/components' ? 'Components' : 'Design system'}
      className="scrollbar-hide flex h-full w-full flex-col overflow-y-auto rounded-2xl border border-[#d9dcda] bg-white p-3 md:w-[280px] dark:border-[#2a2f33] dark:bg-[#14171a]"
    />
  )

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="flex h-screen flex-col overflow-hidden bg-[#f4f4f2] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <div className="shrink-0 px-4 pt-4">
          <TopNav dark={dark} onToggleTheme={onToggleTheme} />
        </div>

        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="shrink-0 px-4 pt-4 md:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="inline-flex h-10 items-center rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]"
            >
              {mobileNavOpen ? 'Hide components' : 'Browse components'}
            </button>
            {mobileNavOpen ? <div className="mt-3 max-h-[45vh] overflow-y-auto">{nav}</div> : null}
          </div>

          <div className="hidden shrink-0 p-4 md:block">
            {nav}
          </div>

          <main className="scrollbar-hide min-w-0 flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6 lg:p-8">
              {children({ entry, fallback, basePath })}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

function DesignSystemRoute({ dark, onToggleTheme }) {
  return (
    <DocsLayout dark={dark} onToggleTheme={onToggleTheme} basePath="/design-system" canonical={false}>
      {({ entry, fallback }) => {
        const ActivePage = entry?.page
        return entry && ActivePage ? (
          <DesignSystemDoc entry={entry}>
            <ActivePage />
          </DesignSystemDoc>
        ) : (
          <Navigate to={`/design-system/${fallback}`} replace />
        )
      }}
    </DocsLayout>
  )
}

function GettingStartedRoute({ dark, onToggleTheme }) {
  return (
    <DocsLayout dark={dark} onToggleTheme={onToggleTheme} basePath="/components" canonical={true} activeId="getting-started">
      {() => <GettingStarted />}
    </DocsLayout>
  )
}

function ComponentDocRoute({ dark, onToggleTheme }) {
  return (
    <DocsLayout dark={dark} onToggleTheme={onToggleTheme} basePath="/components" canonical={true}>
      {({ entry }) => entry ? <ComponentDocPage entry={entry} /> : <Navigate to="/components" replace />}
    </DocsLayout>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('anonui-theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const issues = validateRegistry()
    if (issues.length > 0) {
      console.warn('[AnonUI registry] validation issues:\n' + issues.map((i) => `- ${i}`).join('\n'))
    }
  }, [])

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
      <Route path="/getting-started" element={<GettingStartedRoute dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="/get-started" element={<Navigate to="/getting-started" replace />} />
      <Route path="/components" element={<Navigate to="/components/buttons" replace />} />
      <Route path="/components/:slug" element={<ComponentDocRoute dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="/prototypes/typography" element={<TypographySpecimen />} />
      <Route path="/prototypes/colors" element={<ColorSpecimen />} />
      <Route path="/prototypes/spacing" element={<SpacingSpecimen />} />
      <Route path="/prototypes/surfaces" element={<SurfacesSpecimen />} />
      <Route path="/prototypes/motion" element={<MotionSpecimen />} />
      <Route path="/prototypes/iconography" element={<IconographySpecimen />} />
      <Route path="/design-system" element={<Navigate to="/design-system/typography" replace />} />
      <Route path="/design-system/:slug" element={<DesignSystemRoute dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

