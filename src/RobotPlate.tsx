import { useEffect, useRef, useState } from 'react'

export function RobotPlate() {
  const host = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const fullView = useRef(false)
  const [full, setFull] = useState(false)
  useEffect(() => {
    const element = host.current!
    const controller = new AbortController()
    const preference = matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)')
    let dispose: (() => void) | undefined
    let generation = 0
    async function initialize() {
      const turn = ++generation
      dispose?.()
      if (preference.matches || (navigator.maxTouchPoints > 0 && matchMedia("(max-width: 700px)").matches)) return
      try {
        const { mountScene } = await import('./scene')
        if (!controller.signal.aborted && generation === turn)
          dispose = mountScene(element, () => fullView.current)
      } catch { /* The photograph is present before WebGL initialization. */ }
    }
    initialize()
    preference.addEventListener('change', initialize)
    return () => { controller.abort(); dispose?.(); preference.removeEventListener('change', initialize) }
  }, [])
  return <figure className="plate" onPointerLeave={e => { if (!e.currentTarget.contains(document.activeElement)) setOpen(false) }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => { if(e.key === 'Escape'){trigger.current?.focus();setOpen(false)} }}>
    <div className={'viewport ' + (full ? 'full' : '')} ref={host}>
      <img className="still" fetchPriority="high" width="1280" height="853" src="/media/lineup.webp" alt="Six Barelang FC humanoids line up behind a football. My assigned goalkeeper wears yellow number 1 on the right." />
      <div className="marker">
        <button ref={trigger} aria-label="Inspect goalkeeper 01" aria-expanded={open} aria-controls="keeper-note"
          onPointerEnter={e=>{if(e.pointerType==='mouse')setOpen(true)}} onFocus={()=>setOpen(true)} onClick={()=>setOpen(true)}>01</button>
      </div>
    </div>
    <aside id="keeper-note" hidden={!open}>
      <strong>01 / HUMANOID GOALKEEPER</strong><p>My assigned robot — Barelang FC</p>
      <ul><li>Ball perception</li><li>Decision logic</li><li>Goalkeeper strategy</li></ul>
      <a href="/work/goalkeeper">Read the strategy ↗</a>
      <button aria-label="Close annotation" onClick={()=>{trigger.current?.focus();setOpen(false)}}>×</button>
    </aside>
    <figcaption><span>Barelang FC / Team lineup</span>
      <button aria-pressed={full} aria-label="Full view" onClick={() => {fullView.current = !full; setFull(!full);setOpen(false)}}>{full ? '− Detail' : '+ Full view'}</button></figcaption>
  </figure>
}
