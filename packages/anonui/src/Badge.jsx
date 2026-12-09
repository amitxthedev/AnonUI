const base = 'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium leading-none tracking-[0.01em]'

const variants = {
  default: 'border-[#d7dad8] bg-[#f3f4f2] text-[#3f464b] dark:border-[#3a4045] dark:bg-[#1c2023] dark:text-[#d7dcdf]',
  success: 'border-[#cfdad3] bg-[#eef5f1] text-[#355a45] dark:border-[#355044] dark:bg-[#16211b] dark:text-[#b9d8c7]',
  warning: 'border-[#ddd5bf] bg-[#f8f4e8] text-[#6a5a2f] dark:border-[#4f452b] dark:bg-[#211d14] dark:text-[#e6d8a8]',
  danger: 'border-[#e2cfcf] bg-[#fbf1f1] text-[#7a3a3a] dark:border-[#5a3434] dark:bg-[#241717] dark:text-[#e7bcbc]',
  info: 'border-[#cfd7df] bg-[#f1f5f8] text-[#3f5668] dark:border-[#344655] dark:bg-[#161d23] dark:text-[#bfd3e3]',
  outline: 'border-[#bfc5c3] bg-transparent text-[#3f464b] dark:border-[#4a5258] dark:text-[#d7dcdf]',
  solid: 'border-[#16181a] bg-[#16181a] text-white dark:border-[#f2f3f1] dark:bg-[#f2f3f1] dark:text-[#121416]',
  muted: 'border-[#d7dad8] bg-[#f8f8f7] text-[#4f575d] dark:border-[#3a4045] dark:bg-[#1a1e21] dark:text-[#b8c0c6]',
}

const dotColors = {
  default: 'bg-[#7b848a]',
  success: 'bg-[#4f8a63]',
  warning: 'bg-[#c29a3a]',
  danger: 'bg-[#c45a5a]',
  info: 'bg-[#5b7fa3]',
}

export default function Badge({ children, variant = 'default', dot, className = '' }) {
  return (
    <span className={`${base} ${variants[variant] || variants.default} ${className}`}>
      {dot ? <span className={`h-1.5 w-1.5 rounded-full ${dotColors[dot] || dotColors.default}`} /> : null}
      {children}
    </span>
  )
}
