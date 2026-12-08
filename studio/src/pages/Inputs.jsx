import { useState } from 'react'
import { Eye, EyeOff, Mail, Search } from 'lucide-react'
import { Field, Input, Textarea, Select } from '../library/inputs/Input.jsx'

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
              <Input id="name" type="text" placeholder="Jane Smith" />
            </Field>
            <Field label="Email address" htmlFor="email">
              <Input id="email" type="email" placeholder="jane@example.com" />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>With icon</SectionLabel>
          <div className="space-y-5">
            <Field label="Search" htmlFor="search">
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                <Input id="search" type="text" placeholder="Search components..." className="pl-10" />
              </div>
            </Field>
            <Field label="Work email" htmlFor="work-email" hint="We’ll send a confirmation link.">
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a8288] dark:text-[#8f989f]" />
                <Input id="work-email" type="email" placeholder="name@company.com" className="pl-10" />
              </div>
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>States</SectionLabel>
          <div className="space-y-5">
            <Field label="Username" htmlFor="username" error="This username is already taken.">
              <Input id="username" type="text" defaultValue="anonui" error />
            </Field>
            <Field label="Company" htmlFor="company" hint="Disabled field example.">
              <Input id="company" type="text" value="AnonUI Studio" disabled readOnly />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Password</SectionLabel>
          <div className="space-y-5">
            <Field label="Password" htmlFor="password" hint="At least 8 characters.">
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="mypassword123"
                  className="pr-11"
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
            <Textarea id="notes" rows={5} placeholder="Write a few details about this component..." />
          </Field>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Select</SectionLabel>
          <div className="space-y-5">
            <Field label="Status" htmlFor="status">
              <Select id="status" defaultValue="in-progress">
                <option value="draft">Draft</option>
                <option value="in-progress">In progress</option>
                <option value="review">Needs review</option>
                <option value="done">Done</option>
              </Select>
            </Field>
            <Field label="Role" htmlFor="role" hint="Choose the closest match.">
              <Select id="role" defaultValue="">
                <option value="" disabled>Select a role</option>
                <option value="designer">Designer</option>
                <option value="developer">Developer</option>
                <option value="pm">Product manager</option>
              </Select>
            </Field>
          </div>
        </div>
      </div>
    </div>
  )
}
