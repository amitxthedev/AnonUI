import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Bell, Settings, User } from 'lucide-react'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

const accountTabs = [
  {
    id: 'profile',
    label: 'Profile',
    content: {
      title: 'Profile details',
      text: 'Your name, photo, and basic information. This is what other people see on your account.',
    },
  },
  {
    id: 'notifications',
    label: 'Notifications',
    content: {
      title: 'Notification settings',
      text: 'Choose what you want to hear about. You can turn email updates on or off at any time.',
    },
  },
  {
    id: 'billing',
    label: 'Billing',
    content: {
      title: 'Billing',
      text: 'Manage your plan, invoices, and payment method. Receipts are sent to your billing email.',
    },
  },
]

const activityTabs = [
  { id: 'overview', label: 'Overview', icon: User, note: 'A quick summary of your account activity and recent changes.' },
  { id: 'alerts', label: 'Alerts', icon: Bell, note: 'Important updates that need your attention will show up here.' },
  { id: 'settings', label: 'Settings', icon: Settings, note: 'Small preferences that control how this area works.' },
]

function UnderlineTabs() {
  const [active, setActive] = useState('profile')
  const current = accountTabs.find((t) => t.id === active)

  return (
    <div>
      <div className="border-b border-[#e1e3e1] dark:border-[#2f3539]">
        <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Account tabs">
          {accountTabs.map((tab) => {
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`underline-panel-${tab.id}`}
                id={`underline-tab-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={`relative shrink-0 px-3 py-3 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#16181a] dark:text-[#f3f4f2]'
                    : 'text-[#6b7278] hover:text-[#16181a] dark:text-[#9aa3aa] dark:hover:text-[#f3f4f2]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="underline-tab"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#16181a] dark:bg-[#f3f4f2]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="pt-5" role="tabpanel" id={`underline-panel-${current.id}`} aria-labelledby={`underline-tab-${current.id}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[16px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">{current.content.title}</p>
            <p className="mt-2 max-w-[560px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">{current.content.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function SoftTabs() {
  const [active, setActive] = useState('overview')
  const current = activityTabs.find((t) => t.id === active)

  return (
    <div>
      <div className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-[#e1e3e1] bg-[#f7f7f5] p-1 dark:border-[#2f3539] dark:bg-[#101214]" role="tablist" aria-label="Activity tabs">
        {activityTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`soft-panel-${tab.id}`}
              id={`soft-tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                isActive
                  ? 'bg-white text-[#16181a] shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-[#1d2124] dark:text-[#f3f4f2] dark:shadow-none'
                  : 'text-[#61696f] hover:text-[#16181a] dark:text-[#9aa3aa] dark:hover:text-[#f3f4f2]'
              }`}
            >
              <Icon size={15} strokeWidth={1.8} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-5 dark:border-[#2a2f33] dark:bg-[#101214]" role="tabpanel" id={`soft-panel-${current.id}`} aria-labelledby={`soft-tab-${current.id}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2 text-[#16181a] dark:text-[#f3f4f2]">
              <current.icon size={16} strokeWidth={1.8} />
              <p className="text-[15px] font-semibold">{current.label}</p>
            </div>
            <p className="mt-2 max-w-[560px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">{current.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function TabsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Tabs</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Tabs let people switch between related views without leaving the page.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Underline</SectionLabel>
        <UnderlineTabs />
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Soft tabs</SectionLabel>
        <SoftTabs />
      </div>
    </div>
  )
}
