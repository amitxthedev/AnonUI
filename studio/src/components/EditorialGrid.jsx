import { motion, useReducedMotion } from 'motion/react'

function GridCard({ item, index }) {
  const reduceMotion = useReducedMotion()
  const Tag = reduceMotion ? 'div' : motion.div

  return (
    <Tag
      {...(!reduceMotion
        ? {
            initial: { opacity: 0, y: 14 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.2 },
            transition: { duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] },
          }
        : {})}
      className="border border-[#141618] bg-white dark:border-[#d9dcda] dark:bg-[#14171a]"
      style={{ minHeight: item.height }}
    >
      {(item.label || item.text) && (
        <div className="flex h-full flex-col justify-between p-5">
          {item.label ? (
            <p className="font-mono text-[11px] tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">
              {item.label}
            </p>
          ) : <span />}
          {item.text ? (
            <p className="max-w-[220px] text-[14px] leading-7 text-[#3f464b] dark:text-[#d7dcdf]">
              {item.text}
            </p>
          ) : null}
        </div>
      )}
    </Tag>
  )
}

export default function EditorialGrid({
  columns = [],
  className = '',
  gapClass = 'gap-6 xl:gap-8',
}) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[0.92fr_1.08fr_0.92fr] ${gapClass} ${className}`}>
      {columns.map((column, colIndex) => (
        <div
          key={column.id || colIndex}
          className={`flex flex-col ${column.gapClass || 'gap-6'} ${column.offsetClass || ''} ${column.className || ''}`}
        >
          {column.items.map((item, itemIndex) => (
            <GridCard key={item.id || itemIndex} item={item} index={colIndex * 3 + itemIndex} />
          ))}
        </div>
      ))}
    </div>
  )
}
