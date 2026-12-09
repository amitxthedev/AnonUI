import { useState } from 'react'
import { motion } from 'motion/react'
import { CheckCircle2, AlertTriangle, Info, XCircle, Search, Bell, MoreHorizontal } from 'lucide-react'

const fade = { hidden:{opacity:0,y:10}, show:(i=0)=>({opacity:1,y:0,transition:{duration:0.35,delay:i*0.03,ease:[0.22,1,0.36,1]}}) }
function Section({label,title,note,children}){return (
  <motion.section initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} variants={fade} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
      <div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</p><h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--text)]">{title}</h2></div>
      {note?<p className="max-w-[360px] text-[13px] leading-[1.7] text-[var(--text-secondary)]">{note}</p>:null}
    </div>
    {children}
  </motion.section>
)}
function Swatch({name,value,text,sub}){return (
  <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
    <div className="h-16 w-full" style={{background:value}} />
    <div className="p-3"><p className="text-[13px] font-medium text-[var(--text)]">{name}</p><p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">{value}</p>{sub?<p className="mt-1 text-[11px] text-[var(--text-secondary)]">{sub}</p>:null}</div>
  </div>
)}

export default function ColorSpecimen(){
  const [dark,setDark]=useState(false)
  const theme = dark ? {
    '--bg':'#0f1113','--bg-2':'#14171a','--surface':'#16191c','--surface-2':'#1b1f23','--surface-elev':'#1d2226',
    '--border':'#2b3136','--border-subtle':'#23282c','--border-strong':'#3a4248',
    '--text':'#f2f4f3','--text-secondary':'#b7bec3','--text-muted':'#8f989f','--text-inverse':'#121416',
    '--accent':'#dfe3e1','--accent-hover':'#f2f4f3','--accent-soft':'#23282c',
    '--focus':'#8fb3c2',
    '--success':'#7fb08f','--success-bg':'#16211a','--success-border':'#2a4333',
    '--warning':'#d2b06a','--warning-bg':'#211d14','--warning-border':'#4a3f22',
    '--danger':'#d48a8a','--danger-bg':'#241818','--danger-border':'#4a2c2c',
    '--info':'#8aaec0','--info-bg':'#162025','--info-border':'#2d424c',
  } : {
    '--bg':'#f3f3f1','--bg-2':'#eceeed','--surface':'#ffffff','--surface-2':'#f8f8f6','--surface-elev':'#ffffff',
    '--border':'#d8dcda','--border-subtle':'#e6e8e6','--border-strong':'#b9c1bf',
    '--text':'#15181a','--text-secondary':'#596166','--text-muted':'#6f777d','--text-inverse':'#f6f6f4',
    '--accent':'#171a1c','--accent-hover':'#2c3135','--accent-soft':'#eef0ee',
    '--focus':'#6f97aa',
    '--success':'#3f7a57','--success-bg':'#eef5f1','--success-border':'#cfe0d5',
    '--warning':'#8a6a1f','--warning-bg':'#f8f4ea','--warning-border':'#e7dcc0',
    '--danger':'#a44a4a','--danger-bg':'#f8f1f1','--danger-border':'#ebd2d2',
    '--info':'#4f7488','--info-bg':'#f0f5f7','--info-border':'#d5e3ea',
  }
  const neutrals = [
    ['Background', theme['--bg'], 'App canvas'], ['Surface', theme['--surface'], 'Cards/panels'], ['Surface 2', theme['--surface-2'], 'Muted surface'],
    ['Border', theme['--border'], 'Default border'], ['Text', theme['--text'], 'Primary text'], ['Text secondary', theme['--text-secondary'], 'Supporting text'],
  ]
  const semantics = [
    ['Success', theme['--success'], theme['--success-bg'], CheckCircle2], ['Warning', theme['--warning'], theme['--warning-bg'], AlertTriangle],
    ['Danger', theme['--danger'], theme['--danger-bg'], XCircle], ['Info', theme['--info'], theme['--info-bg'], Info],
  ]
  return (
    <div style={{...theme, fontFamily:'var(--font-sans)'}} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">AnonUI / Phase 2 / Color exploration</p>
              <h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Semantic color system</h1>
              <p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[var(--text-secondary)]">Exploration specimen (not final tokens). Neutral-first, technical/editorial palette with restrained accent and clear semantic states. Evaluated in real UI contexts, not swatches only.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">proposed</span>
              <button type="button" onClick={()=>setDark(v=>!v)} className="inline-flex h-9 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[13px] font-medium text-[var(--text)] hover:bg-[var(--surface-2)]">{dark?'Light theme':'Dark theme'}</button>
            </div>
          </div>
        </motion.header>

        <div className="space-y-6">
          <Section label="Neutrals" title="Foundation surfaces and text" note="Neutral-first. Surfaces separate by value/border, not heavy shadows.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {neutrals.map(([name,value,sub])=> <Swatch key={name} name={name} value={value} sub={sub} />)}
            </div>
          </Section>

          <Section label="Semantic roles" title="Status and meaning" note="Semantic colors are used sparingly for meaning. Text/icon colors must remain readable on tinted backgrounds.">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {semantics.map(([name,color,bg,Icon])=> (
                <div key={name} className="rounded-xl border p-4" style={{borderColor: theme[`--${name.toLowerCase()}-border`], background:bg}}>
                  <div className="flex items-center gap-2" style={{color}}><Icon size={16} /><span className="text-[14px] font-medium">{name}</span></div>
                  <p className="mt-2 text-[13px] leading-[1.7]" style={{color:theme['--text-secondary']}}>Used for {name.toLowerCase()} feedback, never as decoration.</p>
                  <p className="mt-3 font-mono text-[11px]" style={{color}}>{color}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section label="In context" title="Real UI specimen" note="Main test: hierarchy, boundaries, states, and readability in actual components.">
            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-2)] p-4">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                  <div className="flex items-center gap-4"><span className="text-[14px] font-semibold">AnonUI</span><span className="hidden text-[13px] text-[var(--text-secondary)] sm:inline">Components</span><span className="hidden text-[13px] text-[var(--text-muted)] sm:inline">Docs</span></div>
                  <div className="flex items-center gap-2 text-[var(--text-muted)]"><Search size={15}/><Bell size={15}/></div>
                </div>
                <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Project</p>
                  <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.015em]">Create component</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]">Define a reusable component with clear states and docs.</p>
                  <label className="mt-5 block"><span className="text-[13px] font-medium">Name</span><div className="mt-2 flex h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-[14px] text-[var(--text-muted)]">Date picker</div></label>
                  <label className="mt-4 block"><span className="text-[13px] font-medium">Description</span><div className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-[14px] leading-[1.7] text-[var(--text-muted)]">Use for selecting a single date.</div></label>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button className="inline-flex h-10 items-center rounded-lg bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--text-inverse)]">Create component</button>
                    <button className="inline-flex h-10 items-center rounded-lg border border-[var(--border-strong)] px-4 text-[14px] font-medium text-[var(--text)]">Cancel</button>
                    <button className="inline-flex h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4">Learn more</button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex items-start justify-between gap-4"><div><p className="text-[14px] font-medium">Team access</p><p className="mt-1 text-[13px] leading-[1.7] text-[var(--text-secondary)]">Invite designers and engineers to review components.</p></div><button className="rounded-md p-2 text-[var(--text-muted)] hover:bg-[var(--surface-2)]" aria-label="More"><MoreHorizontal size={16}/></button></div>
                  <div className="mt-4 flex items-center gap-2"><span className="rounded-full bg-[var(--success-bg)] px-2.5 py-1 text-[12px] font-medium text-[var(--success)]">Active</span><span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">12 members</span><span className="rounded-full bg-[var(--info-bg)] px-2.5 py-1 text-[12px] font-medium text-[var(--info)]">Beta</span></div>
                </div>
                <div className="rounded-xl border p-4" style={{borderColor:theme['--danger-border'], background:theme['--danger-bg']}}>
                  <div className="flex items-center gap-2 text-[var(--danger)]"><XCircle size={16}/><p className="text-[14px] font-medium">Publish failed</p></div>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[var(--text-secondary)]">The component source could not be validated. Check the registry entry and try again.</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <div className="flex items-center justify-between text-[13px]"><span className="text-[var(--text-secondary)]">Focus ring</span><span className="font-mono text-[11px] text-[var(--text-muted)]">{theme['--focus']}</span></div>
                  <div className="mt-3 flex h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-[14px] text-[var(--text)]" style={{boxShadow:`0 0 0 3px ${dark?'rgba(143,179,194,0.18)':'rgba(111,151,170,0.18)'}`, outline:`1px solid ${theme['--focus']}`}}>Focused input</div>
                </div>
              </div>
            </div>
          </Section>

          <Section label="Evaluation" title="Strengths / risks" note="Recommendation aid only. No palette/token approval implied.">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5"><p className="text-[14px] font-semibold">Strengths</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]"><li>Neutral-first palette supports the technical/editorial identity and keeps components calm.</li><li>Semantic colors are restrained and readable in both themes.</li><li>Single accent (dark ink / light ink) avoids random brand color noise.</li><li>Works for docs, forms, cards, and status feedback without heavy shadows.</li></ul></div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5"><p className="text-[14px] font-semibold">Risks / validate next</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]"><li>Contrast must be formally checked (WCAG AA) before token approval.</li><li>Accent strategy may need a secondary interactive accent for links/selection.</li><li>Dark-theme borders/surfaces need validation across all existing components.</li><li>State colors (hover/active/selected/disabled) still need full token mapping.</li></ul></div>
            </div>
          </Section>
        </div>
        <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[var(--text-muted)]">Specimen only. No color tokens finalized. Do not implement as approved tokens without owner review.</footer>
      </div>
    </div>
  )
}
