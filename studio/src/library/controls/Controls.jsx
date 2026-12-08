export function Checkbox({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-5 w-5 appearance-none rounded-[6px] border border-[#bfc5c3] bg-white transition-[border-color,background-color,box-shadow] duration-150 checked:border-[#16181a] checked:bg-[#16181a] hover:border-[#8f989d] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#101214] dark:checked:border-[#f3f4f2] dark:checked:bg-[#f3f4f2] dark:hover:border-[#7a848a] dark:focus-visible:ring-[#263136]"
        />
        <svg
          className="pointer-events-none absolute left-0 top-0 h-5 w-5 p-[3px] text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100 dark:text-[#111315]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4.5 4.5L19 7" />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
    </label>
  )
}

export function Radio({ name, label, description, value, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-5 w-5 appearance-none rounded-full border border-[#bfc5c3] bg-white transition-[border-color,background-color,box-shadow] duration-150 checked:border-[#16181a] hover:border-[#8f989d] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#101214] dark:checked:border-[#f3f4f2] dark:hover:border-[#7a848a] dark:focus-visible:ring-[#263136]"
        />
        <span className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16181a] opacity-0 transition-opacity duration-150 peer-checked:opacity-100 dark:bg-[#f3f4f2]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
    </label>
  )
}

export function Switch({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className={`flex items-start justify-between gap-4 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">{label}</span>
        {description ? <span className="mt-1 block text-[13px] leading-6 text-[#6b7278] dark:text-[#9aa3aa]">{description}</span> : null}
      </span>
      <span className="relative mt-0.5 inline-flex h-6 w-11 shrink-0">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-6 w-11 appearance-none rounded-full border border-[#c7cdcb] bg-[#dfe3e1] transition-[background-color,border-color,box-shadow] duration-200 checked:border-[#16181a] checked:bg-[#16181a] hover:border-[#9ea5a8] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#dfe7ea] dark:border-[#4a5258] dark:bg-[#2a2f33] dark:checked:border-[#f3f4f2] dark:checked:bg-[#f3f4f2] dark:focus-visible:ring-[#263136]"
        />
        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-200 peer-checked:translate-x-5 dark:bg-[#f3f4f2] dark:peer-checked:bg-[#111315]" />
      </span>
    </label>
  )
}
