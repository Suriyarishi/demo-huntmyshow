import { motion } from 'framer-motion'
import { Clapperboard, House, Compass, UserRound, Search } from 'lucide-react'
import type { BottomTabId } from '../../../types/huntmyshow'

interface BottomNavBarProps {
  activeTab: BottomTabId
  onSelectTab: (tab: BottomTabId) => void
  onSearch: () => void
  reducedMotion?: boolean
}

// Tickets remain under Profile until the booking module is available.
const tabs = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'movies', label: 'Movies', icon: Clapperboard },
  { id: 'events', label: 'Events', icon: Compass },
  { id: 'profile', label: 'Profile', icon: UserRound },
] as const

export function BottomNavBar({ activeTab, onSelectTab, onSearch, reducedMotion }: BottomNavBarProps) {
  return <nav className="glass-dock" aria-label="Primary navigation" data-static={reducedMotion}>
    <div className="dock-tabs">
      {tabs.map(({id,label,icon:Icon}) => {
        const selected = id === activeTab
        return <button key={id} type="button" aria-label={label} title={label}
          aria-current={selected ? 'page' : undefined}
          onClick={() => { if (!selected) onSelectTab(id) }}>
          {selected && <motion.span aria-hidden className="dock-highlight"
            layoutId={reducedMotion ? undefined : 'active-tab'}
            transition={{type:'spring',stiffness:410,damping:33}} />}
          <Icon aria-hidden size={22} strokeWidth={selected ? 2.25 : 1.7}
            fill={selected && (id==='home'||id==='profile') ? 'currentColor' : 'none'} />
          {selected && <motion.span initial={reducedMotion ? false : {opacity:0,x:-4}}
            animate={{opacity:1,x:0}} transition={{duration:.16}}>{label}</motion.span>}
        </button>
      })}
    </div>
    <motion.button type="button" onClick={onSearch} className="dock-search" title="Search"
      aria-label="Search movies, events, venues" whileTap={reducedMotion ? undefined : {scale:.92}}>
      <Search aria-hidden size={27} strokeWidth={1.65} />
    </motion.button>
  </nav>
}
