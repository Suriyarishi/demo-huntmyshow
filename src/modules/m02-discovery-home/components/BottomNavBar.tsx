import { motion } from 'framer-motion';
import { Clapperboard, Home, Ticket, User, Compass } from 'lucide-react';
import type { BottomTabId } from '../../../types/huntmyshow';

interface BottomNavBarProps {
  activeTab: BottomTabId;
  onSelectTab: (tab: BottomTabId) => void;
  reducedMotion?: boolean;
}

const TABS: { id: BottomTabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'movies', label: 'Movies', icon: Clapperboard },
  { id: 'events', label: 'Events', icon: Compass },
  { id: 'bookings', label: 'Bookings', icon: Ticket },
  { id: 'profile', label: 'Profile', icon: User },
];

/**
 * 5-tab Android Material 3 bottom navigation bar (Hick's Law: max 5 items; Fitts's Law: ≥48dp targets).
 * Uses Hunt Green #04BB49 pill indicator + WCAG AA #037E32 active text on pure #FFFFFF surface.
 */
export function BottomNavBar({
  activeTab,
  onSelectTab,
  reducedMotion = false,
}: BottomNavBarProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="relative z-30 shrink-0 h-[68px] px-2 bg-white/98 backdrop-blur-md border-t border-[#E6EAEF] grid grid-cols-5 items-center shadow-[0_-6px_22px_rgba(14,20,27,0.05)]"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className="relative h-[54px] flex flex-col items-center justify-center gap-1 rounded-[14px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#04BB49]"
            aria-current={active ? 'page' : undefined}
          >
            <div className="relative flex items-center justify-center w-[48px] h-[28px]">
              {active && (
                <motion.span
                  layoutId={reducedMotion ? undefined : 'hms-tab-pill'}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#E9FBF0] border border-[#9EEBB9]"
                />
              )}
              <Icon
                className={`relative z-10 w-[19px] h-[19px] transition-colors ${
                  active ? 'text-[#037E32]' : 'text-[#64748B]'
                }`}
                strokeWidth={active ? 2.3 : 1.9}
              />
            </div>
            <span
              className={`text-[10.5px] leading-none tracking-[-0.01em] transition-colors ${
                active ? 'font-bold text-[#037E32]' : 'font-medium text-[#64748B]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
