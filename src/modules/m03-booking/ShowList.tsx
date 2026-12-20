import { ChevronDown, Clock3, MapPin, CalendarDays, Film, Building2, Languages } from 'lucide-react'
import { getVenueById } from '../../data/catalogM2'
import { price, rate, schedule, sameShow, type Show, type Item } from './schedule'

interface Props {
  item: Item; city: string; value:Show; selected?:Show
  openPicker:(key:'language'|'format',trigger:HTMLButtonElement)=>void
  onFilter:(part:Partial<Show>)=>void; onPick:(s:Show)=>void
}
export function ShowList({item,city,value,selected,openPicker,onFilter,onPick}:Props) {
  const {days,venues,slots}=schedule(item)
  const movie=item.kind==='movie'
  const offset=days.indexOf(value.date)+ (movie?item.languages.indexOf(value.language):0)
  return <>
    <div className="identity">
      <img src={item.posterUrl} alt=""/>
      <div><h2>{item.title}</h2>
        {movie?<p>{item.ageRating} · {Math.floor(item.durationMinutes/60)}h {item.durationMinutes%60}m · {item.genres[0]}</p>:
          <p>{item.entryMode==='assigned_seats'?'Reserved seating':'General admission'}</p>}
        <span><MapPin size={14}/>{movie?city:getVenueById(item.venueId).area+', Bengaluru'}</span>
      </div>
    </div>
    {days.length>1 && <div className="date-strip">
      <div className="line"><h3>Pick a date</h3><span><CalendarDays size={15}/>December 2026</span></div>
      <div className="dates">{days.map(day=>
        <button key={day} aria-label={day} aria-pressed={day===value.date} onClick={()=>onFilter({date:day})}>
          {day.slice(0,3)}<b>{day.split(' ')[1]}</b>
        </button>)}</div>
    </div>}
    {movie && <div className="filters">
      {(['language','format'] as const).map(key=>
        <button key={key} type="button" aria-haspopup="dialog"
          aria-label={key+' · '+value[key]} onClick={e=>openPicker(key,e.currentTarget)}>
          {key==='language'?<Languages size={17}/>:<Film size={16}/>}
          {value[key]}<ChevronDown size={15}/>
        </button>)}
    </div>}
    <div className="shows">
      <div className="line"><h3>{movie?'Select a showtime':'Select entry time'}</h3><small>{movie?'Starting price per seat':value.date}</small></div>
      {venues.map((venue,i)=><section key={venue}>
        <div className="venue"><div className="cinema"><Building2 size={20}/></div><div>
          <h4>{venue}</h4>
          <p>{movie? value.language+' · '+value.format : item.admissionWindow}</p>
        </div></div>
        <div className="slots">{slots[i].map((time,j)=>{
          const show={venue,time,date:value.date,language:value.language,format:value.format}
          const status=(offset+i+j)%6
          const full=slots[i].length>1 && status===3
          return <button key={time} disabled={full} aria-pressed={!!selected&&sameShow(show,selected)}
            onClick={()=>onPick(show)}>
            <b>{time}</b>
            <small>{full?'Sold out':price(rate(item,show))}</small>
            {!full&&status===1&&slots[i].length>1&&<span aria-label="Filling fast"/>}
          </button>
        })}</div>
      </section>)}
      {slots[0].length>1&&<p className="key"><i/>Filling fast <span/>Sold out</p>}
      <p className="demo"><Clock3 size={13}/> Sample schedule and ticket prices</p>
    </div>
  </>
}
