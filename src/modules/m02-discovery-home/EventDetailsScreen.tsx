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
  onSwipe: (event:CatalogEvent) => void;
}
import { CalendarDays, MapPin, ArrowUpRight, BadgeInfo, ReceiptText } from 'lucide-react'
import { getVenueById } from '../../data/catalogM2'
import { Loading, Page, Sample, categories, clean, events } from './Discovery'
import { DetailHeader, BookingBar } from './DetailFrame'
import { art } from './CategoryRail'
import { DetailDeck, DetailArrows, DetailIndex } from './DetailDeck'
import './movie.css'

export function EventDetailsScreen(props:EventDetailsProps){
  if(props.previewState==='loading')return <Loading/>
  return <DetailDeck key={String(props.reducedMotion)} item={props.event} items={events} select={props.onSwipe} reduced={props.reducedMotion}
    render={(event,step,standby)=><EventPage {...props} event={event} step={step} standby={standby}/>}/>
}

function EventPage({event:e,city,reducedMotion,onBack,onBookNow,onOpenMapsGate,step,standby}:
  EventDetailsProps & {step:(dir:number)=>void;standby:boolean}){
  const v=getVenueById(e.venueId)
  const icon=e.category==='government_public'?'public':e.category==='other'?'events':e.category
  return <>
    <Page dock={false} standby={standby}>
      <DetailHeader standby={standby} item={e} back={onBack} reduced={reducedMotion}/>
      <div className="cine-fold">
        <div className="film-hero m-live">
          <img alt={e.title+' poster'} draggable={false} src={e.posterUrl}/>
          <DetailArrows kind="event" step={step}/>
          <div className="venue-tag"><img alt="" src={art(icon)} draggable={false}/>{categories[e.category].shortLabel}</div>
        </div>
        <section className="film-info event-info">
          <DetailIndex items={events} item={e}/>
          <div className="film-kicker">{e.badgeLabel}</div>
          <h1>{e.title}</h1><p>By {clean(e.organizer)}</p>
          <div className="venue-slip ticket-card">
            <div className="m-time"><CalendarDays size={20}/><span><b>{e.dateLabel}</b>{e.admissionWindow}</span></div>
            <button className="m-time" onClick={onOpenMapsGate}><MapPin size={20}/><span><b>{clean(v.name)}</b>{city==='Bengaluru'?v.area+', ':''}{city}</span><ArrowUpRight size={18}/></button>
          </div>
          <h2>About the event</h2><p>{e.description}</p>
        </section>
      </div>
      <section className="entry-frame">
        <h2><BadgeInfo size={19}/>Entry rules</h2><p>{e.ageAndEntryRules}</p>
        <h2><ReceiptText size={19}/>Cancellation</h2><p>{e.cancellationTerms}</p>
      </section>
      <Sample/>
    </Page>
    <BookingBar item={e} book={onBookNow}/>
  </>
}
