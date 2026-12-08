import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import SideNav from './components/SideNav.jsx'
import TopNav from './components/TopNav.jsx'
import Landing from './pages/Landing.jsx'
import DesignSystemDoc from './design-system/docs/DesignSystemDoc.jsx'
import {
  getNavGroups,
  getRoutableEntryBySlug,
  getRoutableEntries,
  validateRegistry,
} from './design-system/registry/selectors.js'

function DesignSystemLayout({ dark, onToggleTheme }) {
  const navigate = useNavigate()
  const { section } = useParams()

  const groups = getNavGroups()
  const routable = getRoutableEntries()
  const fallback = routable[0]?.slug || 'typography'
  const entry = getRoutableEntryBySlug(section)
  const active = entry?.slug || fallback
  const ActivePage = entry?.page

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
              className="scrollbar-hide flex h-full w-[280px] flex-col overflow-y-auto rounded-2xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]"
            />
          </div>

          <main className="scrollbar-hide min-w-0 flex-1 overflow-y-auto">
            <div className="p-8">
              {entry && ActivePage ? (
                <DesignSystemDoc entry={entry}>
                  <ActivePage />
                </DesignSystemDoc>
              ) : (
                <Navigate to={`/design-system/${fallback}`} replace />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('anonui-theme') === 'dark')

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
      <Route path="/design-system" element={<Navigate to="/design-system/typography" replace />} />
      <Route path="/design-system/:section" element={<DesignSystemLayout dark={dark} onToggleTheme={toggleTheme} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
