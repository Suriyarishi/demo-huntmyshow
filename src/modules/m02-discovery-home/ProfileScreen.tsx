import type { City, UIPreviewState } from '../../types/huntmyshow'
interface ProfileScreenProps {
  recent?:{status:string;ref:string}
  onRecent:()=>void
  city: City;
  authenticatedPhone: string | null;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onChangeCity: () => void;
  onSignIn: () => void;
  onLogout: () => void;
  onTour: () => void;
  onOpenGate: (kind: 'bookings' | 'wallet' | 'offers' | 'gifts' | 'help' | 'legal') => void;
onShow:(s:Show)=>void;
}
import { ChevronRight, Gift, CircleHelp, ArrowUpRight, Wallet, Tag, FileText, UserRound, RotateCcw, LogOut } from 'lucide-react'
import admission from '../../assets/passes/ticket.webp'
import { CityButton, Heading, Loading, Page, Saved, type Show } from './Discovery'

export function ProfileScreen(p:ProfileScreenProps){
  if(p.previewState==='loading')return <Loading/>
  const phone=p.authenticatedPhone
  return <Page><header className="m-header"><h1>Profile</h1><CityButton name={p.city.name} change={p.onChangeCity}/></header>
    <div className="m-account"><UserRound size={27}/><span><strong>{phone?'My account':'Guest'}</strong><small>{phone?'+91 •••••• '+phone.slice(-4):'Sign in to see your tickets'}</small></span>
      {!phone&&<button className="m-primary" onClick={p.onSignIn}>Sign in</button>}</div>
    <button className="m-pass" onClick={()=>p.onOpenGate('bookings')}>
      <span><strong>My bookings</strong><small>Tickets &amp; booking history</small>
        <em>View bookings <ArrowUpRight size={15}/></em>
      </span>
      <img src={admission} alt=""/>
      <i aria-hidden="true"/>
    </button>
    {p.recent&&<button className="m-link" onClick={p.onRecent}>
       <ArrowUpRight size={18}/>{p.recent.status==='success'?'Last booking':'Check payment'} · {p.recent.ref}<ChevronRight size={17}/>
    </button>}
    <Saved open={p.onShow}/>
    <Heading>Benefits</Heading>
    {([['wallet','Wallet',Wallet],['gifts','Gifts & transfers',Gift],['offers','Offers & coupons',Tag],['help','Help & support',CircleHelp],['legal','Terms & privacy',FileText]] as const).map(([key,title,Icon])=><div key={key}>
      {key==='help'&&<Heading>Support</Heading>}
      <button onClick={()=>p.onOpenGate(key)} className="m-link"><Icon size={20}/>{title}<ChevronRight size={17}/></button></div>)}
    <button className="m-link" onClick={p.onTour}><RotateCcw size={20}/>Replay introduction<ChevronRight size={17}/></button>
    {phone&&<button className="m-link" onClick={p.onLogout}><LogOut size={20}/>Log out<ChevronRight size={17}/></button>}
    <p className="m-sample">HuntMyShow · Demo account</p>
  </Page>
}
