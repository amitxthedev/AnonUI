import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'

function CopyCommand({ command }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {}
  }
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-[#2a2f33] bg-[#14171a]">
      <div className="flex items-center justify-between gap-3 border-b border-[#2a2f33] px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#8a939a]">Install</span>
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-[#aab2b8] transition-colors hover:bg-[#1f2327] hover:text-[#f3f4f2]">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[12px] leading-6 text-[#e6e8ea]"><code><span className="text-[#e7c88a]">npm</span> <span className="text-[#9bc7ad]">install</span> <span className="text-[#9cc2e8]">@anonui-library/ui</span></code></pre>
    </div>
  )
}

export default function GettingStarted() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Getting started</p>
      <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141618] dark:text-[#f3f4f2]">Getting started</h1>
      <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">
        Use AnonUI through the npm package, or copy component source into your project when you want full local control.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px]">
        <a href="https://www.npmjs.com/package/@anonui-library/ui" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-[#d9dcda] bg-white px-3 py-2 text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
          npm package <ExternalLink size={13} />
        </a>
        <a href="https://github.com/amitxthedev/AnonUI" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-[#d9dcda] bg-white px-3 py-2 text-[#3f464b] transition-colors hover:bg-[#f7f7f5] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
          GitHub <ExternalLink size={13} />
        </a>
        <span className="font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">v0.1.0</span>
      </div>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">1. Install</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            Install the package with your package manager.
          </p>
          <CopyCommand command="npm install @anonui-library/ui" />
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[
              ['pnpm', 'pnpm add @anonui-library/ui'],
              ['yarn', 'yarn add @anonui-library/ui'],
              ['bun', 'bun add @anonui-library/ui'],
            ].map(([label, cmd]) => (
              <div key={label} className="rounded-lg border border-[#e3e5e3] bg-[#fafaf8] px-3 py-2 dark:border-[#2f3539] dark:bg-[#111416]">
                <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#7a8288] dark:text-[#8f989f]">{label}</p>
                <p className="mt-1 font-mono text-[12px] text-[#3f464b] dark:text-[#d7dcdf]">{cmd}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">
            You’ll also need <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">react</code>, <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">react-dom</code>, and <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">tailwindcss</code>. Some components use <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">motion</code> and <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">lucide-react</code>.
          </p>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">2. Configure Tailwind</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            AnonUI uses Tailwind utility classes and does not ship a compiled stylesheet. Tell Tailwind to scan the package files.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code><span className="text-[#d7a8d8]">@import</span> <span className="text-[#b9d99a]">"tailwindcss"</span>;{"\n"}<span className="text-[#d7a8d8]">@source</span> <span className="text-[#b9d99a]">"../node_modules/@anonui-library/ui/dist"</span>;</code></pre>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">If you copy source files instead, point <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">@source</code> at your local component folder.</p>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">3. Use a component</h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            Import from a component subpath. This keeps imports explicit and tree-friendly.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code>
            <span className="text-[#d7a8d8]">import</span> {'{ '}<span className="text-[#9cc2e8]">Button</span>{' }'} <span className="text-[#d7a8d8]">from</span> <span className="text-[#b9d99a]">'@anonui-library/ui/button'</span>{'\n'}
            <span className="text-[#d7a8d8]">import</span> {'{ '}<span className="text-[#9cc2e8]">Tabs</span>{' }'} <span className="text-[#d7a8d8]">from</span> <span className="text-[#b9d99a]">'@anonui-library/ui/tabs'</span>{'\n\n'}
            <span className="text-[#d7a8d8]">export default function</span> <span className="text-[#e7c88a]">Example</span>() {'{\n'}
            {'  '}<span className="text-[#d7a8d8]">return</span> {'<'}<span className="text-[#7fd1c8]">Button</span>{'>'}Save changes{'</'}<span className="text-[#7fd1c8]">Button</span>{'>\n'}
            {'}'}
          </code></pre>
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
