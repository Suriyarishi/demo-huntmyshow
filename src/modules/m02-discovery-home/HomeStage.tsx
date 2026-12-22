import { useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, Bookmark, ChevronRight, Star } from 'lucide-react'
import { useEntryState } from '../../useEntryState'
import type { EventCategory } from '../../types/huntmyshow'
import { events, films, eventDate, price, shortTitle, when, type Show } from './Discovery'
import './home-stage.css'

import { CategoryRail, art } from './CategoryRail'
type Browse = (category?:EventCategory)=>void
type Open = (item:Show)=>void

// The three backdrop engravings echo a projector, a sound wave and a running track.
function Engraving({index}:{index:number}) {
  return <svg viewBox="0 0 120 85" aria-hidden="true" preserveAspectRatio="none">
    <g fill="none" stroke="currentColor" opacity=".26" strokeWidth=".9">
      {Array.from({length:14},(_,i)=>index===0 ?
        <path key={i} d={'M60 42 L'+(i*14-31)+' -5'}/> :
        index===1 ? <path key={i} d={'M-10 '+(i*3+9)+' Q26 '+(i*2+26)+' 60 '+(i*2+10)+' T132 '+(i*3+4)}/> :
        <ellipse key={i} cx="60" cy="18" rx={28+i*6} ry={10+i*2.8} transform="rotate(-18 60 18)"/>)}
    </g>
    <path fill="white" d="M17 10Q17 17 23 17Q17 18 17 25Q16 18 10 17Q17 16 17 10M98 23Q99 32 106 32Q99 33 98 41Q97 33 90 32Q97 31 98 23"/>
    <circle fill="currentColor" cx="23" cy="38" r="1.8"/><circle fill="currentColor" cx="105" cy="12" r="1.4"/>
  </svg>
}

export function Explore({movies,browse}:{movies:()=>void;browse:Browse}) {
  const actions = [movies, ()=>browse(), ()=>browse('sports')]
  return <nav aria-label="Explore categories" className="explore-art">
    {['Movies','Events','Sports'].map((label,i)=><button key={label} onClick={actions[i]}>
      <span className="ticket-card"><Engraving index={i}/></span>
      <img src={art(label.toLowerCase())} alt="" draggable={false}/>
      <b>{label}</b>
    </button>)}
  </nav>
}

const playbill = [
  ['ev-emerald-live','Live concert','Neon','Monsoon','Tour finale'],
  ['mv-solstice','Now showing','Eclipse','Horizon','IMAX 2D'],
  ['ev-cricket-t20','Cricket','Premier T20','City Clash','Night match'],
  ['ev-jazz-by-night','Open air','Jazz','Under the Stars','After Eight Quartet'],
  ['mv-monsoon','Now showing','Monsoon','Letters','Drama'],
].flatMap(([id,badge,line1,line2,edition])=>{
  const show=[...events,...films].find(item=>item.id===id)
  return show ? [{show,badge,line1,line2,edition}] : []
})
const length=playbill.length
const wrap=(n:number)=>(n%length+length)%length
type Drag = {pointer:number;x:number;y:number;axis?:'x'|'y'}
export function Spotlight({open,saved,save,still}:{open:Open;saved:string[];save:(id:string)=>void;still:boolean}) {
  const [current,select]=useEntryState('feature',0)
  const index=wrap(current)
  const active=playbill[index].show
  const drag=useRef<Drag|null>(null)
  const [offset,shift]=useState(0)
  const moved=useRef(false)
  function start(e:PointerEvent<HTMLDivElement>) {
    if(!e.isPrimary || e.button!==0)return
    moved.current=false
    drag.current={pointer:e.pointerId,x:e.clientX,y:e.clientY}
  }
  function move(e:PointerEvent<HTMLDivElement>) {
    const d=drag.current
    if(!d || d.pointer!==e.pointerId)return
    const dx=e.clientX-d.x, dy=e.clientY-d.y
    if(!d.axis && Math.max(Math.abs(dx),Math.abs(dy))>7) {
      d.axis=Math.abs(dx)>Math.abs(dy)*1.2?'x':'y'
      if(d.axis==='x')e.currentTarget.setPointerCapture(e.pointerId)
    }
    if(d.axis==='x'){
      moved.current=true
      if(!still)shift(Math.min(1,Math.max(-1,dx/(e.currentTarget.clientWidth*.64))))
    }
  }
  function finish(e:PointerEvent<HTMLDivElement>) {
    const d=drag.current
    if(!d || d.pointer!==e.pointerId)return
    drag.current=null
    shift(0)
    const dx=e.clientX-d.x
    if(e.type==='pointerup' && d.axis==='x' && Math.abs(dx)>42)select(wrap(index-Math.sign(dx)))
  }
  return <section className="spot" aria-label="In the spotlight" aria-roledescription="carousel"
    onKeyDown={e=>{
      if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return
      e.preventDefault()
      const next=wrap(index+(e.key==='ArrowRight'?1:-1))
      select(next)
      e.currentTarget.querySelector<HTMLButtonElement>('[data-pick="'+next+'"]')?.focus({preventScroll:true})
    }}>
    <div className="spot-title"><h2>In the spotlight</h2>
      <div className="reel-dots">{playbill.map(({show},i)=>
        <button key={show.id} data-pick={i} aria-label={'Show '+show.title} aria-pressed={i===index} onClick={()=>select(i)}/>
      )}</div>
    </div>
    <div className="spot-deck" data-drag={offset!==0} onPointerDown={start} onPointerMove={move}
      onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={e=>{if(e.target===e.currentTarget)finish(e)}}
      onClickCapture={e=>{if(moved.current && e.detail){e.preventDefault();e.stopPropagation()}}}>
      {playbill.map(({show,badge,line1,line2,edition},i)=>{
        const side=wrap(i-index+2)-2
        const pos=side+offset, dist=Math.min(Math.abs(pos),1)
        const visible=side===0
        const selected=saved.includes(show.id)
        return <div key={show.id} className={'bill bill-'+i} data-active={visible}
          style={{transform:'translate3d('+pos*102+'%,'+dist*3+'%,0) rotate('+pos*4+'deg) scale('+(1-dist*.145)+')',
          zIndex:Math.round(10-4*Math.abs(pos)),opacity:Math.abs(pos)>1.55?0:1}}>
          <button className="bill-cover ticket-card" onClick={()=>visible?open(show):select(i)}
            tabIndex={visible?0:-1} aria-hidden={!visible}
            aria-label={(visible?'View ':'Preview ')+show.title}>
            <img src={show.posterUrl} draggable={false} alt=""/>
            <span className="bill-badge">{badge}</span>
            <span className="bill-type" aria-hidden="true"><b>{line1}</b><b>{line2}</b><em>{edition}</em></span>
          </button>
          {visible && <button className="bill-save" aria-label={'Save '+shortTitle(show)} aria-pressed={selected} onClick={()=>save(show.id)}>
            <Bookmark size={19} fill={selected?'currentColor':'none'}/>
          </button>}
        </div>
      })}
    </div>
    <div aria-live="polite" aria-atomic="true" className="spot-meta">
      <button onClick={()=>open(active)} key={active.id}>
        <strong>{shortTitle(active)} <ArrowUpRight size={17}/></strong>
        <small>{active.kind==='movie'?<>
          <Star fill="#ffba23" stroke="#bd7300" size={14}/>{active.ratingIllustrative} · {active.genres[0]} · {active.languages.length} languages
        </>:eventDate(active)+' · '+when(active)+' · '+price(active)}</small>
      </button>
    </div>
  </section>
}

const tabs = [
  ['Top picks','picks',undefined],['Concerts','concert','concert'],['Comedy','comedy','comedy'],
  ['Theatre','theatre','theatre'],['Museums','museum','museum'],['Public','public','government_public'],
] as const
const picks = ['ev-jazz-by-night','ev-off-script','ev-anjali','ev-clay-studio'].flatMap(id=>events.filter(e=>e.id===id))
export function EventMarquee({open,browse,still}:{open:Open;browse:Browse;still:boolean}){
  const [tab,choose]=useEntryState('eventMarquee',0)
  const [label,,cat]=tabs[tab]
  const rows=cat?events.filter(e=>e.category===cat):picks
  const rail=useRef<HTMLDivElement>(null)
  return <section className="event-shelf" aria-label="Event guide">
    <div className="shelf-cap">
      <svg aria-hidden="true" viewBox="0 0 400 55" preserveAspectRatio="none">
        <path fill="var(--cream)" d="M0 42H61C95 42 89 9 128 9H272C311 9 305 42 339 42H400V55H0Z"/>
        <path fill="none" stroke="#94f3ae" strokeWidth="1.4" d="M0 37H61C95 37 89 4 128 4H272C311 4 305 37 339 37H400"/>
        <path fill="#fcde88" d="M53 8Q54 18 62 18Q54 19 53 29Q52 19 44 18Q52 17 53 8M347 8Q348 18 356 18Q348 19 347 29Q346 19 338 18Q346 17 347 8"/>
      </svg>
      <h2>Event guide</h2>
    </div>
    <CategoryRail items={tabs} selected={tab} still={still} onPick={i=>{
      if(i===tab)return
      choose(i)
      if(rail.current)rail.current.scrollLeft=0
    }}/>
    <div className="shelf-shows m-track phone-scroll" ref={rail} data-single={rows.length===1} data-track="guide" aria-live="polite">
      {rows.map(s=><button key={s.id} onClick={()=>open(s)}><span><img src={s.posterUrl} alt=""/>
        <em>{eventDate(s)}</em></span><strong>{shortTitle(s)}</strong><small>{when(s)} · {price(s)}</small></button>)}
    </div>
    <button className="shelf-all" onClick={()=>browse(cat)}>{cat==='government_public'?'Browse public events':cat?'Browse '+label.toLowerCase():'See all events'}<ChevronRight size={16}/></button>
  </section>
}
