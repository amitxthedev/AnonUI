import { useState } from 'react'
import { Folder, Calendar, Clock, TrendingUp, MoreHorizontal, Box, BookOpen, Layers, FileText, Settings, CreditCard } from 'lucide-react'
import { Button, IconButton } from './components/Button.jsx'
import Card from './components/Card.jsx'
import NoteCard from './components/NoteCard.jsx'
import FeatureCard from './components/FeatureCard.jsx'
import ActionCard from './components/ActionCard.jsx'
import StatCard from './components/StatCard.jsx'
import MediaCard from './components/MediaCard.jsx'
import { Field, Input, Textarea } from './components/Input.jsx'
import TopNav from './components/TopNav.jsx'
import SideNav from './components/SideNav.jsx'
import ArchitecturalGrid from './components/ArchitecturalGrid.jsx'

export default function App() {
  const [name, setName] = useState('')
  const [active, setActive] = useState('buttons')
  const groups = [
    { id: 'start', label: 'Getting started', items: [{ id: 'intro', label: 'Introduction', icon: FileText }, { id: 'setup', label: 'Setup', icon: Settings }] },
    { id: 'components', label: 'Components', defaultOpen: true, items: [{ id: 'buttons', label: 'Buttons', icon: Box }, { id: 'inputs', label: 'Inputs', icon: Layers }, { id: 'cards', label: 'Cards', icon: CreditCard }] },
  ]
  const columns = [
    { id: 'left', paddingClass: 'p-5 gap-6', items: [{ id: 'l1', height: 180, frameWidth: '56%', frameHeight: '42%', content: true, label: '01 / NOTE', title: 'Quiet structure', text: 'A simple block with enough room for copy.' }]},
    { id: 'mid', paddingClass: 'p-5 gap-6', items: [{ id: 'm1', height: 220, frameWidth: '70%', frameHeight: '58%', content: true, label: '02 / LAYOUT', title: 'Connected lines', text: 'The grid lines pass through the whole composition.' }]},
    { id: 'right', paddingClass: 'p-5 gap-6', items: [{ id: 'r1', height: 180, frameWidth: '56%', frameHeight: '42%', content: true, label: '03 / SPACE', title: 'Nested frames', text: 'Inner frames sit inside the larger layout.' }]},
  ]

  return (
    <div className="min-h-screen bg-[#f4f4f2] p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <h1 className="text-2xl font-semibold">AnonUI Integration Test</h1>

        <TopNav
          brand={{ name: 'AnonUI', href: '#' }}
          links={[{ label: 'Components', href: '#', icon: Box, active: true }, { label: 'Docs', href: '#', icon: BookOpen }]}
          primaryAction={{ label: 'Get started', href: '#' }}
        />

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <SideNav groups={groups} active={active} onSelect={setActive} title="AnonUI" subtitle="Components" />
          <div className="space-y-6">
            <Card className="p-5">
              <p className="text-sm font-medium mb-3">Buttons</p>
              <div className="flex flex-wrap gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <IconButton aria-label="More"><MoreHorizontal size={18} /></IconButton>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <NoteCard title="Project notes" eyebrow="Updated this week" tag="Draft" description="Keep component decisions small and documented." meta={[{icon:Calendar,label:'Apr 10'},{icon:Clock,label:'5 min read'}]} primaryAction={{label:'Open note'}} secondaryAction={{label:'Edit'}} />
              <FeatureCard icon={Folder} title="Organized components" description="Build each piece in isolation." items={['One component at a time','Light and dark preview','Notes you can reuse']} />
            </div>

            <ActionCard icon={Folder} title="Components" meta="24 items" description="Browse the building blocks used across the system." tags={['UI','Core']} href="#" />

            <div className="grid gap-4 md:grid-cols-2">
              <StatCard label="Active users" value="2,840" delta="12%" deltaIcon={TrendingUp} note="Compared to last 30 days" />
              <StatCard label="Open issues" value="17" note="3 need review today" action={{icon:MoreHorizontal,label:'More options'}} />
            </div>

            <MediaCard imageLabel="cover / 1200A-630" tag="Guide" meta="8 min read" title="Designing cards that feel calm" description="A few small choices make cards easier to scan." href="#" linkLabel="Read article" />

            <Card className="p-5 max-w-md">
              <Field label="Name" htmlFor="name" hint="Used in your profile.">
                <Input id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" />
              </Field>
              <div className="mt-4">
                <Field label="Message" htmlFor="msg"><Textarea id="msg" placeholder="Write a short message..." /></Field>
              </div>
            </Card>

            <ArchitecturalGrid columns={columns} />
          </div>
        </div>
      </div>
    </div>
  )
}
