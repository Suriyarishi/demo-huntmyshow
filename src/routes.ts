import type { ActiveAppScreen } from './components/android-frame/InspectorRail'
import { ILLUSTRATIVE_EVENTS, ILLUSTRATIVE_MOVIES } from './data/catalogM2'
import { ILLUSTRATIVE_CITIES } from './data/cities'

const paths = {
  C01:'/onboarding', C02:'/login', C03:'/select-city', C04:'/home',
  C05:'/movies', C06:'/movies/', C07:'/events', C08:'/events/', C09:'/search', C10:'/profile',
} as const

export const studio = location.pathname === '/prototype'
export function screenPath(screen: ActiveAppScreen, id = '') {
  const path = paths[screen] + id
  return studio ? '/prototype?screen=' + encodeURIComponent(path) : path
}

export function readScreen() {
  const path = (studio ? new URLSearchParams(location.search).get('screen') || '/home' : location.pathname).replace(/\/$/, '')
  if (!path) {
    let intro = true
    try { intro = !localStorage.getItem('hunt.city') } catch { /* Guest session */ }
    return { screen: (intro ? 'C01' : 'C04') as ActiveAppScreen, missing:false }
  }
  const movie = ILLUSTRATIVE_MOVIES.find(m => path === paths.C06 + m.id)
  const event = ILLUSTRATIVE_EVENTS.find(e => path === paths.C08 + e.id)
  const exact = (Object.keys(paths) as ActiveAppScreen[]).find(key => paths[key] === path)
  const screen: ActiveAppScreen = movie ? 'C06' : event ? 'C08' : exact ?? (path === '/splash' ? 'C01' : path === '/verify-otp' ? 'C02' : 'C04')
  return { screen, movie, event, missing: !!path && !movie && !event && !exact && !['/splash','/verify-otp'].includes(path) }
}
export function readCity() {
  try {
    const id = localStorage.getItem('hunt.city')
    return ILLUSTRATIVE_CITIES.find(city => city.id === id) ?? ILLUSTRATIVE_CITIES[0]
  } catch { return ILLUSTRATIVE_CITIES[0] }
}
