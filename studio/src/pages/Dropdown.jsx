import { ChevronDown, Copy, CreditCard, LogOut, Pencil, Settings, Trash2, User } from 'lucide-react'
import { DropdownMenu, DropdownItem, DropdownSeparator } from '../library/dropdown/Dropdown.jsx'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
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
            <DropdownMenu trigger="Options">
              {({ close }) => (
                <>
                  <DropdownItem icon={User} label="Profile" shortcut="P" onClick={close} />
                  <DropdownItem icon={CreditCard} label="Billing" onClick={close} />
                  <DropdownItem icon={Settings} label="Settings" shortcut="S" onClick={close} />
                  <DropdownItem icon={Copy} label="Copy link" onClick={close} />
                  <DropdownSeparator />
                  <DropdownItem icon={Trash2} label="Delete" danger onClick={close} />
                </>
              )}
            </DropdownMenu>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Account menu</SectionLabel>
          <div className="min-h-[260px]">
            <DropdownMenu
              align="right"
              width="w-[240px]"
              trigger={({ open, setOpen }) => (
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={open}
                  onClick={() => setOpen((v) => !v)}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#d9dcda] bg-white px-3 py-2 text-left transition-colors hover:bg-[#f7f7f5] dark:border-[#2f3539] dark:bg-[#14171a] dark:hover:bg-[#1c2023]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eceeed] text-[13px] font-semibold text-[#3f464b] dark:bg-[#23282c] dark:text-[#d7dcdf]">AR</span>
                  <span className="hidden sm:block">
                    <span className="block text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Amit</span>
                    <span className="block text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">amit@example.com</span>
                  </span>
                  <ChevronDown size={16} className="text-[#6b7278] dark:text-[#9aa3aa]" />
                </button>
              )}
            >
              {({ close }) => (
                <>
                  <div className="px-3 py-2.5">
                    <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Amit Rajwar</p>
                    <p className="mt-0.5 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">amit@example.com</p>
                  </div>
                  <DropdownSeparator />
                  <DropdownItem icon={User} label="Profile" onClick={close} />
                  <DropdownItem icon={Pencil} label="Edit account" onClick={close} />
                  <DropdownItem icon={Settings} label="Settings" onClick={close} />
                  <DropdownSeparator />
                  <DropdownItem icon={LogOut} label="Sign out" danger onClick={close} />
                </>
              )}
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  )
}
