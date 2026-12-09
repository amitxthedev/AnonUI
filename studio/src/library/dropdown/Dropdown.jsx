import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'

export function DropdownMenu({ trigger, align = 'left', width = 'w-[220px]', children }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    function onPointerDown(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div className="relative inline-block" ref={ref}>
      {typeof trigger === 'function' ? trigger({ open, setOpen }) : (
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#cfd4d2] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1a1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2] dark:hover:bg-[#1c2023]"
        >
          {trigger}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }}>
            <ChevronDown size={16} className="text-[#6b7278] dark:text-[#9aa3aa]" />
          </motion.span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute z-20 mt-2 ${width} origin-top-left rounded-xl border border-[#d9dcda] bg-white p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.08)] dark:border-[#2f3539] dark:bg-[#14171a] dark:shadow-[0_10px_28px_rgba(0,0,0,0.28)] ${align === 'right' ? 'right-0 origin-top-right' : 'left-0'}`}
          >
            {typeof children === 'function' ? children({ close: () => setOpen(false) }) : children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function DropdownItem({ icon: Icon, label, shortcut, danger = false, onClick }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[14px] transition-colors ${
        danger
          ? 'text-[#c84545] hover:bg-[#fbf1f1] dark:text-[#f08a8a] dark:hover:bg-[#2a1a1a]'
          : 'text-[#2d3236] hover:bg-[#f5f5f3] dark:text-[#dfe4e7] dark:hover:bg-[#1c2023]'
      }`}
    >
      {Icon ? <Icon size={15} strokeWidth={1.8} className="shrink-0" /> : null}
      <span className="flex-1">{label}</span>
      {shortcut ? <span className="font-mono text-[11px] text-[#8a9197] dark:text-[#7f888e]">{shortcut}</span> : null}
    </button>
  )
}

export function DropdownSeparator() {
  return <div className="my-1.5 h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
}
