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
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(248,252,255,1)_0%,rgba(232,243,252,1)_20%,rgba(214,233,249,0.98)_55%,rgba(235,245,253,1)_82%,rgba(250,253,255,1)_100%)] dark:bg-[linear-gradient(135deg,rgba(24,36,50,1)_0%,rgba(34,52,72,0.98)_45%,rgba(20,30,42,1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-8 h-52 w-52 rounded-full bg-white/80 blur-3xl dark:bg-white/6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-10 h-44 w-44 rounded-full bg-[#4f7fae]/16 blur-3xl dark:bg-[#6fa7d8]/10"
      />
      <div className="relative pl-28 pt-32 sm:pl-48 sm:pt-48">
        <div className="border-l border-t border-[#141618] bg-white px-7 py-8 sm:px-10 sm:py-10 dark:border-[#d9dcda] dark:bg-[#14171a]">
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
