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
export function adjacent(tier:number,qty:number) {
  if(qty>4 || qty<2) return []
  for(const row of ['B','A','C','E','D','F','G','H']) {
    if(zone(row)!==tier) continue
    for(const start of [5-qty,5,4-qty,6,3-qty,7]) {
      if(start<1 || start+qty>9) continue
      const seats=Array.from({length:qty},(_,i)=>row+(i+start))
      if(seats.every(s=>!blocked.has(s)&&!sold.has(s))) return seats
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
