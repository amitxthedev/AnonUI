import { useState } from 'react'
import { Eye, EyeOff, Mail, Search } from 'lucide-react'

function Field({ label, htmlFor, hint, error, children }) {
  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={htmlFor} className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[13px] leading-5 text-[#c84545] dark:text-[#f08a8a]">{error}</p>
      ) : hint ? (
        <p className="text-[13px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">{hint}</p>
      ) : null}
    </div>
  )
}

const baseInput =
  'w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] leading-6 text-[#16181a] placeholder:text-[#9aa2a8] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow,background-color] duration-150 outline-none focus:border-[#7f8a90] focus:ring-3 focus:ring-[#dfe7ea] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]'

const normalBorder = 'border-[#cfd4d2] hover:border-[#9ea5a8] dark:border-[#3a4045] dark:hover:border-[#5a6268]'
const errorBorder = 'border-[#d58a8a] focus:border-[#c84545] focus:ring-[#f6e3e3] dark:border-[#8a4b4b] dark:focus:border-[#e06b6b] dark:focus:ring-[#3a2020]'
const disabledCls = 'disabled:cursor-not-allowed disabled:bg-[#f3f3f2] disabled:text-[#8a9197] disabled:hover:border-[#cfd4d2] dark:disabled:bg-[#191c1f] dark:disabled:text-[#7b848a] dark:disabled:hover:border-[#3a4045]'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

export default function InputsSection() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Inputs</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Form fields for collecting text, choices, and longer notes.
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Basic</SectionLabel>
          <div className="space-y-5">
            <Field label="Full name" htmlFor="name" hint="Use your first and last name.">
              <input id="name" type="text" placeholder="Jane Smith" className={`${baseInput} ${normalBorder} ${disabledCls}`} />
            </Field>
            <Field label="Email address" htmlFor="email">
              <input id="email" type="email" placeholder="jane@example.com" className={`${baseInput} ${normalBorder} ${disabledCls}`} />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>With icon</SectionLabel>
          <div className="space-y-5">
            <Field label="Search" htmlFor="search">
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                <input id="search" type="text" placeholder="Search components..." className={`${baseInput} ${normalBorder} ${disabledCls} pl-10`} />
              </div>
            </Field>
            <Field label="Work email" htmlFor="work-email" hint="We’ll send a confirmation link.">
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                <input id="work-email" type="email" placeholder="name@company.com" className={`${baseInput} ${normalBorder} ${disabledCls} pl-10`} />
              </div>
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>States</SectionLabel>
          <div className="space-y-5">
            <Field label="Username" htmlFor="username" error="This username is already taken.">
              <input id="username" type="text" defaultValue="anonui" className={`${baseInput} ${errorBorder} ${disabledCls}`} />
            </Field>
            <Field label="Company" htmlFor="company" hint="Disabled field example.">
              <input id="company" type="text" value="AnonUI Studio" disabled readOnly className={`${baseInput} ${normalBorder} ${disabledCls}`} />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Password</SectionLabel>
          <div className="space-y-5">
            <Field label="Password" htmlFor="password" hint="At least 8 characters.">
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="mypassword123"
                  className={`${baseInput} ${normalBorder} ${disabledCls} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#6b7278] transition-colors hover:bg-[#f3f3f1] hover:text-[#16181a] dark:text-[#9aa3aa] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Textarea</SectionLabel>
          <Field label="Notes" htmlFor="notes" hint="A short description is enough.">
            <textarea
              id="notes"
              rows={5}
              placeholder="Write a few details about this component..."
              className={`${baseInput} ${normalBorder} ${disabledCls} min-h-[120px] resize-y`}
            />
          </Field>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Select</SectionLabel>
          <div className="space-y-5">
            <Field label="Status" htmlFor="status">
              <div className="relative">
                <select
                  id="status"
                  defaultValue="in-progress"
                  className={`${baseInput} ${normalBorder} ${disabledCls} appearance-none pr-10`}
                >
                  <option value="draft">Draft</option>
                  <option value="in-progress">In progress</option>
                  <option value="review">Needs review</option>
                  <option value="done">Done</option>
                </select>
                <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6b7278] dark:text-[#9aa3aa]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </Field>
            <Field label="Role" htmlFor="role" hint="Choose the closest match.">
              <div className="relative">
                <select
                  id="role"
                  defaultValue=""
                  className={`${baseInput} ${normalBorder} ${disabledCls} appearance-none pr-10`}
                >
                  <option value="" disabled>Select a role</option>
                  <option value="designer">Designer</option>
                  <option value="developer">Developer</option>
                  <option value="pm">Product manager</option>
                </select>
                <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6b7278] dark:text-[#9aa3aa]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </Field>
          </div>
        </div>
      </div>
    </div>
  )
}
