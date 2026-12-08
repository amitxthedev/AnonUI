export default function TypographySection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">typography / direction-1</p>
        <h3 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141618] dark:text-[#f3f4f2]">
          Build an interface language
        </h3>
        <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">
          IBM Plex Sans is the primary typeface for UI and content. IBM Plex Mono is used for metadata, code, and technical values.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Headings</p>
          <div className="space-y-5">
            <div>
              <p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">Display / 56</p>
              <p className="text-[56px] font-semibold leading-[0.98] tracking-[-0.035em] text-[#141618] dark:text-[#f3f4f2]">Design systems, made deliberate.</p>
            </div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H1 / 40</p><h1 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em]">Build an interface language</h1></div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H2 / 30</p><h2 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.02em]">Components with clear intent</h2></div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H3 / 22</p><h3 className="text-[22px] font-medium leading-[1.25] tracking-[-0.01em]">Typography sets the tone</h3></div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H4 / 18</p><h4 className="text-[18px] font-semibold leading-[1.35] tracking-[-0.005em]">Readable at every scale</h4></div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H5 / 15</p><h5 className="text-[15px] font-semibold leading-[1.45]">Supporting structure for dense UI</h5></div>
            <div><p className="mb-2 font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">H6 / 13</p><h6 className="text-[13px] font-semibold uppercase leading-[1.45] tracking-[0.04em] text-[#50575d] dark:text-[#c6ccd1]">System label / section marker</h6></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Body & text</p>
            <p className="text-[16px] leading-[1.75] text-[#2a2f33] dark:text-[#d7dcdf]">
              AnonUI studies how strong products communicate through type, spacing, and structure. The goal is not to mimic a familiar interface, but to build a clear system that helps teams make better decisions with less visual noise.
            </p>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">
              Supporting text provides context without competing with primary content. It should stay legible and calm.
            </p>
            <div className="mt-6 space-y-3">
              <p className="text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">Label / UI text</p>
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#5f676d] dark:text-[#b8c0c6]">Section label / interface status</p>
              <p className="font-mono text-[13px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">mono: token.id = "type.body.md" · weight = 400</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">List / link / inline code</p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#2a2f33] dark:text-[#d7dcdf]">
              <li>Clear hierarchy</li>
              <li>Consistent spacing</li>
              <li>Readable at every size</li>
            </ul>
            <p className="mt-5 text-[15px] leading-7 text-[#2a2f33] dark:text-[#d7dcdf]">
              Read the <a href="#" className="font-medium text-[#141618] underline decoration-[#9aa3aa] underline-offset-4 dark:text-[#f3f4f2]">design principles</a> and use <code className="rounded-md bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[13px] dark:bg-[#1d2124]">IBM Plex Mono</code> for technical values.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
