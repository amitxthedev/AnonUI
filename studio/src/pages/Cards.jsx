import { Calendar, Clock, Folder, MoreHorizontal, TrendingUp } from 'lucide-react'
import FrameCard from '../components/FrameCard.jsx'
import NoteCard from '../library/cards/NoteCard.jsx'
import FeatureCard from '../library/cards/FeatureCard.jsx'
import ActionCard from '../library/cards/ActionCard.jsx'
import StatCard from '../library/cards/StatCard.jsx'
import MediaCard from '../library/cards/MediaCard.jsx'

function SectionLabel({ children }) {
  return <p className="mb-3 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

export default function CardsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Cards</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          A few card layouts for common jobs — notes, features, links, and numbers.
        </p>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-3">
          <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">Frame card (exploration)</p>
          <span className="rounded-md border border-[#ddd5bf] bg-[#f8f4e8] px-2 py-1 font-mono text-[10px] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]">Specimen</span>
        </div>
        <div className="max-w-[760px]">
          <FrameCard
            heading="A quieter card"
            description="A simple frame for text and small details. It leaves room to breathe and keeps the structure visible."
            actionLabel="Read more"
          />
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <div>
          <SectionLabel>Content card</SectionLabel>
          <NoteCard
            title="Project notes"
            eyebrow="Updated this week"
            tag="Draft"
            description="Keep component decisions small and documented. When a pattern works, record the rule before moving to the next piece."
            meta={[
              { icon: Calendar, label: 'Apr 10' },
              { icon: Clock, label: '5 min read' },
            ]}
            primaryAction={{ label: 'Open note' }}
            secondaryAction={{ label: 'Edit' }}
          />
        </div>

        <div>
          <SectionLabel>Feature card</SectionLabel>
          <FeatureCard
            icon={Folder}
            title="Organized components"
            description="Build each piece in isolation, review it in context, and keep the rules close to the work."
            items={['One component at a time', 'Light and dark preview', 'Notes you can reuse']}
          />
        </div>

        <div>
          <SectionLabel>Clickable card</SectionLabel>
          <ActionCard
            icon={Folder}
            title="Components"
            meta="24 items"
            description="Browse the building blocks used across the system. Buttons, fields, cards, and more."
            tags={['UI', 'Core']}
            href="#"
          />
        </div>

        <div>
          <SectionLabel>Stat card</SectionLabel>
          <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="Active users" value="2,840" delta="12%" deltaIcon={TrendingUp} note="Compared to last 30 days" />
              <StatCard label="Open issues" value="17" note="3 need review today" action={{ icon: MoreHorizontal, label: 'More options' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[480px]">
        <SectionLabel>Card with image</SectionLabel>
        <MediaCard
          imageLabel="cover / 1200A-630"
          tag="Guide"
          meta="8 min read"
          title="Designing cards that feel calm"
          description="A few small choices make cards easier to scan: spacing, contrast, and a clear place for action."
          href="#"
          linkLabel="Read article"
        />
      </div>
    </div>
  )
}
