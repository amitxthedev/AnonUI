export default function NoteCard({
  title,
  eyebrow,
  tag,
  description,
  meta = [],
  primaryAction,
  secondaryAction,
  className = '',
}) {
  return (
    <div className={`rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">{title}</h4>
          {eyebrow ? <p className="mt-1 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">{eyebrow}</p> : null}
        </div>
        {tag ? (
          <span className="inline-flex items-center rounded-md border border-[#d8dbd9] bg-[#f6f6f4] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5]">{tag}</span>
        ) : null}
      </div>
      {description ? <p className="mt-4 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">{description}</p> : null}
      {meta.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] text-[#6b7278] dark:text-[#9aa3aa]">
          {meta.map((item, index) => (
            <span key={index} className="inline-flex items-center gap-1.5">
              {item.icon ? <item.icon size={14} /> : null}
              {item.label}
            </span>
          ))}
        </div>
      ) : null}
      {(primaryAction || secondaryAction) ? (
        <div className="mt-6 flex items-center gap-3 border-t border-[#e6e7e5] pt-4 dark:border-[#2a2f33]">
          {primaryAction ? (
            <button type="button" onClick={primaryAction.onClick} className="inline-flex items-center rounded-lg bg-[#16181a] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2c3135] dark:bg-[#f3f4f2] dark:text-[#111315] dark:hover:bg-[#dfe3e1]">
              {primaryAction.label}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={secondaryAction.onClick} className="inline-flex items-center rounded-lg px-3.5 py-2 text-[13px] font-medium text-[#3f464b] transition-colors hover:bg-[#f3f3f1] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
              {secondaryAction.label}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
