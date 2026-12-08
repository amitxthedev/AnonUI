import { ArrowRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import anonuiMask from '../assets/anonui-mask.svg'
import HeroBackground from './HeroBackground.jsx'

export default function Hero() {
  return (
    <section className="-mx-2 px-2 sm:-mx-4 sm:px-4">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-b-[36px] border-x border-b border-[#d9dcda] px-4 py-0 text-center sm:py-1 dark:border-[#2a2f33]">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1100px]">
      <div className="mb-6 flex items-center justify-center gap-3">
        <img src={anonuiMask} alt="AnonUI logo" className="h-10 w-10 rounded-xl" />
        <p className="text-[18px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">AnonUI</p>
      </div>

      <h1 className="mx-auto max-w-[980px] text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#141618] sm:text-[56px] dark:text-[#f3f4f2]">
        A simple UI library
        <span className="block text-[#5f676d] dark:text-[#a7afb5]">made to feel human.</span>
      </h1>

      <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-8 text-[#5f676d] sm:text-[17px] dark:text-[#a7afb5]">
        AnonUI is a small collection of components and patterns for web interfaces. It includes things like buttons, inputs, cards, navigation, and grids — built one by one with clear spacing, readable type, and calm colors.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/design-system"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#16181a] px-7 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]"
        >
          See the components
          <ArrowRight size={16} />
        </Link>
        <a
          href="https://github.com/amitxthedev/AnonUI"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-7 text-[14px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
        >
          <Github size={16} />
          View on GitHub
        </a>
      </div>

      <p className="mt-5 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">
        13 components so far · light and dark mode
      </p>
      </div>
      </div>
    </section>
  )
}
