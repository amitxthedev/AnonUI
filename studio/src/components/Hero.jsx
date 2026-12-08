import { ArrowRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1400px]">
      <div className="max-w-[760px]">
        <p className="inline-flex items-center rounded-full border border-[#d8dbd9] bg-white px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#a7afb5]">
          UI components, built carefully
        </p>

        <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-[#141618] sm:text-[58px] lg:text-[76px] dark:text-[#f3f4f2]">
          A simple UI library
          <span className="block text-[#5f676d] dark:text-[#a7afb5]">that feels human.</span>
        </h1>

        <p className="mt-6 max-w-[600px] text-[17px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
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
    </section>
  )
}
