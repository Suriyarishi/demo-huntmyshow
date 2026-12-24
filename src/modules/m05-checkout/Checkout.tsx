import { AccessForm } from '../m01-auth-city/LoginOtpScreen'
import { EntryStub, EntryViewer } from './EntryCode'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Armchair,
  BadgePercent,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Copy,
  CreditCard,
  Gift,
  Landmark,
  MapPin,
  Navigation,
  Pencil,
  Plus,
  ShieldCheck,
  Smartphone,
  Ticket,
  Wallet,
  X,
  Car,
  PlusCircle,
  MinusCircle,
} from 'lucide-react'
import type { UIPreviewState } from '../../types/huntmyshow'
import { Sheet } from '../m03-booking/Booking'
import type { Item } from '../m03-booking/schedule'
import { money } from '../m04-food/menu'
import menu from '../../assets/generated/cinema-menu.webp'
import { Art } from './Artwork'
import {
  read,
  save,
  starting,
  record,
  recharge,
  loadDraft,
  costs,
  locked,
  reference,
  accountKey,
  type Order,
  type Page,
  type Outcome,
  type Method,
  type Topup,
} from './model'
import './checkout.css'

const titles = {
  C17: 'Booking summary',
  C18: 'Offers & coupons',
  C19: 'Checkout',
  C20: 'Payment status',
  C21: 'Booking confirmed',
  C22: 'Hunt Wallet',
  C23: 'Add money',
  C24: 'Wallet payment',
  C25: 'Your reward',
}
export function isCheckout(id: string): id is Page {
  return Object.hasOwn(titles, id)
}
type Target = Page | 'C13' | 'C14' | 'C15' | 'C16' | 'C04'
type Props = {
  screen: Page
  item: Item
  state: UIPreviewState
  phone: string | null
  authenticate: (phone: string) => void
  reset: () => void
  leave: () => void
  go: (screen: Target, extra?: object, replace?: boolean) => void
}
type Modal =
  | 'contact'
  | 'otp'
  | 'pay'
  | 'help'
  | 'receipt'
  | 'history'
  | 'add'
  | 'policy'
  | 'demo'
  | 'cab'
  | 'gift'
  | 'directions'
  | 'benefits'
  | 'entry'
  | 'bill'
  | 'cancel'
const modalTitles: Record<Modal, string> = {
  contact: 'Confirm your number',
  otp: 'Verify your number',
  pay: 'Review payment',
  help: 'Payment help',
  receipt: 'Recharge receipt',
  history: 'All transactions',
  add: 'Review top-up',
  policy: 'Cancellation policy',
  demo: 'Demo settings',
  cab: 'Book a cab',
  gift: 'Gift a ticket',
  directions: 'Venue details',
  benefits: 'Wallet benefits',
  entry: 'Transaction details',
  bill: 'Price breakdown',
  cancel: 'Leave checkout?',
}
const methods = [
  ['UPI', 'Pay using a UPI app', Smartphone],
  ['Card', 'Credit or debit card', CreditCard],
  ['Hunt Wallet', '', Wallet],
  ['Net banking', 'Choose your bank at payment', Landmark],
] as const
const outcomes: Record<Outcome, string> = {
  success: 'Success',
  pending: 'Pending',
  received: 'Paid, booking pending',
  failed: 'Failed',
  cancelled: 'Cancelled',
}
const active = (s: UIPreviewState): s is Outcome => Object.hasOwn(outcomes, s)
function Row({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <div className="pay-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
function stamp(n: number) {
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
}

export function Checkout({ item, screen: s, state, phone, authenticate, reset, go, leave }: Props) {
  // A hold identifies a booking across edits, refreshes and browser Back.
  const [initial] = useState(() => loadDraft(item))
  const key = 'hunt-order-' + item.id + '-' + initial.until
  // A direct Inspector preview uses a named, illustrative confirmation.
  // A booking arriving through checkout must have a successful stored order.
  const [sampleConfirmation] = useState(
    () => s === 'C21' && (!history.state?.draft || history.state?.sampleConfirmation === true),
  )
  const [expanded, expand] = useState(false)
  const [order, setOrder] = useState<Order | undefined>(() => read(key, undefined))
  const [account, setAccount] = useState(() => read(accountKey, starting))
  const fixed = locked(order)
  const d = fixed && order ? order.draft : initial
  const [code, setCode] = useState(() => read(key + '-code', ''))
  const [now, setTime] = useState(Date.now)
  const [modal, open] = useState<Modal | null>(null)
  const [message, note] = useState('')
  const [input, enter] = useState('')
  const [method, select] = useState<Method>(() => read(key + '-method', 'UPI'))
  const [outcome, simulate] = useState<Outcome>('success')
  const [num, number] = useState(phone || '9876543210')
  const [amount, setAmount] = useState('500')
  const [bankOffer, checkBank] = useState(false)
  const [entry, inspect] = useState(0)
  const [busy, wait] = useState(false)
  const guard = useRef(false)
  const context = history.state ?? {}
  const browse = !!context.browse
  const target: Page = context.origin === 'C19' ? 'C19' : 'C17'
  const verified = phone || read(key + '-verified', false)
  const ga = item.kind === 'event' && item.entryMode === 'general_admission'

  const selected = state === 'applied' ? 'SHOW100' : code
  const {
    cafe,
    food,
    snacks,
    tickets,
    total,
    tax,
    fee,
    gross,
    valid,
    discount: codeSaving,
    due: beforeCard,
    offers,
  } = costs(item, d, fixed && order ? order.coupon : selected, !!account.used && order?.coupon !== 'ENCORE20')
  const cardPaid = order?.coupon === 'CARD75' && fixed ? 75 : 0
  const discount = codeSaving + cardPaid,
    due = beforeCard - cardPaid
  const count = tickets.reduce((a, t) => a + t.qty, 0)
  const seats = ga ? tickets.map((t) => t.qty + ' × ' + t.label).join(', ') : d.seats.join(', ')
  const left = Math.max(0, Math.ceil((d.until - now) / 1000))
  const known =
    order ??
    ({
      ref: 'HMS20846',
      method: 'UPI',
      amount: due,
      status: sampleConfirmation ? 'success' : 'pending',
      draft: d,
      checks: 0,
      coupon: '',
    } as Order)
  const status = active(state) ? state : known.status
  const gated = !!fixed && (['C17', 'C18', 'C19', 'C24'].includes(s) || (s === 'C20' && state === 'expired'))
  const timed = !browse && !gated && ['C17', 'C18', 'C19', 'C24'].includes(s)
  const expired = (timed && !left) || (state === 'expired' && s !== 'C25' && s !== 'C18')
  const balance = state === 'insufficient' || state === 'empty' ? 0 : account.balance
  const short = Math.max(0, due - balance)
  const chosen = account.entries[entry]
  const topup = account.topup
  const topState = ['success', 'failed', 'pending'].includes(state) ? state : topup?.status
  const add = Number(amount)
  const fromWallet = context.origin === 'C24'
  const used = state === 'used' || account.used
  const returned = context.origin === 'C21'

  const list = state === 'expired' ? offers.slice(-1) : offers
  const grossSaving =
    state === 'empty' || state === 'expired'
      ? 0
      : Math.max(0, ...offers.filter((o) => !o.reason).map((o) => o.value))
  const endpoint = s === 'C21' || s === 'C25' || s === 'C20'
  useEffect(() => {
    if (!history.state?.draft)
      history.replaceState({ ...history.state, draft: initial, sampleConfirmation }, '')
    const t = setInterval(() => setTime(Date.now()), 1000)
    return () => clearInterval(t)
  }, [initial, sampleConfirmation])
  useEffect(() => {
    open(null)
    note('')
    enter('')
  }, [state])
  useEffect(() => {
    if (expired) open(null)
  }, [expired])
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => note(''), 3100)
    return () => clearTimeout(t)
  }, [message])
  function move(to: Target, extra: object = {}, replace = false) {
    go(to, to === 'C04' ? {} : { draft: d, origin: s, ...extra }, replace)
  }
  function back() {
    if (browse) return leave()
    if (s === 'C17') return move(cafe ? (food.length ? 'C16' : 'C15') : ga ? 'C14' : 'C13')
    if (s === 'C18') return move(target)
    if (s === 'C19') return move('C17')
    if (s === 'C20' || s === 'C21') return go('C04')
    if (s === 'C23') return move(fromWallet ? 'C24' : 'C22')
    if (s === 'C24') return move('C19')
    if (s === 'C25')
      return returned ? move('C21', { sampleConfirmation: context.sampleConfirmation }) : go('C04')
    leave()
  }
  function apply(c: string) {
    const v = offers.find((o) => o.code === c.trim().toUpperCase())
    if (c && (!v || v.reason)) {
      note(v?.reason || 'Check the code and try again.')
      return
    }
    if (browse) {
      note('Choose a show to apply this offer.')
      return
    }
    const value = v?.code ?? ''
    save(key + '-code', value)
    setCode(value)
    reset()
    if (s === 'C18') move(target, {}, true)
  }
  function verifiedContact(value: string) {
    number(value)
    authenticate(value)
    save(key + '-verified', true)
    open(null)
    if (s === 'C17') move('C19')
    else if (s === 'C19') pay()
    else if (s === 'C24') open('pay')
    else if (s === 'C23') open('add')
  }
  function pay() {
    if (method === 'Hunt Wallet' && due) {
      move('C24')
      return
    }
    open('pay')
  }
  function proceed() {
    if (fixed) return move(order?.status === 'success' ? 'C21' : 'C20')
    if (!verified) return open('contact')
    if (s === 'C17') move('C19')
    else if (s === 'C19') pay()
    else open('pay')
  }
  function submit() {
    if (guard.current) return
    if (d.until <= Date.now()) {
      setTime(Date.now())
      open(null)
      return
    }
    guard.current = true
    const payMethod = due ? (s === 'C24' ? 'Hunt Wallet' : method) : 'Free entry'
    const placed = record(item.id, key, {
      draft: d,
      ref: reference(),
      amount: due - bankSaving,
      method: payMethod,
      status: outcome,
      coupon: bankSaving ? 'CARD75' : valid?.code || '',
      checks: 0,
    })
    setOrder(placed)
    open(null)
    move(placed.status === 'success' ? 'C21' : 'C20', {}, true)
  }
  function check() {
    if (busy) return
    wait(true)
    const step = known.checks + 1
    const updated = record(item.id, key, {
      ...known,
      checks: step,
      status: step === 1 ? 'received' : 'success',
    })
    setOrder(updated)
    window.setTimeout(() => {
      wait(false)
      reset()
      note(step === 1 ? 'Payment received. Checking your booking.' : 'Booking confirmed.')
    }, 600)
  }
  function reloadWallet(tx: Topup) {
    const a = recharge(tx)
    save(accountKey, a)
    setAccount(a)
    open(null)
    reset()
  }
  function finishRecharge() {
    if (topup?.status === 'pending') return
    const a = { ...account, topup: undefined }
    save(accountKey, a)
    setAccount(a)
    reset()
    if (!fromWallet || left) move(fromWallet ? 'C24' : 'C22', {}, true)
    else move('C17')
  }
  function copy(value: string) {
    navigator.clipboard
      ?.writeText(value)
      .then(() => note('Copied ' + value))
      .catch(() => note('Code: ' + value))
    if (!navigator.clipboard) note('Code: ' + value)
  }
  function cta(text: string, onClick: () => void, disabled = false) {
    return (
      <button className="pay-cta" disabled={disabled} onClick={onClick}>
        {text}
        <ArrowRight size={18} />
      </button>
    )
  }
  function bar(label: string, value: string, action: ReactNode) {
    return (
      <footer>
        <div>
          <small>{label}</small>
          <strong>{value}</strong>
        </div>
        {action}
      </footer>
    )
  }
  const bill = (
    <div className="h-bill">
      {tickets.map((t) => (
        <Row
          key={t.label}
          label={t.label + ' · ' + t.qty + ' × ' + money(t.unit)}
          value={money(t.qty * t.unit)}
        />
      ))}
      {!!snacks && <Row label="Food & drinks" value={money(snacks)} />}
      <Row label="Booking fee" value={money(fee)} />
      <Row label="Taxes" value={money(tax)} />
      {!!discount && (
        <div className="saving">
          <Row label={cardPaid ? 'Card offer' : valid?.code} value={'−' + money(discount)} />
        </div>
      )}
      <Row label="Total payable" value={money(due)} />
    </div>
  )
  const confirmed = s === 'C21' && known.status === 'success' && state === 'default'
  function showCode() {
    if (!confirmed || expanded) return
    if (!history.state?.enlargedQR) history.pushState({ ...history.state, enlargedQR: true }, '')
    expand(true)
  }
  const ticketDetails = (
    <>
      <div className="h-flex">
        <img src={item.posterUrl} alt="" />
        <div>
          <h2>{item.title}</h2>
          {item.kind === 'movie' && (
            <p>
              {d.language} · {d.format} · {item.ageRating}
            </p>
          )}
          <div className="fact">
            <CalendarDays />
            {d.date} · {d.time}
          </div>
          <div className="fact">
            <MapPin />
            {d.venue}
          </div>
        </div>
      </div>
      <div className="tear" />
      <div className="h-between">
        <div className="seat-tag">
          <Armchair size={19} />
          {ga ? seats : count + (count === 1 ? ' seat' : ' seats') + ' · ' + seats}
        </div>
        {s === 'C17' && !gated ? (
          <button className="link" onClick={() => move(ga ? 'C14' : 'C13')}>
            <Pencil size={13} />
            Edit
          </button>
        ) : (
          <b>{money(total)}</b>
        )}
      </div>
    </>
  )
  const ticket = (
    <section className={confirmed ? 'h-paper show-pass admission-pass' : 'h-paper show-pass'}>
      {ticketDetails}
      {confirmed && <EntryStub booking={known.ref} onShow={showCode} />}
    </section>
  )
  const bites =
    cafe && (food.length > 0 || s === 'C17') ? (
      <section className="h-paper bites">
        <div className="h-between">
          <h3>Food & drinks</h3>
          {s === 'C17' && (
            <button className="link" onClick={() => move(food.length ? 'C16' : 'C15')}>
              {food.length ? 'Edit food' : '+ Add food'}
            </button>
          )}
        </div>
        {food.map((f) => (
          <div className="h-flex snack" key={f.key}>
            <div
              className="plate"
              style={{
                backgroundImage: 'url(' + menu + ')',
                backgroundPosition: (f.p.pic % 3) * 50 + '% ' + Math.floor(f.p.pic / 3) * 50 + '%',
              }}
            />
            <div>
              <b>
                {f.n} × {f.p.name}
              </b>
              <p>{f.size}</p>
            </div>
            <b>{money(f.amount)}</b>
          </div>
        ))}
        {!!food.length && cafe.pickup && (
          <p className="pickup">
            <MapPin size={13} />
            {cafe.pickup}
          </p>
        )}
      </section>
    ) : null
  const deal = !!gross && (
    <section className={'deal h-flex ' + (valid ? 'applied' : '')}>
      <Art kind="coupon" />
      <button onClick={() => move('C18')}>
        <strong>
          {valid
            ? money(discount) + ' saved with ' + valid.code
            : grossSaving
              ? 'Save ' + money(grossSaving) + ' on this booking'
              : 'Offers & coupons'}
        </strong>
        <span>
          {valid ? 'Change offer' : 'View offers & apply code'} <ArrowRight size={14} />
        </span>
      </button>
      {valid && (
        <button className="remove" aria-label="Remove offer" onClick={() => apply('')}>
          <X size={17} />
        </button>
      )}
    </section>
  )
  const txRows = (n: number) =>
    account.entries.slice(0, n).map((e, i) => (
      <button
        className="h-flex tx"
        key={e.ref}
        onClick={() => {
          inspect(i)
          open('entry')
        }}
      >
        {e.amount > 0 ? <PlusCircle /> : <MinusCircle />}
        <span>
          <b>{e.label}</b>
          <small>
            {e.date} · {e.ref}
          </small>
        </span>
        <strong className={e.amount > 0 ? 'saving' : ''}>
          {e.amount > 0 ? '+' : '−'}
          {money(Math.abs(e.amount))}
        </strong>
      </button>
    ))
  const info = (title: string, desc: string, art: Parameters<typeof Art>[0]['kind']) => (
    <div className="pay-result">
      <Art kind={art} />
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  )
  const demoText = <p className="fine">Demo only · Sample prices and terms. No real payment.</p>
  const limitReached = expired && !gated
  let body: ReactNode = null,
    footer: ReactNode = null
  if (gated) {
    body = info(
      order!.status === 'success' ? 'Already confirmed' : 'Verification in progress',
      'Reference ' + order!.ref + '. This booking cannot be paid twice.',
      order!.status === 'success' ? 'success' : 'pending',
    )
    footer = cta(order!.status === 'success' ? 'View booking' : 'View status', proceed)
  } else if (limitReached || state === 'error' || state === 'loading') {
    body = info(
      limitReached ? 'Your hold has ended' : state === 'loading' ? 'Loading details…' : 'Details unavailable',
      limitReached
        ? 'Choose a new time or select tickets again.'
        : state === 'loading'
          ? 'Retrieving your details.'
          : 'Your selections are still here. Please try again.',
      state === 'loading' ? 'pending' : 'failed',
    )
    footer = limitReached
      ? cta('Choose tickets', () =>
          move(ga ? 'C14' : 'C13', {
            draft: { ...d, seats: [], counts: [0, 0], until: 0, food: undefined, foodPrices: undefined },
          }),
        )
      : cta(state === 'loading' ? 'Show preview' : 'Try again', reset)
  } else if (s === 'C17') {
    body = (
      <>
        {ticket}
        {bites}
        {deal}
        <section className="h-paper">
          <h3>Price breakdown</h3>
          {bill}
        </section>
        <button className="policy h-between" onClick={() => open('policy')}>
          <span>Cancellation policy</span>
          <ChevronRight size={18} />
        </button>
        {demoText}
      </>
    )
    footer = bar(
      discount ? 'Saved ' + money(discount) : 'Total payable',
      money(due),
      cta('Continue', proceed),
    )
  } else if (s === 'C18') {
    body = (
      <>
        <div className="pay-banner">
          <div>
            <h2>
              {browse
                ? 'Showtime offers'
                : grossSaving
                  ? 'Save up to ' + money(grossSaving)
                  : 'Find an offer'}
            </h2>
            <p>{browse ? 'Select a show to check eligibility.' : 'One code per booking'}</p>
          </div>
          <Art kind="coupon" />
        </div>
        {!browse && (
          <form
            className="apply-code"
            onSubmit={(e) => {
              e.preventDefault()
              apply(input)
            }}
          >
            <BadgePercent size={20} />
            <input
              placeholder="Enter coupon code"
              aria-label="Coupon code"
              value={input}
              onChange={(e) => enter(e.target.value.toUpperCase())}
            />
            <button className="link" disabled={!input.trim()}>
              Apply
            </button>
          </form>
        )}
        <h3>{state === 'expired' ? 'Expired offers' : browse ? 'Explore offers' : 'Offers for you'}</h3>
        {state === 'empty' ? (
          <p>No offers today. You can still enter a code.</p>
        ) : (
          list
            .filter((o) => !browse || o.code !== 'ENCORE20')
            .map((o, i) => {
              const chosen = valid === o
              const reason = browse && o.reason !== 'Expired' ? '' : o.reason
              return (
                <section key={o.code} className={'h-paper offer-strip tint' + i + (reason ? ' muted' : '')}>
                  <div className="h-between">
                    <div>
                      <b className="promo-code">{o.code}</b>
                      <h3>{o.title}</h3>
                    </div>
                    {reason ? (
                      <small>{reason}</small>
                    ) : browse ? (
                      <button className="link" onClick={() => copy(o.code)}>
                        Copy
                      </button>
                    ) : (
                      <button className="link" onClick={() => apply(chosen ? '' : o.code)}>
                        {chosen ? 'Remove' : 'Apply'}
                      </button>
                    )}
                  </div>
                  <p>{o.terms}</p>
                  <details>
                    <summary>
                      Terms & validity <ChevronDown size={13} />
                    </summary>
                    <p>
                      One use per booking. Cannot be combined.{' '}
                      {o.code === 'FIRST50' ? 'Expired 10 Dec 2026.' : 'Valid through 31 Dec 2026.'}
                    </p>
                  </details>
                </section>
              )
            })
        )}
        {demoText}
      </>
    )
    footer = browse
      ? cta('Explore shows', () => go('C04'))
      : bar('Booking total', money(due), cta('Back to ' + (target === 'C19' ? 'checkout' : 'summary'), back))
  } else if (s === 'C19') {
    body = (
      <>
        <div className="pay-banner">
          <div>
            <p>Total payable</p>
            <h2>{money(due)}</h2>
            <button onClick={() => open('bill')}>
              View breakdown <ChevronDown size={15} />
            </button>
          </div>
          <Art kind="card" />
        </div>
        <section className="h-paper compact">
          <div className="h-between">
            <b>{item.title}</b>
            <button className="link" onClick={() => move('C17')}>
              Review
            </button>
          </div>
          <p>
            {d.date} · {d.time} · {seats}
          </p>
        </section>
        {deal}
        {!!due && (
          <>
            <h3>Pay with</h3>
            <section className="h-paper options">
              {methods.map(([name, desc, Icon], i) => (
                <button
                  className={'h-flex method m' + i}
                  key={name}
                  aria-pressed={method === name}
                  onClick={() => {
                    select(name)
                    save(key + '-method', name)
                  }}
                >
                  <Icon />
                  <span>
                    <b>{name}</b>
                    <small>{name === 'Hunt Wallet' ? money(balance) + ' available' : desc}</small>
                  </span>
                  <i />
                </button>
              ))}
            </section>
          </>
        )}
        <button className="h-paper h-flex contact" onClick={() => open('contact')}>
          <Smartphone size={19} />
          <span>{verified ? 'Verified · +91 ••••••' + num.slice(-4) : 'Verify your number'}</span>
          <Pencil size={15} />
        </button>
        <p className="fine">Demo checkout · No card or bank details required.</p>
      </>
    )
    footer = bar(
      'Payable',
      money(due),
      cta(!due ? 'Confirm entry' : method === 'Hunt Wallet' ? 'Review wallet' : 'Review payment', proceed),
    )
  } else if (s === 'C20') {
    const ok = status === 'success',
      pending = status === 'pending' || status === 'received'
    body = (
      <>
        {info(
          ok
            ? 'Payment successful'
            : status === 'received'
              ? 'Payment received'
              : pending
                ? 'Checking payment'
                : status === 'cancelled'
                  ? 'Checkout cancelled'
                  : 'Payment failed',
          ok
            ? 'Your booking is confirmed.'
            : status === 'received'
              ? 'We’re waiting for the venue to confirm your booking. Please don’t pay again.'
              : pending
                ? 'We’re checking with your payment provider. Don’t pay again while we verify.'
                : 'No ticket was issued. Check the reference before retrying.',
          ok ? 'success' : pending ? 'pending' : 'failed',
        )}
        <section className="h-paper">
          <h3>{item.title}</h3>
          <p>
            {d.date} · {d.time}
          </p>
          <div className="tear" />
          <Row label="Booking amount" value={money(known.amount)} />
          <Row label="Method" value={known.method} />
          <Row
            label="Reference"
            value={
              <button className="link" onClick={() => copy(known.ref)}>
                {known.ref}
                <Copy size={14} />
              </button>
            }
          />
        </section>
        {pending && (
          <section className="h-paper timeline">
            <span>
              <Check />
              Payment submitted
            </span>
            <span>{status === 'received' ? <Check /> : <Clock3 />}Provider confirmation</span>
            <span>
              <Clock3 />
              Booking confirmation
            </span>
          </section>
        )}
        <button className="policy h-between" onClick={() => open('help')}>
          <CircleHelp />
          Payment help
          <ChevronRight />
        </button>
        {demoText}
      </>
    )
    footer = ok
      ? cta('View booking', () => move('C21'))
      : pending
        ? cta(busy ? 'Checking…' : 'Check status', check, busy)
        : left
          ? cta('Retry checkout', () => move('C19'))
          : cta('Choose tickets', () => move('C17'))
  } else if (s === 'C21' && !confirmed) {
    body = info('Ticket not issued', 'Check your booking status before heading to the entrance.', 'pending')
    footer = cta('Check status', () => move('C20'))
  } else if (s === 'C21') {
    body = (
      <>
        <div className="confirmed">
          <Art kind="success" />
          <div>
            <h2>You're all set!</h2>
            <p>Booking ID · {known.ref}</p>
          </div>
        </div>
        {ticket}
        <div className="after-actions">
          {(
            [
              ['directions', 'Directions', Navigation],
              ['cab', 'Book a cab', Car],
              ['gift', 'Gift ticket', Gift],
            ] as const
          ).map(([a, b, Icon]) => (
            <button key={a} onClick={() => open(a)}>
              <Icon size={21} />
              {b}
            </button>
          ))}
        </div>
        {bites}
        <button className="h-paper h-between compact" onClick={() => open('bill')}>
          <span>{known.amount ? 'Paid · ' + known.method : 'Free entry'}</span>
          <b>
            {money(known.amount)} <ChevronRight size={15} />
          </b>
        </button>
        {!!known.amount && (
          <div className="deal reward h-flex">
            <Art kind="gift" />
            <button onClick={() => move('C25', { sampleConfirmation })}>
              <strong>A little encore</strong>
              <span>
                View your reward <ArrowUpRight size={15} />
              </span>
            </button>
          </div>
        )}
        {demoText}
      </>
    )
    footer = (
      <footer>
        <button className="link" onClick={() => go('C04')}>
          Home
        </button>
        {cta('Show entry QR', showCode)}
      </footer>
    )
  } else if (s === 'C22') {
    body = (
      <>
        <div className="pay-banner wallet-balance">
          <div>
            <p>Available balance</p>
            <h2>{money(balance)}</h2>
            <button onClick={() => move('C23')}>
              <Plus size={16} /> Add money
            </button>
          </div>
          <Art kind="wallet" />
        </div>
        {topup?.status === 'pending' && (
          <button className="h-paper h-between" onClick={() => move('C23')}>
            Top-up pending <ChevronRight />
          </button>
        )}
        <button className="h-paper h-flex contact" onClick={() => open('benefits')}>
          <Gift />
          <span>
            <b>Promotional credit</b>
            <small>Separate from wallet balance</small>
          </span>
          <strong>₹0</strong>
          <ChevronRight size={17} />
        </button>
        <div className="deal reward h-flex">
          <Art kind="coupon" />
          <button onClick={() => open('benefits')}>
            <strong>Wallet benefits</strong>
            <span>
              See how it works <ArrowRight size={15} />
            </span>
          </button>
        </div>
        <section className="h-paper">
          <div className="h-between">
            <h3>Recent activity</h3>
            {state !== 'empty' && (
              <button className="link" onClick={() => open('history')}>
                View all
              </button>
            )}
          </div>
          {state === 'empty' ? <p>Top-ups and purchases will appear here.</p> : txRows(3)}
        </section>
        {demoText}
      </>
    )
  } else if (s === 'C23') {
    const val = topup?.amount ?? 500
    const pending = topState === 'pending',
      ok = topState === 'success'
    body = topState ? (
      <>
        {info(
          ok ? 'Money added' : pending ? 'Top-up pending' : 'Top-up failed',
          ok
            ? money(val) + ' has been added to your wallet.'
            : pending
              ? 'Your balance will update once confirmed. Please don’t pay again.'
              : 'Your wallet balance hasn’t changed.',
          ok ? 'success' : pending ? 'pending' : 'failed',
        )}
        <section className="h-paper">
          <Row label="Amount" value={money(val)} />
          <Row label="Reference" value={topup?.ref ?? 'HMT8146'} />
          <Row label="Balance" value={money(balance)} />
          {ok && (
            <button className="link" onClick={() => open('receipt')}>
              <Ticket size={16} />
              View receipt
            </button>
          )}
        </section>
        {demoText}
      </>
    ) : (
      <>
        {fromWallet && (
          <div className="topup-hold">
            Booking hold · {left ? stamp(left) : 'Expired'} · Top-up is separate
          </div>
        )}
        <div className="pay-banner">
          <div>
            <p>Current balance</p>
            <h2>{money(balance)}</h2>
          </div>
          <Art kind="topup" />
        </div>
        <section className="h-paper top-up">
          <label htmlFor="sum">How much would you like to add?</label>
          <div>
            <span>₹</span>
            <input
              id="sum"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <div className="choices">
            {[250, 500, 1000].map((n) => (
              <button key={n} aria-pressed={add === n} onClick={() => setAmount(String(n))}>
                {money(n)}
              </button>
            ))}
          </div>
          {!add && <p>Enter an amount greater than ₹0.</p>}
          {!Number.isSafeInteger(balance + add) && <p>Enter a smaller amount.</p>}
          {fromWallet && short > 0 && (
            <button className="link" onClick={() => setAmount(String(short))}>
              Add exact shortfall · {money(short)}
            </button>
          )}
        </section>
        <section className="h-paper">
          <Row label="Pay via" value="UPI · Demo" />
          <Row label="New balance" value={money(Number.isSafeInteger(add) ? balance + add : balance)} />
        </section>
        <p className="fine">This top-up only funds your wallet. Your booking is paid separately.</p>
      </>
    )
    footer = topState
      ? pending
        ? cta('Check status', () =>
            reloadWallet({ ref: topup?.ref ?? reference(), amount: val, status: 'success' }),
          )
        : ok
          ? cta(fromWallet ? 'Back to payment' : 'View wallet', finishRecharge)
          : cta('Try again', () => {
              const a = { ...account, topup: undefined }
              save(accountKey, a)
              setAccount(a)
              reset()
            })
      : cta(
          'Review top-up',
          () => open(verified ? 'add' : 'contact'),
          !add || !Number.isSafeInteger(balance + add),
        )
  } else if (s === 'C24') {
    body = (
      <>
        <div className="pay-banner">
          <div>
            <p>Wallet balance</p>
            <h2>{money(balance)}</h2>
          </div>
          <Art kind="wallet" />
        </div>
        <section className="h-paper">
          <h3>{item.title}</h3>
          <p>
            {d.date} · {d.time}
          </p>
          <div className="tear" />
          <Row label="Booking total" value={money(due)} />
          <Row
            label={short ? 'Amount needed' : 'Balance after payment'}
            value={money(short || balance - due)}
          />
        </section>
        <section className="h-paper">
          <h3>{short ? 'Top up to continue' : 'Ready to pay'}</h3>
          <p>
            {short
              ? 'Add ' + money(short) + ' or use another payment method for the full amount.'
              : 'Your wallet covers the full amount. No additional benefit applies to this order.'}
          </p>
          <button
            className="link"
            onClick={() => {
              save(key + '-method', 'UPI')
              move('C19')
            }}
          >
            Change payment method <ChevronRight size={15} />
          </button>
        </section>
        {demoText}
      </>
    )
    footer = bar(
      'Payable',
      money(due),
      short ? cta('Add money', () => move('C23')) : cta('Review payment', proceed),
    )
  } else if (s === 'C25') {
    body = (
      <>
        <div className="pay-result">
          <Art kind="gift" />
          <h2>A little encore</h2>
          <p>For your next trip out</p>
        </div>
        <section className="h-paper voucher">
          <BadgePercent size={33} />
          <h2>20% off tickets</h2>
          <p>Up to ₹150 on your next booking</p>
          <div className="tear" />
          <button className="copy" disabled={state === 'expired' || used} onClick={() => copy('ENCORE20')}>
            ENCORE20 {state === 'expired' ? 'Expired' : used ? 'Used' : <Copy size={18} />}
          </button>
          <p>Valid through 31 Dec 2026</p>
        </section>
        <section className="h-paper">
          <h3>How to redeem</h3>
          <p>
            Choose your next show and spend ₹400 or more on tickets. Enter ENCORE20 under Offers & coupons.
            Use once, on its own.
          </p>
        </section>
        {demoText}
      </>
    )
    footer = cta(used || state === 'expired' ? 'Explore shows' : 'Find your next show', () => go('C04'))
  }
  const help =
    'Use reference ' +
    known.ref +
    ' when contacting support. If your bank shows a debit, wait for verification before trying again.'
  const topModal = s === 'C23'
  const review = modal === 'add' || modal === 'pay'
  const bankCheck = review && method === 'Card' && s === 'C19' && !!due
  const bankSaving = bankCheck && bankOffer && !discount && total >= 500 ? 75 : 0
  return (
    <div className="booking h-pay">
      {expanded && confirmed && <EntryViewer booking={known.ref} close={() => expand(false)}>{ticketDetails}</EntryViewer>}
      <div className="pay-wrap" inert={!!modal || (expanded && confirmed)}>
        <header>
          <button aria-label={endpoint && s !== 'C25' ? 'Home' : 'Go back'} onClick={back}>
            <ArrowLeft size={20} />
          </button>
          <h1>{titles[s]}</h1>
          {timed && !expired ? (
            <button
              className="pay-time"
              onClick={() => open('demo')}
              aria-label={'Demo hold, ' + left + ' seconds left'}
            >
              <Clock3 size={14} />
              {stamp(left)}
            </button>
          ) : (
            <button className="pay-time" onClick={() => open('demo')}>
              Demo
            </button>
          )}
        </header>
        <main className="pay-scroll phone-scroll">
          <div className="pay-content">{body}</div>
        </main>
        {footer && <div className="pay-base">{footer}</div>}
      </div>
      {modal && (
        <Sheet close={() => open(null)} label={modalTitles[modal]}>
          <div className="pay-modal">
            {modal === 'demo' && (
              <>
                <p>
                  Illustrative prices, eligibility and payment outcomes. No money moves. Use the Inspector to
                  preview each state.
                </p>
                {timed && <p>Tickets held for {stamp(left)}. This timer continues as you browse.</p>}
                {s === 'C19' || s === 'C24' || s === 'C23' ? (
                  <>
                    <h3>Next payment outcome</h3>
                    {(Object.keys(outcomes) as Outcome[])
                      .filter((o) => !topModal || o === 'success' || o === 'pending' || o === 'failed')
                      .map((o) => (
                        <button
                          className="h-between"
                          key={o}
                          onClick={() => {
                            simulate(o)
                            open(null)
                          }}
                        >
                          {outcomes[o]}
                          {o === outcome && <Check />}
                        </button>
                      ))}
                  </>
                ) : null}
              </>
            )}
            {(modal === 'contact' || modal === 'otp') && (
              <AccessForm
                checkout
                initialNumber={num}
                otpOpen={modal === 'otp'}
                onStep={step => open(step === 'otp' ? 'otp' : 'contact')}
                onAuthenticated={verifiedContact}
              />
            )}
            {review && (
              <>
                <div className="h-flex">
                  <ShieldCheck color="#037e44" size={36} />
                  <div>
                    <h3>{topModal ? 'Wallet recharge' : item.title}</h3>
                    <p>
                      {topModal ? 'UPI' : !due ? 'Free entry' : s === 'C24' ? 'Hunt Wallet' : method} · Demo
                      payment
                    </p>
                  </div>
                </div>
                {bankCheck && (
                  <div className="h-paper">
                    <h3>Card offers</h3>
                    {!bankOffer ? (
                      <button className="link" onClick={() => checkBank(true)}>
                        Check eligibility <ArrowRight size={15} />
                      </button>
                    ) : (
                      <p role="status">
                        {discount
                          ? 'Your existing coupon can’t be combined with a card offer.'
                          : bankSaving
                            ? '₹75 off with this demo card · applied'
                            : 'No card offer available for this booking.'}
                      </p>
                    )}
                  </div>
                )}
                <Row
                  label={topModal ? 'Add to wallet' : 'Total payable'}
                  value={money(topModal ? add : due - bankSaving)}
                />
                <p>
                  No real money will be charged.{' '}
                  {outcome !== 'success' ? 'Demo result · ' + outcomes[outcome] : ''}
                </p>
                {cta(
                  topModal ? 'Add ' + money(add) : due ? 'Pay ' + money(due - bankSaving) : 'Confirm booking',
                  () =>
                    topModal
                      ? reloadWallet({
                          ref: reference(),
                          amount: add,
                          status:
                            outcome === 'pending' ? 'pending' : outcome === 'failed' ? 'failed' : 'success',
                        })
                      : submit(),
                )}
                {!topModal && (
                  <button className="link" onClick={() => open('cancel')}>
                    Cancel checkout
                  </button>
                )}
              </>
            )}
            {modal === 'cancel' && (
              <>
                <p>No payment has been taken. You can return while your tickets are held.</p>
                {cta('Leave checkout', () => {
                  setOrder(
                    record(item.id, key, {
                      ...known,
                      draft: d,
                      method,
                      ref: reference(),
                      status: 'cancelled',
                    }),
                  )
                  move('C20')
                })}
                <button className="link" onClick={() => open('pay')}>
                  Keep reviewing
                </button>
              </>
            )}
            {modal === 'benefits' && (
              <>
                <Art kind="wallet" />
                <p>
                  Use available funds to cover your entire booking. Eligible promotional credit is shown
                  separately. No promotional credit is available in this demo.
                </p>
              </>
            )}
            {modal === 'policy' && (
              <>
                <p>
                  {item.kind === 'event'
                    ? item.cancellationTerms
                    : 'Sample policy · Tickets can be cancelled up to two hours before the show.'}
                </p>
                {!!food.length && <p>Food cancellation terms depend on the venue.</p>}
              </>
            )}
            {modal === 'bill' && bill}
            {modal === 'help' && (
              <>
                <p>{help}</p>
                <p>You can check again under Profile → Check payment.</p>
                <button className="link" onClick={() => copy(known.ref)}>
                  Copy reference <Copy size={15} />
                </button>
              </>
            )}
            {modal === 'history' && txRows(account.entries.length)}
            {modal === 'entry' && chosen && (
              <>
                <h3>{chosen.label}</h3>
                <Row label="Transaction" value={chosen.ref} />
                <Row label={chosen.date} value={money(Math.abs(chosen.amount))} />
              </>
            )}
            {modal === 'receipt' && (
              <>
                <Row label="Reference" value={topup?.ref ?? 'HMT8146'} />
                <Row label="Added via UPI" value={money(topup?.amount ?? 500)} />
                <p>Demo recharge receipt</p>
              </>
            )}
            {(modal === 'directions' || modal === 'cab') && (
              <>
                <h3>{d.venue}</h3>
                <p>
                  {d.date} · {d.time}
                </p>
                <p>Sample venue. Maps and cab handoff will be available in Module 07.</p>
              </>
            )}
            {modal === 'gift' && (
              <>
                <h3>{seats}</h3>
                <p>
                  Gift eligibility and transfer will be available in Module 06. Your tickets are unchanged.
                </p>
              </>
            )}
          </div>
        </Sheet>
      )}
      {message && (
        <div className="pay-note" role="status">
          {message}
        </div>
      )}
    </div>
  )
}
