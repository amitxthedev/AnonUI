function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function Note({ title, text, className = '' }) {
  return (
    <div className={`rounded-2xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{title}</p>
      <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{text}</p>
    </div>
  )
}

export default function GridsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Grids</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Layouts that feel balanced without looking too perfect.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Focus in the middle</SectionLabel>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1.2fr_1fr]">
          <Note
            title="Small note"
            text="A short supporting block."
            className="xl:col-start-1 xl:row-start-1"
          />

          <div className="rounded-2xl border border-[#d9dcda] bg-[#fbfbfa] p-6 md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-span-2 dark:border-[#2a2f33] dark:bg-[#101214]">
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

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Uneven but balanced</SectionLabel>
        <div className="grid gap-4 md:grid-cols-6">
          <div className="rounded-2xl border border-[#d9dcda] bg-[#fbfbfa] p-6 md:col-span-4 dark:border-[#2a2f33] dark:bg-[#101214]">
            <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">Wide block</p>
            <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
              Good for a feature, image, or main message.
            </p>
          </div>
          <Note title="Small" text="A side note." className="md:col-span-2" />
          <Note title="Narrow" text="Short and simple." className="md:col-span-2" />
          <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 md:col-span-4 dark:border-[#2a2f33] dark:bg-[#14171a]">
            <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">Another wide block</p>
            <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
              The mix of wide and narrow blocks makes the layout feel more natural.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Simple card grid</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {['Notes', 'Tasks', 'Files', 'Messages', 'Members', 'Settings'].map((item, index) => (
            <div
              key={item}
              className={`rounded-2xl border border-[#d9dcda] p-5 dark:border-[#2a2f33] ${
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
