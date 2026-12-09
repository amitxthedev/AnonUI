import { useState } from 'react'
import { motion } from 'motion/react'
const fade={hidden:{opacity:0,y:10},show:(i=0)=>({opacity:1,y:0,transition:{duration:0.35,delay:i*0.03,ease:[0.22,1,0.36,1]}})}
function Section({label,title,note,children}){return (<motion.section initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} variants={fade} className="rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]"><div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e7e5] pb-5 dark:border-[#2a2f33]"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">{label}</p><h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em]">{title}</h2></div>{note?<p className="max-w-[360px] text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{note}</p>:null}</div>{children}</motion.section>)}
export default function SurfacesSpecimen(){
  const [dark,setDark]=useState(false)
  return (<div className={dark?'dark':''}><div className="min-h-screen bg-[#f3f3f1] text-[#141618] dark:bg-[#0f1113] dark:text-[#f3f4f2]" style={{fontFamily:'var(--font-sans)'}}>
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Phase 2 / Surfaces exploration</p><h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Borders, radius & elevation</h1><p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">Exploration specimen (not final tokens). Goal: clear structure with minimal decoration; radius and shadow used by role, not by habit.</p></div>
        <button type="button" onClick={()=>setDark(v=>!v)} className="inline-flex h-9 items-center rounded-lg border border-[#cfd4d2] bg-white px-3 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">{dark?'Light surface':'Dark surface'}</button></div>
      </motion.header>
      <div className="space-y-6">
        <Section label="Radius" title="Radius by component role" note="Not one radius everywhere. Smaller for controls, medium for containers, larger only when structurally needed.">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[['radius-sm','6px','Badges / small controls'],['radius-md','8px','Buttons / inputs / menus'],['radius-lg','12px','Cards / panels'],['radius-xl','16px','Dialogs / large shells']].map(([n,v,d])=> (
              <div key={n} className="rounded-xl border border-[#d9dcda] bg-[#fafaf8] p-4 dark:border-[#2a2f33] dark:bg-[#111416]">
                <div className="h-20 border border-[#cfd4d2] bg-white dark:border-[#3a4045] dark:bg-[#14171a]" style={{borderRadius:v}} />
                <p className="mt-3 font-mono text-[12px] text-[#3f464b] dark:text-[#d5dbdf]">{n}</p>
                <p className="mt-1 text-[13px] text-[#5f676d] dark:text-[#a7afb5]">{v} · {d}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section label="Borders" title="Border roles" note="Borders define structure first. Strong borders only for interaction/focus.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[#e3e5e3] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]"><p className="font-mono text-[11px] text-[#7a8288]">subtle</p><p className="mt-2 text-[14px]">Dividers, quiet containers</p><div className="mt-4 border-t border-[#e6e7e5] dark:border-[#23282c]" /></div>
            <div className="rounded-xl border border-[#d8dcda] bg-white p-5 dark:border-[#343a3f] dark:bg-[#14171a]"><p className="font-mono text-[11px] text-[#7a8288]">default</p><p className="mt-2 text-[14px]">Cards, inputs, panels</p><div className="mt-4 h-10 rounded-lg border border-[#cfd4d2] bg-[#fcfcfa] dark:border-[#3a4045] dark:bg-[#111416]" /></div>
            <div className="rounded-xl border border-[#d8dcda] bg-white p-5 dark:border-[#343a3f] dark:bg-[#14171a]"><p className="font-mono text-[11px] text-[#7a8288]">focus/interactive</p><p className="mt-2 text-[14px]">Focus ring + active boundary</p><div className="mt-4 h-10 rounded-lg border border-[#6f97aa] bg-[#fcfcfa] ring-4 ring-[#6f97aa]/15 dark:bg-[#111416]" /></div>
          </div>
        </Section>
        <Section label="Elevation" title="Elevation by layer" note="Shadows communicate layer, not style. Most surfaces stay flat.">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]"><p className="font-mono text-[11px] text-[#7a8288]">level-0 / flat</p><p className="mt-3 text-[14px] font-medium">Page/card surface</p><p className="mt-2 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">Default. Border + tone do the work.</p></div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_6px_16px_rgba(0,0,0,0.04)] dark:border-[#2a2f33] dark:bg-[#181c20]"><p className="font-mono text-[11px] text-[#7a8288]">level-1 / raised</p><p className="mt-3 text-[14px] font-medium">Popover / dropdown</p><p className="mt-2 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">Small lift for floating UI.</p></div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.04)] dark:border-[#2a2f33] dark:bg-[#1b2024]"><p className="font-mono text-[11px] text-[#7a8288]">level-2 / overlay</p><p className="mt-3 text-[14px] font-medium">Dialog / modal</p><p className="mt-2 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">Highest layer, still restrained.</p></div>
          </div>
        </Section>
        <Section label="Evaluation" title="Strengths / risks" note="Recommendation aid only.">
          <div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Strengths</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Role-based radius prevents “everything is rounded” look.</li><li>Borders carry structure; shadows stay minimal.</li><li>Works with ink-only neutral palette.</li></ul></div>
          <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Risks / validate next</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Need to test against existing cards/dialog-like patterns.</li><li>Dark-mode shadow values need tuning (often too subtle).</li><li>Focus ring color must pass contrast when color tokens are finalized.</li></ul></div></div>
        </Section>
      </div>
      <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[#7a8288] dark:text-[#8f989f]">Specimen only. No border/radius/elevation tokens finalized.</footer>
    </div></div></div>)
}
