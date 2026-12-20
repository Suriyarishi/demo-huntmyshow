import type { City, UIPreviewState } from '../../types/huntmyshow'
import type { CatalogMovie, CatalogEvent } from '../../data/catalogM2'
interface SearchScreenProps {
  query: string;
  setQuery: (q:string) => void;
  scope: 'all' | 'movies' | 'events' | 'venues';
  setScope: (s:'all' | 'movies' | 'events' | 'venues') => void;
  previewState: UIPreviewState;
  onBack: () => void;
  onSelectMovie: (movie: CatalogMovie) => void;
  onSelectEvent: (event: CatalogEvent) => void;
  onChangeCity: () => void;
  city: City;
 reset:()=>void;
}
import { useRef } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronDown, MapPin, Search, X } from 'lucide-react'
import { ILLUSTRATIVE_VENUES } from '../../data/catalogM2'
import { useEntryState } from '../../useEntryState'
import { CityButton, Empty, Heading, Loading, Page, Row, Sample, locality, categories, clean, events, films, price, type Show } from './Discovery'
const venues=[...ILLUSTRATIVE_VENUES,{id:'park',area:'',name:'Park Lane Cinemas'}]
const key=(text:string)=>text.toLowerCase().replace(/[^\p{L}\p{M}0-9₹]+/gu,' ').trim()
const searchable=(s:Show,city:string)=>s.kind==='movie'?[s.title,...s.genres,...s.formats,...s.languages,s.availabilityLabel,s.status.replace('_',' ')]:
  [s.title,categories[s.category].label,s.dateLabel,s.dateBucket,price(s),s.category==='museum'?'attractions':'',s.organizer,locality(s.venueId,city),s.category==='museum'||s.category==='government_public'?'weekend':'']
export function SearchScreen(p:SearchScreenProps){
  const {query,setQuery,scope,setScope}=p
  const input=useRef<HTMLInputElement>(null)
  const [expanded,expand]=useEntryState('venue','')
  if(p.previewState==='loading')return <Loading/>
  const term=key(query)
  const match=(text:string)=>p.previewState!=='empty'&&term.split(' ').every(word=>key(text).includes(word))
  const shows=[...films,...events].filter(s=> (scope==='all'||s.kind+'s'===scope)&&match(searchable(s,p.city.name).join(' ')))
  const places=scope==='venues'||scope==='all'?venues.filter(v=>match(clean(v.name)+' '+locality(v.id,p.city.name))):[]
  const open=(s:Show)=>s.kind==='movie'?p.onSelectMovie(s):p.onSelectEvent(s)
  function resetPosition(){
    input.current?.closest('.m2')?.scrollTo(0,0)
    expand('')
    p.reset()
  }
  function update(t:string){setQuery(t);resetPosition()}
  const suggest=scope==='movies'?['Tamil','IMAX','Drama','Upcoming']:scope==='events'?['Today','Free','Concerts','Museums']:scope==='venues'?['Orion','Theatre','Museum']:['Tamil','Today','Free','IMAX','Museums']
  const browse=!term&&p.previewState!=='empty'
  return <Page dock={false}><div className="m-search">
    <header className="m-header"><button aria-label="Go back" onClick={p.onBack}><ArrowLeft size={22}/></button><h1>Search</h1><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <div className="m-finder"><Search size={19}/><input ref={input} type="text" aria-label="Search" autoFocus placeholder="Title, language, venue or area" value={query} onChange={e=>update(e.target.value)}/>
      {query&&<button aria-label="Clear search" onClick={()=>{update('');input.current?.focus()}}><X size={18}/></button>}</div>
    <nav className="m-tabs">{(['all','movies','events','venues'] as const).map(v=><button key={v} aria-pressed={v===scope} onClick={()=>{setScope(v);resetPosition()}}>{v[0].toUpperCase()+v.slice(1)}</button>)}</nav>
  </div>
  {browse&&<><Heading>Quick searches</Heading><div className="m-suggest">{suggest.map(t=><button key={t} onClick={()=>update(t)}>{t}<ArrowUpRight size={14}/></button>)}</div></>}
  {!shows.length&&!places.length&&<Empty title="No matches found" copy="Try just part of the title, a different area or another language." action="Start again" reset={()=>{update('');setScope('all');input.current?.focus()}}/>}
  {places.length>0&&(!browse||scope==='venues')&&<><Heading>Venues</Heading>{places.map(v=>{
    const at=v.id==='v-inox-metro'||v.id==='park'?films.filter(f=>f.status==='now_showing'):events.filter(e=>e.venueId===v.id)
    return <div key={v.id}><button className="m-link" aria-expanded={expanded===v.id} onClick={()=>expand(expanded===v.id?'':v.id)}><MapPin size={18}/><span>{clean(v.name)}<small>{[...new Set([locality(v.id,p.city.name),p.city.name])].join(', ')}</small></span><ChevronDown size={18}/></button>
      {expanded===v.id&&at.map(s=><Row city={p.city.name} key={s.id} item={s} open={()=>open(s)}/>)}</div>
  })}</>}
  {(['movie','event'] as const).map(kind=>{
    const results=shows.filter(s=>s.kind===kind)
    return results.length>0&&<section key={kind}><Heading>{kind==='movie'?'Movies':'Events & attractions'}</Heading>
      {results.slice(0,browse&&scope==='all'?2:undefined).map(s=><Row city={p.city.name} item={s} key={s.id} open={()=>open(s)}/>)}</section>
  })}
  <Sample/></Page>
}
