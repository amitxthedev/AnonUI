import { motion, useReducedMotion } from 'motion/react'

function NestedFrame({ width = '62%', height = '58%', className = '', icon: Icon, title, text }) {
  return (
    <div
      className={`absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-xl bg-[linear-gradient(180deg,#eaf8ff_0%,#bfe8fb_100%)] transition-[height] duration-300 ease-out hover:h-[calc(var(--frame-h)+12%)] group-hover:h-[calc(var(--frame-h)+12%)] dark:bg-[linear-gradient(180deg,#183b57_0%,#10243a_100%)] ${className}`}
      style={{ width, '--frame-h': height, height: 'var(--frame-h)' }}
    >
      {(Icon || title || text) ? (
        <div className="flex h-full flex-col justify-start p-4 sm:p-5">
          {Icon ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/70 text-[#123f66] dark:bg-white/10 dark:text-[#d7ecfb]">
              <Icon size={18} strokeWidth={1.8} />
            </div>
          ) : null}
          {title ? <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-[#123f66] dark:text-[#eef7ff]">{title}</p> : null}
          {text ? <p className="mt-2 text-[12px] leading-6 text-[#355a74] dark:text-[#c7dceb]">{text}</p> : null}
        </div>
      ) : null}
    </div>
  )
}

function GridCard({ card, index }) {
  const reduceMotion = useReducedMotion()
  const Tag = reduceMotion ? 'div' : motion.div

  return (
    <Tag
      {...(!reduceMotion
        ? {
            initial: { opacity: 0, y: 10 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
            transition: { duration: 0.35, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] },
          }
        : {})}
      className={`group relative overflow-hidden rounded-xl bg-white dark:bg-[#14171a] ${card.className || ''}`}
      style={{ minHeight: card.height }}
    >
      <NestedFrame width={card.frameWidth || '62%'} height={card.frameHeight || '46%'} />
      {card.content ? (
        <div className="relative z-10 p-5">
          {card.label ? <p className="font-mono text-[11px] tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">{card.label}</p> : null}
          {card.title ? <p className="mt-3 text-[16px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{card.title}</p> : null}
          {card.text ? <p className="mt-2 max-w-[240px] text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">{card.text}</p> : null}
        </div>
      ) : null}
    </Tag>
  )
}

function GridColumn({ column, columnIndex }) {
  return (
    <div className={`relative flex flex-col ${column.gapClass || 'gap-8'} ${column.paddingClass || ''} ${column.className || ''}`}>
      {column.items.map((card, index) => (
        <GridCard key={card.id || index} card={card} index={columnIndex * 3 + index} />
      ))}
    </div>
  )
}

export default function ArchitecturalGrid({
  columns = [],
  verticalLines = ['33.333%', '66.666%'],
  horizontalLines = [],
  className = '',
  showOuterFrame = true,
}) {
  return (
    <div className={`relative overflow-hidden bg-[#fcfcfb] dark:bg-[#111315] ${showOuterFrame ? 'border border-[#141618] dark:border-[#d9dcda]' : ''} ${className}`}>
      {/* structural line layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {verticalLines.map((left, i) => (
          <div
            key={`v-${i}`}
            className="absolute top-0 bottom-0 w-px bg-[#141618] dark:bg-[#d9dcda]"
            style={{ left }}
          />
        ))}
        {horizontalLines.map((line, i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 right-0 h-px bg-[#141618] dark:bg-[#d9dcda]"
            style={{ top: line.top }}
          />
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[31%_38%_31%]">
        {columns.map((column, index) => (
          <div key={column.id || index} className={column.wrapperClass || ''}>
            <GridColumn column={column} columnIndex={index} />
          </div>
        ))}
      </div>
    </div>
  )
}

export { NestedFrame, GridCard, GridColumn }
