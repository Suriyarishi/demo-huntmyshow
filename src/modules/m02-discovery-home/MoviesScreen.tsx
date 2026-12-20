import type { City, UIPreviewState } from '../../types/huntmyshow'
import type { CatalogMovie } from '../../data/catalogM2'
interface MoviesScreenProps {
  city: City;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onSelectMovie: (movie: CatalogMovie) => void;
onChangeCity: () => void; reset:()=>void;
}
import { useEntryState } from '../../useEntryState'
import { formatDuration } from '../../data/catalogM2'
import { ArrowUpRight } from 'lucide-react'
import { CityButton, Empty, Loading, Page, Rating, Sample, films } from './Discovery'
import { Choice } from './Choices'
export function MoviesScreen(p:MoviesScreenProps){
  const [tab,setTab]=useEntryState('tab','now_showing')
  const [lang,setLang]=useEntryState('lang','All')
  const [genre,setGenre]=useEntryState('genre','All')
  const reset=()=>{setLang('All');setGenre('All');p.reset()}
  if(p.previewState==='loading')return <Loading/>
  const list=p.previewState==='empty'?[]:films.filter(f=>f.status===tab&&(lang==='All'||f.languages.includes(lang))&&(genre==='All'||f.genres.includes(genre)))
  return <Page><header className="m-header"><h1>Movies</h1><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <nav className="m-tabs">{['now_showing','upcoming'].map((t,i)=><button key={t} aria-pressed={t===tab} onClick={()=>setTab(t)}>{i?'Coming soon':'Now showing'}</button>)}</nav>
    <div className="m-filters">
      <Choice label="Language" value={lang} choose={setLang} options={[...new Set(films.flatMap(f=>f.languages))]}/>
      <Choice label="Genre" value={genre} choose={setGenre} options={[...new Set(films.flatMap(f=>f.genres))]}/>
      {(lang!=='All'||genre!=='All')&&<button className="m-clear" onClick={reset}>Reset</button>}
    </div>
    {list.map(f=><button key={f.id} className="m-film" onClick={()=>p.onSelectMovie(f)}>
      <img alt="" src={f.posterUrl}/><span><span className="m-line"><Rating film={f}/>{f.ageRating} · {formatDuration(f.durationMinutes)}</span>
        <strong>{f.title}</strong><small>{f.genres.join(' / ')}</small><p>{f.languages.join(', ')}</p>
        <b>{f.status==='upcoming'?f.releaseDate:f.availabilityLabel}<ArrowUpRight size={16}/></b></span>
    </button>)}
    {!list.length&&<Empty title="No matching films" copy="Try a different genre or language." action="Clear filters" reset={reset}/>}<Sample/></Page>
}
