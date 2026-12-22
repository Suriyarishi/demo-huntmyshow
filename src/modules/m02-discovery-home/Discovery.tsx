import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { ArrowRight, ChevronDown, ChevronRight, MapPin, SearchX, Star } from 'lucide-react'
import { ILLUSTRATIVE_MOVIES as films, ILLUSTRATIVE_EVENTS as events, EVENT_CATEGORY_META as categories, getVenueById, formatDuration, type CatalogEvent, type CatalogMovie } from '../../data/catalogM2'
import { savedShows } from './components/DetailActions'
import './discovery.css'

export { films, events, categories }
export type Show = CatalogMovie | CatalogEvent
// Only the Bengaluru fixture includes district data. Avoid attaching it to other cities.
export function locality(id:string,city:string) {
  const venue=getVenueById(id)
  return city==='Bengaluru' && venue.id===id ? venue.area : city
}
export const clean = (s:string)=>s.replace(' (Sample)','')
export const price = (e:CatalogEvent)=>e.startingPrice?'From ₹'+e.startingPrice:'Free entry'
export const eventDate = (e:CatalogEvent)=>e.dateLabel.replace('Open Daily · Timed Entry','Daily').replace(' 2026','')
export const shortTitle = (s:Show)=>s.title.split(/ — |: | \(/)[0]
export const when = (e:CatalogEvent)=>e.admissionWindow.split(' · ').pop()!.replace(/^(Show |First Ball |Admission Window: |Public Entry: )/,'').split(' – ')[0].split(' (')[0]
export function Loading(){
  return <div role="status" aria-label="Loading" className="discover-loading"><i/><i/><i/><i/></div>
}
export function Page({children,dock=true,standby=false}:{children:ReactNode;dock?:boolean;standby?:boolean}){
  const scroll=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if(standby)return
    const el=scroll.current!
    const entry=location.href
    const tracks=[el,...el.querySelectorAll<HTMLElement>('[data-track]')]
    const restore=history.state?.discoveryScroll
    function remember(){
      if(location.href===entry)history.replaceState({...history.state,discoveryScroll:Object.fromEntries(tracks.map(t=>[t.dataset.track||'y',t===el?t.scrollTop:t.scrollLeft]))},'')
    }
    tracks.forEach(t=>{
      if(t===el)t.scrollTop=restore?.y||0
      else if(restore?.[t.dataset.track!] != null)t.scrollLeft=restore[t.dataset.track!]
      t.addEventListener('scroll',remember)
    })
    // Save even if the user taps before the browser dispatches the last scroll event.
    el.addEventListener('click',remember,true)
    return ()=>{
      el.removeEventListener('click',remember,true)
      tracks.forEach(t=>t.removeEventListener('scroll',remember))
    }
  },[standby])
  return <div ref={scroll} className={'m2 phone-scroll '+(dock?'with-dock':'')}>{children}</div>
}
export function CityButton({name,change}:{name:string;change:()=>void}){
  return <button className="m-city" onClick={change} aria-label={'Change city, '+name}><MapPin size={16}/><b>{name}</b><ChevronDown size={15}/></button>
}
export function Heading({children,more}:{children:ReactNode;more?:()=>void}){
  return <div className="m-heading"><h2>{children}</h2>{more&&<button aria-label={typeof children==='string'?'See all · '+children:undefined} onClick={more}>See all <ChevronRight size={16}/></button>}</div>
}
export function Empty({title,copy,action,reset}:{title:string;copy:string;action:string;reset:()=>void}){
  return <div className="m-empty"><SearchX size={32}/><h2>{title}</h2><p>{copy}</p><button className="m-primary" onClick={reset}>{action}</button></div>
}
export function Rating({film}:{film:CatalogMovie}){
  return film.ratingIllustrative?<span className="m-rating"><Star size={13} fill="currentColor"/>{film.ratingIllustrative}</span>:null
}
export function Row({item,open,city}:{item:Show;open:()=>void;city:string}){
  return <button className="m-row" onClick={open}>
    <img src={item.posterUrl} alt=""/><span><strong>{shortTitle(item)}</strong>
    <small>{item.kind==='movie'?item.genres[0]+' · '+formatDuration(item.durationMinutes):eventDate(item)+' · '+when(item)+' · '+locality(item.venueId,city)}</small>
    <small>{item.kind==='movie'?item.languages.join(', '):price(item)}</small></span><ChevronRight size={17}/></button>
}
export function Saved({open}:{open:(s:Show)=>void}){
  const list=savedShows().reverse().map(id=>[...films,...events].find(s=>s.id===id)).filter((s):s is Show=>!!s)
  return list.length?<><Heading>Saved for later</Heading><div className="m-track phone-scroll" data-track="saved">{list.map(s=><button key={s.id} onClick={()=>open(s)} className="m-saved"><img alt="" src={s.posterUrl}/><b>{shortTitle(s)}</b><ArrowRight size={16}/></button>)}</div></>:null
}
export function Sample(){
  return <p className="m-sample">Sample listings &amp; prices · 20 Dec 2026</p>
}
