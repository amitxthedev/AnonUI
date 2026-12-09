import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
const fade={hidden:{opacity:0,y:10},show:(i=0)=>({opacity:1,y:0,transition:{duration:0.35,delay:i*0.03,ease:[0.22,1,0.36,1]}})}
function Section({label,title,note,children}){return (<motion.section initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} variants={fade} className="rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]"><div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e7e5] pb-5 dark:border-[#2a2f33]"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">{label}</p><h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em]">{title}</h2></div>{note?<p className="max-w-[360px] text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{note}</p>:null}</div>{children}</motion.section>)}
export default function MotionSpecimen(){
  const [dark,setDark]=useState(false)
  const [open,setOpen]=useState(true)
  const [tab,setTab]=useState('overview')
  const [loading,setLoading]=useState(false)
  return (<div className={dark?'dark':''}><div className="min-h-screen bg-[#f3f3f1] text-[#141618] dark:bg-[#0f1113] dark:text-[#f3f4f2]" style={{fontFamily:'var(--font-sans)'}}>
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Phase 2 / Motion exploration</p><h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Interaction & motion</h1><p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">Exploration specimen (not final tokens). Motion should communicate state and hierarchy. Fast, calm, and reducible.</p></div>
        <button type="button" onClick={()=>setDark(v=>!v)} className="inline-flex h-9 items-center rounded-lg border border-[#cfd4d2] bg-white px-3 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">{dark?'Light surface':'Dark surface'}</button></div>
      </motion.header>
      <div className="space-y-6">
        <Section label="Principles" title="Motion roles" note="No bounce/decoration. Use motion for feedback, reveal, and spatial continuity.">
          <div className="grid gap-4 md:grid-cols-3">
            {[['Feedback','120–180ms','Hover, press, focus, toggles'],['Reveal','180–240ms','Accordion, popover, tab content'],['Overlay','200–280ms','Dialog/sheet enter-exit']].map(([t,d,desc])=> (<div key={t} className="rounded-xl border border-[#d9dcda] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">{t}</p><p className="mt-1 font-mono text-[12px] text-[#5f676d] dark:text-[#a7afb5]">{d}</p><p className="mt-3 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{desc}</p></div>))}
          </div>
        </Section>
        <Section label="Examples" title="Real interaction patterns" note="Respect prefers-reduced-motion in implementation (specimen shows normal motion).">
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Buttons / state feedback</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <motion.button whileHover={{y:-1}} whileTap={{scale:0.985}} className="h-10 rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-[#f5f5f3] dark:bg-[#f3f4f2] dark:text-[#121416]">Primary action</motion.button>
                <motion.button whileHover={{y:-1}} whileTap={{scale:0.985}} className="h-10 rounded-lg border border-[#cfd4d2] px-4 text-[14px] font-medium dark:border-[#3a4045]">Secondary</motion.button>
                <button onClick={()=>{setLoading(true); setTimeout(()=>setLoading(false),900)}} className="h-10 rounded-lg border border-[#cfd4d2] px-4 text-[14px] font-medium dark:border-[#3a4045]">{loading?'Saving...':'Save'}</button>
              </div>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">Hover lift is subtle (1px). Press scale is minimal. Loading is text/state-first.</p>
            </div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Expand/collapse</p>
              <button onClick={()=>setOpen(v=>!v)} className="mt-4 flex w-full items-center justify-between rounded-lg border border-[#d9dcda] px-4 py-3 text-left text-[14px] font-medium dark:border-[#343a3f]"><span>What is AnonUI?</span><span className="font-mono text-[12px] text-[#7a8288]">{open?'−':'+'}</span></button>
              <AnimatePresence initial={false}>{open && (<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2,ease:[0.22,1,0.36,1]}} className="overflow-hidden"><div className="px-1 pt-3 text-[14px] leading-[1.7] text-[#5f676d] dark:text-[#a7afb5]">A reusable React component library with real previews, source, and copy workflows.</div></motion.div>)}</AnimatePresence>
            </div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a] xl:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7a8288] dark:text-[#8f989f]">Tabs / content transition</p>
              <div className="mt-4 flex gap-2 border-b border-[#e6e7e5] pb-2 dark:border-[#2a2f33]">{['overview','usage','notes'].map(id=> (<button key={id} onClick={()=>setTab(id)} className={`rounded-md px-3 py-2 text-[13px] font-medium ${tab===id?'bg-[#f0f0ee] text-[#141618] dark:bg-[#1d2124] dark:text-[#f3f4f2]':'text-[#666e74] dark:text-[#a2aaaf]'}`}>{id}</button>))}</div>
              <div className="pt-4 min-h-[72px]"><AnimatePresence mode="wait"><motion.p key={tab} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:0.16}} className="max-w-[760px] text-[14px] leading-[1.75] text-[#5f676d] dark:text-[#a7afb5]">{tab==='overview'?'Tabs switch content without layout jumps. Motion is short and directional.':tab==='usage'?'Use tabs when content belongs to one context. Keep labels short and stable.':'Motion tokens should define duration/easing/reduced-motion behavior centrally.'}</motion.p></AnimatePresence></div>
            </div>
          </div>
        </Section>
        <Section label="Evaluation" title="Strengths / risks" note="Recommendation aid only.">
          <div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Strengths</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Fast, calm transitions match the technical/editorial tone.</li><li>Motion communicates state changes (open/tab/save).</li><li>Easy to standardize into tokens.</li></ul></div>
          <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Risks / validate next</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Must implement `prefers-reduced-motion` fallbacks before token approval.</li><li>Overlay/dialog motion not shown yet.</li><li>Need consistency pass across existing Motion components.</li></ul></div></div>
        </Section>
      </div>
      <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[#7a8288] dark:text-[#8f989f]">Specimen only. No motion tokens finalized.</footer>
    </div></div></div>)
}
