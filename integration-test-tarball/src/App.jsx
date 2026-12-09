import { useState } from 'react'
import { Folder, Calendar, Clock, TrendingUp, MoreHorizontal, Box, BookOpen, Layers, FileText, Settings, CreditCard, User, LogOut } from 'lucide-react'
import { Button, IconButton } from '@anonui-library/ui/button'
import Badge from '@anonui-library/ui/badge'
import Card from '@anonui-library/ui/card'
import NoteCard from '@anonui-library/ui/note-card'
import FeatureCard from '@anonui-library/ui/feature-card'
import ActionCard from '@anonui-library/ui/action-card'
import StatCard from '@anonui-library/ui/stat-card'
import MediaCard from '@anonui-library/ui/media-card'
import FrameCard from '@anonui-library/ui/frame-card'
import { Field, Input, Textarea, Select } from '@anonui-library/ui/input'
import { Checkbox, Radio, Switch } from '@anonui-library/ui/controls'
import { DropdownMenu, DropdownItem, DropdownSeparator } from '@anonui-library/ui/dropdown'
import Accordion from '@anonui-library/ui/accordion'
import TopNav from '@anonui-library/ui/navigation/top-nav'
import SideNav from '@anonui-library/ui/navigation/side-nav'
import { Tabs } from '@anonui-library/ui/tabs'
import { Breadcrumbs } from '@anonui-library/ui/breadcrumbs'
import ArchitecturalGrid from '@anonui-library/ui/architectural-grid'

export default function App() {
  const [name, setName] = useState('')
  const [active, setActive] = useState('buttons')
  const [lastAction, setLastAction] = useState('none')
  const [checked, setChecked] = useState(false)
  const [radio, setRadio] = useState('a')
  const [sw, setSw] = useState(false)
  const groups = [
    { id: 'start', label: 'Getting started', items: [{ id: 'intro', label: 'Introduction', icon: FileText }, { id: 'setup', label: 'Setup', icon: Settings }] },
    { id: 'components', label: 'Components', defaultOpen: true, items: [{ id: 'buttons', label: 'Buttons', icon: Box }, { id: 'inputs', label: 'Inputs', icon: Layers }, { id: 'cards', label: 'Cards', icon: CreditCard }] },
  ]
  const columns = [
    { id: 'left', paddingClass: 'p-5 gap-6', items: [{ id: 'l1', height: 180, frameWidth: '56%', frameHeight: '42%', content: true, label: '01 / NOTE', title: 'Quiet structure', text: 'A simple block with enough room for copy.' }] },
    { id: 'mid', paddingClass: 'p-5 gap-6', items: [{ id: 'm1', height: 220, frameWidth: '70%', frameHeight: '58%', content: true, label: '02 / LAYOUT', title: 'Connected lines', text: 'The grid lines pass through the whole composition.' }] },
    { id: 'right', paddingClass: 'p-5 gap-6', items: [{ id: 'r1', height: 180, frameWidth: '56%', frameHeight: '42%', content: true, label: '03 / SPACE', title: 'Nested frames', text: 'Inner frames sit inside the larger layout.' }] },
  ]

  return (
    <div className="min-h-screen bg-[#f4f4f2] p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <h1 className="text-2xl font-semibold">AnonUI Tarball Consumer</h1>
        <p className="text-sm text-[#5f676d]">Installed from generated .tgz. Last action: <span data-testid="last-action">{lastAction}</span></p>

        <TopNav
          brand={{ name: 'AnonUI', href: '#' }}
          links={[{ label: 'Components', href: '#', icon: Box, active: true }, { label: 'Docs', href: '#', icon: BookOpen }]}
          primaryAction={{ label: 'Get started', href: '#' }}
        />

        <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Components', href: '#' }, { label: 'Buttons' }]} />

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <SideNav groups={groups} active={active} onSelect={setActive} title="AnonUI" subtitle="Components" />
          <div className="space-y-6">
            <Card className="p-5">
              <p className="text-sm font-medium mb-3">Buttons / Badges</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={() => setLastAction('primary')}>Primary</Button>
                <Button variant="secondary" onClick={() => setLastAction('secondary')}>Secondary</Button>
                <IconButton aria-label="More" onClick={() => setLastAction('icon')}><MoreHorizontal size={18} /></IconButton>
                <Badge>Default</Badge>
                <Badge variant="success" dot="success">Active</Badge>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <NoteCard title="Project notes" eyebrow="Updated this week" tag="Draft" description="Keep component decisions small and documented." meta={[{ icon: Calendar, label: 'Apr 10' }, { icon: Clock, label: '5 min read' }]} primaryAction={{ label: 'Open note', onClick: () => setLastAction('note') }} secondaryAction={{ label: 'Edit' }} />
              <FeatureCard icon={Folder} title="Organized components" description="Build each piece in isolation." items={['One component at a time', 'Light and dark preview', 'Notes you can reuse']} />
            </div>

            <ActionCard icon={Folder} title="Components" meta="24 items" description="Browse the building blocks used across the system." tags={['UI', 'Core']} href="#" />

            <div className="grid gap-4 md:grid-cols-2">
              <StatCard label="Active users" value="2,840" delta="12%" deltaIcon={TrendingUp} note="Compared to last 30 days" />
              <FrameCard heading="A quieter card" description="Editorial frame card used outside the studio source tree." actionLabel="Read more" onAction={() => setLastAction('frame')} />
            </div>

            <MediaCard imageLabel="cover / 1200A-630" tag="Guide" meta="8 min read" title="Designing cards that feel calm" description="A few small choices make cards easier to scan." href="#" linkLabel="Read article" />

            <Card className="p-5 max-w-md">
              <Field label="Name" htmlFor="name" hint="Used in your profile.">
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </Field>
              <div className="mt-4">
                <Field label="Message" htmlFor="msg"><Textarea id="msg" placeholder="Write a short message..." /></Field>
              </div>
              <div className="mt-4">
                <Field label="Plan" htmlFor="plan">
                  <Select id="plan" defaultValue="starter">
                    <option value="starter">Starter</option>
                    <option value="pro">Pro</option>
                  </Select>
                </Field>
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm font-medium mb-3">Controls</p>
              <div className="flex flex-wrap gap-4 items-center">
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={checked} onChange={(e) => { setChecked(e.target.checked); setLastAction('checkbox') }} /> Check</label>
                <label className="flex items-center gap-2 text-sm"><Radio name="r" checked={radio === 'a'} onChange={() => { setRadio('a'); setLastAction('radio-a') }} /> A</label>
                <label className="flex items-center gap-2 text-sm"><Radio name="r" checked={radio === 'b'} onChange={() => { setRadio('b'); setLastAction('radio-b') }} /> B</label>
                <label className="flex items-center gap-2 text-sm"><Switch checked={sw} onChange={(e) => { setSw(e.target.checked); setLastAction('switch') }} /> Switch</label>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5">
                <p className="text-sm font-medium mb-3">Dropdown</p>
                <DropdownMenu trigger="Open menu">
                  {({ close }) => (
                    <>
                      <DropdownItem icon={User} label="Profile" onClick={() => { setLastAction('dropdown-profile'); close() }} />
                      <DropdownItem icon={Settings} label="Settings" onClick={() => { setLastAction('dropdown-settings'); close() }} />
                      <DropdownSeparator />
                      <DropdownItem icon={LogOut} label="Sign out" danger onClick={() => { setLastAction('dropdown-signout'); close() }} />
                    </>
                  )}
                </DropdownMenu>
              </Card>
              <Card className="p-5">
                <p className="text-sm font-medium mb-3">Tabs</p>
                <Tabs
                  tabs={[
                    { id: 'one', label: 'Overview', content: <p className="text-sm text-[#4b5257]">Overview content</p> },
                    { id: 'two', label: 'Details', content: <p className="text-sm text-[#4b5257]">Details content</p> },
                  ]}
                />
              </Card>
            </div>

            <Card className="p-5">
              <p className="text-sm font-medium mb-3">Accordion</p>
              <Accordion
                items={[
                  { id: 'a', question: 'Does tarball install work?', answer: 'Yes. This app imports from @anonui-library/ui installed from a generated .tgz.' },
                  { id: 'b', question: 'Are dependencies real?', answer: 'React, motion, and lucide-react resolve from package dependencies/peers.' },
                ]}
                defaultOpenId="a"
              />
            </Card>

            <ArchitecturalGrid columns={columns} />
          </div>
        </div>
      </div>
    </div>
  )
}
