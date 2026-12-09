export default function FeatureCard({ icon: Icon, title, description, items = [], className = '' }) {
  return (
    <div className={`rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      {Icon ? (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d8dbd9] bg-[#f7f7f5] text-[#1f2428] dark:border-[#3a4045] dark:bg-[#1b1f22] dark:text-[#f3f4f2]">
          <Icon size={20} strokeWidth={1.6} />
        </div>
      ) : null}
      <h4 className="mt-5 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">{title}</h4>
      {description ? <p className="mt-2 max-w-[360px] text-[14px] leading-7 text-[#5f676d] dark:text-[#aeb6bc]">{description}</p> : null}
      {items.length > 0 ? (
        <ul className="mt-5 space-y-2.5 text-[14px] text-[#3f464b] dark:text-[#d7dcdf]">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span className="h-1 w-1 rounded-full bg-[#7b848a] dark:bg-[#8f989f]" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
