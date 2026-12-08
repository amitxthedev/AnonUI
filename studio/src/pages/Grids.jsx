import { BarChart3, Calendar, Folder, MessageSquare, Settings, Users } from 'lucide-react'
import ArchitecturalGrid, { NestedFrame } from '../components/ArchitecturalGrid.jsx'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function Note({ title, text, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white p-5 dark:bg-[#14171a] ${className}`}>
      <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
      <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{text}</p>
    </div>
  )
}

export default function GridsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-white p-8 dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Grids</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Layouts that feel balanced without looking too perfect.
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 dark:bg-[#14171a]">
        <div className="mb-4 flex items-center gap-3">
          <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">Architectural grid (exploration)</p>
          <span className="rounded-md border border-[#ddd5bf] bg-[#f8f4e8] px-2 py-1 font-mono text-[10px] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]">Specimen</span>
        </div>

        <div className="relative overflow-hidden bg-white dark:bg-[#10243a]">
          {/* continuous structural lines */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute bottom-0 left-[31%] top-0 border-l border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
            <div className="absolute bottom-0 left-[69%] top-0 border-l border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[31%_38%_31%]">
            {/* Left column */}
            <div className="flex flex-col px-6 pb-8 pt-8 xl:px-8">
              <div className="group relative h-[220px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="64%" height="58%" icon={Folder} title="Files" text="Keep project assets in one place." />
              </div>
              <div className="-mx-6 flex h-10 items-center xl:-mx-8 xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative h-[220px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="64%" height="58%" icon={Calendar} title="Schedule" text="Plan the next small step." />
              </div>
              <div className="-mx-6 flex h-10 items-center xl:-mx-8 xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative h-[220px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="64%" height="58%" icon={MessageSquare} title="Notes" text="Short updates that stay clear." />
              </div>
            </div>

            {/* Center column */}
            <div className="flex flex-col px-6 pb-8 pt-20 md:border-l-0 xl:px-8 xl:pt-24">
              <div className="group relative h-[190px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="58%" height="60%" icon={BarChart3} title="Overview" text="A quick look at what matters." />
              </div>
              <div className="-mx-6 flex h-10 items-center xl:-mx-8 xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative h-[300px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="58%" height="56%" icon={Users} title="Team" text="People, roles, and shared work." />
              </div>
              <div className="-mx-6 flex h-10 items-center xl:-mx-8 xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative h-[170px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="58%" height="64%" icon={Settings} title="Settings" text="Small controls, kept simple." />
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col px-6 pb-8 pt-14 md:col-span-2 md:grid md:grid-cols-2 md:gap-6 md:pt-8 xl:col-span-1 xl:flex xl:flex-col xl:gap-0 xl:px-8 xl:pt-14">
              <div className="group relative h-[280px] overflow-hidden rounded-xl bg-white dark:bg-[#14171a]">
                <NestedFrame width="62%" height="56%" icon={Folder} title="Library" text="Components in one view." />
              </div>
              <div className="-mx-6 flex h-10 items-center md:hidden xl:-mx-8 xl:flex xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative mt-6 h-[170px] overflow-hidden rounded-xl bg-white md:mt-0 dark:bg-[#14171a]">
                <NestedFrame width="62%" height="62%" icon={Calendar} title="Planning" text="What comes next." />
              </div>
              <div className="-mx-6 hidden h-10 items-center xl:-mx-8 xl:flex xl:h-12">
                <div className="w-full border-t border-dashed border-[#141618]/30 dark:border-[#d9dcda]/30" />
              </div>
              <div className="group relative mt-6 h-[240px] overflow-hidden rounded-xl bg-white md:col-span-2 md:mt-0 xl:col-span-1 dark:bg-[#14171a]">
                <NestedFrame width="62%" height="56%" icon={BarChart3} title="Progress" text="Steady, visible progress." />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 dark:bg-[#14171a]">
        <SectionLabel>Focus in the middle</SectionLabel>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1.2fr_1fr]">
          <Note
            title="Small note"
            text="A short supporting block."
            className="xl:col-start-1 xl:row-start-1"
          />

          <div className="rounded-2xl bg-[#fbfbfa] p-6 md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-span-2 dark:bg-[#101214]">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Main piece</p>
            <h4 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">
              One clear center
            </h4>
            <p className="mt-3 max-w-[320px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
              The middle card gets more space, while the smaller cards sit around it. It feels arranged, not machine-perfect.
            </p>
            <div className="mt-8 flex items-end gap-3">
              <div className="h-16 w-14 rounded-xl border border-[#d8dbd9] bg-white dark:border-[#3a4045] dark:bg-[#1a1e21]" />
              <div className="h-24 w-16 rounded-xl border border-[#d8dbd9] bg-white dark:border-[#3a4045] dark:bg-[#1a1e21]" />
              <div className="h-12 w-14 rounded-xl border border-[#d8dbd9] bg-white dark:border-[#3a4045] dark:bg-[#1a1e21]" />
            </div>
          </div>

          <Note
            title="Quick detail"
            text="Something useful, but secondary."
            className="xl:col-start-3 xl:row-start-1"
          />
          <Note
            title="Another note"
            text="A small block that supports the main one."
            className="xl:col-start-1 xl:row-start-2"
          />
          <Note
            title="Last bit"
            text="Enough space to breathe, not too loud."
            className="xl:col-start-3 xl:row-start-2"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 dark:bg-[#14171a]">
        <SectionLabel>Uneven but balanced</SectionLabel>
        <div className="grid gap-4 md:grid-cols-6">
          <div className="rounded-2xl bg-[#fbfbfa] p-6 md:col-span-4 dark:bg-[#101214]">
            <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">Wide block</p>
            <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
              Good for a feature, image, or main message.
            </p>
          </div>
          <Note title="Small" text="A side note." className="md:col-span-2" />
          <Note title="Narrow" text="Short and simple." className="md:col-span-2" />
          <div className="rounded-2xl bg-white p-6 md:col-span-4 dark:bg-[#14171a]">
            <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">Another wide block</p>
            <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
              The mix of wide and narrow blocks makes the layout feel more natural.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 dark:bg-[#14171a]">
        <SectionLabel>Simple card grid</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {['Notes', 'Tasks', 'Files', 'Messages', 'Members', 'Settings'].map((item, index) => (
            <div
              key={item}
              className={`rounded-2xl p-5 ${
                index === 1 ? 'bg-[#fbfbfa] dark:bg-[#101214]' : 'bg-white dark:bg-[#14171a]'
              }`}
            >
              <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item}</p>
              <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
                {index === 1 ? 'A little different, so the grid doesn’t feel too stiff.' : 'A normal card in the grid.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
