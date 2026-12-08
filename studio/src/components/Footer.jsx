import { Link } from 'react-router-dom'
import { Github } from 'lucide-react'
import anonuiMask from '../assets/anonui-mask.svg'

const groups = [
  {
    title: 'Foundations',
    links: [
      { label: 'Typography', to: '/design-system/typography' },
      { label: 'Icons', to: '/design-system/icons' },
      { label: 'Grids', to: '/design-system/grids' },
    ],
  },
  {
    title: 'Components',
    links: [
      { label: 'Buttons', to: '/design-system/buttons' },
      { label: 'Badges', to: '/design-system/badges' },
      { label: 'Cards', to: '/design-system/cards' },
      { label: 'Inputs', to: '/design-system/inputs' },
      { label: 'Controls', to: '/design-system/controls' },
      { label: 'Dropdown', to: '/design-system/dropdown' },
      { label: 'Accordion', to: '/design-system/accordion' },
    ],
  },
  {
    title: 'Navigation',
    links: [
      { label: 'Navigation', to: '/design-system/navigation' },
      { label: 'Tabs', to: '/design-system/tabs' },
      { label: 'Breadcrumbs', to: '/design-system/breadcrumbs' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'All components', to: '/design-system' },
      { label: 'Docs', href: '#' },
      { label: 'GitHub', href: 'https://github.com/amitxthedev/AnonUI', external: true, icon: Github },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="-mx-2 mt-2 overflow-hidden rounded-b-[36px] border-t border-[#d9dcda] bg-[#f7f7f5] px-4 pt-12 sm:-mx-4 sm:px-6 dark:border-[#2a2f33] dark:bg-[#0f1113]">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
              <img src={anonuiMask} alt="AnonUI logo" className="h-8 w-8 rounded-lg" />
              <span className="underline decoration-[#c7cfcd] underline-offset-4 dark:decoration-[#4a5258]">AnonUI</span>
            </div>
            <p className="mt-4 max-w-[300px] text-[14px] leading-7 text-[#5f676d] underline decoration-[#d8dddb] underline-offset-4 dark:text-[#a7afb5] dark:decoration-[#3a4045]">
              A calm React component library, built one piece at a time.
            </p>
            <p className="mt-5 font-mono text-[11px] tracking-[0.03em] text-[#7a8288] underline decoration-[#d8dddb] underline-offset-4 dark:text-[#8f989f] dark:decoration-[#3a4045]">
              Designed with care.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="inline-block border-b border-[#bfc8c5] pb-2 text-[13px] font-medium text-[#16181a] dark:border-[#4a5258] dark:text-[#f3f4f2]">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => {
                    const className = 'inline-flex items-center gap-2 text-[14px] text-[#5f676d] underline decoration-[#cfd6d4] underline-offset-4 transition-colors hover:text-[#16181a] hover:decoration-[#16181a] dark:text-[#a7afb5] dark:decoration-[#4a5258] dark:hover:text-[#f3f4f2] dark:hover:decoration-[#f3f4f2]'
                    const content = (
                      <>
                        {link.icon ? <link.icon size={14} /> : null}
                        <span>{link.label}</span>
                      </>
                    )
                    return (
                      <li key={link.label}>
                        {link.to ? (
                          <Link to={link.to} className={className}>
                            {content}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            className={className}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noreferrer' : undefined}
                          >
                            {content}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#e1e3e1] pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#2a2f33]">
          <p className="font-mono text-[11px] tracking-[0.02em] text-[#7a8288] underline decoration-[#d8dddb] underline-offset-4 dark:text-[#8f989f] dark:decoration-[#3a4045]">
            © 2026 AnonUI. All rights reserved.
          </p>
          <p className="text-[12px] text-[#7a8288] underline decoration-[#d8dddb] underline-offset-4 dark:text-[#8f989f] dark:decoration-[#3a4045]">
            Built with React, Tailwind, and Motion.
          </p>
        </div>

        <div aria-hidden="true" className="mt-10 flex justify-center overflow-hidden pt-2">
          <p className="select-none whitespace-nowrap text-center text-[88px] font-semibold leading-[0.82] tracking-[-0.06em] text-[#16181a]/[0.07] sm:text-[150px] lg:text-[220px] dark:text-[#f3f4f2]/[0.06]">
            AnonUI
          </p>
        </div>
      </div>
    </footer>
  )
}
