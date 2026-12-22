import { getVenueById, type CatalogEvent, type CatalogMovie } from '../../data/catalogM2'

export type Item = CatalogMovie | CatalogEvent
export type Step = 'C11'|'C12'|'C13'|'C14'
export type Show = {
  date:string; venue:string; time:string; language:string; format:string
}
export type Draft = Show & {
  food?:Record<string,number>; foodPrices?:Record<string,number>
  qty:number; seats:string[]; counts:number[]; until:number
}
export const price = (n:number) => n ? '₹'+n.toLocaleString('en-IN') : 'Free'
export const limit = 6
export const holdMs = 300000
export const rows = ['A','B','C','D','E','F','G','H']
export const sold = new Set(['A3','B5','B6','C1','C7','C8','D2','E8','F1','G7','G8','H4'])
export const blocked = new Set(['B1','B8','D7','F2'])
export const zone = (row:string)=> rows.indexOf(row)<3 ? 0 : rows.indexOf(row)<6 ? 1 : 2
export const sameShow = (a:Show,b:Show) => a.date===b.date && a.time===b.time &&
  a.venue===b.venue && a.language===b.language && a.format===b.format

// Explicit group shortcuts only. Keep parties on one side of the centre aisle.
export function adjacent(tier:number,qty:number,taken:ReadonlySet<string>) {
  if(qty>4 || qty<2) return []
  for(const row of ['B','A','C','E','D','F','G','H']) {
    if(zone(row)!==tier) continue
    for(const start of [5-qty,5,4-qty,6,3-qty,7]) {
      if(start<1 || start+qty>9) continue
      const seats=Array.from({length:qty},(_,i)=>row+(i+start))
      if(seats.every(s=>!blocked.has(s)&&!taken.has(s))) return seats
    }
  }
  return []
}
const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const dates = (start:number) => weekdays.map((_,i)=>weekdays[(start+i-20)%7]+' '+(start+i)+' Dec')
const times = [['10:30 AM','1:15 PM','4:40 PM','7:20 PM'],['11:10 AM','2:30 PM','6:15 PM','9:45 PM']]

export function schedule(item:Item) {
  if(item.kind==='movie') return {
    days:dates(20),venues:['Orion Horizon Multiplex','Park Lane Cinemas'],slots:times
  }
  const daily = item.category==='museum'
  return {
    days:daily ? dates(20) : item.category==='government_public' ? dates(22) : [item.dateLabel],
    venues:[getVenueById(item.venueId).name.replace(' (Sample)','')],
    slots:[daily ? ['10:00 AM','12:00 PM','2:00 PM','4:00 PM'] : [item.admissionWindow]]
  }
}
export function initialDraft(item:Item):Draft {
  const {days,venues,slots}=schedule(item)
  return {date:days[0],venue:venues[0],time:slots[0][0],
    language:item.kind==='movie'?item.languages[0]:'',
    format:item.kind==='movie'?item.formats[0]:'',
    qty:2,seats:[],counts:[0,0],until:0}
}
export function rate(item:Item,show:Show){
  if(item.kind==='event') return item.startingPrice
  const evening = ['6:15 PM','7:20 PM','9:45 PM'].includes(show.time)
  return (show.format.includes('IMAX')?230:show.format==='2D'?150:180)
    +(show.venue==='Park Lane Cinemas'?30:0)+(evening?40:0)
}

// The same schedule drives the show picker, date comparison and seat map.
export function showStatus(item:Item,show:Show) {
  const {days,venues,slots}=schedule(item)
  const venue=venues.indexOf(show.venue)
  const time=slots[venue]?.indexOf(show.time)??-1
  const day=days.indexOf(show.date)
  const language=item.kind==='movie'?item.languages.indexOf(show.language):0
  const status=(day+language+venue+time)%6
  return {full:slots[venue]?.length>1 && status===3,
    busy:slots[venue]?.length>1 && status===1}
}

const sellable=rows.flatMap(row=>Array.from({length:8},(_,i)=>row+(i+1))).filter(id=>!blocked.has(id))

// Repeatable demo inventory, never a live lock. Leave the original opening
// show and fixed-date events intact. A given screening survives reloads.
export function seatInventory(item:Item,show:Show) {
  if(item.kind!=='movie')return sold
  const {full,busy}=showStatus(item,show)
  if(full)return new Set(sellable)
  const day=schedule(item).days.indexOf(show.date)
  const opening=show.venue==='Orion Horizon Multiplex' && show.time==='10:30 AM' &&
    show.language===item.languages[0] && show.format===item.formats[0]
  if(opening&&day===0)return sold
  const key=[item.id,show.date,show.time,show.venue,show.format,show.language].join('|')
  let seed=0
  for(const c of key)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0
  const count=busy?49:12+seed%25
  const ids=sellable.slice()
  for(let i=ids.length-1;i>0;i--){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    const j=seed%(i+1)
    ;[ids[i],ids[j]]=[ids[j],ids[i]]
  }
  const taken=new Set(ids.slice(0,count))
  if(opening && (day===1||day===2)){
    // Two adjacent seats make a useful comparison across the first three days.
    for(const seat of ['B3','B4','E3','E4'])taken.delete(seat)
    if(day===1){taken.add('B4');taken.add('E4')}
  }
  return taken
}

export function availableCount(taken:ReadonlySet<string>) {
  return sellable.length-taken.size
}
