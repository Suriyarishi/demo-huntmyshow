import { useSeatMotion } from './useSeatMotion'
import { useState } from 'react'
import { ZoomIn, ZoomOut, Pencil, UsersRound } from 'lucide-react'
import { adjacent, blocked, rows, price, zone } from './schedule'

interface Props {
  sold:ReadonlySet<string>; compare?:string[]; reducedMotion:boolean; stage:string; seats:string[]; qty:number; tiers:string[]; prices:number[]
  select:(seats:string[])=>void; edit:()=>void
}
export function SeatMap({sold,compare,reducedMotion,stage,seats,qty,tiers,prices,select,edit}:Props) {
  const [zoom,setZoom]=useState(false)
  const area=useSeatMotion(seats,reducedMotion)
  const missing=compare?.filter(id=>sold.has(id))??[]
  const full=rows.length*8===sold.size+blocked.size
  return <div ref={area} className="seat-area">
    <div className="line">
      <h3 aria-live="polite">{full?'Show sold out':compare&&seats.length===qty?
        (seats.every(id=>compare.includes(id))?'Same seats available':'Seats selected'):
        missing.length?missing.join(', ')+' sold':seats.length===qty?'Seats selected':seats.length?'Pick '+(qty-seats.length)+' more':'Select '+qty+(qty===1?' seat':' seats')}</h3>
      {compare?<small>{qty} {qty===1?'ticket':'tickets'}</small>:<button className="edit" onClick={edit}><Pencil size={13}/> {qty} {qty===1?'ticket':'tickets'}</button>}
    </div>
    <div className="legend">{['Available','Selected','Blocked','Sold'].map(x=>
      <span key={x}><i className={x}>{x==='Selected'?'✓':x==='Blocked'?'×':x==='Sold'?'–':''}</i>{x}</span>)}
      <button className="zoom" aria-label={zoom?'Zoom out':'Zoom in'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut size={18}/>:<ZoomIn size={18}/>}</button>
    </div>
    <div className="pan"><div className={zoom?'map enlarged':'map'}>
      <div className="stage">{stage} this way</div>
      {tiers.map((t,z)=>{
        const group = adjacent(z,qty,sold)
        return <section className="tier" key={t}>
          <div className="line"><h4>{t} <span>· {price(prices[z])}</span></h4>
            {!!group.length&&!seats.length && <button className="group-pick" onClick={()=>select(group)}>
              <UsersRound size={14}/>{group[0]}–{group.at(-1)} · {price(prices[z]*qty)}
            </button>}</div>
          {rows.filter(r=>zone(r)===z).map(row=><div className="row" key={row}><small>{row}</small>
            {Array.from({length:8},(_,i)=>{
              const id=row+(i+1)
              const selected=seats.includes(id)
              const status=sold.has(id)?'Sold':blocked.has(id)?'Blocked':selected?'Selected':'Available'
              return <button key={id} data-seat={id} data-missing={missing.includes(id)||undefined} className={status} aria-label={id+' '+status+' '+price(prices[z])}
                aria-pressed={selected} disabled={sold.has(id)||blocked.has(id)||(!selected&&qty===seats.length)}
                onClick={()=>select(selected?seats.filter(s=>s!==id):[...seats,id])}>
                {missing.includes(id)?id:status==='Blocked'?'×':status==='Sold'?'–':selected?id:i+1}</button>
            })}</div>)}
        </section>
      })}
    </div></div>
  </div>
}
