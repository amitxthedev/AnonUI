import Accordion from '../library/accordion/Accordion.jsx'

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

export default function AccordionSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Accordion</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Accordions keep long content tucked away until someone needs it.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">FAQ</p>
        <Accordion items={items} defaultOpenId="what" />
      </div>
    </div>
  )
}
