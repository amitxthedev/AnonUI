export function Field({ label, htmlFor, hint, error, children }) {
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined
  const errorId = htmlFor ? `${htmlFor}-error` : undefined
  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={htmlFor} className="block text-[14px] font-medium text-[#1f2428] dark:text-[#eef0ee]">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={errorId} className="text-[13px] leading-5 text-[#c84545] dark:text-[#f08a8a]" role="alert">{error}</p>
      ) : hint ? (
        <p id={hintId} className="text-[13px] leading-5 text-[#6b7278] dark:text-[#9aa3aa]">{hint}</p>
      ) : null}
    </div>
  )
}

const baseInput =
  'w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] leading-6 text-[#16181a] placeholder:text-[#9aa2a8] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow,background-color] duration-150 outline-none focus:border-[#7f8a90] focus:ring-3 focus:ring-[#dfe7ea] dark:bg-[#101214] dark:text-[#f3f4f2] dark:placeholder:text-[#6f787e] dark:focus:border-[#7a868d] dark:focus:ring-[#263136]'

const normalBorder = 'border-[#cfd4d2] hover:border-[#9ea5a8] dark:border-[#3a4045] dark:hover:border-[#5a6268]'
const errorBorder = 'border-[#d58a8a] focus:border-[#c84545] focus:ring-[#f6e3e3] dark:border-[#8a4b4b] dark:focus:border-[#e06b6b] dark:focus:ring-[#3a2020]'
const disabledCls = 'disabled:cursor-not-allowed disabled:bg-[#f3f3f2] disabled:text-[#8a9197] disabled:hover:border-[#cfd4d2] dark:disabled:bg-[#191c1f] dark:disabled:text-[#7b848a] dark:disabled:hover:border-[#3a4045]'

function describedBy(id, error, hint) {
  if (!id) return undefined
  if (error) return `${id}-error`
  if (hint) return `${id}-hint`
  return undefined
}

export function Input({ className = '', error = false, hint, id, ...props }) {
  return (
    <input
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, hint)}
      className={`${baseInput} ${error ? errorBorder : normalBorder} ${disabledCls} ${className}`}
      {...props}
    />
  )
}

export function Textarea({ className = '', error = false, hint, id, ...props }) {
  return (
    <textarea
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, hint)}
      className={`${baseInput} ${error ? errorBorder : normalBorder} ${disabledCls} min-h-[120px] resize-y ${className}`}
      {...props}
    />
  )
}

export function Select({ className = '', error = false, hint, id, children, ...props }) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${baseInput} ${error ? errorBorder : normalBorder} ${disabledCls} appearance-none pr-10 ${className}`}
        {...props}
      >
        {children}
      </select>
      <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6b7278] dark:text-[#9aa3aa]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  )
}
