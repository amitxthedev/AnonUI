import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Copy, CreditCard, LogOut, Pencil, Settings, Trash2, User } from 'lucide-react'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function MenuItem({ icon: Icon, label, shortcut, danger = false, onClick }) {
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
      <Icon size={15} strokeWidth={1.8} className="shrink-0" />
      <span className="flex-1">{label}</span>
      {shortcut ? <span className="font-mono text-[11px] text-[#8a9197] dark:text-[#7f888e]">{shortcut}</span> : null}
    </button>
  )
}

function BasicDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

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

  function pick() {
    setOpen(false)
  }

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-lg border border-[#cfd4d2] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1a1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2] dark:hover:bg-[#1c2023]"
      >
        Options
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <ChevronDown size={16} className="text-[#6b7278] dark:text-[#9aa3aa]" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 z-20 mt-2 w-[220px] origin-top-left rounded-xl border border-[#d9dcda] bg-white p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.08)] dark:border-[#2f3539] dark:bg-[#14171a] dark:shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <MenuItem icon={User} label="Profile" shortcut="P" onClick={pick} />
            <MenuItem icon={CreditCard} label="Billing" onClick={pick} />
            <MenuItem icon={Settings} label="Settings" shortcut="S" onClick={pick} />
            <MenuItem icon={Copy} label="Copy link" onClick={pick} />
            <div className="my-1.5 h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
            <MenuItem icon={Trash2} label="Delete" danger onClick={pick} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function AccountDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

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
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-3 rounded-xl border border-[#d9dcda] bg-white px-3 py-2 text-left transition-colors hover:bg-[#f7f7f5] dark:border-[#2f3539] dark:bg-[#14171a] dark:hover:bg-[#1c2023]"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eceeed] text-[13px] font-semibold text-[#3f464b] dark:bg-[#23282c] dark:text-[#d7dcdf]">
          AR
        </span>
        <span className="hidden sm:block">
          <span className="block text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Amit</span>
          <span className="block text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">amit@example.com</span>
        </span>
        <ChevronDown size={16} className="text-[#6b7278] dark:text-[#9aa3aa]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 z-20 mt-2 w-[240px] origin-top-right rounded-xl border border-[#d9dcda] bg-white p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.08)] dark:border-[#2f3539] dark:bg-[#14171a] dark:shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="px-3 py-2.5">
              <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Amit Rajwar</p>
              <p className="mt-0.5 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">amit@example.com</p>
            </div>
            <div className="my-1.5 h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
            <MenuItem icon={User} label="Profile" onClick={() => setOpen(false)} />
            <MenuItem icon={Pencil} label="Edit account" onClick={() => setOpen(false)} />
            <MenuItem icon={Settings} label="Settings" onClick={() => setOpen(false)} />
            <div className="my-1.5 h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
            <MenuItem icon={LogOut} label="Sign out" danger onClick={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function DropdownSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Dropdown</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          A small menu for actions and account options.
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Action menu</SectionLabel>
          <div className="min-h-[260px]">
            <BasicDropdown />
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Account menu</SectionLabel>
          <div className="min-h-[260px]">
            <AccountDropdown />
          </div>
        </div>
      </div>
    </div>
  )
}
