import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Search, Bell, Settings, ChevronRight, Copy, Calendar, TrendingUp, MoreHorizontal } from 'lucide-react'

const fade = {
  hidden: { opacity: 0, y: 10 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.35, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] } }),
}

function Section({ label, title, note, children }) {
  return (
    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} variants={fade} className="rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e7e5] pb-5 dark:border-[#2a2f33]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">{label}</p>
          <h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#141618] dark:text-[#f3f4f2]">{title}</h2>
        </div>
        {note ? <p className="max-w-[360px] text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{note}</p> : null}
      </div>
      {children}
    </motion.section>
  )
}

function Row({ token, meta, children }) {
  return (
    <div className="grid gap-3 border-b border-[#eceeed] py-4 last:border-b-0 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6 dark:border-[#23282c]">
      <div>
        <p className="font-mono text-[12px] text-[#3f464b] dark:text-[#d5dbdf]">{token}</p>
        <p className="mt-1 font-mono text-[11px] leading-[1.6] text-[#7a8288] dark:text-[#8f989f]">{meta}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function SampleButton({ children, variant = 'primary', icon: Icon }) {
  const base = 'inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-medium transition-colors duration-150'
  const styles = variant === 'primary'
    ? 'bg-[#141618] text-[#f5f5f3] hover:bg-[#2a2e31] dark:bg-[#f3f4f2] dark:text-[#121416] dark:hover:bg-[#dddfdd]'
    : 'border border-[#cfd4d2] bg-white text-[#2e3539] hover:bg-[#f6f6f4] dark:border-[#3a4045] dark:bg-transparent dark:text-[#e5e8e6] dark:hover:bg-[#1c2023]'
  return <button type="button" className={`${base} ${styles}`}>{children}{Icon ? <Icon size={15} /> : null}</button>
}

export default function TypographySpecimen() {
  const [dark, setDark] = useState(false)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText('npm install @anonui-library/ui') } catch { /* specimen */ }
    setCopied(true); setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#f3f3f1] text-[#141618] dark:bg-[#0f1113] dark:text-[#f3f4f2]" style={{ fontFamily: 'var(--font-sans)' }}>
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Phase 2 / Typography exploration</p>
                <h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Direction 1: Precision Grotesk</h1>
                <p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">
                  Exploration specimen (not final tokens). IBM Plex Sans for interface/content, IBM Plex Mono for technical values. Goal: calm, precise, readable UI typography that can scale across components and documentation.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-[#d9dcda] bg-[#f7f7f5] px-2.5 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#343a3f] dark:bg-[#191d20] dark:text-[#aeb6bc]">proposed</span>
                <button type="button" onClick={() => setDark((v) => !v)} className="inline-flex h-9 items-center rounded-lg border border-[#cfd4d2] bg-white px-3 text-[13px] font-medium text-[#3f464b] hover:bg-[#f6f6f4] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf] dark:hover:bg-[#1c2023]">
                  {dark ? 'Light surface' : 'Dark surface'}
                </button>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[['Primary', 'IBM Plex Sans', 'UI, headings, body, labels'], ['Technical', 'IBM Plex Mono', 'Code, metadata, tokens, IDs'], ['Character', 'Precise / calm / technical', 'No decorative display face']].map(([k,v,d]) => (
                <div key={k} className="rounded-xl border border-[#e3e5e3] bg-[#fafaf8] p-4 dark:border-[#2a2f33] dark:bg-[#111416]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">{k}</p>
                  <p className="mt-2 text-[15px] font-medium text-[#1d2124] dark:text-[#eef0ee]">{v}</p>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[#666e74] dark:text-[#a2aaaf]">{d}</p>
                </div>
              ))}
            </div>
          </motion.header>

          <div className="space-y-6">
            <Section label="Scale" title="Display and headings" note="Tight tracking for large sizes; restrained weight contrast. Values are specimen proposals for evaluation.">
              <Row token="Display / 56" meta="56 / 0.98 / -0.035em / 600"><p className="text-[40px] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-[56px]">Design systems, made deliberate.</p></Row>
              <Row token="H1 / 40" meta="40 / 1.05 / -0.03em / 600"><p className="text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[40px]">Build an interface language</p></Row>
              <Row token="H2 / 30" meta="30 / 1.15 / -0.02em / 600"><p className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[30px]">Components with clear intent</p></Row>
              <Row token="H3 / 22" meta="22 / 1.25 / -0.01em / 500"><p className="text-[22px] font-medium leading-[1.25] tracking-[-0.01em]">Typography sets the tone</p></Row>
              <Row token="H4 / 18" meta="18 / 1.35 / -0.005em / 600"><p className="text-[18px] font-semibold leading-[1.35] tracking-[-0.005em]">Readable at every scale</p></Row>
              <Row token="H5 / 15" meta="15 / 1.45 / 0 / 600"><p className="text-[15px] font-semibold leading-[1.45]">Supporting structure for dense UI</p></Row>
              <Row token="H6 / 13" meta="13 / 1.45 / 0.04em / 600 / uppercase"><p className="text-[13px] font-semibold uppercase leading-[1.45] tracking-[0.04em] text-[#50575d] dark:text-[#c6ccd1]">System label / section marker</p></Row>
            </Section>

            <Section label="Content" title="Body, supporting text, and reading" note="Body optimized for docs and product UI. Max line length kept around 60–75 characters.">
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                <div>
                  <Row token="Body L / 18" meta="18 / 1.8 / 0 / 400"><p className="max-w-[720px] text-[18px] leading-[1.8] text-[#2a2f33] dark:text-[#d7dcdf]">AnonUI studies how strong products communicate through type, spacing, and structure. The goal is not to mimic a familiar interface, but to build a clear system that helps teams make better decisions with less visual noise.</p></Row>
                  <Row token="Body M / 16" meta="16 / 1.75 / 0 / 400"><p className="max-w-[720px] text-[16px] leading-[1.75] text-[#2a2f33] dark:text-[#d7dcdf]">A good component library feels quiet before it feels impressive. Labels are easy to scan, paragraphs are comfortable to read, and technical details never compete with the main action.</p></Row>
                  <Row token="Body S / 14" meta="14 / 1.7 / 0 / 400"><p className="max-w-[720px] text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">Supporting text provides context without competing with primary content. It should stay legible, calm, and predictable across dense screens.</p></Row>
                  <Row token="Caption / 12" meta="12 / 1.6 / 0.01em / 400"><p className="text-[12px] leading-[1.6] tracking-[0.01em] text-[#6b7278] dark:text-[#98a1a8]">Updated 2 hours ago · Visible to the team · Draft documentation.</p></Row>
                </div>
                <div className="rounded-xl border border-[#e3e5e3] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Reading check</p>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#2a2f33] dark:text-[#d7dcdf]">Good typography disappears. The reader notices meaning first, then structure, and only later the craft.</p>
                  <p className="mt-4 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">Use this column to judge comfort at narrow widths and in side panels.</p>
                  <div className="mt-5 border-t border-[#e5e6e4] pt-4 dark:border-[#2a2f33]">
                    <p className="text-[13px] font-medium text-[#1f2428] dark:text-[#eef0ee]">Long-form note</p>
                    <p className="mt-2 text-[14px] leading-[1.75] text-[#5f676d] dark:text-[#a7afb5]">When documentation grows, line height and spacing matter more than personality. The scale should support long sessions without fatigue.</p>
                  </div>
                </div>
              </div>
            </Section>

            <Section label="UI roles" title="Labels, controls, metadata, and numbers" note="UI text favors clarity over personality. Mono reserved for technical meaning.">
              <div className="grid gap-6 xl:grid-cols-2">
                <div>
                  <Row token="Label L / 14" meta="14 / 1.4 / 0.01em / 500"><p className="text-[14px] font-medium leading-[1.4] tracking-[0.01em]">Project name</p></Row>
                  <Row token="Label M / 13" meta="13 / 1.4 / 0.01em / 500"><p className="text-[13px] font-medium leading-[1.4] tracking-[0.01em] text-[#3f464b] dark:text-[#d5dbdf]">Email address</p></Row>
                  <Row token="Label S / 12" meta="12 / 1.4 / 0.04em / 500"><p className="text-[12px] font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#5f676d] dark:text-[#b8c0c6]">Section label</p></Row>
                  <Row token="Overline / 11" meta="11 / 1.4 / 0.08em / 500 / mono"><p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">foundation / typography</p></Row>
                  <Row token="Metadata / 13 mono" meta="13 / 1.7 / 0 / 400"><p className="font-mono text-[13px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">token.id = type.body.md · weight 400 · tracking 0</p></Row>
                </div>
                <div className="space-y-4">
                  <div className="rounded-xl border border-[#e3e5e3] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Numeric / tabular</p>
                    <div className="space-y-3">
                      {[
                        ['Active users', '2,840', '+12.4%'],
                        ['Components', '24', 'stable'],
                        ['Build time', '8.77s', 'local'],
                      ].map(([label, value, meta]) => (
                        <div key={label} className="flex items-baseline justify-between gap-4 border-b border-[#e7e8e6] pb-2 last:border-b-0 last:pb-0 dark:border-[#2a2f33]">
                          <span className="text-[13px] text-[#5f676d] dark:text-[#a7afb5]">{label}</span>
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-[14px] tabular-nums text-[#1d2124] dark:text-[#eef0ee]">{value}</span>
                            <span className="font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">{meta}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#e3e5e3] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Code</p>
                    <p className="text-[14px] leading-[1.7] text-[#3f464b] dark:text-[#cfd5d9]">Install with <code className="rounded-md bg-[#efefed] px-1.5 py-0.5 font-mono text-[12px] text-[#2a2f33] dark:bg-[#1d2124] dark:text-[#dbe0e3]">npm install @anonui-library/ui</code> and keep tokens central.</p>
                    <pre className="mt-3 overflow-x-auto rounded-lg border border-[#e3e5e3] bg-white p-3 font-mono text-[12px] leading-[1.7] text-[#3f464b] dark:border-[#2a2f33] dark:bg-[#14171a] dark:text-[#cfd5d9]"><code>{`<Button variant="secondary">
  Save changes
</Button>`}</code></pre>
                  </div>
                </div>
              </div>
            </Section>

            <Section label="In context" title="Realistic interface examples" note="The key test: does the type hold up inside actual product UI, not only in a specimen?">
              <div className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-xl border border-[#d9dcda] bg-[#fbfbf9] p-4 dark:border-[#2a2f33] dark:bg-[#111416]">
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-[#e1e3e1] bg-white px-3 py-2 dark:border-[#2a2f33] dark:bg-[#14171a]">
                    <div className="flex items-center gap-4">
                      <span className="text-[14px] font-semibold tracking-[-0.01em]">AnonUI</span>
                      <nav className="hidden items-center gap-4 text-[13px] text-[#5f676d] sm:flex dark:text-[#a7afb5]">
                        <span className="text-[#141618] dark:text-[#f3f4f2]">Components</span>
                        <span>Docs</span>
                        <span>Tokens</span>
                      </nav>
                    </div>
                    <div className="flex items-center gap-2 text-[#6b7278] dark:text-[#98a1a8]">
                      <Search size={15} /><Bell size={15} /><Settings size={15} />
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-[#e1e3e1] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a8288] dark:text-[#8f989f]">Component / form</p>
                    <h3 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.01em]">Create component</h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">Name the component and describe when it should be used.</p>
                    <label className="mt-5 block">
                      <span className="text-[13px] font-medium text-[#2e3539] dark:text-[#dbe0e3]">Component name</span>
                      <div className="mt-2 flex h-10 items-center rounded-lg border border-[#cfd4d2] bg-[#fcfcfa] px-3 text-[14px] text-[#7a8288] dark:border-[#3a4045] dark:bg-[#111416] dark:text-[#8f989f]">e.g. Date picker</div>
                    </label>
                    <label className="mt-4 block">
                      <span className="text-[13px] font-medium text-[#2e3539] dark:text-[#dbe0e3]">Usage note</span>
                      <div className="mt-2 rounded-lg border border-[#cfd4d2] bg-[#fcfcfa] px-3 py-2 text-[14px] leading-[1.7] text-[#7a8288] dark:border-[#3a4045] dark:bg-[#111416] dark:text-[#8f989f]">Use when the user must choose a single date from a calendar.</div>
                    </label>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <SampleButton>Create component</SampleButton>
                      <SampleButton variant="secondary">Cancel</SampleButton>
                      <span className="font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">ESC to close</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a8288] dark:text-[#8f989f]">Documentation card</p>
                        <h3 className="mt-2 text-[24px] font-semibold leading-[1.2] tracking-[-0.015em]">Button</h3>
                        <p className="mt-2 max-w-[420px] text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">Triggers an action or event. Use primary for the main action and secondary for supporting actions.</p>
                      </div>
                      <button type="button" className="rounded-md p-2 text-[#6b7278] hover:bg-[#f3f3f1] dark:text-[#98a1a8] dark:hover:bg-[#1c2023]" aria-label="More"><MoreHorizontal size={16} /></button>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['stable', 'accessible', 'react'].map((t) => (
                        <span key={t} className="rounded-md border border-[#d9dcda] bg-[#f7f7f5] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#343a3f] dark:bg-[#191d20] dark:text-[#aeb6bc]">{t}</span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#e6e7e5] pt-4 text-[13px] dark:border-[#2a2f33]">
                      <span className="inline-flex items-center gap-2 text-[#2e3539] dark:text-[#dbe0e3]">View component <ArrowRight size={14} /></span>
                      <span className="font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">v0.1.0</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[14px] font-medium">System status</p>
                        <p className="mt-1 text-[13px] text-[#666e74] dark:text-[#a2aaaf]">Dense data should remain calm and legible.</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#edf3ee] px-2.5 py-1 text-[12px] font-medium text-[#355a43] dark:bg-[#18231d] dark:text-[#9bc7aa]"><TrendingUp size={12} /> +12.4%</span>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[320px] text-left">
                        <thead>
                          <tr className="border-b border-[#e6e7e5] text-[12px] text-[#6b7278] dark:border-[#2a2f33] dark:text-[#98a1a8]">
                            <th className="pb-2 font-medium">Token</th>
                            <th className="pb-2 font-medium">Value</th>
                            <th className="pb-2 font-medium">Role</th>
                          </tr>
                        </thead>
                        <tbody className="text-[13px]">
                          {[['type.body.md','16 / 1.75','Default body'],['type.label.md','13 / 500','Form labels'],['type.meta','13 mono','IDs / metadata']].map(([t,v,r]) => (
                            <tr key={t} className="border-b border-[#efefee] last:border-b-0 dark:border-[#23282c]">
                              <td className="py-2.5 font-mono text-[12px] text-[#3f464b] dark:text-[#cfd5d9]">{t}</td>
                              <td className="py-2.5 font-mono text-[12px] tabular-nums text-[#5f676d] dark:text-[#a7afb5]">{v}</td>
                              <td className="py-2.5 text-[#5f676d] dark:text-[#a7afb5]">{r}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#d9dcda] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a8288] dark:text-[#8f989f]">Action row</p>
                    <p className="mt-2 text-[15px] leading-[1.7] text-[#2a2f33] dark:text-[#d7dcdf]">Use sentence case for actions. Keep labels short. Pair icons only when they add meaning.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <SampleButton icon={ArrowRight}>Continue</SampleButton>
                    <SampleButton variant="secondary">Save draft</SampleButton>
                    <button type="button" onClick={copy} className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cfd4d2] bg-white px-4 text-[13px] font-medium text-[#3f464b] hover:bg-[#f6f6f4] dark:border-[#3a4045] dark:bg-transparent dark:text-[#d7dcdf]">
                      <Copy size={14} /> {copied ? 'Copied' : 'Copy command'}
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#666e74] dark:text-[#a2aaaf]">
                  <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> Updated Dec 9, 2026</span>
                  <span className="inline-flex items-center gap-1.5"><ChevronRight size={14} /> Docs / Foundations / Typography</span>
                </div>
              </div>
            </Section>

            <Section label="Evaluation notes" title="Strengths / risks (for owner review)" note="This is a recommendation aid, not a final decision.">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                  <p className="text-[14px] font-semibold text-[#1d2124] dark:text-[#eef0ee]">Strengths</p>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
                    <li>IBM Plex Sans stays readable in dense UI and long-form docs.</li>
                    <li>Mono creates a clear technical lane (tokens, IDs, code, numbers) without feeling decorative.</li>
                    <li>Hierarchy is calm and professional; works in light/dark surfaces.</li>
                    <li>Fits the “Technical Editorial” lens without copying Radix/shadcn/Linear.</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
                  <p className="text-[14px] font-semibold text-[#1d2124] dark:text-[#eef0ee]">Risks / to validate</p>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]">
                    <li>H3 at 500 may feel too quiet in some docs pages; compare against 600.</li>
                    <li>Uppercase H6/labels need restraint (use only for true system labels).</li>
                    <li>Need a confirmed numeric role (tabular figures) for data-heavy components.</li>
                    <li>Token finalization still requires owner approval and consistency pass across components.</li>
                  </ul>
                </div>
              </div>
            </Section>
          </div>

          <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[#7a8288] dark:text-[#8f989f]">
            Specimen only. No typography tokens finalized. Do not treat these values as approved AnonUI tokens without owner review.
          </footer>
        </div>
      </div>
    </div>
  )
}
