import { ArrowRight, Github, Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'

function PreviewCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-[#d9dcda] bg-white p-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
      <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{text}</p>
    </div>
  )
}

export default function Landing({ dark, onToggleTheme }) {
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#f7f7f5] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <header className="px-4 pt-4 sm:px-6">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl border border-[#d9dcda] bg-white/90 px-4 py-3 backdrop-blur sm:px-5 dark:border-[#2a2f33] dark:bg-[#14171a]/95">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={anonuiMask} alt="AnonUI logo" className="h-9 w-9 rounded-xl" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.08em] text-[#6b7278] dark:text-[#9aa3aa]">ANONUI</p>
                <p className="text-[16px] font-semibold tracking-[-0.02em]">Design system</p>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/amitxthedev/AnonUI"
                target="_blank"
                rel="noreferrer"
                className="hidden h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] sm:inline-flex dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
              >
                <Github size={16} />
                GitHub
              </a>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
              >
                {dark ? <Sun size={15} /> : <Moon size={15} />}
                <span className="hidden sm:inline">{dark ? 'Light mode' : 'Dark mode'}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
          <section className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
            <div className="max-w-[640px]">
              <p className="inline-flex items-center rounded-full border border-[#d8dbd9] bg-white px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#a7afb5]">
                UI components, built carefully
              </p>

              <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-[#141618] sm:text-[58px] lg:text-[72px] dark:text-[#f3f4f2]">
                A simple UI library
                <span className="block text-[#5f676d] dark:text-[#a7afb5]">that feels human.</span>
              </h1>

              <p className="mt-6 max-w-[560px] text-[17px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
                AnonUI is a growing set of clean components and patterns. Built one piece at a time, with clear spacing, readable type, and no extra noise.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/design-system"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#16181a] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]"
                >
                  Browse components
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://github.com/amitxthedev/AnonUI"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-5 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
                >
                  <Github size={16} />
                  View on GitHub
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">
                <span>React + Tailwind</span>
                <span>Dark / light</span>
                <span>Built in public</span>
              </div>
            </div>

            <div className="rounded-[28px] border border-[#d9dcda] bg-white p-4 sm:p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <div className="flex items-center justify-between gap-4 border-b border-[#e6e7e5] pb-4 dark:border-[#2a2f33]">
                <div>
                  <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Component preview</p>
                  <p className="mt-1 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">A small look inside the system</p>
                </div>
                <span className="rounded-md border border-[#d8dbd9] bg-[#f7f7f5] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5]">
                  v0.1
                </span>
              </div>

              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
                  <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">Buttons</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="inline-flex h-10 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Primary</button>
                    <button className="inline-flex h-10 items-center rounded-lg border border-[#d5d9d7] bg-white px-4 text-[14px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">Secondary</button>
                    <button className="inline-flex h-10 items-center rounded-lg px-4 text-[14px] font-medium text-[#3f464b] hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">Ghost</button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <PreviewCard title="Cards" text="Simple blocks for content, features, and stats." />
                  <PreviewCard title="Inputs" text="Clear labels, helpful states, and calm focus styles." />
                </div>

                <div className="rounded-2xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Ready to explore</p>
                      <p className="mt-1 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">Browse the components and see what’s already built.</p>
                    </div>
                    <Link to="/design-system" className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
                      Open
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
