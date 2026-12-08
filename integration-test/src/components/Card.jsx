export function Card({ className = '', children }) {
  return (
    <div className={`rounded-2xl border border-[#d9dcda] bg-white dark:border-[#2a2f33] dark:bg-[#14171a] ${className}`}>
      {children}
    </div>
  )
}

export default Card
