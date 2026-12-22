import { useEffect, useRef, useState } from 'react'
import { ChevronRight, ChevronLeft, Languages, MonitorPlay, Pause, Play, Star, TicketPercent, X } from 'lucide-react'
import type { UIPreviewState } from '../../types/huntmyshow'
import { formatDuration, type CatalogMovie } from '../../data/catalogM2'
import { films, Heading, Loading, Page, Rating } from './Discovery'
import { DetailHeader, BookingBar } from './DetailFrame'
import { people, press } from './filmPress'
import faces from '../../assets/lineup/company.webp'
import { DetailDeck, DetailArrows, DetailIndex } from './DetailDeck'
import './movie.css'

interface MovieDetailsProps {
  movie: CatalogMovie
  previewState: UIPreviewState
  reducedMotion: boolean
  onBack: () => void
  onBookTickets: () => void
  onOpenOffersGate: () => void
  onSwipe: (film:CatalogMovie) => void
  onSelectMovie: (film:CatalogMovie) => void
}

function Credits({ids, roles}:{ids:number[],roles:string[]}) {
  return <div className="m-track phone-scroll cast-list" data-track={roles[0]}>
    {ids.map((id,i)=><div key={id}>
      <span style={{backgroundImage:'url('+faces+')',backgroundPosition:(id%4)*100/3+'% '+Math.floor(id/4)*100/3+'%'}}/>
      <b>{people[id]}</b><small>{roles[i]}</small>
    </div>)}
  </div>
}

function getScore(key:string) {
  try {return Number(localStorage.getItem(key))||0} catch {return 0}
}

export function MovieDetailsScreen(props:MovieDetailsProps){
  if(props.previewState==='loading')return <Loading/>
  return <DetailDeck key={String(props.reducedMotion)} item={props.movie} items={films} select={props.onSwipe} reduced={props.reducedMotion}
    render={(movie,step,standby)=><Film {...props} movie={movie} step={step} standby={standby}/>} />
}

interface FilmProps extends MovieDetailsProps {
  step:(dir:number)=>void
  standby:boolean
}
function Film({movie:f,reducedMotion,onBack,onBookTickets,onOpenOffersGate,onSelectMovie,step,standby}:FilmProps) {
  const info=press[f.id]
  const upcoming=f.status==='upcoming'
  const ratingKey='hunt.score.'+f.id
  const [rating,setRating]=useState(()=>getScore(ratingKey))
  const [draft,setDraft]=useState(rating)
  const [notice,setNotice]=useState('')
  const [mode,setMode]=useState<'preview'|'rate'|null>(null)
  const [frame,setFrame]=useState(0)
  const [playing,setPlaying]=useState(false)
  const reviews=useRef<HTMLElement>(null)
  const modal=useRef<HTMLDialogElement>(null)
  const images=[...info.scenes,f.posterUrl]

  useEffect(()=>{
    if(!playing)return
    const timer=window.setTimeout(()=>{
      if(frame===images.length-1) setPlaying(false)
      else setFrame(frame+1)
    },2900)
    return ()=>window.clearTimeout(timer)
  },[playing,frame,images.length])

  // Keep the native focus trap and place the dialog over the scaled phone.
  useEffect(()=>{
    const dialog=modal.current
    const screen=dialog?.parentElement
    if(!dialog||!screen||!mode)return
    const position=()=>{
      const bounds=screen.getBoundingClientRect()
      Object.assign(dialog.style,{
        top:bounds.top+bounds.height/2+'px',left:bounds.left+bounds.width/2+'px',
        width:Math.min(bounds.width,412)+'px',maxHeight:bounds.height*.95+'px'
      })
    }
    position()
    const observer=new ResizeObserver(position)
    observer.observe(screen)
    window.addEventListener('resize',position)
    return ()=>{observer.disconnect();window.removeEventListener('resize',position)}
  },[mode])

  function open(view:'preview'|'rate',index=0,auto=false){
    setFrame(index)
    setPlaying(auto&&!reducedMotion)
    setDraft(rating)
    setMode(view)
    modal.current!.showModal()
  }
  function save(value:number){
    setRating(value)
    try {
      if(value) localStorage.setItem(ratingKey,String(value))
      else localStorage.removeItem(ratingKey)
      setNotice(value?'Rating saved on this device':'Rating removed')
    } catch {setNotice('Storage unavailable. Change applies to this view only.')}
    modal.current?.close()
  }
  return <>
    <Page dock={false} standby={standby}>
      <DetailHeader item={f} back={onBack} reduced={reducedMotion} standby={standby}/>
      <div className="cine-fold">
        <div className="film-hero">
          <img draggable={false} src={f.posterUrl} alt={f.title+' poster'}/>
          <DetailArrows kind="movie" step={step}/>
          <button onClick={()=>open('preview',0,true)}><Play size={15} fill="currentColor"/>Watch preview</button>
        </div>
        <section className="film-info">
          <DetailIndex items={films} item={f}/>
          <div className="film-kicker">{upcoming?'Coming soon':'In cinemas'} <i/> {f.releaseDate}</div>
          <h1>{f.title}</h1>
          <div className="film-facts"><b>{f.ageRating}</b><span>{formatDuration(f.durationMinutes)}</span> · {f.genres.join(', ')}</div>
          {info.votes&&<div className="film-score">
            <button aria-label="Read audience reviews" onClick={()=>reviews.current?.scrollIntoView({behavior:reducedMotion?'instant':'smooth',block:'start'})}>
              <Star fill="#ffbc25" stroke="#c68304" size={19}/><b>{f.ratingIllustrative}</b>/10 <span>{info.votes} votes</span><ChevronRight size={16}/>
            </button>
            <button onClick={()=>open('rate')}>{rating?'You · '+rating+'/10':'Rate now'}</button>
          </div>}
          {notice&&<small role="status">{notice}</small>}
          <div className="film-meta"><Languages size={17}/>{f.languages.join(', ')}</div>
          <div className="film-meta"><MonitorPlay size={17}/>{f.formats.join('  ·  ')}</div>
          <h2>About the film</h2>
          <p>{f.synopsis}</p>
          {!upcoming&&<button className="cine-offer" onClick={onOpenOffersGate}>
            <TicketPercent size={29}/><span>Offers &amp; coupons<small>Explore ticket deals</small></span><ChevronRight size={20}/>
          </button>}
        </section>
      </div>
      <section className="credits-frame">
      <Heading>Cast</Heading>
      <Credits ids={info.cast} roles={info.roles}/>
      <Heading>Crew</Heading>
      <Credits ids={info.crew} roles={['Director','Writer','Music']}/>
      </section>
      {info.reviews&&<section className="cine-reviews" ref={reviews}>
        <Heading>Audience reviews</Heading>
        <div className="m-track phone-scroll" data-track="reviews">
          {info.reviews.map(([name,score,quote])=><article key={name}>
            <div><b>{name}</b><Star size={14} fill="#ffbc25" stroke="#c68304"/>{score}/10</div>
            <p>{quote}</p>
          </article>)}
        </div>
      </section>}
      <section className="stills-frame">
      <Heading>Posters &amp; stills</Heading>
      <div className="cine-gallery">{images.map((src,i)=><button key={i} onClick={()=>open('preview',i)}>
        <img loading="lazy" src={src} alt={i===2?'View poster':'View still '+(i+1)}/>
      </button>)}</div>
      </section>
      <Heading>You might also like</Heading>
      <div className="m-track m-posters phone-scroll" data-track="more">
        {films.filter(film=>film.id!==f.id).map(film=><button key={film.id} onClick={()=>onSelectMovie(film)}>
          <span><img loading="lazy" src={film.posterUrl} alt=""/><Rating film={film}/></span>
          <strong>{film.title}</strong><small>{film.genres.join(' · ')}</small>
        </button>)}
      </div>
      <p className="m-sample">Illustrative films, credits, reviews and ratings</p>
    </Page>
    <BookingBar item={f} book={onBookTickets}/>
    <dialog className="film-dialog" ref={modal} aria-label={mode==='rate'?'Rate '+f.title:'Film preview'}
      onClose={()=>{setPlaying(false);setMode(null)}} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
      {mode&&<div className={'cine-modal '+mode}>
        <header><b>{f.title}</b><button aria-label="Close" onClick={()=>modal.current?.close()}><X size={22}/></button></header>
        {mode==='rate'?<>
          <h2>How was the film?</h2>
          <p>Your personal rating stays on this device.</p>
          <div className="score-options">{Array.from({length:10},(_,i)=><button key={i} aria-pressed={draft===i+1} onClick={()=>setDraft(i+1)}>{i+1}</button>)}</div>
          <button className="m-primary" disabled={!draft} onClick={()=>save(draft)}>Save rating</button>
          {!!rating&&<button onClick={()=>save(0)}>Remove saved rating</button>}
        </>:<>
          <small>Concept preview · {frame+1} of {images.length}</small>
          <img key={frame} src={images[frame]} alt={frame===2?'Poster':'Concept still '+(frame+1)}/>
          <p>{f.tagline}</p>
          <div className="cine-controls">
            <button aria-label="Previous image" onClick={()=>{setPlaying(false);setFrame((frame+images.length-1)%images.length)}}><ChevronLeft/></button>
            <button aria-label={playing?'Pause':'Play'} onClick={()=>{if(!playing&&frame===images.length-1)setFrame(0);setPlaying(!playing)}}>{playing?<Pause/>:<Play/>}</button>
            <button aria-label="Next image" onClick={()=>{setPlaying(false);setFrame((frame+1)%images.length)}}><ChevronRight/></button>
          </div>
        </>}
      </div>}
    </dialog>
  </>
}
