import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'

const items = [
  {
    id: 'what',
    question: 'What is AnonUI?',
    answer: 'AnonUI is a small set of components built one piece at a time. The goal is to keep things clear, consistent, and easy to reuse.',
  },
  {
    id: 'theme',
    question: 'Does it support dark mode?',
    answer: 'Yes. Components are built to work in both light and dark mode, and the studio keeps your theme choice after refresh.',
  },
  {
    id: 'custom',
    question: 'Can I change the styles?',
    answer: 'Yes. These are starter patterns. Spacing, colors, radius, and motion can be adjusted as the system grows.',
  },
  {
    id: 'usage',
    question: 'How should I use these components?',
    answer: 'Start with the basic version, check it in context, then only add variants when there is a real need.',
  },
]

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function AccordionItem({ item, isOpen, onToggle }) {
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
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function AccordionSection() {
  const [openId, setOpenId] = useState('what')

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Accordion</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Accordions keep long content tucked away until someone needs it.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>FAQ</SectionLabel>
        <div className="rounded-xl border border-[#e4e6e4] bg-[#fcfcfb] px-5 dark:border-[#2a2f33] dark:bg-[#101214]">
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId((prev) => (prev === item.id ? '' : item.id))}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
