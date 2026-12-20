import { getVenueById } from '../../data/catalogM2'
import { initialDraft, holdMs, rate, zone, type Draft, type Item } from '../m03-booking/schedule'

export type FoodScreen='C15'|'C16'|'C17'
export type Product={
  id:string; name:string; category:'Combos'|'Popcorn'|'Snacks'|'Drinks'
  pic:number; note:string; sizes:[string,number][]; sold?:boolean
}

// Sample menu for the prototype. No partner inventory or payment service.
const catalog:Product[]=[
  {id:'duo',name:'Popcorn duo',category:'Combos',pic:0,note:'Butter popcorn to share with two chilled colas.',sizes:[['Large tub + 2 × 330 ml Coke',399],['Large tub + 2 × 330 ml Pepsi',399]]},
  {id:'butter',name:'Butter popcorn',category:'Popcorn',pic:1,note:'Warm popcorn tossed with butter and a pinch of salt.',sizes:[['Regular · 90 g',160],['Large · 150 g',220]]},
  {id:'caramel',name:'Caramel crunch',category:'Popcorn',pic:2,note:'Crunchy popcorn with a caramel glaze.',sizes:[['Regular · 100 g',190],['Large · 160 g',255]]},
  {id:'nachos',name:'Cheesy nachos',category:'Snacks',pic:3,note:'Corn chips with a side of cheese dip.',sizes:[['120 g + dip',175]]},
  {id:'samosa',name:'Punjabi samosas',category:'Snacks',pic:4,note:'Potato and pea filling with mint chutney.',sizes:[['2 pieces',90]]},
  {id:'fries',name:'Classic fries',category:'Snacks',pic:5,note:'Crispy fries with sea salt.',sizes:[['150 g',120]],sold:true},
  {id:'cola',name:'Chilled cola',category:'Drinks',pic:6,note:'Choose your drink and size.',sizes:[['Coke · 330 ml',95],['Pepsi · 330 ml',95],['Coke · 500 ml',125],['Pepsi · 500 ml',125]]},
  {id:'water',name:'Bottled water',category:'Drinks',pic:7,note:'Still water in a sealed bottle.',sizes:[['500 ml',30]]},
  {id:'solo',name:'Nachos & cola',category:'Combos',pic:8,note:'Crunchy nachos, cheese dip and one cold drink.',sizes:[['120 g + 330 ml Coke',230],['120 g + 330 ml Pepsi',230]]}
]
export function cafeteria(item:Item,draft:Draft) {
  const venue=item.kind==='event'?getVenueById(item.venueId):
    draft.venue==='Orion Horizon Multiplex'?getVenueById('v-inox-metro'):null
  if(!venue?.hasCafeteria) return null
  const products=item.kind==='movie'?catalog:catalog.filter(p=>
    (item.category==='sports'?['solo','samosa','cola','water','nachos']:['solo','nachos','fries','cola','water']).includes(p.id))
  return {products,pickup:venue.pickupInstructions}
}
export function demo(item:Item,screen:FoodScreen):Draft {
  const draft=initialDraft(item)
  if(item.kind==='event' && item.entryMode==='general_admission')draft.counts=[2,0]
  else draft.seats=['E3','E4']
  draft.until=Date.now()+holdMs
  const first=cafeteria(item,draft)?.products[0]
  if(first && screen!=='C15') draft.food={[first.id+'-0']:1}
  return draft
}
export const money=(n:number)=>'₹'+n.toLocaleString('en-IN')
export function bill(item:Item,draft:Draft){
  const ga=item.kind==='event'&&item.entryMode==='general_admission'
  const base=rate(item,draft)
  const tickets=ga?draft.counts.map((n,i)=>({label:i?'VIP':'General admission',qty:n,unit:base+800*i})):
    [0,100,250].map((extra,i)=>{
      const seats=draft.seats.filter(s=>zone(s[0])===i)
      return {label:'Seats '+seats.join(', '),qty:seats.length,unit:base+extra}
    })
  const total=tickets.reduce((sum,t)=>sum+t.qty*t.unit,0)
  // Illustrative flat amounts only, pending commercial approval.
  return {tickets:tickets.filter(t=>t.qty),total,fee:total?30:0,tax:total?5:0,discount:0}
}
