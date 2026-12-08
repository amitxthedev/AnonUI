import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function PreviewBox({ label, children }) {
  return (
    <div className="rounded-2xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <p className="mb-4 text-[12px] font-medium text-[#6b7278] dark:text-[#9aa3aa]">{label}</p>
      {children}
    </div>
  )
}

export default function ComponentsPreview() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[560px]">
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">COMPONENTS</p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[42px] dark:text-[#f3f4f2]">
            A few pieces, made properly.
          </h2>
          <p className="mt-4 text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
            Buttons, inputs, cards, and the small details around them. Each one is built to be clear and easy to use.
          </p>
        </div>
        <Link to="/design-system" className="inline-flex items-center gap-2 text-[14px] font-medium text-[#16181a] underline decoration-[#b8bfbd] underline-offset-4 hover:decoration-[#16181a] dark:text-[#f3f4f2] dark:decoration-[#5f676d] dark:hover:decoration-[#f3f4f2]">
          Browse all components
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <PreviewBox label="Button">
          <div className="flex flex-wrap gap-2">
            <button className="inline-flex h-10 items-center rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Save</button>
            <button className="inline-flex h-10 items-center rounded-lg border border-[#d5d9d7] bg-white px-4 text-[14px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]">Cancel</button>
          </div>
        </PreviewBox>

        <PreviewBox label="Input">
          <label className="block">
            <span className="mb-2 block text-[13px] font-medium text-[#1f2428] dark:text-[#eef0ee]">Email</span>
            <input
              type="email"
              placeholder="name@example.com"
              readOnly
              className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-[#fbfbfa] px-3 text-[14px] text-[#16181a] placeholder:text-[#9aa2a8] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e]"
            />
          </label>
        </PreviewBox>

        <PreviewBox label="Card">
          <div className="rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
            <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Project notes</p>
            <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">A simple place for content and actions.</p>
          </div>
        </PreviewBox>

        <PreviewBox label="Badge">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md border border-[#d7dad8] bg-[#f3f4f2] px-2.5 py-1 text-[12px] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]">Draft</span>
            <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2.5 py-1 text-[12px] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">Active</span>
          </div>
        </PreviewBox>
      </div>
    </section>
  )
}
