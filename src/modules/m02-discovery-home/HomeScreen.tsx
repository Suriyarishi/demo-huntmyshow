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
import { useState } from 'react'
import { ArrowUp, BadgePercent, Popcorn, Gift, Search } from 'lucide-react'
import { HuntWordmark } from '../../components/design-system/Primitives'
import { SCROLLING_ADS } from '../../data/catalogM2'
import { CityButton, Empty, Heading, Loading, Page, Rating, Sample, films, type Show } from './Discovery'
import { savedShows, toggleSaved } from './components/DetailActions'
import { Explore, Spotlight, EventMarquee } from './HomeStage'

const stamps=[BadgePercent,Popcorn,Gift]
export function HomeScreen(p:HomeScreenProps){
  const [saved, setSaved] = useState(savedShows)
  const [storageError, setStorageError] = useState(false)
  function save(id:string) {
    try {
      setSaved(toggleSaved(id))
      setStorageError(false)
    } catch { setStorageError(true) }
  }
  if(p.previewState==='loading') return <Loading/>
  const open=(s:Show)=>s.kind==='movie'?p.onSelectMovie(s):p.onSelectEvent(s)
  const error=p.previewState==='error'
  return <Page>
    <header className="m-header"><HuntWordmark size="sm"/><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <button className="m-finder" onClick={p.onSearch}><Search size={18}/>Search movies, events &amp; venues</button>
    {error||p.previewState==='empty'?<Empty title={error?'Couldn’t load shows':'No listings in '+p.city.name} copy={error?'Check your connection and try again.':'Check another city or come back later.'} action={error?'Try again':'Change city'} reset={error?p.reset:p.onChangeCity}/>:<>
    <Explore movies={()=>p.onOpenMoviesTab()} browse={p.onOpenEventsTab}/>
    <Spotlight open={open} saved={saved} save={save} still={p.reducedMotion}/>
    {storageError && <p role="alert" className="m-sample">Couldn’t save on this device. Check browser storage.</p>}
    <EventMarquee browse={p.onOpenEventsTab} open={open} still={p.reducedMotion}/>
    <Heading more={()=>p.onOpenMoviesTab()}>Now showing</Heading>
    <div className="m-track m-posters phone-scroll" data-track="posters">{films.filter(f=>f.status==='now_showing').map(f=>
      <button key={f.id} onClick={()=>open(f)}><span><img alt="" src={f.posterUrl}/><Rating film={f}/></span><strong>{f.title}</strong><small>{f.genres[0]} · {f.languages.length} languages</small></button>)}</div>
    <HomeCollections
      city={p.city.name} open={open} movies={p.onOpenMoviesTab}
      browse={p.onOpenEventsTab} venues={p.onOpenVenue}
    />
    <Heading>Offers &amp; extras</Heading>
    <div className="m-track phone-scroll" data-track="ads">
      {SCROLLING_ADS.map((ad,i)=>{
        const Stamp=stamps[i]
        return <button className="m-promo" key={ad.id} onClick={[p.onOpenOffersGate,()=>p.onOpenMoviesTab(),p.onOpenGifts][i]}>
          <span aria-hidden="true"><Stamp size={32} strokeWidth={1.6}/></span>
          <small>{ad.badge}</small><strong>{ad.headline}</strong>{ad.sub}
        </button>
      })}
    </div>
    <button className="home-top" onClick={e=>e.currentTarget.closest('.m2')?.scrollTo({top:0,behavior:p.reducedMotion?'instant':'smooth'})}>
      <ArrowUp size={16}/>Back to top
    </button>
    <Sample/></>}
  </Page>
}
