import { ArrowRight } from 'lucide-react'

const tagClass = 'inline-flex items-center rounded-md border border-[#d8dbd9] bg-[#f6f6f4] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#a7afb5]'

export default function MediaCard({
  image,
  imageAlt = '',
  imageLabel,
  tag,
  meta,
  title,
  description,
  href = '#',
  linkLabel = 'Read article',
  className = '',
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      <div className="relative h-[220px] border-b border-[#e4e6e4] bg-[#eef0ee] dark:border-[#2a2f33] dark:bg-[#1a1e21]">
        {image ? (
          <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
        ) : (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0))] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]" />
            <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(#cfd4d2_1px,transparent_1px),linear-gradient(90deg,#cfd4d2_1px,transparent_1px)] [background-size:24px_24px] dark:opacity-[0.2] dark:[background-image:linear-gradient(#4a5258_1px,transparent_1px),linear-gradient(90deg,#4a5258_1px,transparent_1px)]" />
            <div className="absolute left-1/2 top-1/2 h-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#c9cecc] bg-[#f8f8f7] shadow-[0_8px_20px_rgba(0,0,0,0.06)] dark:border-[#4a5258] dark:bg-[#23282c] dark:shadow-none">
              <div className="h-5 border-b border-[#d7dad8] px-2 py-1.5 dark:border-[#3a4045]"><div className="h-1.5 w-8 rounded-full bg-[#d1d5d3] dark:bg-[#4a5258]" /></div>
              <div className="space-y-1.5 p-2">
                <div className="h-1.5 w-full rounded-full bg-[#dde0de] dark:bg-[#3a4045]" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#dde0de] dark:bg-[#3a4045]" />
                <div className="h-1.5 w-1/2 rounded-full bg-[#e7e9e8] dark:bg-[#343a3f]" />
              </div>
            </div>
          </>
        )}
        {imageLabel ? (
          <div className="absolute bottom-4 left-4 rounded-lg border border-[#d5d9d7] bg-white/90 px-3 py-2 backdrop-blur-sm dark:border-[#3a4045] dark:bg-[#14171a]/90">
            <p className="font-mono text-[11px] text-[#5f676d] dark:text-[#a7afb5]">{imageLabel}</p>
          </div>
        ) : null}
      </div>
      <div className="p-6">
        {(tag || meta) ? (
          <div className="flex items-center gap-2">
            {tag ? <span className={tagClass}>{tag}</span> : null}
            {meta ? <span className="text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">{meta}</span> : null}
          </div>
        ) : null}
        <h4 className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">{title}</h4>
        {description ? <p className="mt-2 text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">{description}</p> : null}
        {linkLabel ? (
          <a href={href} className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[#16181a] underline decoration-[#b8bfbd] underline-offset-4 hover:decoration-[#16181a] dark:text-[#f3f4f2] dark:decoration-[#5f676d] dark:hover:decoration-[#f3f4f2]">
            {linkLabel} <ArrowRight size={15} />
          </a>
        ) : null}
      </div>
    </div>
  )
}
