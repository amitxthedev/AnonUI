export default function StatCard({ label, value, note, delta, deltaIcon: DeltaIcon, action, className = '' }) {
  return (
    <div className={`rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] p-4 dark:border-[#2a2f33] dark:bg-[#101214] ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-[#5f676d] dark:text-[#a7afb5]">{label}</p>
        {delta ? (
          <span className="inline-flex items-center gap-1 rounded-md bg-[#edf5f0] px-2 py-1 text-[11px] font-medium text-[#3f6a52] dark:bg-[#16211b] dark:text-[#a9d0bc]">
            {DeltaIcon ? <DeltaIcon size={12} /> : null}
            {delta}
          </span>
        ) : null}
        {action ? (
          <button type="button" onClick={action.onClick} className="text-[#7a8288] hover:text-[#16181a] dark:text-[#8f989f] dark:hover:text-[#f3f4f2]" aria-label={action.label || 'Action'}>
            {action.icon ? <action.icon size={16} /> : null}
          </button>
        ) : null}
      </div>
      <p className="mt-4 text-[32px] font-semibold tracking-[-0.02em] text-[#16181a] dark:text-[#f3f4f2]">{value}</p>
      {note ? <p className="mt-2 text-[12px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">{note}</p> : null}
    </div>
  )
}
