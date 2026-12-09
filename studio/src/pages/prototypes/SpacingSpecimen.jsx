import { useState } from 'react'
import { motion } from 'motion/react'
const fade={hidden:{opacity:0,y:10},show:(i=0)=>({opacity:1,y:0,transition:{duration:0.35,delay:i*0.03,ease:[0.22,1,0.36,1]}})}
function Section({label,title,note,children}){return (<motion.section initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} variants={fade} className="rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]"><div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e7e5] pb-5 dark:border-[#2a2f33]"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">{label}</p><h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em]">{title}</h2></div>{note?<p className="max-w-[360px] text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{note}</p>:null}</div>{children}</motion.section>)}
const steps=[{name:'space-1',px:4},{name:'space-2',px:8},{name:'space-3',px:12},{name:'space-4',px:16},{name:'space-5',px:20},{name:'space-6',px:24},{name:'space-7',px:32},{name:'space-8',px:40},{name:'space-9',px:48},{name:'space-10',px:64}]
export default function SpacingSpecimen(){
  const [dark,setDark]=useState(false)
  return (<div className={dark?'dark':''}><div className="min-h-screen bg-[#f3f3f1] text-[#141618] dark:bg-[#0f1113] dark:text-[#f3f4f2]" style={{fontFamily:'var(--font-sans)'}}>
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Phase 2 / Spacing exploration</p><h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Spacing & layout rhythm</h1><p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">Exploration specimen (not final tokens). Goal: a small, consistent spacing scale that supports dense UI and calm docs without arbitrary pixel drift.</p></div>
        <button type="button" onClick={()=>setDark(v=>!v)} className="inline-flex h-9 items-center rounded-lg border border-[#cfd4d2] bg-white px-3 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">{dark?'Light surface':'Dark surface'}</button></div>
      </motion.header>
      <div className="space-y-6">
        <Section label="Scale" title="Proposed spacing scale" note="Base 4px. Use named steps, not random values. Tight steps for UI, larger steps for layout.">
          <div className="space-y-3">{steps.map(s=>(<div key={s.name} className="grid items-center gap-3 md:grid-cols-[120px_80px_minmax(0,1fr)]"><span className="font-mono text-[12px] text-[#3f464b] dark:text-[#d5dbdf]">{s.name}</span><span className="font-mono text-[11px] text-[#7a8288] dark:text-[#8f989f]">{s.px}px</span><div className="h-3 rounded bg-[#1a1d1f] dark:bg-[#dfe3e1]" style={{width:`${Math.max(s.px,2)}px`}} /></div>))}</div>
        </Section>
        <Section label="Application" title="Component density examples" note="Same scale, different contexts. Components stay compact; pages breathe.">
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-xl border border-[#d9dcda] bg-[#fbfbf9] p-5 dark:border-[#2a2f33] dark:bg-[#111416]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Form (compact)</p>
              <div className="mt-4 space-y-4 max-w-[420px]">
                <label className="block"><span className="text-[13px] font-medium">Project name</span><div className="mt-2 h-10 rounded-lg border border-[#cfd4d2] bg-white px-3 flex items-center text-[14px] text-[#7a8288] dark:border-[#3a4045] dark:bg-[#14171a]">AnonUI</div></label>
                <label className="block"><span className="text-[13px] font-medium">Description</span><div className="mt-2 h-20 rounded-lg border border-[#cfd4d2] bg-white px-3 py-2 text-[14px] text-[#7a8288] dark:border-[#3a4045] dark:bg-[#14171a]">Short description...</div><p className="mt-2 text-[12px] text-[#6b7278] dark:text-[#98a1a8]">Helper text uses small gap (8px).</p></label>
                <div className="flex gap-3 pt-2"><button className="h-10 rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-[#f5f5f3] dark:bg-[#f3f4f2] dark:text-[#121416]">Save</button><button className="h-10 rounded-lg border border-[#cfd4d2] px-4 text-[14px] font-medium dark:border-[#3a4045]">Cancel</button></div>
              </div>
            </div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-6 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Content card (comfortable)</p>
              <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.015em]">Button</h3>
              <p className="mt-3 max-w-[420px] text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">Triggers an action or event. Use primary for the main action and secondary for supporting actions.</p>
              <div className="mt-5 flex gap-2"><span className="rounded-md border border-[#d9dcda] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#343a3f] dark:text-[#aeb6bc]">stable</span><span className="rounded-md border border-[#d9dcda] px-2 py-1 font-mono text-[11px] text-[#5f676d] dark:border-[#343a3f] dark:text-[#aeb6bc]">react</span></div>
              <div className="mt-6 border-t border-[#e6e7e5] pt-4 text-[13px] text-[#3f464b] dark:border-[#2a2f33] dark:text-[#d7dcdf]">Footer/meta spacing stays consistent (24/16).</div>
            </div>
          </div>
        </Section>
        <Section label="Layout" title="Page/container rhythm" note="Containers and gutters should feel intentional. Proposed, not final.">
          <div className="space-y-4">
            {[['Page gutter','16 / 24 / 32px','Mobile / tablet / desktop'],['Content max width','1280px','Docs/app shell content'],['Reading width','720px','Long-form body text'],['Section gap','24-32px','Between major blocks'],['Card padding','20-24px','Default component surface']].map(([k,v,d])=>(
              <div key={k} className="grid gap-2 border-b border-[#eceeed] py-3 last:border-b-0 md:grid-cols-[220px_180px_minmax(0,1fr)] dark:border-[#23282c]"><span className="text-[14px] font-medium">{k}</span><span className="font-mono text-[12px] text-[#5f676d] dark:text-[#a7afb5]">{v}</span><span className="text-[13px] text-[#666e74] dark:text-[#a2aaaf]">{d}</span>
              </div>
            ))}
          </div>
        </Section>
        <Section label="Evaluation" title="Strengths / risks" note="Recommendation aid only.">
          <div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Strengths</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>4px base is easy to reason about and matches existing UI.</li><li>Small scale reduces arbitrary spacing drift.</li><li>Supports dense controls and comfortable docs with same steps.</li></ul></div>
          <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Risks / validate next</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Needs validation against real component pages (tables/forms/sidebar).</li><li>Section spacing may need a larger step for marketing layouts.</li><li>Token naming/usage rules must be documented before adoption.</li></ul></div></div>
        </Section>
      </div>
      <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[#7a8288] dark:text-[#8f989f]">Specimen only. No spacing tokens finalized.</footer>
    </div></div></div>)
}
