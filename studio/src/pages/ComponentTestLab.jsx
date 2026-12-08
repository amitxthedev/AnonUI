export default function ComponentTestLab() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">components / experimental test</p>
        <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Test Lab</h3>
        <p className="mt-3 max-w-[720px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          This is a registry test entry used to verify the single-source-of-truth architecture. It is marked as experimental and is not shown in public listings by default.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-[#d9dcda] bg-white p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Registry check</p>
        <div className="mt-4 space-y-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          <p>Route: <span className="font-mono text-[12px]">/design-system/test-lab</span></p>
          <p>Status: <span className="font-mono text-[12px]">experimental</span></p>
          <p>Visibility: <span className="font-mono text-[12px]">public</span> (discoverable in dev, excluded from public listings by default)</p>
        </div>
      </div>
    </div>
  )
}
