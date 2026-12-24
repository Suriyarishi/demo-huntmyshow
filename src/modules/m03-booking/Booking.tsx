import { cafeteria } from '../m04-food/menu'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Clock3, Minus, Plus, Ticket, X, Armchair, Check } from 'lucide-react'
import type { UIPreviewState } from '../../types/huntmyshow'
import { initialDraft, price, rate, seatInventory, availableCount, sameShow, zone, limit, holdMs, type Draft, type Item, type Show, type Step } from './schedule'
import { ShowList } from './ShowList'
import { SeatDates } from './SeatDates'
import { SeatMap } from './SeatMap'
import './booking.css'

interface Props {
  reducedMotion:boolean; screen:Step; item:Item; city:string; state:UIPreviewState
  next:(step:Step|'C15'|'C17',draft:Draft)=>void; back:()=>void; reset:()=>void
}

export function Sheet({children,close,label,inactive=false}:{inactive?:boolean;children:ReactNode;close:()=>void;label:string}) {
  const panel=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const before=document.activeElement as HTMLElement
    panel.current?.focus()
    return ()=>before?.focus()
  },[])
  return <div inert={inactive} className="shade" onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label}
      className="sheet phone-scroll" onKeyDown={e=>{
        if(e.key==='Escape') close()
        if(e.key==='Tab') {
          const els=panel.current!.querySelectorAll<HTMLElement>('button:enabled,select,input:enabled')
          const last=els[els.length-1]
          if(e.shiftKey && (document.activeElement===els[0]||document.activeElement===panel.current)){e.preventDefault();last.focus()}
          else if(!e.shiftKey && document.activeElement===last){e.preventDefault();els[0].focus()}
        }
      }}>
      <div className="line sheet-head"><h2>{label}</h2><button aria-label="Close" onClick={close}><X size={20}/></button></div>
      {children}
    </div>
  </div>
}
export function Booking({reducedMotion,screen,item,city,state,next,back,reset}:Props) {
  const event=item.kind==='event'?item:null
  const ga=event?.entryMode==='general_admission'
  const listing=screen==='C11'
  const quantity=screen==='C12'
  const fixed=event && !['museum','government_public'].includes(event.category)
  const [draft,setDraft]=useState<Draft>(()=>history.state?.draft ?? initialDraft(item))
  const [now,setNow]=useState(Date.now)
  const [panel,setPanel]=useState<'count'|'show'|'confirm'|null>(null)
  const [picker,setPicker]=useState<'language'|'format'|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  function openPicker(key:'language'|'format',button:HTMLButtonElement) {
    trigger.current=button
    setPicker(key)
  }
  function closePicker(){
    setPicker(null)
    requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))
  }
  const [candidate,setCandidate]=useState<Show>(draft)
  // Only draft owns a hold. Comparing dates never writes a second reservation.
  const [preview,setPreview]=useState<{date:string;seats:string[]}|null>(null)
  const {qty,counts,until}=draft
  const movieMap=screen==='C13'&&item.kind==='movie'
  const seats=preview?.seats??draft.seats
  const date=preview?.date??draft.date
  const sold=seatInventory(item,{...draft,date})
  const full=movieMap&&!availableCount(sold)
  const seconds=Math.max(0,Math.ceil((until-now)/1000))
  const expired=state==='expired'||(until>0&&!seconds)
  const unavailable=expired||state!=='default'
  const base=rate(item,draft)
  const tiers=event?.category==='sports'?['East pavilion','Grandstand','Family lounge']:['Standard','Premium','Lounge']
  const prices=[base,base+100,base+250]
  const passes=event?.category==='concert'?[base,base+800]:[base]
  const count=ga?counts[0]+counts[1]:seats.length
  const total=ga?passes.reduce((sum,p,i)=>sum+p*counts[i],0):seats.reduce((sum,s)=>sum+prices[zone(s[0])],0)
  const ready=ga?count>0:!full&&count===qty&&seats.every(id=>!sold.has(id))
  const positions=seats.map(id=>Number(id.slice(1)))
  const split=seats.length>1 && (seats.some(s=>s[0]!==seats[0][0]) ||
    Math.max(...positions)-Math.min(...positions)+1!==seats.length ||
    (Math.min(...positions)<=4 && Math.max(...positions)>4))
  const stage=event?.category==='sports'?'Pitch':event?'Stage':'Screen'
  const title=listing||quantity?(event?'Entry times':'Showtimes'):ga?'Select passes':'Select seats'
  const showPanel=!unavailable && (quantity||panel!==null||picker!==null)
  const filterValue=panel==='show'?candidate:draft
  useEffect(()=>{if(unavailable)setPicker(null)},[unavailable])
  useEffect(()=>{
    if(!until||expired)return
    const id=window.setInterval(()=>setNow(Date.now()),500)
    return ()=>clearInterval(id)
  },[until,expired])
  useEffect(()=>{
    const restore=()=>{
      setPreview(null)
      setPicker(null)
      setPanel(null)
    }
    window.addEventListener('popstate',restore)
    return ()=>window.removeEventListener('popstate',restore)
  },[])
  function update(fields:Partial<Draft>) {
    const value={...draft,...fields}
    history.replaceState({...history.state,draft:value},'')
    setDraft(value)
  }
  function select(changes:Partial<Draft>,remaining:number) {
    const clock=Date.now()
    setNow(clock)
    if(until&&until<=clock)return
    update({...changes,until:remaining?until||clock+holdMs:0})
  }
  function previewDay(day:string) {
    if(day===date)return
    if(day===draft.date)return setPreview(null)
    if(!draft.seats.length)return changeShow({...draft,date:day})
    const taken=seatInventory(item,{...draft,date:day})
    setPreview({date:day,seats:draft.seats.filter(id=>!taken.has(id))})
  }
  function acceptDay(){
    const clock=Date.now()
    setNow(clock)
    if(!preview||!ready||until<=clock)return
    // Start the new demo hold only after the user commits the new show.
    update({...preview,until:clock+holdMs,food:undefined,foodPrices:undefined})
    setPreview(null)
  }
  function openTimes(){
    setCandidate({...draft,date})
    setPanel('show')
  }
  function changeShow(show:Show) {
    setPreview(null)
    update({...show,food:undefined,foodPrices:undefined,seats:[],counts:[0,0],until:0})
    setPanel(null)
  }
  function close(){if(quantity)back();else setPanel(null)}
  function chooseCount(n:number){
    if(quantity)return next('C13',{...draft,qty:n})
    const kept=seats.slice(0,n)
    select({qty:n,seats:kept},kept.length)
    setPanel(null)
  }
  function continueBooking(){
    setNow(Date.now())
    if(!ready||until<=Date.now())return
    next(cafeteria(item,draft) ? 'C15' : 'C17',draft)
  }
  function recover(){
    setPreview(null)
    reset()
    setPanel(null)
    update({seats:[],counts:[0,0],until:0})
    if(state==='sold_out'||state==='empty'){
      if(listing||fixed)back()
      else next('C11',{...draft,seats:[],counts:[0,0],until:0})
    }
  }
  const when=(s:Show)=>s.date+' · '+s.time
  const selection=ga?counts.map((n,i)=>n?n+' × '+(i?'VIP':'General'):'').filter(Boolean).join(', '):seats.join(', ')
  return <div className="booking">
    <div className="flow" inert={showPanel}>
      <header>
        <button aria-label="Go back" onClick={back}><ArrowLeft size={21}/></button>
        <div><h1>{title}</h1>{!listing&&!quantity&&<p>{item.title}</p>}</div>
        {until>0&&!expired?<strong className="clock" aria-label={'Demo hold, '+seconds+' seconds left'}><Clock3 size={14}/>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</strong>:
          <small className="sample">Demo</small>}
      </header>
      {movieMap&&!unavailable&&<SeatDates movie={item} draft={draft} date={date} onDate={previewDay} onTimes={openTimes}/>}
      <div className={'scroll phone-scroll'+(movieMap?' movie-seating':'')} key={state+expired}>
        {unavailable?<div className="notice" role="status">
          <Ticket size={42} color="var(--primary)"/>
          <h2>{expired?'Selection expired':state==='sold_out'?'Sold out':state==='loading'?'Checking availability…':state==='empty'?'No shows available':'Availability changed'}</h2>
          <p>{expired?'The 5-minute hold ended. Your show and ticket count are saved.':
            state==='error'?'Refresh to choose from the latest available options.':
            state==='loading'?'Looking for open spots.':'Try another date or experience.'}</p>
          {state!=='loading'&&<button className="action" onClick={recover}>{expired?'Choose again':state==='error'?'Refresh availability':'See other options'}</button>}
        </div>:listing||quantity?
          <ShowList openPicker={openPicker} item={item} city={city} value={draft} selected={quantity?draft:undefined}
            onFilter={update} onPick={s=>next(ga?'C14':'C12',{...draft,...s})}/>:
<>
            {!movieMap&&<div className="context"><div><b>{when(draft)}</b><p>{draft.venue}{!event&&' · '+draft.language+' · '+draft.format}</p></div>
              {!fixed&&<button className="edit" onClick={()=>{setCandidate(draft);setPanel('show')}}>Change</button>}
            </div>}
            {ga?<div className="pass-area">
              <div className="identity"><img src={item.posterUrl} alt=""/><div><h2>{item.title}</h2><p>Entry only · No assigned seats</p></div></div>
              <h3>How many passes?</h3><p>Up to {limit} in total</p>
              {passes.map((p,i)=><div className="pass line" key={i}>
                <div><h4>{i?'VIP':'General admission'}</h4><p>{p?price(p)+' per person':'Free entry'}</p></div>
                <div className="stepper">{[-1,1].map(d=><button key={d} disabled={d===1?count>=limit:!counts[i]}
                  aria-label={(d===1?'Add ':'Remove ')+(i?'VIP':'General')}
                  onClick={()=>select({counts:counts.map((n,j)=>i===j?n+d:n)},count+d)}>
                  {d===1?<Plus size={16}/>:<Minus size={16}/>}</button>)}<b>{counts[i]}</b></div>
              </div>)}
              <div className="rules"><h4>Before you go</h4><p>{event?.ageAndEntryRules}</p><p>{event?.cancellationTerms}</p></div>
            </div>:<SeatMap sold={sold} compare={preview?draft.seats:undefined} reducedMotion={reducedMotion} stage={stage} qty={qty} seats={seats} tiers={tiers} prices={prices}
              edit={()=>setPanel('count')} select={s=>preview?setPreview({...preview,seats:s}):select({seats:s},s.length)}/>}
          </>}
      </div>
      {!unavailable&&!listing&&!quantity&&(
        <footer>
          <div className="hint">{preview?<><span>Held on {draft.date} · {draft.seats.join(', ')}{split&&<strong className="split"> · New seats are separated</strong>}</span>
            <button onClick={()=>setPreview(null)}>Return</button></>:full?'Try a different time or date.':count>0?<><span className={split?'split':''}>{split?'Seats are separated.':ready?'Ticket subtotal · Fees excluded':ga?'5-min demo hold':'Tap a selected seat to remove it.'}</span><button onClick={()=>select({seats:[],counts:[0,0]},0)}>Clear</button></>:
            ga?'Choose a pass to see your subtotal.':qty>1&&qty<=4?'Tap a green group price or choose seats yourself.':qty>4?'Up to 4 seats together per side of the aisle.':'Tap an open seat to select it.'}</div>
          <div className="line">
            <div aria-live="polite">{!ga&&seats.length ? <div className="seat-stubs" aria-label={selection}>
                {seats.map(id=><span key={id} data-stub={id}>{id}</span>)}
              </div>:<small>{full?date:selection||'Per ticket'}</small>}
              <b>{full?'Sold out':count?price(total):base?'From '+price(base):'Free'}</b></div>
            {full?<button className="action" onClick={openTimes}>Other times</button>:
              preview?<button className="action" disabled={!ready} onClick={acceptDay}>
                {ready?'Use '+date.slice(4):'Pick '+(qty-count)+' more'}
              </button>:
            <button className="action" disabled={!ready} onClick={continueBooking}>{ready?<>Continue <ArrowRight size={18}/></>:ga?'Add passes':count?'Pick '+(qty-count)+' more' :'Select seats'}</button>}
          </div>
        </footer>)}
    </div>
    {showPanel&&(quantity||panel==='count')&&<Sheet label="How many tickets?" close={close}>
      <div className="qty-card">
        <strong>{item.title}</strong><p>{when(draft)}</p><p>{draft.venue}{!event&&' · '+draft.language+' · '+draft.format}</p>
      </div>
      <p className="instruction">{quantity?'Tap a number to open the seat map.':count?'Reducing the count keeps your first picks.':'Choose your new ticket count.'}</p>
      <div className="numbers">{Array.from({length:limit},(_,i)=>
        <button key={i} aria-label={(i+1)+(i?' tickets':' ticket')} aria-pressed={!quantity&&qty===i+1} onClick={()=>chooseCount(i+1)}>{i+1}</button>)}</div>
      <div className="prices"><h4>Price per seat</h4>{tiers.map((t,i)=><div className="line" key={t}><span><Armchair size={17}/>{t}</span><b>{price(prices[i])}</b></div>)}</div>
    </Sheet>}
    {showPanel&&panel==='show'&&<Sheet inactive={!!picker} label={movieMap?date+' · Showtimes':'Change show'} close={close}>
      <ShowList fixedDate={movieMap} openPicker={openPicker} item={item} city={city} selected={{...draft,date}} value={candidate} onFilter={f=>setCandidate({...candidate,...f})}
        onPick={s=>{if(sameShow(s,{...draft,date}))return close(); if(!(ga?count:draft.seats.length))return changeShow(s);setCandidate(s);setPanel('confirm')}}/>
    </Sheet>}
    {showPanel&&picker&&item.kind==='movie'&&
      <Sheet label={picker==='language'?'Choose language':'Choose format'} close={closePicker}>
        <div className="picker-options">
          {(picker==='language'?item.languages:item.formats).map(option=>{
            const active=filterValue[picker]===option
            return <button key={option} type="button" aria-pressed={active} onClick={()=>{
              const change={[picker]:option}
              if(panel==='show')setCandidate({...candidate,...change})
              else update(change)
              closePicker()
            }}>
              {option}
              <span aria-hidden="true">{active&&<Check size={15} strokeWidth={3}/>}</span>
            </button>
          })}
        </div>
      </Sheet>}
    {showPanel&&panel==='confirm'&&<Sheet label="Switch shows?" close={close}>
      <div className="qty-card"><strong>{when(candidate)}</strong><p>{candidate.venue} · {candidate.language} {candidate.format}</p></div>
      <p className="instruction">Switching releases {ga?selection:draft.seats.join(', ')}. Your current selection stays if you cancel.</p>
      <div className="confirm"><button className="action" onClick={()=>changeShow(candidate)}>Switch and release</button><button className="edit" onClick={close}>Keep current show</button></div>
    </Sheet>}
  </div>
}
