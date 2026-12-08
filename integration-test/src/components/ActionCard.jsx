import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const tagClass = 'inline-flex items-center rounded-md border border-[#d8dbd9] bg-[#f6f6f4] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5]'

export default function ActionCard({
  icon: Icon,
  title,
  meta,
  description,
  tags = [],
  href = '#',
  onClick,
  className = '',
}) {
  const Comp = href ? motion.a : motion.button
  return (
    <Comp
      href={href || undefined}
      type={href ? undefined : 'button'}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.995 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className={`group block w-full rounded-2xl border border-[#d9dcda] bg-white p-6 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#9ea5a8] hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7aa7ba] focus-visible:ring-offset-2 dark:border-[#2a2f33] dark:bg-[#14171a] dark:hover:border-[#596166] dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.28)] dark:focus-visible:ring-offset-[#0f1113] ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {Icon ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2f3f1] text-[#2d3236] dark:bg-[#1c2023] dark:text-[#eef0ee]">
              <Icon size={18} strokeWidth={1.6} />
            </div>
          ) : null}
          <div>
            <p className="text-[15px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
            {meta ? <p className="mt-0.5 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">{meta}</p> : null}
          </div>
        </div>
        <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e1e3e1] text-[#5f676d] transition-all duration-200 group-hover:border-[#bfc5c3] group-hover:text-[#16181a] dark:border-[#343a3f] dark:text-[#9aa3aa] dark:group-hover:border-[#5a6268] dark:group-hover:text-[#f3f4f2]">
          <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
      {description ? <p className="mt-5 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">{description}</p> : null}
      {tags.length > 0 ? (
        <div className="mt-5 flex items-center gap-2">
          {tags.map((tag) => <span key={tag} className={tagClass}>{tag}</span>)}
        </div>
      ) : null}
    </Comp>
  )
}
