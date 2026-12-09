export default function GettingStarted() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Getting started</p>
      <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141618] dark:text-[#f3f4f2]">Getting started</h1>
      <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">
        You can use AnonUI components in two ways: install the package, or copy the source into your project and own it.
      </p>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">1. Install the package</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            The published package includes the current public component set.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code><span className="text-[#e7c88a]">npm</span> <span className="text-[#9bc7ad]">install</span> <span className="text-[#9cc2e8]">@anonui-library/ui</span></code></pre>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">
            You’ll also need <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">react</code>, <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">react-dom</code>, and <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">tailwindcss</code> in your app. Some components use <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">motion</code> and <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">lucide-react</code>.
          </p>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">2. Configure Tailwind</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            AnonUI uses Tailwind utility classes and does not ship a compiled stylesheet. Tell Tailwind to scan the package files.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code><span className="text-[#d7a8d8]">@import</span> <span className="text-[#b9d99a]">"tailwindcss"</span>;{"\n"}<span className="text-[#d7a8d8]">@source</span> <span className="text-[#b9d99a]">"../node_modules/@anonui-library/ui/dist"</span>;</code></pre>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">3. Use a component</h2>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code>
            <span className="text-[#d7a8d8]">import</span> {'{ '}<span className="text-[#9cc2e8]">Button</span>{' }'} <span className="text-[#d7a8d8]">from</span> <span className="text-[#b9d99a]">'@anonui-library/ui/button'</span>{'\n\n'}
            <span className="text-[#d7a8d8]">export default function</span> <span className="text-[#e7c88a]">Example</span>() {'{\n'}
            {'  '}<span className="text-[#d7a8d8]">return</span> {'<'}<span className="text-[#7fd1c8]">Button</span>{'>'}Save changes{'</'}<span className="text-[#7fd1c8]">Button</span>{'>\n'}
            {'}'}
          </code></pre>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">Import from the component subpath you need.</p>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">Copy source (optional)</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            If you want full local control, open a component page, copy the source, and place it in your project. Check dependencies and usage notes before copying.
          </p>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">
            Example path: <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">src/components/ui/Button.jsx</code>
          </p>
        </section>
      </div>
    </div>
  )
}
