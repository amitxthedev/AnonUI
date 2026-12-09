import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, Bell, Settings, ArrowRight, Plus, Trash2, AlertCircle, CheckCircle2, Menu, X, ChevronDown, Folder, Calendar } from 'lucide-react'
const fade={hidden:{opacity:0,y:10},show:(i=0)=>({opacity:1,y:0,transition:{duration:0.35,delay:i*0.03,ease:[0.22,1,0.36,1]}})}
function Section({label,title,note,children}){return (<motion.section initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} variants={fade} className="rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]"><div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e7e5] pb-5 dark:border-[#2a2f33]"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">{label}</p><h2 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em]">{title}</h2></div>{note?<p className="max-w-[360px] text-[13px] leading-[1.7] text-[#666e74] dark:text-[#a2aaaf]">{note}</p>:null}</div>{children}</motion.section>)}
export default function IconographySpecimen(){
  const [dark,setDark]=useState(false)
  const sizes=[['16px','Dense UI / metadata'],['18px','Default buttons / nav'],['20px','Section actions'],['24px','Feature/icon cards']]
  return (<div className={dark?'dark':''}><div className="min-h-screen bg-[#f3f3f1] text-[#141618] dark:bg-[#0f1113] dark:text-[#f3f4f2]" style={{fontFamily:'var(--font-sans)'}}>
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.header initial="hidden" animate="show" variants={fade} className="mb-6 rounded-2xl border border-[#d9dcda] bg-white p-6 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b7278] dark:text-[#98a1a8]">AnonUI / Phase 2 / Iconography exploration</p><h1 className="mt-3 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px]">Iconography</h1><p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-[#4f575d] dark:text-[#b7bec3]">Exploration specimen (not final). Recommendation: use Lucide as base for consistency/speed, define AnonUI rules (size/stroke/usage) and only add custom SVGs where needed.</p></div>
        <button type="button" onClick={()=>setDark(v=>!v)} className="inline-flex h-9 items-center rounded-lg border border-[#cfd4d2] bg-white px-3 text-[13px] font-medium text-[#3f464b] dark:border-[#3a4045] dark:bg-[#14171a] dark:text-[#d7dcdf]">{dark?'Light surface':'Dark surface'}</button></div>
      </motion.header>
      <div className="space-y-6">
        <Section label="Rules" title="Proposed icon rules" note="Clarity over decoration. Icons support labels; they rarely replace them.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{sizes.map(([s,d])=>(<div key={s} className="rounded-xl border border-[#d9dcda] bg-[#fafaf8] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><div className="flex items-center gap-3 text-[#3f464b] dark:text-[#d7dcdf]"><Search size={parseInt(s)} /><Settings size={parseInt(s)} /><Bell size={parseInt(s)} /></div><p className="mt-3 font-mono text-[12px]">{s}</p><p className="mt-1 text-[13px] text-[#666e74] dark:text-[#a2aaaf]">{d}</p></div>))}</div>
          <div className="mt-4 grid gap-3 md:grid-cols-3 text-[13px] text-[#5f676d] dark:text-[#a7afb5]"><div className="rounded-lg border border-[#e3e5e3] p-3 dark:border-[#2a2f33]"><span className="font-medium text-[#1f2428] dark:text-[#eef0ee]">Stroke:</span> 1.75–2px (Lucide default) for consistency.</div><div className="rounded-lg border border-[#e3e5e3] p-3 dark:border-[#2a2f33]"><span className="font-medium text-[#1f2428] dark:text-[#eef0ee]">Alignment:</span> center to text/cap height; use 8px icon-text gap.</div><div className="rounded-lg border border-[#e3e5e3] p-3 dark:border-[#2a2f33]"><span className="font-medium text-[#1f2428] dark:text-[#eef0ee]">Accessibility:</span> decorative icons hidden; icon-only buttons labeled.</div></div>
        </Section>
        <Section label="In context" title="Real usage" note="Same icon language across controls, nav, status, and menus.">
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <div className="flex flex-wrap gap-3">
                <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#16181a] px-4 text-[14px] font-medium text-[#f5f5f3] dark:bg-[#f3f4f2] dark:text-[#121416]"><Plus size={16}/>New component</button>
                <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cfd4d2] px-4 text-[14px] font-medium dark:border-[#3a4045]">Continue <ArrowRight size={16}/></button>
                <button aria-label="Delete" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d9b8b8] text-[#a44a4a] dark:border-[#4a2c2c] dark:text-[#d48a8a]"><Trash2 size={16}/></button>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex h-10 items-center gap-2 rounded-lg border border-[#cfd4d2] px-3 text-[14px] text-[#7a8288] dark:border-[#3a4045]"><Search size={16}/>Search components...</div>
                <div className="flex items-center gap-2 text-[13px] text-[#5f676d] dark:text-[#a7afb5]"><Calendar size={14}/>Updated Dec 9, 2026</div>
              </div>
            </div>
            <div className="rounded-xl border border-[#d9dcda] bg-white p-5 dark:border-[#2a2f33] dark:bg-[#14171a]">
              <div className="space-y-2">{[['Components',Folder,true],['Settings',Settings,false]].map(([label,Icon,active])=>(<div key={label} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] ${active?'bg-[#f0f0ee] text-[#141618] dark:bg-[#1d2124] dark:text-[#f3f4f2]':'text-[#5f676d] dark:text-[#a7afb5]'}`}><Icon size={18}/>{label}</div>))}</div>
              <div className="mt-5 space-y-3 border-t border-[#e6e7e5] pt-4 dark:border-[#2a2f33]">
                <div className="flex items-center gap-2 text-[13px] text-[#3f7a57] dark:text-[#7fb08f]"><CheckCircle2 size={15}/>Source validated</div>
                <div className="flex items-center gap-2 text-[13px] text-[#8a6a1f] dark:text-[#d2b06a]"><AlertCircle size={15}/>Review needed</div>
                <div className="flex items-center gap-2 text-[13px] text-[#5f676d] dark:text-[#a7afb5]"><Menu size={15}/>Menu <ChevronDown size={14}/><X size={14}/></div>
              </div>
            </div>
          </div>
        </Section>
        <Section label="Evaluation" title="Strengths / risks" note="Recommendation aid only.">
          <div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Strengths</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Lucide already fits the stack and current components.</li><li>Consistent stroke/geometry reduces visual drift.</li><li>Easy to document and enforce by size/usage rules.</li></ul></div>
          <div className="rounded-xl border border-[#d9dcda] bg-[#f8f8f6] p-5 dark:border-[#2a2f33] dark:bg-[#111416]"><p className="text-[14px] font-semibold">Risks / validate next</p><ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#4f575d] dark:text-[#b7bec3]"><li>Need a custom-icon policy (when Lucide is insufficient).</li><li>Optical alignment needs per-icon review in tight UI.</li><li>No icon token/file naming system finalized yet.</li></ul></div></div>
        </Section>
      </div>
      <footer className="mt-6 px-1 pb-4 font-mono text-[11px] leading-[1.7] text-[#7a8288] dark:text-[#8f989f]">Specimen only. No iconography tokens/final system approved.</footer>
    </div></div></div>)
}
