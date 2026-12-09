import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

export function Tabs({ tabs = [], defaultTab, variant = 'underline', className = '' }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id)
  const reduceMotion = useReducedMotion()
  const current = tabs.find((t) => t.id === active) || tabs[0]
  if (!current) return null

  if (variant === 'soft') {
    return (
      <div className={className}>
        <div className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-[#e1e3e1] bg-[#f7f7f5] p-1 dark:border-[#2f3539] dark:bg-[#101214]" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-[#16181a] shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-[#1d2124] dark:text-[#f3f4f2] dark:shadow-none'
                    : 'text-[#61696f] hover:text-[#16181a] dark:text-[#9aa3aa] dark:hover:text-[#f3f4f2]'
                }`}
              >
                {Icon ? <Icon size={15} strokeWidth={1.8} /> : null}
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-5 rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-5 dark:border-[#2a2f33] dark:bg-[#101214]" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}>
              {current.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="border-b border-[#e1e3e1] dark:border-[#2f3539]">
        <div className="flex gap-1 overflow-x-auto" role="tablist">
          {tabs.map((tab) => {
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`relative shrink-0 px-3 py-3 text-[14px] font-medium transition-colors ${isActive ? 'text-[#16181a] dark:text-[#f3f4f2]' : 'text-[#6b7278] hover:text-[#16181a] dark:text-[#9aa3aa] dark:hover:text-[#f3f4f2]'}`}
              >
                {tab.label}
                {isActive && <motion.span layoutId={`underline-tab-${variant}`} className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#16181a] dark:bg-[#f3f4f2]" transition={reduceMotion?{duration:0}:{ type: 'spring', stiffness: 420, damping: 32 }} />}
              </button>
            )
          })}
        </div>
      </div>
      <div className="pt-5" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}>
            {current.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
