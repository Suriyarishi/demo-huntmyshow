import type { City, EventCategory, UIPreviewState } from '../../types/huntmyshow'
import type { CatalogEvent } from '../../data/catalogM2'
interface EventsScreenProps {
  city: City;
  initialCategory?: EventCategory | 'all';
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onSelectEvent: (event: CatalogEvent) => void;
  onChangeCity: () => void;
 reset:()=>void;
}
import { useEntryState } from '../../useEntryState'
import { CategoryRail } from './CategoryRail'
import { Choice } from './Choices'
import { CityButton, Empty, Loading, Page, Sample, locality, categories, eventDate, events, price, shortTitle, when } from './Discovery'

// The two recurring fixtures also admit visitors on the listed December dates.
const recurring=(e:CatalogEvent)=>e.category==='museum'||e.category==='government_public'
const dayOfMonth=(e:CatalogEvent)=>Number(e.dateLabel.match(/(\d+) Dec/)?.[1]??20)

export function EventsAttractionsScreen(p:EventsScreenProps){
  const options = [['All','picks','All'],...Object.entries(categories).map(([key,value])=>[
    value.shortLabel, key==='government_public'?'public':key==='other'?'events':key,value.label
  ] as const)] as const
  const [cat,setCat]=useEntryState('category',p.initialCategory&&p.initialCategory!=='all'?categories[p.initialCategory].label:'All')
  const [date,setDate]=useEntryState('date','All')
  const [cost,setCost]=useEntryState('price','All')
  const reset=()=>{setCat('All');setDate('All');setCost('All');p.reset()}
  if(p.previewState==='loading')return <Loading/>
  const list=p.previewState==='empty'?[]:events.filter(e=>
    (cat==='All'||categories[e.category].label===cat)&&
    (date==='All'||date==='Today'&&e.dateBucket==='today'||date==='26–27 Dec'&&(e.dateBucket==='weekend'||recurring(e))||date==='31 Dec'&&(e.dateLabel.includes('31 Dec')||recurring(e)))&&
    (cost==='All'||(cost==='Free'?e.startingPrice===0:cost==='Under ₹500'?e.startingPrice<500:e.startingPrice>=500)))
    .sort((a,b)=>dayOfMonth(a)-dayOfMonth(b))
  return <Page><header className="m-header"><h1>Events</h1><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <CategoryRail items={options} selected={options.findIndex(item=>item[2]===cat)} onPick={i=>setCat(options[i][2])} still={p.reducedMotion}/>
    <div className="m-filters">
      <Choice label="Date" value={date} options={['Today','26–27 Dec','31 Dec']} choose={setDate}/>
      <Choice label="Price" value={cost} options={['Free','Under ₹500','₹500+']} choose={setCost}/>
    </div>
    <div className="m-count" aria-live="polite">{list.length} {list.length===1?'experience':'experiences'}{[cost,date,cat].some(v=>v!=='All')?<button className="m-clear" onClick={reset}>Clear filters</button>:<span>December 2026</span>}</div>

    {list.map(e=><button key={e.id} onClick={()=>p.onSelectEvent(e)} className="m-event">
      <img alt="" src={e.posterUrl}/><span>
        <small>{categories[e.category].shortLabel}</small>
        <strong>{shortTitle(e)}</strong>
        <b>{eventDate(e)} · {e.category==='museum'?'10 AM – 6 PM':when(e)}</b>
        <small>{locality(e.venueId,p.city.name)} · {e.badgeLabel}</small><em>{price(e)}</em></span>
    </button>)}
    {!list.length&&<Empty title="No matching events" copy="Clear your filters to see everything nearby." action="Clear filters" reset={reset}/>}
    <Sample/></Page>
}
