import { Link } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'

const links = [
  { label: 'Components', to: '/design-system' },
  { label: 'Docs', href: '#' },
  { label: 'GitHub', href: 'https://github.com/amitxthedev/AnonUI', external: true },
]

export default function Footer() {
  return (
    <footer className="-mx-2 mt-2 rounded-b-[36px] border-t border-[#d9dcda] bg-[#f7f7f5] px-4 py-10 sm:-mx-4 sm:px-6 dark:border-[#2a2f33] dark:bg-[#0f1113]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
            <img src={anonuiMask} alt="AnonUI logo" className="h-8 w-8 rounded-lg" />
            <span>AnonUI</span>
          </div>
          <p className="mt-3 max-w-[320px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
            A calm React component library, built one piece at a time.
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:items-end">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {links.map((link) => {
              const className = 'text-[14px] text-[#5f676d] transition-colors hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:text-[#f3f4f2]'
              return link.to ? (
                <Link key={link.label} to={link.to} className={className}>
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className={className}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                >
                  {link.label}
                </a>
              )
            })}
          </div>
          <p className="font-mono text-[11px] tracking-[0.02em] text-[#7a8288] dark:text-[#8f989f]">
            © 2026 AnonUI. Built with care.
          </p>
        </div>
      </div>
    </footer>
  )
}
