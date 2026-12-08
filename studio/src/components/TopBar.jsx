import { Moon, Sun } from 'lucide-react'

export default function TopBar({ title, dark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#d9dcda] bg-white/90 px-8 py-4 backdrop-blur dark:border-[#2a2f33] dark:bg-[#14171a]/95">
      <div>
        <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">SYSTEM DESIGN</p>
        <h2 className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">{title}</h2>
      </div>
      <button
        onClick={onToggleTheme}
        className="inline-flex items-center gap-2 rounded-lg border border-[#cfd4d2] bg-white px-3 py-2 text-[13px] font-medium text-[#1a1d1f] transition-colors hover:bg-[#f5f5f3] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2] dark:hover:bg-[#1c2023]"
      >
        {dark ? <Sun size={15} /> : <Moon size={15} />}
        {dark ? 'Light mode' : 'Dark mode'}
      </button>
    </header>
  )
}
