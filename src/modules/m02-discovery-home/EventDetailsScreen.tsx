import type { UIPreviewState } from '../../types/huntmyshow'
import type { CatalogEvent } from '../../data/catalogM2'
interface EventDetailsProps {
  event: CatalogEvent;
  city:string;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onBookNow: () => void;
  onOpenMapsGate: () => void;

}
import { ArrowLeft, CalendarDays, MapPin, ArrowUpRight } from 'lucide-react'
import { getVenueById } from '../../data/catalogM2'
import { Loading, Page, Sample, categories, clean, price } from './Discovery'
import { DetailActions } from './components/DetailActions'
export function EventDetailsScreen({event:e,city,previewState,onBack,onBookNow,onOpenMapsGate}:EventDetailsProps){
  if(previewState==='loading')return <Loading/>
  const v=getVenueById(e.venueId)
  return <><Page dock={false}>
    <div className="m-live"><img alt="" src={e.posterUrl}/><div className="m-tools"><button aria-label="Go back" onClick={onBack}><ArrowLeft size={20}/></button>
      <DetailActions id={e.id} kind="event" title={e.title}/></div></div>
    <section className="m-story m-stub">
      <small>{categories[e.category].shortLabel} · {e.badgeLabel}</small><h1>{e.title}</h1><p>By {clean(e.organizer)}</p>
      <div className="m-time"><CalendarDays size={21}/><span><b>{e.dateLabel}</b>{e.admissionWindow}</span></div>
      <button className="m-time" onClick={onOpenMapsGate}><MapPin size={21}/><span><b>{clean(v.name)}</b>{city==='Bengaluru'?v.area+', ':''}{city}</span><ArrowUpRight size={18}/></button>
      <h2>About the event</h2><p>{e.description}</p>
      <h2>Entry rules</h2><p>{e.ageAndEntryRules}</p><h2>Cancellation</h2><p>{e.cancellationTerms}</p>
    </section><Sample/>
  </Page><footer className="m-foot"><b>{price(e)}</b><button className="m-primary" onClick={onBookNow}>{e.startingPrice?'Book Now':'Get free pass'}</button></footer></>
}
