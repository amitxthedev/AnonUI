export default function FrameCard({
  eyebrow = '',
  heading = 'A quieter card',
  description = 'A simple frame for text and small details. It leaves room to breathe and keeps the structure visible.',
  actionLabel,
  onAction,
  className = '',
  minHeightClass = 'min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]',
  offsetClass = 'pl-16 pt-20 sm:pl-28 sm:pt-28 lg:pl-48 lg:pt-48',
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[30px] bg-white shadow-[0_18px_50px_rgba(16,24,40,0.12)] dark:bg-[#14171a] dark:shadow-[0_18px_50px_rgba(0,0,0,0.32)] ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 scale-110 blur-2xl">
        <div className="h-1/4 bg-[#0b1f33]" />
        <div className="h-1/4 bg-[#123f66]" />
        <div className="h-1/4 bg-[#37c6ff]" />
        <div className="h-1/4 bg-[#eefaff]" />
      </div>

      <div className={`relative ${minHeightClass}`}>
        <div className={`absolute inset-0 ${offsetClass}`}>
          <div className="h-full w-full origin-bottom-right border-l border-t border-[#141618] bg-white px-6 py-7 shadow-[0_10px_30px_rgba(16,24,40,0.10)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu hover:scale-[1.04] sm:px-10 sm:py-10 dark:border-[#d9dcda] dark:bg-[#14171a] dark:shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
            {eyebrow ? (
              <p className="font-mono text-[11px] tracking-[0.08em] text-[#5f676d] dark:text-[#a7afb5]">
                {eyebrow}
              </p>
            ) : null}

            <div className="mt-10 max-w-[340px] sm:mt-14">
              <h3 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#141618] sm:text-[34px] dark:text-[#f3f4f2]">
                {heading}
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                {description}
              </p>
            </div>

            {actionLabel ? (
              <div className="mt-10">
                <button
                  type="button"
                  onClick={onAction}
                  className="font-mono text-[12px] tracking-[0.04em] text-[#141618] underline decoration-[#9aa2a8] underline-offset-4 transition-colors hover:decoration-[#141618] dark:text-[#f3f4f2] dark:decoration-[#6f787e] dark:hover:decoration-[#f3f4f2]"
                >
                  {actionLabel}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
