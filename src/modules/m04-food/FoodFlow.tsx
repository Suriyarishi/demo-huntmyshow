import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, MapPin, Minus, Plus, ShoppingBag, Store, Trash2, Ticket, AlertCircle } from 'lucide-react'
import type { UIPreviewState } from '../../types/huntmyshow'
import { Sheet } from '../m03-booking/Booking'
import type { Draft, Item } from '../m03-booking/schedule'
import { bill, cafeteria, demo, money, type FoodScreen, type Product } from './menu'
import art from '../../assets/generated/cinema-menu.webp'
import './food.css'

interface Props{
  item:Item; screen:FoodScreen; state:UIPreviewState; reset:()=>void; done:()=>void
  next:(page:FoodScreen|'C13'|'C14',draft:Draft)=>void
}
function Photo({product:p}:{product:Product}){
  return <span className="food-photo" role="img" aria-label={p.name}
    style={{backgroundImage:'url('+art+')',backgroundPosition:(p.pic%3)*50+'% '+Math.floor(p.pic/3)*50+'%'}}/>
}
function Counter({name,n,set,minimum=0}:{name:string;n:number;minimum?:number;set:(num:number)=>void}){
  return <div className="count-food">
    <button disabled={n<=minimum} aria-label={'Remove one '+name} onClick={()=>set(n-1)}>{n===1&&!minimum?<Trash2 size={15}/>:<Minus size={16}/>}</button>
    <b>{n}</b><button aria-label={'Add one '+name} disabled={n>=10} onClick={()=>set(n+1)}><Plus size={16}/></button>
  </div>
}
const categories=['All','Combos','Popcorn','Snacks','Drinks']
type Choice={p:Product;idx:number;qty:number;editing?:string}
export function FoodFlow({item,screen,state,reset,next,done}:Props){
  const [draft,setDraft]=useState<Draft>(()=>{
    const saved:Draft=history.state?.draft??demo(item,screen)
    try {
      const cart=sessionStorage.getItem('hms-cart-'+item.id+'-'+saved.until)
      if(cart)return {...saved,...JSON.parse(cart)}
    }catch { /* Fall back to this history entry in private browsing. */ }
    return saved
  })
  const [category,setCategory]=useState('All')
  const [choice,choose]=useState<Choice|null>(null)
  const [confirm,setConfirm]=useState<'skip'|'end'|null>(null)
  const [now,setNow]=useState(Date.now)
  const [ack,setAck]=useState(false)
  const venue=cafeteria(item,draft)
  const summary=screen==='C17'||!venue
  const cart=screen==='C16'&&!summary
  const menu=!summary&&!cart
  const ga=item.kind==='event'&&item.entryMode==='general_admission'
  const seats=ga?'C14':'C13'
  const products=venue?.products??[]
  const left=Math.max(0,Math.ceil((draft.until-now)/1000))
  const expired=left===0||state==='expired'
  const error=state==='error'
  const loading=state==='loading'
  const empty=state==='empty'
  const modal=!expired&&(!!choice||!!confirm)
  useEffect(()=>{
    if(!history.state?.draft)history.replaceState({...history.state,draft},'')
    const t=setInterval(()=>setNow(Date.now()),500)
    return ()=>clearInterval(t)
  },[])
  useEffect(()=>{setAck(false);choose(null);setConfirm(null)},[state])
  const food=draft.food??{}
  const prices=draft.foodPrices??{}
  const key=(p:Product,i:number)=>p.id+'-'+i
  const lines=products.flatMap(p=>p.sizes.map(([portion,unit],i)=>{
    const id=key(p,i)
    return {p,id,i,portion,unit:prices[id]??unit,n:food[id]??0}
  })).filter(row=>row.n>0)
  const count=lines.reduce((sum,x)=>sum+x.n,0)
  const subtotal=lines.reduce((sum,x)=>sum+x.n*x.unit,0)
  const {total,fee,tax,discount,tickets}=bill(item,draft)
  const due=total+subtotal+fee+tax-discount
  const changed=!ack&&state==='price_changed'
  const unavailable=!ack&&state==='sold_out'
  const risk=lines[0]
  const unit=(p:Product,i:number)=>prices[key(p,i)]??p.sizes[i][1]
  const persist=(value:Draft)=>{
    try {
      const id='hms-cart-'+item.id+'-'+value.until
      sessionStorage.setItem(id,JSON.stringify({food:value.food,foodPrices:value.foodPrices}))
    } catch { /* History keeps this tab usable without storage. */ }
    setDraft(value)
    history.replaceState({...history.state,draft:value},'')
  }
  function go(step:FoodScreen|'C13'|'C14',value=draft){
    if(Date.now()>=draft.until&&step!==seats){setNow(Date.now());return}
    next(step,value)
  }
  function change(id:string,n:number){
    if(changed&&!risk)reset()
    persist({...draft,food:{...food,[id]:n}})
  }
  function skip(){
    const value={...draft,food:{}}
    persist(value)
    go('C17',value)
  }
  function save(c:Choice){
    if(changed&&!risk)reset()
    const id=key(c.p,c.idx)
    const bag={...food}
    if(c.editing)delete bag[c.editing]
    bag[id]=(bag[id]??0)+c.qty
    persist({...draft,food:bag})
    choose(null)
  }
  function resolve(remove:boolean){
    if(risk){
      if(remove)change(risk.id,0)
      else persist({...draft,foodPrices:{...prices,[risk.id]:risk.unit+20}})
    }
    setAck(true)
    reset()
  }
  const blocked=!!risk&&(changed||unavailable)
  const problem=expired||error||loading||empty
  const back=()=>{if(summary&&venue)go(count?'C16':'C15');else if(cart)go('C15');else go(seats)}
  const pickup=venue?.pickup&&<div className="pickup"><Store size={19}/><div><b>Collect at the venue</b><p>{venue.pickup}</p></div></div>
  const skipButton=<button className="skip" onClick={()=>count?setConfirm('skip'):skip()}>Skip food <ArrowRight size={17}/></button>
  const issue=blocked&&<div className="food-alert" role="alert">
    <h4>{risk.p.name} {unavailable?'is sold out':'price changed'}</h4>
    <p>{unavailable?'Remove this item to continue.':money(risk.unit)+' → '+money(risk.unit+20)+' each. Your total stays the same until you accept.'}</p>
    <div>{changed&&<button onClick={()=>resolve(false)}>Accept new price</button>}<button onClick={()=>resolve(true)}>Remove item</button></div>
  </div>
  const portion=(p:Product)=>p.id==='duo'?'Large popcorn + 2 colas':p.sizes[0][0]
  function control(p:Product) {
    const row=lines.find(x=>x.p===p)
    const n=lines.filter(x=>x.p===p).reduce((s,l)=>s+l.n,0)
    if(p.sold||(unavailable&&p===(risk?.p??products[0])))return <span className="out">Sold out</span>
    if(blocked&&p===risk.p)return <span className="out">Review price</span>
    if(n&&row&&p.sizes.length===1)return <Counter n={n} name={p.name} set={v=>change(row.id,v)}/>
    return <button className="add-food" aria-label={(n?'Edit ':'Add ')+p.name} onClick={()=>{
      if(n&&row)choose({p,qty:row.n,idx:row.i,editing:row.id})
      else if(p.sizes.length===1)change(key(p,0),1)
      else choose({p,qty:1,idx:0})
    }}>{n?<>{n} added <ChevronDown size={14}/></>:<>Add <Plus size={16}/></>}</button>
  }
  const featured=products[0]
  const display=products.filter(p=>category==='All'?p!==featured:p.category===category)
  const itemSheet=choice&&<Sheet label={choice.p.name} close={()=>choose(null)}>
    <div className="custom-food">
      <Photo product={choice.p}/><p>{choice.p.note}</p>
      {choice.p.sizes.map(([label],i)=><button key={label} className="choice" aria-pressed={choice.idx===i}
        onClick={()=>choose({...choice,idx:i})}><i>{i===choice.idx&&<Check size={14}/>}</i>{label}<b>{money(unit(choice.p,i))}</b></button>)}
      <div className="panel-pay">
        <Counter minimum={choice.editing?0:1} n={choice.qty} name={choice.p.name} set={qty=>{
          if(!qty){if(choice.editing)change(choice.editing,0);choose(null)}
          else choose({...choice,qty})
        }}/>
        <button className="action" onClick={()=>save(choice)}>{choice.editing?'Update':'Add'} · {money(choice.qty*unit(choice.p,choice.idx))}</button>
      </div>
    </div>
  </Sheet>
  return <div className="booking food">
    <div className="flow" inert={modal}>
      <header>
        <button aria-label="Go back" onClick={back}><ArrowLeft size={20}/></button>
        <div><h1>{menu?'Food & drinks':cart?'Food cart':'Booking summary'}</h1>
          <p>{summary?'Review before checkout':draft.venue}</p></div>
        <strong className="clock" aria-label="Time left on ticket hold"><Clock3 size={15}/>{expired?'0:00':Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}</strong>
      </header>
      <div className="scroll phone-scroll" key={state}>
      {problem?<div role="status" className="notice">
        {expired?<Clock3 size={36}/>:error?<AlertCircle size={36}/>:<ShoppingBag size={36}/>}
        <h2>{expired?'Ticket hold expired':loading?'Loading…':error?'Couldn’t load '+(summary?'summary':'food'):(cart?'Your cart is empty':'No menu available')}</h2>
        <p>{expired?'Choose your tickets again. No payment was taken.':summary?'Your selection is saved.':'Snacks are optional. You can continue with just your tickets.'}</p>
        {expired?<button className="action" onClick={()=>go(seats,{...draft,until:0,counts:[0,0],seats:[],food:{}})}>Choose tickets again</button>:
        error?<button className="action" onClick={reset}>Try again</button>:empty&&cart?<button className="edit" onClick={()=>go('C15')}>Browse menu</button>:null}
      </div>:menu?<>
        <div className="food-tabs phone-scroll">{categories.filter(c=>c==='All'||products.some(p=>p.category===c)).map(c=>
          <button key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        {issue}
        {changed&&!risk&&<div className="food-alert">{featured.name} · Price updated from {money(unit(featured,0)-20)} to {money(unit(featured,0))}.</div>}
        {category==='All'&&<section className="feature">
          <div><span className="eyebrow">{featured.id==='duo'?'FOR TWO':'SOLO COMBO'}</span>
            <h2>{featured.name}</h2><p>{portion(featured)}</p><strong>{money(unit(featured,0))}</strong>
            {control(featured)}
          </div>
          <Photo product={featured}/>
        </section>}
        <div className="menu-heading"><h3>{category==='All'?'On the menu':category}</h3><small>{display.length} {display.length===1?'item':'items'}</small></div>
        <div className="menu-list">{display.map(p=><article key={p.id}>
          <button className="food-detail" disabled={p.sold||blocked||(unavailable&&p===products[0])} onClick={()=>choose({p,idx:0,qty:1})}>
            <h4>{p.name}</h4><p>{portion(p)}</p><strong>{money(unit(p,0))}</strong>
            {p.sizes.length>1&&<small>{p.sizes.length} options</small>}
          </button>
          <div className="product"><Photo product={p}/>{control(p)}</div>
        </article>)}</div>
        {pickup}<p className="disclaimer">Sample menu · Prices and pickup details are illustrative.</p>
      </>:cart?<div className="bag-page">
        <div className="bag-context"><Ticket size={20}/><div><h4>{item.title}</h4><p>{draft.date} · {draft.time}</p></div></div>
        {issue}
        <div className="line"><h3>{count?count+' item'+(count===1?'':'s'):'Your cart is empty'}</h3><button className="edit" onClick={()=>go('C15')}>{count?'+ Add more':'Browse menu'}</button></div>
        {lines.map(l=><article key={l.id} className="cart-line">
          <Photo product={l.p}/><div>
            <div className="line"><h4>{l.p.name}</h4><strong>{money(l.n*l.unit)}</strong></div>
            <p>{l.portion} · {money(l.unit)} each</p>
            {blocked&&risk.id===l.id?<span className="out">{unavailable?'Sold out':'Price change'}</span>:<div className="line">
              <Counter name={l.p.name} n={l.n} set={n=>change(l.id,n)}/>
              {l.p.sizes.length>1&&<button className="edit" onClick={()=>choose({p:l.p,idx:l.i,qty:l.n,editing:l.id})}>Edit</button>}
              {l.n>1&&<button className="remove" aria-label={'Remove '+l.p.name} onClick={()=>change(l.id,0)}><Trash2 size={17}/></button>}
            </div>}
          </div>
        </article>)}
        {!!count&&pickup}
        <p className="disclaimer">Sample menu · Tickets and charges are shown separately on the next screen.</p>
      </div>:<div className="summary-page">
        <div className="ticket-detail">
          <div className="identity"><img src={item.posterUrl} alt=""/><div><h2>{item.title}</h2><p>{draft.date} · {draft.time}</p>
            {item.kind==='movie'&&<p>{draft.language} · {draft.format}</p>}</div></div>
          <p><MapPin size={15}/>{draft.venue}</p>
          <div className="tear"/><div className="line"><div><small>{ga?'PASSES':'SEATS'}</small><h3>{ga?tickets.map(t=>t.qty+' × '+t.label).join(', '):draft.seats.join(', ')}</h3></div>
          <button className="edit" onClick={()=>go(seats)}>Edit tickets</button></div>
        </div>
        {venue&&<div className="summary-panel">
          <div className="line"><h3>Food & drinks</h3><button className="edit" onClick={()=>go(count?'C16':'C15')}>{count?'Edit food':'+ Add food'}</button></div>
          {count?lines.map(l=><div className="summary-food" key={l.id}><Photo product={l.p}/><div><b>{l.n} × {l.p.name}</b><p>{l.portion}</p></div><strong>{money(l.n*l.unit)}</strong></div>):<p>No food added</p>}
          {!!count&&pickup}
        </div>}
        <div className="summary-panel charges"><h3>Price breakdown</h3>
          {tickets.map(t=><div className="line" key={t.label}><span>{t.label} · {t.qty} × {money(t.unit)}</span><b>{money(t.qty*t.unit)}</b></div>)}
          {!!count&&<div className="line"><span>Food subtotal</span><b>{money(subtotal)}</b></div>}
          <div className="line"><span>Booking fee</span><b>{money(fee)}</b></div>
          <div className="line"><span>Taxes</span><b>{money(tax)}</b></div>
          <div className="line"><span>Discounts</span><b>{money(discount)}</b></div>
          <div className="line"><h3>Booking total</h3><h3>{money(due)}</h3></div>
        </div>
        <details className="summary-panel"><summary>Cancellation policy</summary>
          <p>{item.kind==='event'?item.cancellationTerms:'Sample policy · Tickets can be cancelled up to two hours before the show.'}</p>
          {!!count&&<p>Food cancellation terms depend on the venue.</p>}</details>
        <p className="disclaimer">Demo only · Fees, taxes and policies are examples. No payment is taken.</p>
      </div>}
      </div>
      {!expired&&(!summary||!problem)&&<footer className="food-footer">
        {summary?<div className="line"><div><small>Demo total</small><b>{money(due)}</b></div>
          <button className="action" onClick={()=>setConfirm('end')}>Continue <ArrowRight size={17}/></button></div>:
        <>{!!count&&!problem&&<div className="line running"><span>Food subtotal · {count} item{count===1?'':'s'}</span><strong aria-live="polite">{money(subtotal)}</strong></div>}
          <div className="line">{skipButton}
          {!!count&&!problem&&<button className="action" disabled={blocked} onClick={()=>go(cart?'C17':'C16')}>{cart?'Review booking':'View cart'} <ArrowRight size={16}/></button>}</div></>}
      </footer>}
    </div>
    {modal&&itemSheet}
    {modal&&confirm&&<Sheet label={confirm==='skip'?'Skip food?':'Booking preview complete'} close={()=>setConfirm(null)}>
      <div className="confirm">
        <p>{confirm==='skip'?'Remove '+money(subtotal)+' of food and keep your tickets?':'Your selection is ready for checkout. This demo stops before payment. No booking has been made.'}</p>
        <button className="action" onClick={confirm==='skip'?skip:done}>{confirm==='skip'?'Remove food & continue':'Return home'}</button>
        <button className="edit" onClick={()=>setConfirm(null)}>{confirm==='skip'?'Keep food':'Back to summary'}</button>
      </div>
    </Sheet>}
  </div>
}
