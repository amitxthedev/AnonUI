const icons = [
  { name: 'arrow-left', svg: (<><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></>) },
  { name: 'arrow-right', svg: (<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>) },
  { name: 'arrow-up', svg: (<><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></>) },
  { name: 'arrow-down', svg: (<><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></>) },
  { name: 'chevron-left', svg: (<path d="m15 18-6-6 6-6"/>) },
  { name: 'chevron-right', svg: (<path d="m9 6 6 6-6 6"/>) },
  { name: 'chevron-up', svg: (<path d="m18 15-6-6-6 6"/>) },
  { name: 'chevron-down', svg: (<path d="m6 9 6 6 6-6"/>) },
  { name: 'plus', svg: (<><path d="M12 5v14"/><path d="M5 12h14"/></>) },
  { name: 'minus', svg: (<path d="M5 12h14"/>) },
  { name: 'close', svg: (<><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>) },
  { name: 'check', svg: (<path d="m5 12 4.5 4.5L19 7"/>) },
  { name: 'search', svg: (<><circle cx="11" cy="11" r="6.25"/><path d="m16 16 4.2 4.2"/></>) },
  { name: 'menu', svg: (<><path d="M5 7h14"/><path d="M5 12h14"/><path d="M5 17h14"/></>) },
  { name: 'more-horizontal', svg: (<><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/></>) },
  { name: 'more-vertical', svg: (<><circle cx="12" cy="6" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="18" r="1"/></>) },
  { name: 'home', svg: (<><path d="M4 10.5 12 4l8 6.5"/><path d="M7 10v9h10v-9"/></>) },
  { name: 'user', svg: (<><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6"/></>) },
  { name: 'users', svg: (<><path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M2 20c0-3.5 2.8-5.5 6-5.5s6 2 6 5.5"/><path d="M14.5 14.5c2.5 0 5.5 1.3 5.5 5.5"/></>) },
  { name: 'settings', svg: (<><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-1.5-2.6-2.5 1a7 7 0 0 0-1.7-1l-.4-2.7h-3l-.4 2.7a7 7 0 0 0-1.7 1l-2.5-1-1.5 2.6L5.1 11a7 7 0 0 0 0 2l-2.1 1.6 1.5 2.6 2.5-1a7 7 0 0 0 1.7 1l.4 2.7h3l.4-2.7a7 7 0 0 0 1.7-1l2.5 1 1.5-2.6L18.9 13c.1-.3.1-.7.1-1Z"/></>) },
  { name: 'bell', svg: (<><path d="M12 4a4 4 0 0 0-4 4v3l-2 2v1h12v-1l-2-2V8a4 4 0 0 0-4-4Z"/><path d="M10 18a2 2 0 0 0 4 0"/></>) },
  { name: 'mail', svg: (<><rect x="3" y="6" width="18" height="12" rx="2"/><path d="m4 7 8 6 8-6"/></>) },
  { name: 'calendar', svg: (<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/></>) },
  { name: 'clock', svg: (<><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></>) },
  { name: 'edit', svg: (<><path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="m12 6 4 4"/></>) },
  { name: 'trash', svg: (<><path d="M5 7h14"/><path d="M9 7V5h6v2"/><path d="M8 7l1 12h6l1-12"/></>) },
  { name: 'copy', svg: (<><rect x="9" y="9" width="10" height="10" rx="2"/><path d="M7 15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1"/></>) },
  { name: 'download', svg: (<><path d="M12 4v10"/><path d="m8 10 4 4 4-4"/><path d="M5 19h14"/></>) },
  { name: 'upload', svg: (<><path d="M12 14V4"/><path d="m8 8 4-4 4 4"/><path d="M5 19h14"/></>) },
  { name: 'share', svg: (<><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.4 10.9 7.2-4.8"/><path d="m8.4 13.1 7.2 4.8"/></>) },
  { name: 'link', svg: (<><path d="M10 13a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7"/><path d="M14 11a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7l1.7-1.7"/></>) },
  { name: 'external-link', svg: (<><path d="M14 5h5v5"/><path d="M10 14 19 5"/><path d="M19 14v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3"/></>) },
  { name: 'eye', svg: (<><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>) },
  { name: 'eye-off', svg: (<><path d="M3 3l18 18"/><path d="M10.6 6.3A11 11 0 0 1 12 6c6.5 0 10 6 10 6a16 16 0 0 1-3.8 4.4"/><path d="M9.5 9.6A2.5 2.5 0 0 0 12 14.5c.7 0 1.3-.3 1.8-.7"/><path d="M6.2 6.3C2.8 8.2 2 12 2 12s3.5 6 10 6c1.6 0 3-.4 4.2-.9"/></>) },
  { name: 'lock', svg: (<><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></>) },
  { name: 'unlock', svg: (<><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.7-1.5"/></>) },
  { name: 'star', svg: (<path d="m12 3 2.9 5.9 6.1.9-4.5 4.3 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.8l6.1-.9L12 3Z"/>) },
  { name: 'heart', svg: (<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.2A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>) },
  { name: 'bookmark', svg: (<path d="M6 4h12v16l-6-4-6 4V4Z"/>) },
  { name: 'filter', svg: (<><path d="M4 6h16"/><path d="M7 12h10"/><path d="M10 18h4"/></>) },
  { name: 'sort', svg: (<><path d="m8 7 4-4 4 4"/><path d="M12 3v8"/><path d="m16 17-4 4-4-4"/><path d="M12 13v8"/></>) },
  { name: 'grid', svg: (<><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></>) },
  { name: 'list', svg: (<><path d="M9 7h10"/><path d="M9 12h10"/><path d="M9 17h10"/><circle cx="5.5" cy="7" r="1"/><circle cx="5.5" cy="12" r="1"/><circle cx="5.5" cy="17" r="1"/></>) },
  { name: 'file', svg: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></>) },
  { name: 'folder', svg: (<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>) },
  { name: 'image', svg: (<><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="9.5" r="1.2"/><path d="m21 16-5.2-5.2L6 20"/></>) },
  { name: 'message', svg: (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"/>) },
  { name: 'phone', svg: (<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 5.2 12.8 19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.7.7 2.5a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6.4 6.4l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.6.6 2.5.7a2 2 0 0 1 1.7 2Z"/>) },
  { name: 'map-pin', svg: (<><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.5"/></>) },
  { name: 'globe', svg: (<><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></>) },
  { name: 'logout', svg: (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>) },
  { name: 'login', svg: (<><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></>) },
  { name: 'info', svg: (<><circle cx="12" cy="12" r="8"/><path d="M12 10v6"/><path d="M12 7h.01"/></>) },
  { name: 'alert', svg: (<><path d="M12 3 2.5 19h19L12 3Z"/><path d="M12 9v4"/><path d="M12 16h.01"/></>) },
  { name: 'help', svg: (<><circle cx="12" cy="12" r="8"/><path d="M9.5 9a2.8 2.8 0 0 1 5.1 1.5c0 1.8-2.6 2.2-2.6 4"/><path d="M12 17h.01"/></>) },
  { name: 'check-circle', svg: (<><circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>) },
  { name: 'x-circle', svg: (<><circle cx="12" cy="12" r="8"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></>) },
]

function Icon({ children, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export default function IconsSection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d9dcda] bg-white p-5 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
        <p className="font-mono text-[12px] text-[#6b7278] dark:text-[#9aa3aa]">icons / exploration</p>
        <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.02em] text-[#141618] dark:text-[#f3f4f2]">Icons</h3>
        <p className="mt-3 max-w-[720px] text-[15px] leading-7 text-[#5f676d] dark:text-[#a7afb5]">
          Starter original icon set for AnonUI (exploration). Consistent 24px grid, 1.5px stroke, round caps/joins.
        </p>
      </div>

      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 rounded-2xl border border-[#d9dcda] bg-white p-5 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Starter set ({icons.length})</p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-3">
            {icons.map((icon) => (
              <div key={icon.name} className="flex min-w-0 flex-col items-center gap-3 rounded-xl border border-[#e4e6e4] bg-[#fbfbfa] px-3 py-4 text-[#1a1d1f] transition-colors hover:bg-[#f3f3f1] dark:border-[#2a2f33] dark:bg-[#101214] dark:text-[#f3f4f2] dark:hover:bg-[#181c1f]">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <Icon>{icon.svg}</Icon>
                </div>
                <span className="block w-full max-w-full text-center font-mono text-[10px] leading-4 text-[#6b7278] [overflow-wrap:normal] [word-break:normal] dark:text-[#9aa3aa]">{icon.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#d9dcda] bg-white p-5 sm:p-8 dark:border-[#2a2f33] dark:bg-[#14171a]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6b7278] dark:text-[#9aa3aa]">Rules (draft)</p>
          <div className="space-y-3 text-[14px] leading-7 text-[#3f464b] dark:text-[#d7dcdf]">
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Grid:</span> 24 × 24</p>
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Stroke:</span> 1.5px</p>
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Caps/joins:</span> round</p>
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Corners:</span> simple geometry</p>
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Style:</span> clear, no decoration</p>
            <p><span className="font-medium text-[#16181a] dark:text-[#f3f4f2]">Status:</span> exploration only</p>
          </div>
        </div>
      </div>
    </div>
  )
}
