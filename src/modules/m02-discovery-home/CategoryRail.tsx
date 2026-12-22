import { useLayoutEffect, useRef } from 'react'

const assets = import.meta.glob<string>('../../assets/explore/*.webp', {query:'?url',import:'default',eager:true})
export const art = (name:string) => assets['../../assets/explore/'+name+'.webp']

type Choice = readonly [label:string, icon:string, ...rest:unknown[]]
type Props = {items:readonly Choice[], selected:number, onPick:(index:number)=>void, still:boolean}

// One continuous moving ticket beneath the native buttons. Keep the selected
// target visible on direct links, on reset, and when restoring a history entry.
export function CategoryRail({items, selected, onPick, still}:Props) {
  const track=useRef<HTMLDivElement>(null)
  const initial=useRef(true)
  useLayoutEffect(()=>{
    const row=track.current!
    const button=row.querySelector<HTMLElement>('[aria-pressed=true]')
    if(!button)return
    const left=button.offsetLeft-(row.clientWidth-button.offsetWidth)/2
    row.scrollTo({left,behavior:initial.current||still?'instant':'smooth'})
    initial.current=false
  },[selected,still])
  return <div ref={track} className="shelf-tabs phone-scroll" data-track="topics" role="group" aria-label="Event categories">
    <span className="guide-marker" aria-hidden="true" style={{transform:'translateX(calc('+selected+' * (100% + var(--gap))))'}}>
      <svg viewBox="0 0 84 91" preserveAspectRatio="none">
        <path fill="none" stroke="#f7e69c" strokeWidth="1.1" d="M5 42V31C5 14 22 6 42 6C62 6 79 14 79 31V42Q67 49 79 56V72Q79 78 73 78H55Q49 78 42 85Q35 78 29 78H11Q5 78 5 72V56Q17 49 5 42Z"/>
        <path fill="#ffec94" d="M15 22Q16 28 20 28Q16 29 15 34Q14 29 10 28Q14 28 15 22 M68 25Q69 32 74 32Q69 33 68 39Q67 33 62 32Q67 32 68 25"/>
      </svg>
    </span>
    {items.map(([name,icon],i)=><button key={name} aria-pressed={i===selected} onClick={()=>onPick(i)}>
      <img src={art(icon)} alt="" draggable={false}/>{name}
    </button>)}
  </div>
}
