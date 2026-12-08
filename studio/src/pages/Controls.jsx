import { useState } from 'react'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function Checkbox({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-5 w-5 appearance-none rounded-[6px] border border-[#bfc5c3] bg-white transition-[border-color,background-color,box-shadow] duration-150 checked:border-[#16181a] checked:bg-[#16181a] hover:border-[#8f989d] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#101214] dark:checked:border-[#f3f4f2] dark:checked:bg-[#f3f4f2] dark:hover:border-[#7a848a] dark:focus-visible:ring-[#263136]"
        />
        <svg
          className="pointer-events-none absolute left-0 top-0 h-5 w-5 p-[3px] text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100 dark:text-[#111315]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4.5 4.5L19 7" />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
    </label>
  )
}

function Radio({ name, label, description, value, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-5 w-5 appearance-none rounded-full border border-[#bfc5c3] bg-white transition-[border-color,background-color,box-shadow] duration-150 checked:border-[#16181a] hover:border-[#8f989d] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#101214] dark:checked:border-[#f3f4f2] dark:hover:border-[#7a848a] dark:focus-visible:ring-[#263136]"
        />
        <span className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16181a] opacity-0 transition-opacity duration-150 peer-checked:opacity-100 dark:bg-[#f3f4f2]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
    </label>
  )
}

function Switch({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start justify-between gap-4 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
      <span className="relative mt-0.5 inline-flex h-6 w-11 shrink-0">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-6 w-11 appearance-none rounded-full border border-[#c7cdcb] bg-[#dfe3e1] transition-[background-color,border-color,box-shadow] duration-200 checked:border-[#16181a] checked:bg-[#16181a] hover:border-[#9ea5a8] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#2a2f33] dark:checked:border-[#f3f4f2] dark:checked:bg-[#f3f4f2] dark:focus-visible:ring-[#263136]"
        />
        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-200 peer-checked:translate-x-5 dark:bg-[#f3f4f2] dark:peer-checked:bg-[#111315]" />
      </span>
    </label>
  )
}

export default function ControlsSection() {
  const [checks, setChecks] = useState({ updates: true, tips: false, offers: false })
  const [plan, setPlan] = useState('starter')
  const [switches, setSwitches] = useState({ email: true, desktop: false, weekly: true })

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Form controls</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Checkboxes, radio buttons, and switches for choices and settings.
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Checkbox</SectionLabel>
          <div className="space-y-4">
            <Checkbox
              label="Product updates"
              description="Get an email when we ship something new."
              checked={checks.updates}
              onChange={(e) => setChecks((p) => ({ ...p, updates: e.target.checked }))}
            />
            <Checkbox
              label="Tips and guides"
              description="Occasional notes on how to use the library."
              checked={checks.tips}
              onChange={(e) => setChecks((p) => ({ ...p, tips: e.target.checked }))}
            />
            <Checkbox
              label="Offers"
              description="Not available right now."
              checked={checks.offers}
              onChange={() => {}}
              disabled
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <SectionLabel>Radio</SectionLabel>
          <div className="space-y-4" role="radiogroup" aria-label="Plan">
            <Radio
              name="plan"
              value="starter"
              label="Starter"
              description="For personal projects and small experiments."
              checked={plan === 'starter'}
              onChange={(e) => setPlan(e.target.value)}
            />
            <Radio
              name="plan"
              value="team"
              label="Team"
              description="For shared work and a few collaborators."
              checked={plan === 'team'}
              onChange={(e) => setPlan(e.target.value)}
            />
            <Radio
              name="plan"
              value="business"
              label="Business"
              description="For larger teams that need more control."
              checked={plan === 'business'}
              onChange={(e) => setPlan(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Switch</SectionLabel>
        <div className="max-w-[560px] space-y-5">
          <Switch
            label="Email notifications"
            description="Send updates to your inbox."
            checked={switches.email}
            onChange={(e) => setSwitches((p) => ({ ...p, email: e.target.checked }))}
          />
          <div className="h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
          <Switch
            label="Desktop alerts"
            description="Show a notification on your computer."
            checked={switches.desktop}
            onChange={(e) => setSwitches((p) => ({ ...p, desktop: e.target.checked }))}
          />
          <div className="h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
          <Switch
            label="Weekly summary"
            description="A short recap every Monday morning."
            checked={switches.weekly}
            onChange={(e) => setSwitches((p) => ({ ...p, weekly: e.target.checked }))}
          />
        </div>
      </div>
    </div>
  )
}
