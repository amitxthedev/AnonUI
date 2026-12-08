import { motion } from 'motion/react'
import { ArrowRight, Plus, Trash2, Loader2, ArrowUpRight, Copy } from 'lucide-react'

const base =
  'relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[12px] font-medium tracking-[-0.01em] select-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7aa7ba] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#14171a] disabled:pointer-events-none disabled:opacity-45'

const sizes = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 text-[15px]',
}

const styles = {
  primary:
    'bg-[#16181a] text-white border border-[#16181a] shadow-[0_1px_2px_rgba(0,0,0,0.12)] hover:bg-[#2a2f33] hover:border-[#2a2f33] hover:shadow-[0_10px_24px_rgba(0,0,0,0.16)] dark:bg-[#f2f3f1] dark:text-[#121416] dark:border-[#f2f3f1] dark:hover:bg-[#ffffff] dark:hover:border-[#ffffff]',
  secondary:
    'bg-[#ffffff] text-[#16181a] border border-[#d5d9d7] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#f6f6f4] hover:border-[#aeb5b8] hover:shadow-[0_8px_18px_rgba(0,0,0,0.06)] dark:bg-[#171a1d] dark:text-[#f2f3f1] dark:border-[#343a3f] dark:hover:bg-[#1d2124] dark:hover:border-[#5a6268]',
  soft:
    'bg-[#eceeed] text-[#16181a] border border-transparent hover:bg-[#e2e5e3] dark:bg-[#1d2124] dark:text-[#f2f3f1] dark:hover:bg-[#262b2f]',
  ghost:
    'bg-transparent text-[#16181a] border border-transparent hover:bg-[#eef0ee] dark:text-[#f2f3f1] dark:hover:bg-[#1d2124]',
  dark:
    'bg-[#0f1113] text-[#f5f5f3] border border-[#0f1113] hover:bg-[#24282b] hover:shadow-[0_10px_24px_rgba(0,0,0,0.2)] dark:bg-[#f2f3f1] dark:text-[#111315] dark:border-[#f2f3f1]',
}

function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`${base} ${sizes[size]} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

function IconButton({ children, variant = 'secondary', className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2, rotate: -2 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`${base} h-11 w-11 px-0 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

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
