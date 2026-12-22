import { Armchair, CalendarDays, ChevronDown } from 'lucide-react'
import { availableCount, type Draft, type Item, schedule, seatInventory } from './schedule'
import './seat-dates.css'

type Props={
  movie:Extract<Item,{kind:'movie'}>
  draft:Draft
  date:string
  onDate:(date:string)=>void
  onTimes:()=>void
}

export function SeatDates({movie,draft,date,onDate,onTimes}:Props){
  const {days}=schedule(movie)
  const held=draft.seats
  const compare=held.length>0
  return <section className="seat-dates" aria-label="Compare dates for the same show">
    <div className="line show-place">
      <div><b>{draft.venue}</b><p>{draft.language} · {draft.format}</p></div>
      <button className="time-menu" onClick={onTimes} aria-haspopup="dialog" aria-label={'Showtimes, '+draft.time}>
        {draft.time}<ChevronDown size={15}/>
      </button>
    </div>
    <div className="line day-caption">
      <b><CalendarDays size={14}/>Dec 2026</b>
      <span><Armchair size={14}/>{compare?'Matches for '+(held.length>3?'your '+held.length+' seats':held.join(', ')):'Seats left'}</span>
    </div>
    <div className="seat-week" role="group" aria-label="Show date">
      {days.map(day=>{
        const taken=seatInventory(movie,{...draft,date:day})
        const full=!availableCount(taken)
        const matches=held.filter(id=>!taken.has(id)).length
        const [dayName,dayNumber]=day.split(' ')
        const detail=full?'Sold out':compare?matches+' of '+held.length+' seats available':availableCount(taken)+' seats left'
        return <button key={day} aria-pressed={day===date} title={day+' · '+detail}
          aria-label={day} aria-description={detail} data-full={full} onClick={()=>onDate(day)}>
          <span>{dayName}</span><b>{dayNumber}</b>
          <em>{full?'Full':compare?matches+'/'+held.length:availableCount(taken)}</em>
        </button>
      })}
    </div>
  </section>
}
