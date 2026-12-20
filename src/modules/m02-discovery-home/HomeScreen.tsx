import type { City, EventCategory, UIPreviewState } from '../../types/huntmyshow'
import type { CatalogMovie, CatalogEvent } from '../../data/catalogM2'
interface HomeScreenProps {
  city: City;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onChangeCity: () => void;
  onOpenMoviesTab: (filters?: {lang?:string;tab?:'upcoming'}) => void;
  onOpenVenue: (venue?: {id:string;name:string}) => void;
  onOpenEventsTab: (cat?: EventCategory, filters?: {date?:string;price?:string}) => void;
  onSelectMovie: (movie: CatalogMovie) => void;
  onSelectEvent: (event: CatalogEvent) => void;
  onOpenOffersGate: () => void;
  onOpenGifts:()=>void;
  onSearch:()=>void;
  reset:()=>void;
}
import { HomeCollections } from './HomeCollections'
import { useRef } from 'react'
import { ArrowUp, ArrowUpRight, Clapperboard, Music2, Landmark, MicVocal, Search, Trophy, Tickets, Drama, Trees } from 'lucide-react'
import { HuntWordmark } from '../../components/design-system/Primitives'
import { HOME_PROMO_BANNERS, SCROLLING_ADS } from '../../data/catalogM2'
import { useEntryState } from '../../useEntryState'
import { CityButton, Empty, Heading, Loading, Page, Rating, Sample, events, films, type Show } from './Discovery'

const features=[events[0],films[0],events[1]]
const shortcuts=[['Movies',Clapperboard],['Events',Tickets],['Concerts',Music2,'concert'],['Comedy',MicVocal,'comedy'],['Sports',Trophy,'sports'],['Museums',Landmark,'museum'],['Theatre',Drama,'theatre'],['Public',Trees,'government_public']] as const
export function HomeScreen(p:HomeScreenProps){
  const [index,select]=useEntryState('feature',0)
  const start=useRef(0)
  if(p.previewState==='loading') return <Loading/>
  const open=(s:Show)=>s.kind==='movie'?p.onSelectMovie(s):p.onSelectEvent(s)
  const feature=features[index]
  const banner=HOME_PROMO_BANNERS[[1,0,2][index]]
  const error=p.previewState==='error'
  return <Page>
    <header className="m-header"><HuntWordmark size="sm"/><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <button className="m-finder" onClick={p.onSearch}><Search size={18}/>Search movies, events &amp; venues</button>
    {error||p.previewState==='empty'?<Empty title={error?'Couldn’t load shows':'No listings in '+p.city.name} copy={error?'Check your connection and try again.':'Check another city or come back later.'} action={error?'Try again':'Change city'} reset={error?p.reset:p.onChangeCity}/>:<>
    <div className="m-stage" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{
      const delta=start.current-e.changedTouches[0].clientX
      if(Math.abs(delta)>42)select((index+Math.sign(delta)+3)%3)
    }}>
      <button key={index} onClick={()=>open(feature)} aria-label={'View '+feature.title} className={'m-hero slide'+index+(p.reducedMotion?' still':'')}>
        <img src={banner.imageUrl} alt=""/><img src={feature.posterUrl} alt=""/>
        <span className="m-marquee"><small>{['26 DEC   /   LIVE IN CONCERT','NOW SHOWING   /   IMAX 2D','27 DEC   /   CRICKET'][index]}</small>
          <strong>{['Neon','Eclipse','Premier'][index]}<br/>{['Monsoon','Horizon','T20'][index]}</strong>
          <b>{['From ₹999','4 languages','From ₹750'][index]} <ArrowUpRight size={16}/></b>
        </span>
      </button>
      <div className="m-pager">{features.map((s,i)=><button key={s.id} aria-label={'Show '+s.title} aria-pressed={i===index} onClick={()=>select(i)}/>)}</div>
    </div>
    <nav className="m-track phone-scroll m-quick" data-track="topics" aria-label="Explore categories">
      {shortcuts.map(([label,Icon,cat])=><button key={label} onClick={()=>label==='Movies'?p.onOpenMoviesTab():p.onOpenEventsTab(cat)}><span><Icon size={25} strokeWidth={1.65}/></span>{label}</button>)}
    </nav>
    <Heading more={()=>p.onOpenMoviesTab()}>Now showing</Heading>
    <div className="m-track m-posters phone-scroll" data-track="posters">{films.filter(f=>f.status==='now_showing').map(f=>
      <button key={f.id} onClick={()=>open(f)}><span><img alt="" src={f.posterUrl}/><Rating film={f}/></span><strong>{f.title}</strong><small>{f.genres[0]} · {f.languages.length} languages</small></button>)}</div>
    <HomeCollections
      city={p.city.name} open={open} movies={p.onOpenMoviesTab}
      browse={p.onOpenEventsTab} venues={p.onOpenVenue}
    />
    <Heading>Offers &amp; extras</Heading>
    <div className="m-track phone-scroll" data-track="ads">{SCROLLING_ADS.map((ad,i)=><button className="m-promo" key={ad.id} onClick={[p.onOpenOffersGate,()=>p.onOpenMoviesTab(),p.onOpenGifts][i]}><small>{ad.badge}</small><strong>{ad.headline}</strong>{ad.sub}</button>)}</div>
    <button className="home-top" onClick={e=>e.currentTarget.closest('.m2')?.scrollTo({top:0,behavior:p.reducedMotion?'instant':'smooth'})}>
      <ArrowUp size={16}/>Back to top
    </button>
    <Sample/></>}
  </Page>
}
