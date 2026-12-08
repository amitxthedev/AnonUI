import { useState } from 'react'
import { Checkbox, Radio, Switch } from '../library/controls/Controls.jsx'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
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
