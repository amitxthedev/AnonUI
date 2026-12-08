export default function FrameCard({
  eyebrow = '',
  heading = 'A quieter card',
  description = 'A simple frame for text and small details. It leaves room to breathe and keeps the structure visible.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-[30px] border border-[#141618] bg-white dark:border-[#d9dcda] dark:bg-[#14171a] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.98)_0%,rgba(244,244,242,0.95)_28%,rgba(214,218,220,0.55)_58%,rgba(120,126,132,0.18)_100%)] dark:bg-[radial-gradient(circle_at_18%_20%,rgba(70,76,82,0.45)_0%,rgba(34,38,42,0.72)_35%,rgba(20,23,26,0.96)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-10 h-56 w-56 rounded-full bg-white/80 blur-3xl dark:bg-white/6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-16 h-40 w-40 rounded-full bg-[#8a9096]/20 blur-3xl dark:bg-black/30"
      />
      <div className="relative pl-28 pt-32 sm:pl-48 sm:pt-48">
        <div className="border-l border-t border-[#141618] px-7 py-8 sm:px-10 sm:py-10 dark:border-[#d9dcda]">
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
    </article>
  )
}
