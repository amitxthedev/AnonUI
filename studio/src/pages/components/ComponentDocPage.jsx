import { Component, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Copy, Monitor, Smartphone, Plus, ArrowUpRight, Package, Wrench, BadgeCheck } from 'lucide-react'
import { Highlight, themes } from 'prism-react-renderer'
import { getRelatedEntries } from '../../design-system/registry/selectors.js'
import manifestData from '../../design-system/registry/manifest.generated.json'
import FrameCard from '../../library/cards/FrameCard.jsx'
import ArchitecturalGrid from '../../library/layouts/ArchitecturalGrid.jsx'
import { Button, IconButton } from '../../library/buttons/Button.jsx'
import Badge from '../../library/badges/Badge.jsx'
import { Field, Input, Textarea, Select } from '../../library/inputs/Input.jsx'
import Accordion from '../../library/accordion/Accordion.jsx'
import { Checkbox, Radio, Switch } from '../../library/controls/Controls.jsx'
import { DropdownMenu, DropdownItem, DropdownSeparator } from '../../library/dropdown/Dropdown.jsx'
import { Tabs } from '../../library/tabs/Tabs.jsx'
import { Breadcrumbs } from '../../library/navigation/Breadcrumbs.jsx'
import Card from '../../library/cards/Card.jsx'
import NoteCard from '../../library/cards/NoteCard.jsx'
import FeatureCard from '../../library/cards/FeatureCard.jsx'
import ActionCard from '../../library/cards/ActionCard.jsx'
import StatCard from '../../library/cards/StatCard.jsx'
import MediaCard from '../../library/cards/MediaCard.jsx'
import { Folder, Calendar, Clock, TrendingUp, MoreHorizontal } from 'lucide-react'
import TopNav from '../../library/navigation/TopNav.jsx'
import SideNav from '../../library/navigation/SideNav.jsx'
import { BookOpen, Box, Layers, Settings as SettingsIcon, CreditCard as CreditCardIcon, Bell, FileText } from 'lucide-react'
import { User, CreditCard, Settings, Copy as CopyIcon, Trash2, Home } from 'lucide-react'

function useCopy() {
  const [copied, setCopied] = useState(false)
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
      return
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        setCopied(true)
        setTimeout(() => setCopied(false), 1200)
      } catch {
        setCopied(false)
      }
    }
  }
  return { copied, copy }
}

function CodeBlock({ file, copyLabel = 'Copy code' }) {
  const { copied, copy } = useCopy()
  const code = (file.content || '').replace(/\n$/, '')
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="flex items-center justify-between gap-3 border-b border-[#e6e7e5] px-4 py-3 dark:border-[#2a2f33]">
        <div>
          <p className="text-[13px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{file.name}</p>
          <p className="mt-0.5 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">{file.path}</p>
        </div>
        <button
          type="button"
          onClick={() => copy(code)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#d5d9d7] px-3 py-2 text-[12px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : copyLabel}
        </button>
      </div>
      <Highlight theme={themes.vsDark} code={code} language="jsx">
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto p-4 text-[12px] leading-6" style={{ ...style, margin: 0, background: '#14171a' }}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                <span className="inline-block w-8 select-none pr-3 text-right text-[#5f676d]">{i + 1}</span>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  )
}

class PreviewErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidUpdate(prevProps) { if (prevProps.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }) }
  render() {
    if (this.state.error) {
      return (
        <div className="rounded-xl border border-[#e1cfcf] bg-[#fbf2f2] p-5 text-[14px] text-[#7a4646] dark:border-[#5a3a3a] dark:bg-[#211717] dark:text-[#e7caca]">
          <p className="font-medium">Preview failed to render.</p>
          <p className="mt-2 text-[13px] leading-6 opacity-90">Component: {this.props.name}</p>
        </div>
      )
    }
    return this.props.children
  }
}

function CommandBlock({ command }) {
  const { copied, copy } = useCopy()
  const parts = command.split(' ')
  return (
    <div className="overflow-hidden rounded-lg border border-[#2a2f33] bg-[#14171a]">
      <div className="flex items-center justify-between gap-3 border-b border-[#2a2f33] px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#8a939a]">command</span>
        <button type="button" onClick={() => copy(command)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-[#aab2b8] transition-colors hover:bg-[#1f2327] hover:text-[#f3f4f2]">
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-5 text-[#e6e8ea]"><code>
        {parts.map((part, i) => {
          const cls = i === 0 ? 'text-[#e7c88a]' : part.startsWith('@') || part.includes('/') || part.includes('.') ? 'text-[#9cc2e8]' : part === 'install' || part === 'add' ? 'text-[#9bc7ad]' : 'text-[#d7dcdf]'
          return <span key={i}>{i > 0 ? ' ' : ''}<span className={cls}>{part}</span></span>
        })}
      </code></pre>
    </div>
  )
}

function CopyAllButton({ files = [] }) {
  const { copied, copy } = useCopy()
  const all = files.map((f) => `// ${f.name} (${f.path})\n${(f.content || '').replace(/\n$/, '')}`).join('\n\n')
  return (
    <button type="button" onClick={() => copy(all)} className="inline-flex items-center gap-2 rounded-lg border border-[#d5d9d7] bg-white px-3 py-2 text-[12px] font-medium text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copied all' : 'Copy all files'}
    </button>
  )
}

function PreviewFrame({ children, width, setWidth }) {
  const widths = [
    { id: 'desktop', label: 'Desktop', hint: 'full', icon: Monitor, className: 'w-full' },
    { id: 'tablet', label: 'Tablet', hint: '768px', icon: Monitor, className: 'max-w-[768px] w-full' },
    { id: 'mobile', label: 'Mobile', hint: '390px', icon: Smartphone, className: 'max-w-[390px] w-full' },
  ]
  const current = widths.find((w) => w.id === width) || widths[0]

  return (
    <div className="rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e7e5] px-4 py-3 dark:border-[#2a2f33]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Live preview</p>
          <p className="mt-1 text-[12px] text-[#7a8288] dark:text-[#8f989f]">Width preset: {current.label} ({current.hint})</p>
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Preview width">
          {widths.map((w) => {
            const Icon = w.icon
            const active = width === w.id
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setWidth(w.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] transition-colors ${active ? 'bg-[#f2f3f1] text-[#16181a] dark:bg-[#1d2124] dark:text-[#f3f4f2]' : 'text-[#6b7278] hover:bg-[#f7f7f5] dark:text-[#9aa3aa] dark:hover:bg-[#1c2023]'}`}
                aria-label={`Preview ${w.label} width`}
                aria-pressed={active}
                title={`${w.label} (${w.hint})`}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{w.label}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="overflow-x-auto bg-[#fbfbfa] p-4 sm:p-6 dark:bg-[#101214]">
        <div className={`mx-auto transition-all duration-200 ${current.className}`}>
          {children}
        </div>
      </div>
    </div>
  )
}

function FrameCardPreview() {
  const [heading, setHeading] = useState('A quieter card')
  const [description, setDescription] = useState('A simple frame for text and small details. It leaves room to breathe and keeps the structure visible.')
  const [actionLabel, setActionLabel] = useState('Read more')
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Heading</span>
          <input value={heading} onChange={(e) => setHeading(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none focus:border-[#7f8a90] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Action label</span>
          <input value={actionLabel} onChange={(e) => setActionLabel(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none focus:border-[#7f8a90] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]" />
        </label>
        <label className="block sm:col-span-1">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Description</span>
          <input value={description} onChange={(e) => setDescription(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none focus:border-[#7f8a90] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]" />
        </label>
      </div>
      <FrameCard heading={heading} description={description} actionLabel={actionLabel} />
    </div>
  )
}

const demoGridColumns = [
  { id: 'left', paddingClass: 'p-5 sm:p-6 gap-8', items: [
    { id: 'l1', height: 220, frameWidth: '56%', frameHeight: '42%', content: true, label: '01 / NOTE', title: 'Quiet structure', text: 'A simple block with enough room for copy.' },
    { id: 'l2', height: 300, frameWidth: '68%', frameHeight: '58%' },
  ]},
  { id: 'mid', paddingClass: 'p-5 sm:p-6 gap-8 xl:pt-16', items: [
    { id: 'm1', height: 320, frameWidth: '78%', frameHeight: '64%', content: true, label: '02 / LAYOUT', title: 'Connected lines', text: 'The grid lines pass through the whole composition.' },
    { id: 'm2', height: 220, frameWidth: '56%', frameHeight: '42%' },
  ]},
  { id: 'right', paddingClass: 'p-5 sm:p-6 gap-8 xl:pt-10', items: [
    { id: 'r1', height: 220, frameWidth: '56%', frameHeight: '42%', content: true, label: '03 / SPACE', title: 'Nested frames', text: 'Inner frames sit inside the larger layout.' },
    { id: 'r2', height: 300, frameWidth: '68%', frameHeight: '58%' },
  ]},
]

function ArchitecturalGridPreview() {
  const [showOuterFrame, setShowOuterFrame] = useState(true)
  return (
    <div className="space-y-4">
      <label className="inline-flex items-center gap-2 text-[13px] text-[#5f676d] dark:text-[#a7afb5]">
        <input type="checkbox" checked={showOuterFrame} onChange={(e) => setShowOuterFrame(e.target.checked)} className="h-4 w-4 rounded border-[#c7cdcb]" />
        Show outer frame
      </label>
      <ArchitecturalGrid columns={demoGridColumns} showOuterFrame={showOuterFrame} />
      <p className="text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Uses `NestedFrame` internally for the inner frame cards.</p>
    </div>
  )
}

function ButtonsPreview() {
  const [variant, setVariant] = useState('primary')
  const [size, setSize] = useState('md')
  const [disabled, setDisabled] = useState(false)
  const [label, setLabel] = useState('Save changes')
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Variant</span>
          <select value={variant} onChange={(e) => setVariant(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]">
            {['primary','secondary','soft','ghost','dark'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Size</span>
          <select value={size} onChange={(e) => setSize(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]">
            {['sm','md','lg'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Label</span>
          <input value={label} onChange={(e) => setLabel(e.target.value)} className="h-10 w-full rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] text-[#16181a] outline-none dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]" />
        </label>
        <label className="flex items-end gap-2 pb-2 text-[13px] text-[#5f676d] dark:text-[#a7afb5]">
          <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} className="h-4 w-4 rounded border-[#c7cdcb]" />
          Disabled
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
        <Button variant={variant} size={size} disabled={disabled}>{label}</Button>
        <Button variant="secondary" className="group">View docs <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Button>
        <IconButton variant="secondary" aria-label="Add"><Plus size={18} /></IconButton>
      </div>
    </div>
  )
}

function BadgesPreview() {
  const [variant, setVariant] = useState('success')
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label className="text-[12px] font-medium text-[#5f676d] dark:text-[#9aa3aa]">Variant</label>
        <select value={variant} onChange={(e) => setVariant(e.target.value)} className="h-9 rounded-lg border border-[#d5d9d7] bg-white px-3 text-[13px] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#f3f4f2]">
          {['default','success','warning','danger','info','outline','solid','muted'].map((v)=><option key={v} value={v}>{v}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-3 rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
        <Badge variant={variant}>Label</Badge>
        <Badge variant="outline" dot="success">Published</Badge>
        <Badge variant="solid">Solid</Badge>
      </div>
    </div>
  )
}

function InputsPreview() {
  const [value, setValue] = useState('')
  return (
    <div className="max-w-[420px] space-y-4 rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
      <Field label="Email" htmlFor="preview-email" hint="We'll never share your email.">
        <Input id="preview-email" type="email" placeholder="name@company.com" value={value} onChange={(e)=>setValue(e.target.value)} />
      </Field>
      <Field label="Message" htmlFor="preview-msg">
        <Textarea id="preview-msg" rows={4} placeholder="Write a short message..." />
      </Field>
    </div>
  )
}

function AccordionPreview() {
  const items = [
    { id: 'what', question: 'What is AnonUI?', answer: 'AnonUI is a small set of components built one piece at a time. The goal is to keep things clear, consistent, and easy to reuse.' },
    { id: 'theme', question: 'Does it support dark mode?', answer: 'Yes. Components are built to work in both light and dark mode.' },
    { id: 'usage', question: 'How should I use these components?', answer: 'Start with the basic version, check it in context, then only add variants when there is a real need.' },
  ]
  return <Accordion items={items} defaultOpenId="what" />
}

function ControlsPreview() {
  const [checks, setChecks] = useState({ updates: true, tips: false })
  const [plan, setPlan] = useState('starter')
  const [enabled, setEnabled] = useState(true)
  return (
    <div className="space-y-5 rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
      <Checkbox label="Product updates" description="Get an email when we ship something new." checked={checks.updates} onChange={(e)=>setChecks(p=>({...p,updates:e.target.checked}))} />
      <Checkbox label="Tips and guides" description="Occasional notes on how to use the library." checked={checks.tips} onChange={(e)=>setChecks(p=>({...p,tips:e.target.checked}))} />
      <div className="h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
      <Radio name="plan-preview" value="starter" label="Starter" description="For personal projects." checked={plan==='starter'} onChange={(e)=>setPlan(e.target.value)} />
      <Radio name="plan-preview" value="team" label="Team" description="For shared work." checked={plan==='team'} onChange={(e)=>setPlan(e.target.value)} />
      <div className="h-px bg-[#e6e7e5] dark:bg-[#2a2f33]" />
      <Switch label="Email notifications" description="Send updates to your inbox." checked={enabled} onChange={(e)=>setEnabled(e.target.checked)} />
    </div>
  )
}

function DropdownPreview() {
  return (
    <div className="min-h-[220px] rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
      <DropdownMenu trigger="Options">
        {({ close }) => (
          <>
            <DropdownItem icon={User} label="Profile" onClick={close} />
            <DropdownItem icon={CreditCard} label="Billing" onClick={close} />
            <DropdownItem icon={Settings} label="Settings" onClick={close} />
            <DropdownSeparator />
            <DropdownItem icon={Trash2} label="Delete" danger onClick={close} />
          </>
        )}
      </DropdownMenu>
    </div>
  )
}

function TabsPreview() {
  const tabs = [
    { id: 'profile', label: 'Profile', content: <div><p className="text-[16px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">Profile details</p><p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">Your name, photo, and basic information.</p></div> },
    { id: 'notifications', label: 'Notifications', content: <div><p className="text-[16px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">Notification settings</p><p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">Choose what you want to hear about.</p></div> },
    { id: 'billing', label: 'Billing', content: <div><p className="text-[16px] font-semibold text-[#16181a] dark:text-[#f3f4f2]">Billing</p><p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">Manage your plan and payment method.</p></div> },
  ]
  return <Tabs tabs={tabs} defaultTab="profile" />
}

function BreadcrumbsPreview() {
  return (
    <div className="rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-5 dark:border-[#31373c] dark:bg-[#101214]">
      <Breadcrumbs items={[{ label: 'Home', href: '#', icon: Home }, { label: 'Components', href: '#' }, { label: 'Breadcrumbs' }]} />
    </div>
  )
}

function CardPreview() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <NoteCard
        title="Project notes"
        eyebrow="Updated this week"
        tag="Draft"
        description="Keep component decisions small and documented. When a pattern works, record the rule before moving to the next piece."
        meta={[{ icon: Calendar, label: 'Apr 10' }, { icon: Clock, label: '5 min read' }]}
        primaryAction={{ label: 'Open note' }}
        secondaryAction={{ label: 'Edit' }}
      />
      <FeatureCard
        icon={Folder}
        title="Organized components"
        description="Build each piece in isolation, review it in context, and keep the rules close to the work."
        items={['One component at a time', 'Light and dark preview', 'Notes you can reuse']}
      />
      <ActionCard
        icon={Folder}
        title="Components"
        meta="24 items"
        description="Browse the building blocks used across the system."
        tags={['UI', 'Core']}
        href="#"
      />
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard label="Active users" value="2,840" delta="12%" deltaIcon={TrendingUp} note="Compared to last 30 days" />
          <StatCard label="Open issues" value="17" note="3 need review today" action={{ icon: MoreHorizontal, label: 'More options' }} />
        </div>
      </div>
      <div className="xl:col-span-2 max-w-[480px]">
        <MediaCard imageLabel="cover / 1200A-630" tag="Guide" meta="8 min read" title="Designing cards that feel calm" description="A few small choices make cards easier to scan: spacing, contrast, and a clear place for action." href="#" linkLabel="Read article" />
      </div>
    </div>
  )
}

function NavigationPreview() {
  const [demo, setDemo] = useState('combined')
  const [active, setActive] = useState('buttons')
  const groups = [
    { id: 'start', label: 'Getting started', items: [{ id: 'intro', label: 'Introduction', icon: FileText }, { id: 'setup', label: 'Setup', icon: SettingsIcon }] },
    { id: 'components', label: 'Components', defaultOpen: true, items: [{ id: 'buttons', label: 'Buttons', icon: Box }, { id: 'inputs', label: 'Inputs', icon: Layers }, { id: 'cards', label: 'Cards', icon: CreditCardIcon }] },
  ]

  const nav = (
    <TopNav
      brand={{ name: 'AnonUI', href: '#' }}
      links={[
        { label: 'Components', href: '#', icon: Box, active: true },
        { label: 'Docs', href: '#', icon: BookOpen },
        { label: 'Examples', href: '#', icon: Layers },
      ]}
      search={{ placeholder: 'Search components...', getResults: (q) => q ? [{ id: 'buttons', label: 'Buttons', description: 'Action and link buttons.', meta: 'Components' }] : [], onSelect: () => {}, emptyText: 'Nothing found. Try a different name.' }}
      primaryAction={{ label: 'Get started', href: '#' }}
      className="rounded-none border-0 border-b border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]"
    />
  )

  const side = (
    <SideNav
      groups={groups}
      active={active}
      onSelect={setActive}
      title="AnonUI"
      subtitle="Components"
      className="h-full w-full rounded-none border-0 bg-white p-3 dark:bg-[#14171a]"
    />
  )

  const content = (
    <div className="min-w-0 flex-1 p-4 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Components / Buttons</p>
      <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Buttons</h3>
      <p className="mt-2 max-w-[560px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">Buttons help people take action. Keep the label clear, and use the main style only when it really matters.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="inline-flex h-9 items-center rounded-lg bg-[#16181a] px-4 text-[13px] font-medium text-white dark:bg-[#f3f4f2] dark:text-[#111315]">Primary</span>
        <span className="inline-flex h-9 items-center rounded-lg border border-[#d5d9d7] px-4 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:text-[#d7dcdf]">Secondary</span>
        <span className="inline-flex h-9 items-center rounded-lg px-4 text-[13px] font-medium text-[#3f464b] dark:text-[#d7dcdf]">Ghost</span>
      </div>
      <div className="mt-6 rounded-xl border border-[#e3e5e3] bg-[#fbfbfa] p-4 dark:border-[#31373c] dark:bg-[#101214]">
        <div className="h-2.5 w-24 rounded-full bg-[#e6e7e5] dark:bg-[#2a2f33]" />
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full max-w-[420px] rounded-full bg-[#eceeed] dark:bg-[#1c2023]" />
          <div className="h-2 w-full max-w-[360px] rounded-full bg-[#eceeed] dark:bg-[#1c2023]" />
          <div className="h-2 w-full max-w-[300px] rounded-full bg-[#eceeed] dark:bg-[#1c2023]" />
        </div>
      </div>
    </div>
  )

  const demos = [
    { id: 'topnav', label: 'Top navigation' },
    { id: 'sidenav', label: 'Side navigation' },
    { id: 'combined', label: 'Combined layout' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {demos.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDemo(d.id)}
            className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${demo === d.id ? 'bg-[#16181a] text-white dark:bg-[#f3f4f2] dark:text-[#111315]' : 'border border-[#d5d9d7] text-[#3f464b] hover:bg-[#f7f7f5] dark:border-[#3a4045] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]'}`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="@container overflow-hidden rounded-xl border border-[#d9dcda] bg-[#f7f7f5] dark:border-[#2a2f33] dark:bg-[#101214]">
        {demo === 'topnav' ? (
          <div className="min-h-[280px] bg-[#f4f4f2] dark:bg-[#0f1113]">
            <div className="border-b border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
              {nav}
            </div>
            <div className="p-4 @md:p-6">
              <div className="rounded-xl border border-dashed border-[#d5d9d7] bg-white p-5 text-[13px] leading-6 text-[#6b7278] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#9aa3aa]">
                Page content goes here. On smaller screens, the menu tucks away so the bar stays easy to use.
              </div>
            </div>
          </div>
        ) : null}

        {demo === 'sidenav' ? (
          <div className="min-h-[420px] bg-[#f4f4f2] p-3 dark:bg-[#0f1113] sm:p-4">
            <div className="flex min-h-[380px] overflow-hidden rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
              <div className="hidden w-[260px] shrink-0 border-r border-[#e6e7e5] dark:border-[#2a2f33] md:block">
                {side}
              </div>
              <div className="min-w-0 flex-1">
                <div className="border-b border-[#e6e7e5] px-4 py-3 md:hidden dark:border-[#2a2f33]">
                  <p className="text-[12px] font-medium text-[#5f676d] dark:text-[#a7afb5]">On small screens, the sidebar moves above the content so it’s still easy to reach.</p>
                </div>
                <div className="md:hidden border-b border-[#e6e7e5] p-3 dark:border-[#2a2f33]">
                  <SideNav groups={groups} active={active} onSelect={setActive} title="AnonUI" subtitle="Components" className="w-full rounded-xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]" />
                </div>
                {content}
              </div>
            </div>
          </div>
        ) : null}

        {demo === 'combined' ? (
          <div className="min-h-[460px] bg-[#f4f4f2] dark:bg-[#0f1113]">
            <div className="border-b border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
              {nav}
            </div>
            <div className="flex min-h-[400px]">
              <div className="hidden w-[260px] shrink-0 border-r border-[#e6e7e5] bg-white dark:border-[#2a2f33] dark:bg-[#14171a] md:block">
                {side}
              </div>
              <div className="min-w-0 flex-1 bg-[#f7f7f5] dark:bg-[#101214]">
                <div className="border-b border-[#e6e7e5] p-3 md:hidden dark:border-[#2a2f33] bg-white dark:bg-[#14171a]">
                  <SideNav groups={groups} active={active} onSelect={setActive} title="AnonUI" subtitle="Components" className="w-full rounded-xl border border-[#d9dcda] bg-white p-3 dark:border-[#2a2f33] dark:bg-[#14171a]" />
                </div>
                <div className="m-3 rounded-xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a] sm:m-4">
                  {content}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}


const foundationNotes = {
  typography: {
    purpose: 'Typography defines the type roles, sizes, and hierarchy used across AnonUI.',
    usage: 'Use these roles as reference when building components and pages. Keep headings, body text, labels, and metadata consistent.',
    publishable: ['Type role tokens (CSS variables / Tailwind preset)', 'Text/Heading primitives', 'Documentation guidelines'],
  },
  icons: {
    purpose: 'Icons provide a consistent visual language for actions, status, and navigation.',
    usage: 'Use icons from the approved set with consistent size, stroke, and alignment. Pair icons with labels when meaning is not obvious.',
    publishable: ['Icon wrapper component (size/color props)', 'Approved icon export set', 'Usage guidelines'],
  },
  grids: {
    purpose: 'Grids define layout rhythm, spacing, and structural alignment for pages and components.',
    usage: 'Use the grid/layout patterns as reference for spacing and composition. Prefer simple, readable layouts over decorative complexity.',
    publishable: ['Layout/Grid primitives', 'Spacing tokens', 'Container/section layout components'],
  },
}

const previewMap = {
  'frame-card': FrameCardPreview,
  'architectural-grid': ArchitecturalGridPreview,
  'buttons': ButtonsPreview,
  'badges': BadgesPreview,
  'inputs': InputsPreview,
  'accordion': AccordionPreview,
  'controls': ControlsPreview,
  'dropdown': DropdownPreview,
  'tabs': TabsPreview,
  'breadcrumbs': BreadcrumbsPreview,
  'cards': CardPreview,
  'navigation': NavigationPreview,
}

export default function ComponentDocPage({ entry }) {
  const [width, setWidth] = useState('desktop')
  const [activeFile, setActiveFile] = useState(0)
  const related = useMemo(() => getRelatedEntries(entry.slug, { canonical: true }), [entry.slug])
  const manifestEntry = useMemo(() => (manifestData.components || []).find((c) => c.slug === entry.slug) || null, [entry.slug])

  const Preview = previewMap[entry.slug]
  const files = entry.sourceFiles || []
  const active = files[activeFile] || files[0]

  return (
    <div className="min-w-0 space-y-6">
          <div>
            <Link to="/components" className="inline-flex items-center gap-2 text-[13px] text-[#5f676d] transition-colors hover:text-[#16181a] dark:text-[#a7afb5] dark:hover:text-[#f3f4f2]">
              <ArrowLeft size={14} /> Back to components
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#d9dcda] bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.04em] text-[#5f676d] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#9aa3aa]">{entry.category}</span>
              <span className="rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.04em] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">{entry.status}</span>
            </div>
            <h1 className="mt-4 text-[38px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[46px] dark:text-[#f3f4f2]">{entry.name}</h1>
            <p className="mt-3 max-w-[760px] text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">{entry.description}</p>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
            <div className="min-w-0 space-y-6">
              <PreviewFrame width={width} setWidth={setWidth}>
                {Preview ? (
                  <PreviewErrorBoundary resetKey={entry.slug} name={entry.name}>
                    <Preview />
                  </PreviewErrorBoundary>
                ) : foundationNotes[entry.slug] ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#e3e5e3] bg-white p-5 dark:border-[#31373c] dark:bg-[#14171a]">
                      <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Foundation reference</p>
                      <p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">{foundationNotes[entry.slug].purpose}</p>
                      <p className="mt-3 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]"><span className="font-medium text-[#3f464b] dark:text-[#d7dcdf]">Usage:</span> {foundationNotes[entry.slug].usage}</p>
                    </div>
                    {entry.page ? (
                      <div className="rounded-xl border border-[#e3e5e3] bg-[#fcfcfb] p-4 dark:border-[#31373c] dark:bg-[#101214]">
                        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.04em] text-[#6b7278] dark:text-[#9aa3aa]">Current reference</p>
                        <PreviewErrorBoundary resetKey={`${entry.slug}-foundation`} name={entry.name}>
                          {(() => { const Page = entry.page; return <Page /> })()}
                        </PreviewErrorBoundary>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#d5d9d7] bg-white p-8 text-[14px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#a7afb5]">
                    A live preview isn’t available for this entry yet. Source and usage notes are available below.
                  </div>
                )}
              </PreviewFrame>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">React + Tailwind source</p>
                    <p className="mt-1 text-[12px] text-[#7a8288] dark:text-[#8f989f]">Real implementation source (not a fake snippet). Usage example is shown below.</p>
                  </div>
                  {files.length > 1 ? <CopyAllButton files={files} /> : null}
                </div>
                {files.length > 1 ? (
                  <div className="flex flex-wrap gap-1">
                    {files.map((file, i) => (
                      <button key={file.name} type="button" onClick={() => setActiveFile(i)} className={`rounded-md px-2.5 py-1.5 text-[12px] ${i === activeFile ? 'bg-[#f2f3f1] text-[#16181a] dark:bg-[#1d2124] dark:text-[#f3f4f2]' : 'text-[#6b7278] hover:bg-[#f7f7f5] dark:text-[#9aa3aa] dark:hover:bg-[#1c2023]'}`} aria-pressed={i===activeFile}>{file.name}</button>
                    ))}
                  </div>
                ) : null}
                {active ? <CodeBlock file={active} copyLabel={files.length > 1 ? 'Copy file' : 'Copy code'} /> : (
                  <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 text-[14px] leading-7 text-[#5f676d] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#a7afb5]">
                    {foundationNotes[entry.slug] ? (
                      <div>
                        <p className="font-medium text-[#3f464b] dark:text-[#d7dcdf]">Foundation documentation</p>
                        <p className="mt-2">This is a foundation entry, not a single reusable component yet. No fake source is shown.</p>
                        <p className="mt-3 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Possible publishable artifacts:</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          {foundationNotes[entry.slug].publishable.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    ) : "Source code isn't available for this one yet. Once the component is extracted into the library, the real file will show up here."}
                  </div>
                )}
              </div>
              {(entry.docs?.usage || entry.docs?.props?.length) ? (
                <div className="rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a]">
                  <div className="border-b border-[#e6e7e5] px-5 py-4 dark:border-[#2a2f33]">
                    <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#141618] dark:text-[#f3f4f2]">Usage and props</h2>
                    <p className="mt-1 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">Small reference for the real component API.</p>
                  </div>
                  <div className="space-y-5 p-5">
                    {entry.docs?.usage ? (
                      <div>
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Example</p>
                        <pre className="overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code>{entry.docs.usage}</code></pre>
                      </div>
                    ) : null}
                    {entry.docs?.props?.length ? (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left text-[13px]">
                          <thead>
                            <tr className="border-b border-[#e6e7e5] text-[#5f676d] dark:border-[#2a2f33] dark:text-[#a7afb5]">
                              <th className="py-2 pr-4 font-medium">Prop</th>
                              <th className="py-2 pr-4 font-medium">Type</th>
                              <th className="py-2 pr-4 font-medium">Default</th>
                              <th className="py-2 font-medium">Notes</th>
                            </tr>
                          </thead>
                          <tbody>
                            {entry.docs.props.map((prop) => (
                              <tr key={prop.name} className="border-b border-[#f0f1ef] align-top last:border-0 dark:border-[#23282c]">
                                <td className="py-2.5 pr-4 font-mono text-[12px] text-[#16181a] dark:text-[#f3f4f2]">{prop.name}</td>
                                <td className="py-2.5 pr-4 font-mono text-[12px] text-[#5f676d] dark:text-[#a7afb5]">{prop.type}</td>
                                <td className="py-2.5 pr-4 font-mono text-[12px] text-[#5f676d] dark:text-[#a7afb5]">{prop.default}</td>
                                <td className="py-2.5 text-[#5f676d] dark:text-[#a7afb5]">{prop.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                    {entry.docs?.notes?.length ? (
                      <ul className="list-disc space-y-1 pl-5 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">
                        {entry.docs.notes.map((note) => <li key={note}>{note}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>


            <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
              <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Dependencies</p>
                {entry.dependencies?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.dependencies.map((dep) => (
                      <span key={dep} className="inline-flex items-center gap-1.5 rounded-md border border-[#d7dad8] bg-[#f6f6f4] px-2.5 py-1.5 text-[12px] text-[#4f575d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#c7ced3]">
                        <Package size={13} className="text-[#6b7278] dark:text-[#9aa3aa]" />
                        <span className="font-mono">{dep}</span>
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#cfdad3] bg-[#eef5f1] px-2.5 py-1.5 text-[12px] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]">
                      <BadgeCheck size={13} />
                      No extra packages
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#d7dad8] bg-[#f6f6f4] px-2.5 py-1.5 text-[12px] text-[#4f575d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#c7ced3]">
                      <Package size={13} className="text-[#6b7278] dark:text-[#9aa3aa]" />
                      React + Tailwind
                    </span>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Accessibility</p>
                <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">
                  {(entry.docs?.accessibility || [
                    'Uses native interactive elements where possible.',
                    'Keep visible focus states (focus-visible ring).',
                    'Provide labels/aria-labels for icon-only controls.',
                    'Respects prefers-reduced-motion when motion is used.',
                  ]).map((item) => <li key={item} className="flex gap-2"><span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#8a9298] dark:bg-[#7f888f]" />{item}</li>)}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Install / use</p>
                  <a href="https://www.npmjs.com/package/@anonui-library/ui" target="_blank" rel="noreferrer" className="text-[12px] text-[#5f676d] underline decoration-[#d8dddb] underline-offset-4 transition-colors hover:text-[#16181a] dark:text-[#9aa3aa] dark:decoration-[#3a4045] dark:hover:text-[#f3f4f2]">npm</a>
                </div>
                {manifestEntry ? (
                  <div className="mt-4 space-y-4 text-[13px] leading-6 text-[#5f676d] dark:text-[#a7afb5]">
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">npm package</p>
                      <CommandBlock command="npm install @anonui-library/ui" />
                      <p className="mt-2 text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">Then import from the component subpath (see Usage). For Tailwind v4, scan <span className="font-mono">../node_modules/@anonui-library/ui/dist</span>.</p>
                    </div>
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Or copy source files</p>
                      <ul className="list-disc space-y-1 pl-5">
                        {manifestEntry.files.map((f) => <li key={f.path}><span className="font-mono text-[12px]">{f.name}</span> <span className="text-[#7a8288]">({f.path})</span></li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Dependencies</p>
                      {manifestEntry.dependencies?.length ? (
                        <CommandBlock command={`npm install ${manifestEntry.dependencies.join(' ')}`} />
                      ) : (
                        <p>No extra package dependencies. Uses React + Tailwind utilities.</p>
                      )}
                    </div>
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Tailwind v4 setup (copy-source)</p>
                      <p>{manifestEntry.tailwind?.contentHint || 'Include copied component files in Tailwind content scanning.'}</p>
                    </div>
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Baseline CSS (recommended)</p>
                      <pre className="overflow-x-auto rounded-lg bg-[#14171a] p-3 font-mono text-[11px] leading-5 text-[#d7dcdf]"><code>{`:where(a,button,input,textarea,select,[role="button"],[role="tab"],[role="menuitem"]):focus-visible { outline: 2px solid #6f97aa; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:0.01ms !important; animation-iteration-count:1 !important; transition-duration:0.01ms !important; scroll-behavior:auto !important; } }`}</code></pre>
                    </div>
                    {manifestEntry.internalDependencies?.length ? (
                      <div>
                        <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Internal dependencies</p>
                        <p>{manifestEntry.internalDependencies.join(', ')}</p>
                      </div>
                    ) : null}
                    <div>
                      <p className="mb-1.5 font-medium text-[#3f464b] dark:text-[#d7dcdf]">Export helper (local)</p>
                      <CommandBlock command={`node studio/scripts/export-components.mjs --target ./src/components/anonui --components ${entry.slug}`} />
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#d7dad8] bg-[#f6f6f4] px-2.5 py-1.5 text-[12px] text-[#4f575d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#c7ced3]">
                      <Wrench size={13} className="text-[#6b7278] dark:text-[#9aa3aa]" />
                      This entry is a foundation/reference page (not a copy-source component package).
                    </span>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Related components</p>
                {related.length ? (
                  <div className="mt-3 space-y-2">
                    {related.map((item) => (
                      <Link key={item.slug} to={item.to} className="flex items-center justify-between gap-3 rounded-lg border border-[#e3e5e3] px-3 py-2.5 text-[14px] text-[#3f464b] transition-colors hover:bg-[#f7f7f5] hover:text-[#16181a] dark:border-[#31373c] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023] dark:hover:text-[#f3f4f2]">
                        <span>{item.name}</span>
                        <ArrowRight size={14} className="text-[#7a8288] dark:text-[#8f989f]" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">More related components will show up here as the library grows.</p>
                )}
              </div>
            </aside>
          </div>
    </div>
  )
}

