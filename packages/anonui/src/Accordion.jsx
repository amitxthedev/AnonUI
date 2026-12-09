import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'

function AccordionItem({ item, isOpen, onToggle }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className="border-b border-[#e4e6e4] last:border-b-0 dark:border-[#2a2f33]">
      <button
        type="button"
        id={`accordion-trigger-${item.id}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${item.id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-[15px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex shrink-0 text-[#6b7278] dark:text-[#9aa3aa]"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-panel-${item.id}`}
            role="region"
            aria-labelledby={`accordion-trigger-${item.id}`}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Accordion({ items = [], defaultOpenId = '', allowMultiple = false }) {
  const [openIds, setOpenIds] = useState(defaultOpenId ? [defaultOpenId] : [])

  function toggle(id) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id)
      if (allowMultiple) return isOpen ? prev.filter((x) => x !== id) : [...prev, id]
      return isOpen ? [] : [id]
    })
  }

  return (
    <div className="rounded-xl border border-[#e4e6e4] bg-[#fcfcfb] px-5 dark:border-[#2a2f33] dark:bg-[#101214]">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  )
}
