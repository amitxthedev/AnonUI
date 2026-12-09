import { BookOpen, Box, Github, Layers, Moon, Package, Star, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'
import { searchEntries } from '../design-system/registry/selectors.js'
import { siteLinks } from '../design-system/registry/siteLinks.js'
import TopNavBase from '../library/navigation/TopNav.jsx'

function RouterLink({ to, href, children, ...props }) {
  return <Link to={to || href || '#'} {...props}>{children}</Link>
}

function formatStars(count) {
  if (typeof count !== 'number') return null
  if (count >= 1000) return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`
  return String(count)
}

export default function TopNav({ dark = false, onToggleTheme, className }) {
  const navigate = useNavigate()
  const [stars, setStars] = useState(null)

  useEffect(() => {
    let active = true
    fetch('https://api.github.com/repos/amitxthedev/AnonUI')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data.stargazers_count === 'number') setStars(data.stargazers_count)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const starLabel = formatStars(stars)

  return (
    <TopNavBase
      className={className}
      brand={{ name: 'AnonUI', to: '/', icon: anonuiMask }}
      links={[
        { label: 'Components', to: '/design-system', icon: Box, active: true },
        { label: 'Getting started', to: '/getting-started', icon: BookOpen },
        { label: 'Docs', to: '/design-system', icon: Layers },
      ]}
      search={{
        placeholder: 'Search...',
        getResults: (query) => searchEntries(query, { limit: 6 }).map((item) => ({
          id: item.slug, label: item.name, description: item.description, meta: item.categoryLabel, to: item.to,
        })),
        onSelect: (item) => navigate(item.to),
        emptyText: 'No components found.',
      }}
      actions={[
        { label: 'npm', href: siteLinks.npm.href, external: true, icon: Package, hideLabelOnCompact: true },
        { label: 'GitHub', href: siteLinks.github.href, external: true, icon: Github, hideLabelOnCompact: true, mobileVisible: true, badge: starLabel ? <><Star size={11} className="fill-current" />{starLabel}</> : null },
        ...(onToggleTheme ? [{ label: dark ? 'Light mode' : 'Dark mode', ariaLabel: dark ? 'Switch to light mode' : 'Switch to dark mode', ariaPressed: dark, title: dark ? 'Switch to light mode' : 'Switch to dark mode', onClick: onToggleTheme, icon: dark ? Sun : Moon, mobileVisible: true, showLabelOnMobile: true }] : []),
      ]}
      primaryAction={{ label: 'Get started', to: '/getting-started' }}
      renderLink={RouterLink}
    />
  )
}
