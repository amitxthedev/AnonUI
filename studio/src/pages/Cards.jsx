import { motion } from 'motion/react'
import { ArrowRight, Calendar, Clock, Folder, MoreHorizontal, TrendingUp } from 'lucide-react'

function CardShell({ className = '', children }) {
  return (
    <div className={`rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      {children}
    </div>
  )
}

const tag = 'inline-flex items-center rounded-md border border-[#d8dbd9] bg-[#f6f6f4] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5]'

export default function CardsSection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">cards / exploration</p>
        <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Cards</h3>
        <p className="mt-3 max-w-[720px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Practical card patterns for content, features, navigation, and metrics. Built to be clear and reusable, not decorative.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* 1. Basic / Content card */}
        <CardShell className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Basic / content</p>
              <h4 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                Project notes
              </h4>
            </div>
            <span className={tag}>Draft</span>
          </div>
          <p className="mt-3 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">
            Keep component decisions small and documented. When a pattern works, record the rule before moving to the next piece.
          </p>
          <div className="mt-5 flex items-center gap-4 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">
            <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> Apr 10</span>
            <span className="inline-flex items-center gap-1.5"><Clock size={14} /> 5 min read</span>
          </div>
          <div className="mt-6 flex items-center gap-3 border-t border-[#e6e7e5] pt-4 dark:border-[#2a2f33]">
            <button className="inline-flex items-center rounded-lg bg-[#16181a] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
              Open note
            </button>
            <button className="inline-flex items-center rounded-lg px-3.5 py-2 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
              Edit
            </button>
          </div>
        </CardShell>

        {/* 2. Feature card */}
        <CardShell className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Feature</p>
          <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d8dbd9] bg-[#f7f7f5] text-[#1f2428] dark:border-[#3a4045] dark:bg-[#1b1f22] dark:text-[#f3f4f2]">
            <Folder size={20} strokeWidth={1.6} />
          </div>
          <h4 className="mt-5 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
            Organized components
          </h4>
          <p className="mt-2 max-w-[360px] text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">
            Build each piece in isolation, review it in context, and keep the rules close to the work.
          </p>
          <ul className="mt-5 space-y-2 text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">
            {['One component at a time', 'Light and dark preview', 'Notes you can reuse'].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-[#7b848a] dark:bg-[#8f989f]" />
                {item}
              </li>
            ))}
          </ul>
        </CardShell>

        {/* 3. Interactive / Clickable card */}
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Interactive / clickable</p>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.995 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="group w-full rounded-2xl border border-[#d9dcda] bg-white p-6 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#9ea5a8] hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7aa7ba] focus-visible:ring-offset-2 dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#596166] dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.28)] dark:focus-visible:ring-offset-[#0f1113]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2f3f1] text-[#2d3236] dark:bg-[#1c2023] dark:text-[#eef0ee]">
                  <Folder size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">Components</p>
                  <p className="mt-0.5 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">24 items</p>
                </div>
              </div>
              <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e1e3e1] text-[#5f676d] transition-all duration-200 group-hover:border-[#bfc5c3] group-hover:text-[#16181a] dark:border-[#343a3f] dark:text-[#9aa3aa] dark:group-hover:border-[#5a6268] dark:group-hover:text-[#f3f4f2]">
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
            <p className="mt-5 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">
              Browse the building blocks used across the system. Buttons, fields, cards, and more.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className={tag}>UI</span>
              <span className={tag}>Core</span>
            </div>
          </motion.button>
        </div>

        {/* 4. Stat / Metric card */}
        <CardShell className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Stat / metric</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">Active users</p>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#edf5f0] px-2 py-1 text-[11px] font-medium text-[#3f6a52] dark:bg-[#16211b] dark:text-[#a9d0bc]">
                  <TrendingUp size={12} />
                  12%
                </span>
              </div>
              <p className="mt-4 text-[32px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">2,840</p>
              <p className="mt-2 text-[12px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">Compared to last 30 days</p>
            </div>

            <div className="rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">Open issues</p>
                <button className="text-[#7a8288] hover:text-[#16181a] dark:text-[#8f989f] dark:hover:text-[#f3f4f2]" aria-label="More options">
                  <MoreHorizontal size={16} />
                </button>
              </div>
              <p className="mt-4 text-[32px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">17</p>
              <p className="mt-2 text-[12px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">3 need review today</p>
            </div>
          </div>
        </CardShell>
      </div>

      {/* 5. Media card */}
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Media</p>
          <CardShell className="overflow-hidden">
            <div className="relative h-[220px] border-b border-[#e4e6e4] bg-[#eef0ee] dark:border-[#2a2f33] dark:bg-[#1a1e21]">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0))] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]" />
              <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(#cfd4d2_1px,transparent_1px),linear-gradient(90deg,#cfd4d2_1px,transparent_1px)] [background-size:24px_24px] dark:opacity-[0.2] dark:[background-image:linear-gradient(#4a5258_1px,transparent_1px),linear-gradient(90deg,#4a5258_1px,transparent_1px)]" />
              <div className="absolute bottom-4 left-4 rounded-lg border border-[#d5d9d7] bg-white/90 px-3 py-2 backdrop-blur-sm dark:border-[#3a4045] dark:bg-[#14171a]/90">
                <p className="font-mono text-[11px] text-[#5f676d] dark:text-[#a7afb5]">cover / 1200×630</p>
              </div>
              <div className="absolute left-1/2 top-1/2 h-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#c9cecc] bg-[#f8f8f7] shadow-[0_8px_20px_rgba(0,0,0,0.06)] dark:border-[#4a5258] dark:bg-[#23282c] dark:shadow-none">
                <div className="h-5 border-b border-[#d7dad8] px-2 py-1.5 dark:border-[#3a4045]">
                  <div className="h-1.5 w-8 rounded-full bg-[#d1d5d3] dark:bg-[#4a5258]" />
                </div>
                <div className="space-y-1.5 p-2">
                  <div className="h-1.5 w-full rounded-full bg-[#dde0de] dark:bg-[#3a4045]" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#dde0de] dark:bg-[#3a4045]" />
                  <div className="h-1.5 w-1/2 rounded-full bg-[#e7e9e8] dark:bg-[#343a3f]" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2">
                <span className={tag}>Guide</span>
                <span className="text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">8 min read</span>
              </div>
              <h4 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                Designing cards that feel calm
              </h4>
              <p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">
                A few small choices make cards easier to scan: spacing, contrast, and a clear place for action.
              </p>
              <a href="#" className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[#16181a] underline decoration-[#b8bfbd] underline-offset-4 hover:decoration-[#16181a] dark:text-[#f3f4f2] dark:decoration-[#5f676d] dark:hover:decoration-[#f3f4f2]">
                Read article <ArrowRight size={15} />
              </a>
            </div>
          </CardShell>
        </div>

        <CardShell className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Notes</p>
          <h4 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">What makes these feel human-made</h4>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Plain structure', text: 'Clear title, body, and action areas. No decorative layers.' },
              { title: 'Useful content', text: 'Real labels and numbers instead of placeholder marketing copy.' },
              { title: 'Quiet surface', text: 'Borders and soft backgrounds do the work, not gradients or glow.' },
              { title: 'Intentional motion', text: 'Only the clickable card moves, and the movement is small.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214]">
                <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.title}</p>
                <p className="mt-2 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">{item.text}</p>
              </div>
            ))}
          </div>
        </CardShell>
      </div>
    </div>
  )
}
