import { ArrowRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="mx-auto max-w-[920px] py-10 text-center sm:py-14">
      <p className="inline-flex items-center rounded-full border border-[#d8dbd9] bg-white px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#a7afb5]">
        Built one piece at a time
      </p>

      <h1 className="mx-auto mt-5 max-w-[760px] text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#141618] sm:text-[56px] dark:text-[#f3f4f2]">
        A simple UI library
        <span className="block text-[#5f676d] dark:text-[#a7afb5]">made to feel human.</span>
      </h1>

      <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-8 text-[#5f676d] sm:text-[17px] dark:text-[#a7afb5]">
        AnonUI is a small collection of components and patterns. Clean, readable, and built with care.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/design-system"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#16181a] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]"
        >
          See the components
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

      <p className="mt-8 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">
        React + Tailwind · Dark / light · Built in public
      </p>
    </section>
  )
}
