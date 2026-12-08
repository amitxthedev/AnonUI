import TopNav from '../components/TopNav.jsx'
import SideNav from '../components/SideNav.jsx'

function SectionLabel({ children }) {
  return <p className="mb-4 text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{children}</p>
}

export default function NavigationSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <h3 className="text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Navigation</h3>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          A top bar and a side menu for moving around a site or app.
        </p>
      </div>

      <div>
        <SectionLabel>Top navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-3 sm:p-5 dark:border-[#2a2f33] dark:bg-[#101214]">
          <TopNav />
          <p className="mt-4 text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">
            Resize the preview to check desktop, tablet, and mobile layouts.
          </p>
        </div>
      </div>

      <div>
        <SectionLabel>Side navbar</SectionLabel>
        <div className="rounded-2xl border border-[#d9dcda] bg-[#f7f7f5] p-4 sm:p-6 dark:border-[#2a2f33] dark:bg-[#101214]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <SideNav />
            <div className="min-w-0 flex-1 rounded-xl border border-dashed border-[#cfd4d2] bg-white px-5 py-6 dark:border-[#3a4045] dark:bg-[#14171a]">
              <p className="text-[14px] font-medium text-[#16181a] dark:text-[#f3f4f2]">Collapsible sidebar</p>
              <p className="mt-2 max-w-[420px] text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                Groups open and close smoothly. Folder icons switch between closed and open, and the active page is highlighted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
