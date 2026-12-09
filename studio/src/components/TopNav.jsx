import { BookOpen, Box, Github, Layers, Moon, Star, Sun } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'
import { searchEntries } from '../design-system/registry/selectors.js'
import { siteLinks } from '../design-system/registry/siteLinks.js'
import TopNavBase from '../library/navigation/TopNav.jsx'

function RouterLink({ to, href, children, ...props }) {
  return <Link to={to || href || '#'} {...props}>{children}</Link>
}

export default function TopNav({ dark = false, onToggleTheme, className }) {
  const navigate = useNavigate()
  return (
    <TopNavBase
      className={className}
      brand={{ name: 'AnonUI', to: '/', icon: anonuiMask }}
      links={[
        { label: 'Components', to: '/components', icon: Box, active: true },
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
        { label: 'Star', href: siteLinks.github.href, external: true, icon: Github, hideLabelOnCompact: true, badge: <><Star size={11} className="fill-current" />2.4k</> },
        ...(onToggleTheme ? [{ label: dark ? 'Light mode' : 'Dark mode', ariaLabel: dark ? 'Switch to light mode' : 'Switch to dark mode', ariaPressed: dark, title: dark ? 'Switch to light mode' : 'Switch to dark mode', onClick: onToggleTheme, icon: dark ? Sun : Moon }] : []),
      ]}
      primaryAction={{ label: 'Get started', to: '/getting-started' }}
      renderLink={RouterLink}
    />
  )
}
