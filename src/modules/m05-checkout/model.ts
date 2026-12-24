import type { Draft, Item } from '../m03-booking/schedule'
import { bill, cafeteria, demo } from '../m04-food/menu'

export type Page = 'C17' | 'C18' | 'C19' | 'C20' | 'C21' | 'C22' | 'C23' | 'C24' | 'C25'
export type Outcome = 'success' | 'pending' | 'received' | 'failed' | 'cancelled'
export type Method = 'UPI' | 'Card' | 'Net banking' | 'Hunt Wallet' | 'Free entry'
export type Order = {
  ref: string
  method: Method
  status: Outcome
  amount: number
  coupon: string
  draft: Draft
  checks: number
}
export type Entry = { label: string; amount: number; date: string; ref: string }
export type Topup = { ref: string; status: 'success' | 'pending' | 'failed'; amount: number }
export type Account = { balance: number; entries: Entry[]; topup?: Topup; used?: boolean; last?: string }
export const starting: Account = {
  balance: 850,
  entries: [
    { label: 'Added money', amount: 1000, date: '18 Dec', ref: 'HM2014' },
    { label: 'Museum entry', amount: -150, date: '16 Dec', ref: 'HM1892' },
  ],
}
const memory: Record<string, string> = {}
export function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? memory[key] ?? 'null') ?? fallback
  } catch {
    return memory[key] ? JSON.parse(memory[key]) : fallback
  }
}
export function save(key: string, val: unknown) {
  memory[key] = JSON.stringify(val)
  try {
    sessionStorage.setItem(key, memory[key])
  } catch {
    /* Tab-only fallback */
  }
}
export const accountKey = 'hunt-demo-wallet'
export const reference = () => 'HM' + Date.now().toString(36).slice(-6).toUpperCase()
export function loadDraft(item: Item) {
  const d: Draft = history.state?.draft ?? demo(item, 'C17')
  return { ...d, ...read('hms-cart-' + item.id + '-' + d.until, {}) }
}
export function costs(item: Item, d: Draft, code: string, used: boolean) {
  const cafe = cafeteria(item, d)
  const food = (cafe?.products ?? [])
    .flatMap((p) =>
      p.sizes.map(([size, unit], i) => {
        const key = p.id + '-' + i,
          n = d.food?.[key] ?? 0
        return { p, key, size, n, amount: n * (d.foodPrices?.[key] ?? unit) }
      }),
    )
    .filter((f) => f.n > 0)
  const snacks = food.reduce((s, l) => s + l.amount, 0)
  const { tickets, total, fee, tax } = bill(item, d)
  const gross = total + snacks + fee + tax
  const offers = [
    {
      code: 'SHOW100',
      title: '₹100 off tickets',
      value: 100,
      terms: 'Spend ₹500 on tickets',
      reason: total < 500 ? 'Needs ₹500 in tickets' : '',
    },
    {
      code: 'SNACK60',
      title: '₹60 off snacks',
      value: 60,
      terms: 'Spend ₹250 on food',
      reason: snacks < 250 ? 'Needs ₹250 in food' : '',
    },
    {
      code: 'BIGDAY',
      title: '₹200 off tickets',
      value: 200,
      terms: 'Spend ₹1,500 on tickets',
      reason: total < 1500 ? 'Needs ₹1,500 in tickets' : '',
    },
    {
      code: 'ENCORE20',
      title: '20% off next time',
      value: Math.min(150, Math.round(total * 0.2)),
      terms: 'Min. ₹400 in tickets · Up to ₹150',
      reason: used
        ? 'Already used'
        : !read<Account>(accountKey, starting).last
          ? 'Unlock after booking'
          : total < 400
            ? 'Needs ₹400 in tickets'
            : '',
    },
    {
      code: 'FIRST50',
      title: '₹50 off tickets',
      value: 50,
      terms: 'Valid until 10 Dec 2026',
      reason: 'Expired',
    },
  ]
  const valid = offers.find((o) => o.code === code && !o.reason)
  const discount = valid?.value ?? 0
  return {
    cafe,
    food,
    snacks,
    tickets,
    total,
    fee,
    tax,
    gross,
    offers,
    valid,
    discount,
    due: gross - discount,
  }
}
export const locked = (o?: Order) => o && ['success', 'pending', 'received'].includes(o.status)
type Pointer = { itemId: string; key: string }
export function latestBooking() {
  const ptr = read<Pointer | null>('hunt-last-order', null)
  if (!ptr) return null
  const order = read<Order | null>(ptr.key, null)
  return order && locked(order) ? { ...ptr, order } : null
}
export function resetCheckout() {
  for (const k of Object.keys(memory)) if (k.startsWith('hunt-')) delete memory[k]
  try {
    for (const k of Object.keys(sessionStorage))
      if (k.startsWith('hunt-order-') || k === accountKey || k === 'hunt-last-order')
        sessionStorage.removeItem(k)
  } catch {
    /* Private session */
  }
}
export function record(itemId: string, key: string, o: Order) {
  const prev = read<Order | null>(key, null)
  if (prev?.status === 'success' || (prev && locked(prev) && prev.ref !== o.ref)) return prev
  if (o.status === 'success') {
    const a = read(accountKey, starting)
    if (o.coupon === 'ENCORE20') a.used = true
    if (o.method === 'Hunt Wallet' && !a.entries.some((e) => e.ref === o.ref)) {
      if (a.balance < o.amount) {
        const failed = { ...o, status: 'failed' as const }
        save(key, failed)
        return failed
      }
      a.balance -= o.amount
      a.entries.unshift({ label: 'Ticket purchase', date: 'Today', amount: -o.amount, ref: o.ref })
    }
    save(accountKey, { ...a, last: o.ref })
  }
  save(key, o)
  if (locked(o)) save('hunt-last-order', { itemId, key })
  return o
}
export function recharge(t: Topup) {
  const a = read(accountKey, starting)
  if (a.topup?.status === 'pending' && a.topup.ref !== t.ref) return a
  if (t.status === 'success' && !a.entries.some((e) => e.ref === t.ref)) {
    a.balance += t.amount
    a.entries.unshift({ label: 'Added money', date: 'Today', amount: t.amount, ref: t.ref })
  }
  return { ...a, topup: t }
}
