export default function GettingStarted() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Getting started</p>
      <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141618] dark:text-[#f3f4f2]">Getting started</h1>
      <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">AnonUI is currently a copy-source React component library. There is no npm package or CLI yet. You copy real component source into your project and own it.</p>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">1. Prerequisites</h2>
          <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            <li>React (JSX)</li>
            <li>Tailwind CSS v4 configured in your app</li>
            <li>Lucide React for icons: <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">npm install lucide-react</code></li>
            <li>Motion (only for animated components): <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">npm install motion</code></li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">2. Copy a component</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            <li>Open a component page in <span className="font-medium text-[#2a2f33] dark:text-[#d7dcdf]">Components</span>.</li>
            <li>Check the preview, dependencies, props, and usage notes.</li>
            <li>Copy the source from the Source panel.</li>
            <li>Create the file in your project (example: <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">src/components/ui/Button.jsx</code>).</li>
            <li>Install any listed dependencies and import the component.</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">3. Example</h2>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#14171a] p-4 text-[12px] leading-6 text-[#e6e8ea]"><code>{`import { Button } from './components/ui/Button'

export default function Example() {
  return <Button>Save changes</Button>
}`}</code></pre>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#6b7278] dark:text-[#9aa3aa]">Adjust import paths to match your project. Keep copied source local so you can adapt it.</p>
        </section>

        <section className="rounded-2xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">Notes</h2>
          <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
            <li>No fake install commands: if a component is not packaged, copy the source.</li>
            <li>Some components use <code className="rounded bg-[#f3f3f1] px-1.5 py-0.5 font-mono text-[12px] dark:bg-[#1d2124]">motion</code>; check Dependencies before copying.</li>
            <li>Foundations (typography/color/spacing/tokens) are still being finalized and should be treated as exploration unless marked approved.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
