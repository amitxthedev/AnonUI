function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

function Block({ className = '', children }) {
  return (
    <div className={`rounded-xl border border-[#d9dcda] bg-[#fbfbfa] px-4 py-4 text-[13px] text-[#4f575d] dark:border-[#2a2f33] dark:bg-[#101214] dark:text-[#b8c0c6] ${className}`}>
      {children}
    </div>
  )
}

export default function GridsSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Grids</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Simple layout patterns for placing content in columns.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Two columns</SectionLabel>
        <div className="grid gap-4 md:grid-cols-2">
          <Block>Left</Block>
          <Block>Right</Block>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Three columns</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Block>One</Block>
          <Block>Two</Block>
          <Block>Three</Block>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Four columns</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Block>1</Block>
          <Block>2</Block>
          <Block>3</Block>
          <Block>4</Block>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Sidebar + content</SectionLabel>
        <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <Block className="min-h-[180px]">Sidebar</Block>
          <Block className="min-h-[180px]">Main content</Block>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Content + aside</SectionLabel>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Block className="min-h-[180px]">Content</Block>
          <Block className="min-h-[180px]">Aside</Block>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <SectionLabel>Card grid</SectionLabel>
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
          {['Card one', 'Card two', 'Card three', 'Card four', 'Card five', 'Card six'].map((item) => (
            <div key={item} className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">{item}</p>
              <p className="mt-2 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">A short description that fits naturally in the space.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
