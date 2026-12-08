import { ArrowRight, Plus, Loader2, ArrowUpRight, Copy } from 'lucide-react'
import { Button, IconButton } from '../library/buttons/Button.jsx'

export default function ButtonsSection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">buttons / exploration</p>
        <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Buttons</h3>
        <p className="mt-3 max-w-[720px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          More refined button set: clearer surfaces, stronger contrast, smoother motion, and better proportions.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Core variants</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">CTA / icon</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" className="group pr-4">
              Get started
              <span className="inline-flex transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight size={16} />
              </span>
            </Button>
            <Button variant="secondary" className="group">
              View docs
              <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
            <Button variant="soft"><Copy size={15} /> Copy</Button>
            <IconButton variant="secondary" aria-label="Add"><Plus size={18} /></IconButton>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Sizes</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Default</Button>
            <Button variant="primary" size="lg">Large button</Button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">States</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="dark">Dark solid</Button>
            <Button variant="secondary" disabled>Disabled</Button>
            <Button variant="secondary" disabled>
              <Loader2 size={16} className="animate-spin" /> Loading
            </Button>
          </div>
          <p className="mt-5 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
            Hover lift, spring press, focus ring, disabled/loading states. Responsive wrap on small screens.
          </p>
        </div>
      </div>
    </div>
  )
}
