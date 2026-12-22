import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { getVenueById, type CatalogEvent } from '../../data/catalogM2'
import type { EventCategory } from '../../types/huntmyshow'
import { Heading, Row, Saved, clean, eventDate, events, films, locality, price, shortTitle, when, type Show } from './Discovery'
import blooms from '../../assets/passes/blooms.webp'
import cinema from '../../assets/lineup/cinema.webp'
import arena from '../../assets/lineup/arena.webp'
import theatre from '../../assets/lineup/theatre.webp'
import './collections.css'

interface Props {
  city: string
  open: (s: Show) => void
  movies: (filters?: {lang?:string;tab?:'upcoming'}) => void
  browse: (cat?:EventCategory, filters?:{date?:string;price?:string}) => void
  venues: (venue?:{id:string; name:string}) => void
}

// Curate by stable ID so changing catalogue order never swaps a show's placement.
function picks(...ids:string[]) {
  return ids.map(id => events.find(e => e.id===id)).filter((e):e is CatalogEvent => !!e)
}
const weekend = picks('ev-jazz-by-night','ev-cricket-t20','ev-sunrise-run')
const budget = picks('ev-clay-studio','ev-off-script','ev-shadow-tales')
const stage = picks('ev-anjali','ev-theatre-stage')
const free = events.find(e => e.startingPrice===0)
const upcoming = films.filter(f => f.status==='upcoming')
const playing = films.filter(f => f.status==='now_showing')
const languages = [
  ['Tamil','தமிழ்','ta'],['Hindi','हिन्दी','hi'],['Telugu','తెలుగు','te'],
  ['Malayalam','മലയാളം','ml'],['Kannada','ಕನ್ನಡ','kn'],['English','Aa','en']
]
const locations = [
  {id:'v-inox-metro',image:cinema},
  {id:'v-emerald-arena',image:arena},
  {id:'v-kala-auditorium',image:theatre},
]

export function HomeCollections({city,open,movies,browse,venues}:Props) {
  return <>
    <Saved open={open}/>
    <section className="weekend-guide ticket-band">
      <Heading more={()=>browse(undefined,{date:'26–27 Dec'})}>Next weekend</Heading>
      <div className="m-track phone-scroll" data-track="weekend">
        {weekend.map(e=>
          <button key={e.id} onClick={()=>open(e)}>
            <img src={e.posterUrl} alt=""/>
            <span className="guide-date">{eventDate(e)}</span>
            <span className="guide-line"><small>{when(e)}</small><strong>{shortTitle(e)}</strong>
              <small>{locality(e.venueId,city)} · {price(e)}</small>
            </span>
            <ArrowUpRight size={20}/>
          </button>
        )}
      </div>
    </section>
    <Heading more={()=>browse(undefined,{date:'Today'})}>{'Today in '+city}</Heading>
    {events.filter(e=>e.dateBucket==='today').map(e=>
      <Row city={city} key={e.id} item={e} open={()=>open(e)}/>
    )}
    <Heading more={()=>browse(undefined,{price:'Under ₹500'})}>Under ₹500</Heading>
    <div className="m-track phone-scroll low-cost" data-track="budget">
      {budget.map(e=>
        <button key={e.id} onClick={()=>open(e)}>
          <span><img src={e.posterUrl} alt=""/><b>{price(e)}</b></span>
          <strong>{shortTitle(e)}</strong><small>{e.badgeLabel}</small>
          <small>{eventDate(e)}</small>
        </button>
      )}
    </div>
    <Heading>Movies by language</Heading>
    <div className="language-grid">
      {languages.map(([lang,word,code])=>{
        const count=playing.filter(f=>f.languages.includes(lang)).length
        return count>0 && <button key={lang} onClick={()=>movies({lang})}>
          <span aria-hidden="true" lang={code}>{word}</span><b>{lang}</b><small>{count} {count===1?'film':'films'}</small>
          <ChevronRight size={14}/>
        </button>
      })}
    </div>
    {free && <button className="free-pick" onClick={()=>open(free)}>
      <img className="garden-scene" src={free.posterUrl} alt=""/>
      <img className="garden-blooms" src={blooms} alt=""/>
      <i className="garden-edge" aria-hidden="true"/>
      <span><b>Free entry</b><strong>{shortTitle(free)}</strong>
        <small>{eventDate(free)}</small>
        <em>View details <ArrowUpRight size={15}/></em>
      </span>
    </button>}
    <Heading more={()=>browse('theatre')}>Live on stage</Heading>
    <div className="stage-diary">
      {stage.map(e=>
        <button key={e.id} onClick={()=>open(e)}>
          <img src={e.posterUrl} alt=""/>
          <span><small>{e.badgeLabel}</small><strong>{shortTitle(e)}</strong>
            <small>{when(e)} · {price(e)}</small>
          </span>
          <time>{eventDate(e).split(', ')[1]}</time>
        </button>
      )}
    </div>
    <Heading more={()=>movies({tab:'upcoming'})}>Coming soon</Heading>
    <div className="opening-soon">
      {upcoming.map(f=>
        <button key={f.id} onClick={()=>open(f)}>
          <img src={f.posterUrl} alt=""/>
          <span><small>{f.releaseDate}</small><strong>{f.title}</strong></span>
        </button>
      )}
    </div>
    <Heading more={()=>venues()}>Explore venues</Heading>
    <div className="m-track phone-scroll venue-picks" data-track="venues">
      {locations.map(({id,image})=>{
        const name=clean(getVenueById(id).name)
        const count=id==='v-inox-metro'?playing.length:events.filter(e=>e.venueId===id).length
        return <button key={id} onClick={()=>venues({id,name})}>
          <img src={image} alt=""/><strong>{name}</strong>
          <small>{locality(id,city)} · {count} {id==='v-inox-metro'?'films':'events'}</small>
        </button>
      })}
    </div>
  </>
}
