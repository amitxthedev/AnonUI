import { motion } from 'motion/react'

const base =
  'relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[12px] font-medium tracking-[-0.01em] select-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7aa7ba] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#14171a] disabled:pointer-events-none disabled:opacity-45'

const sizes = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 text-[15px]',
}

const styles = {
  primary:
    'bg-[#16181a] text-white border border-[#16181a] shadow-[0_1px_2px_rgba(0,0,0,0.12)] hover:bg-[#2a2f33] hover:border-[#2a2f33] hover:shadow-[0_10px_24px_rgba(0,0,0,0.16)] dark:bg-[#f2f3f1] dark:text-[#121416] dark:border-[#f2f3f1] dark:hover:bg-[#ffffff] dark:hover:border-[#ffffff]',
  secondary:
    'bg-[#ffffff] text-[#16181a] border border-[#d5d9d7] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#f6f6f4] hover:border-[#aeb5b8] hover:shadow-[0_8px_18px_rgba(0,0,0,0.06)] dark:bg-[#171a1d] dark:text-[#f2f3f1] dark:border-[#343a3f] dark:hover:bg-[#1d2124] dark:hover:border-[#5a6268]',
  soft:
    'bg-[#eceeed] text-[#16181a] border border-transparent hover:bg-[#e2e5e3] dark:bg-[#1d2124] dark:text-[#f2f3f1] dark:hover:bg-[#262b2f]',
  ghost:
    'bg-transparent text-[#16181a] border border-transparent hover:bg-[#eef0ee] dark:text-[#f2f3f1] dark:hover:bg-[#1d2124]',
  dark:
    'bg-[#0f1113] text-[#f5f5f3] border border-[#0f1113] hover:bg-[#24282b] hover:shadow-[0_10px_24px_rgba(0,0,0,0.2)] dark:bg-[#f2f3f1] dark:text-[#111315] dark:border-[#f2f3f1]',
}

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`${base} ${sizes[size]} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function IconButton({ children, variant = 'secondary', className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2, rotate: -2 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`${base} h-11 w-11 px-0 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button
