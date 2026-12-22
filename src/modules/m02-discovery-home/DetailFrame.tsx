import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, CalendarDays, Ticket } from 'lucide-react'
import { type CatalogMovie, type CatalogEvent } from '../../data/catalogM2'
import { price, shortTitle } from './Discovery'
import { DetailActions } from './components/DetailActions'

export function DetailHeader({item,reduced,standby=false,back}:{
  item:CatalogMovie|CatalogEvent;reduced:boolean;standby?:boolean;back:()=>void
}){
  const [compact,setCompact]=useState(false)
  const top=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if(standby)return
    const scroller=top.current!.closest<HTMLElement>('.m2')!
    const hero=scroller.querySelector<HTMLElement>('.film-hero')!
    const info=scroller.querySelector<HTMLElement>('.film-info')!
    let last=-1
    function sync(){
      const y=Math.max(0,scroller.scrollTop)
      setCompact(y>135)
      const t=reduced?0:Math.min(1,y/Math.max(1,hero.offsetHeight-95))
      if(last===t)return
      last=t
      hero.classList.toggle('rolling',t>0)
      hero.style.setProperty('--roll',String(t))
      info.style.setProperty('--round',28*(1-t)+'px')
    }
    sync()
    scroller.addEventListener('scroll',sync,{passive:true})
    return ()=>scroller.removeEventListener('scroll',sync)
  },[standby,reduced])
  return <div ref={top} className={'cine-tools m-tools'+(compact?' compact':'')}>
    <button aria-label="Go back" onClick={back}><ArrowLeft size={20}/></button>
    {compact&&<b>{shortTitle(item)}</b>}
    <DetailActions id={item.id} kind={item.kind} title={item.title}/>
  </div>
}

export function BookingBar({item,book}:{item:CatalogMovie|CatalogEvent;book:()=>void}){
  const movie=item.kind==='movie'
  const upcoming=movie && item.status==='upcoming'
  const label=movie?'Book Tickets':item.startingPrice?'Book Now':'Get free pass'
  return <footer className="m-foot cine-foot">
    <div className="booking-strip">
      {upcoming?<><CalendarDays size={23}/><span><b>In cinemas {item.releaseDate}</b><small>Booking opens soon</small></span></>:
        <><span>
          <small>{movie?'In cinemas':item.startingPrice?'Tickets':'Admission'}</small>
          <b>{movie?item.title:price(item)}</b>
        </span>
        <button className="m-primary" onClick={book}><Ticket size={19}/>{label}</button></>}
    </div>
  </footer>
}
