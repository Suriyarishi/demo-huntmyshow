import type { UIPreviewState } from '../../types/huntmyshow'
import type { CatalogMovie } from '../../data/catalogM2'
interface MovieDetailsProps {
  movie: CatalogMovie;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onBookTickets: () => void;
  onOpenOffersGate: () => void;

}
import { ArrowLeft, ChevronRight, TicketPercent } from 'lucide-react'
import { formatDuration } from '../../data/catalogM2'
import { Loading, Page, Rating, Sample } from './Discovery'
import { DetailActions } from './components/DetailActions'
export function MovieDetailsScreen({movie:f,previewState,onBack,onBookTickets,onOpenOffersGate}:MovieDetailsProps){
  if(previewState==='loading')return <Loading/>
  const upcoming=f.status==='upcoming'
  return <><Page dock={false}>
    <div className="m-still"><img alt="" src={f.posterUrl}/><div className="m-tools"><button aria-label="Go back" onClick={onBack}><ArrowLeft size={20}/></button>
      <DetailActions id={f.id} kind="movie" title={f.title}/></div>
      <div><small>{f.genres.join('   /   ')}</small><h1>{f.title}</h1><div className="m-line"><Rating film={f}/>{f.ageRating} · {formatDuration(f.durationMinutes)} · {f.releaseDate}</div></div>
    </div>
    <section className="m-story"><h2>About the film</h2><p>{f.synopsis}</p>
      <dl><dt>Languages</dt><dd>{f.languages.join(', ')}</dd><dt>Formats</dt><dd>{f.formats.join(' · ')}</dd></dl>
      {!upcoming&&<button className="m-link" onClick={onOpenOffersGate}><TicketPercent size={20}/>Offers &amp; coupons<ChevronRight size={17}/></button>}
    </section><Sample/>
  </Page><footer className="m-foot">{upcoming?<b>In cinemas {f.releaseDate} · Booking opens soon</b>:<button className="m-primary" onClick={onBookTickets}>Book Tickets</button>}</footer></>
}
