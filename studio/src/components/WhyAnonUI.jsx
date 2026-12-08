const points = [
  {
    title: 'Easy to read',
    text: 'Type, spacing, and contrast are kept clear so the screen feels calm and easy to scan.',
  },
  {
    title: 'Built one by one',
    text: 'Each piece is made separately, checked, and adjusted instead of copied from a big template.',
  },
  {
    title: 'Light and dark',
    text: 'The same components are made to work in both modes without looking like two different designs.',
  },
]

export default function WhyAnonUI() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="inline-flex items-center rounded-full border border-[#d9dcda] bg-[#fcfcfb] px-4 py-1.5 font-mono text-[12px] font-medium tracking-[0.06em] text-[#4f575d] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#c7ced2]">
            WHY ANONUI
          </p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] sm:text-[44px] dark:text-[#f3f4f2]">
            Simple on purpose.
          </h2>
          <p className="mt-4 text-[16px] leading-8 text-[#5f676d] dark:text-[#a7afb5]">
            The goal is not to impress with noise. It is to make interfaces that feel clear, steady, and good to use.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {points.map((point, index) => (
            <div
              key={point.title}
              className="rounded-2xl border border-[#d9dcda] bg-[#fcfcfb] px-6 py-8 text-center dark:border-[#2a2f33] dark:bg-[#14171a]"
            >
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#d9dcda] bg-[#f7f7f5] font-mono text-[12px] text-[#5f676d] dark:border-[#3a4045] dark:bg-[#101214] dark:text-[#a7afb5]">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.01em] text-[#16181a] dark:text-[#f3f4f2]">
                {point.title}
              </h3>
              <p className="mx-auto mt-3 max-w-[300px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
