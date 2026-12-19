import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Search, SlidersHorizontal, Ticket } from 'lucide-react';
import {
  EVENT_CATEGORY_META,
  ILLUSTRATIVE_EVENTS,
  getVenueById,
  type CatalogEvent,
} from '../../data/catalogM2';
import { SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { City, EventCategory, UIPreviewState } from '../../types/huntmyshow';

interface EventsScreenProps {
  city: City;
  initialCategory?: EventCategory | 'all';
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onSelectEvent: (event: CatalogEvent) => void;
  onOpenSearch: () => void;
  onChangeCity: () => void;
}

const CAT_FILTERS: { id: 'all' | EventCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'concert', label: 'Concerts' },
  { id: 'comedy', label: 'Comedy' },
  { id: 'theatre', label: 'Theatre' },
  { id: 'sports', label: 'Sports' },
  { id: 'government_public', label: 'Govt & Public' },
  { id: 'museum', label: 'Museums' },
];

const DATE_FILTERS = [
  { id: 'all', label: 'Any Date' },
  { id: 'today', label: 'Today' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'month', label: 'This Month' },
] as const;

const PRICE_FILTERS = [
  { id: 'all', label: 'Any Price' },
  { id: 'free', label: 'Free' },
  { id: 'under_500', label: 'Under ₹500' },
  { id: '500_plus', label: '₹500+' },
] as const;

export function EventsAttractionsScreen({
  city,
  initialCategory = 'all',
  previewState,
  reducedMotion,
  onSelectEvent,
  onOpenSearch,
  onChangeCity,
}: EventsScreenProps) {
  const [cat, setCat] = useState<'all' | EventCategory>(initialCategory);
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'weekend' | 'month'>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'under_500' | '500_plus'>('all');

  const filtered = useMemo(() => {
    if (previewState === 'empty') return [];
    return ILLUSTRATIVE_EVENTS.filter((ev) => {
      if (cat !== 'all' && ev.category !== cat) return false;
      if (dateFilter !== 'all' && ev.dateBucket !== dateFilter) return false;
      if (priceFilter === 'free' && ev.startingPrice !== 0) return false;
      if (priceFilter === 'under_500' && (ev.startingPrice === 0 || ev.startingPrice >= 500)) return false;
      if (priceFilter === '500_plus' && ev.startingPrice < 500) return false;
      return true;
    });
  }, [cat, dateFilter, priceFilter, previewState]);

  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white px-4 pt-3 space-y-4">
        <SkeletonBlock className="w-52 h-8" />
        <SkeletonBlock className="w-full h-10 rounded-full" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonBlock key={i} className="w-full h-[210px] rounded-[20px]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      <header className="shrink-0 px-4 pt-3 pb-2.5 border-b border-[#F1F5F9] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1
              className="text-[19px] font-bold tracking-[-0.02em] text-[#0E141B] leading-tight truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Events & Attractions
            </h1>
            <button
              type="button"
              onClick={onChangeCity}
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#037E32] mt-0.5 cursor-pointer"
            >
              <MapPin className="w-3 h-3" />
              {city.name}
            </button>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <SampleDataChip label="Mock" />
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search events"
              className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center text-[#0E141B] cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
          {CAT_FILTERS.map((item) => {
            const active = cat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCat(item.id)}
                className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#04BB49] border-[#04BB49] text-white'
                    : 'bg-white border-[#E6EAEF] text-[#4A5568]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Date & Price Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B] shrink-0 mr-0.5" />
          {DATE_FILTERS.map((d) => {
            const active = dateFilter === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setDateFilter(d.id)}
                className={`shrink-0 h-7 px-2.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                  active
                    ? 'bg-[#E9FBF0] border-[#9EEBB9] text-[#026E2B]'
                    : 'bg-[#F7F8FA] border-transparent text-[#64748B]'
                }`}
              >
                {d.label}
              </button>
            );
          })}
          <span className="h-4 w-[1px] bg-[#E6EAEF] mx-0.5 shrink-0" aria-hidden="true" />
          {PRICE_FILTERS.map((p) => {
            const active = priceFilter === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPriceFilter(p.id)}
                className={`shrink-0 h-7 px-2.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                  active
                    ? 'bg-[#0E141B] border-[#0E141B] text-white'
                    : 'bg-[#F7F8FA] border-transparent text-[#64748B]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3.5">
        {filtered.length === 0 ? (
          <div className="py-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center mb-3">
              <Ticket className="w-6 h-6 text-[#64748B]" />
            </div>
            <h2
              className="text-[16px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              No events match these filters
            </h2>
            <p className="mt-1 text-[12.5px] text-[#64748B] max-w-[240px]">
              Clear category, date, or price filters to discover all happenings.
            </p>
            <button
              type="button"
              onClick={() => {
                setCat('all');
                setDateFilter('all');
                setPriceFilter('all');
              }}
              className="mt-4 h-9 px-4 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[12.5px] font-bold text-[#026E2B] cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((ev) => {
            const catMeta = EVENT_CATEGORY_META[ev.category];
            const venue = getVenueById(ev.venueId);
            return (
              <motion.button
                key={ev.id}
                type="button"
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                onClick={() => onSelectEvent(ev)}
                className="w-full rounded-[20px] overflow-hidden bg-white border border-[#E6EAEF] shadow-[0_8px_22px_-14px_rgba(14,20,27,0.16)] text-left cursor-pointer group"
              >
                <div className="relative h-[142px] bg-[#E2E8F0] overflow-hidden">
                  <img
                    src={ev.posterUrl}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold shadow-sm"
                    style={{ backgroundColor: catMeta.accentBg, color: catMeta.accentText }}
                  >
                    {catMeta.label}
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/94 backdrop-blur text-[10px] font-bold text-[#0E141B]">
                    {ev.badgeLabel}
                  </span>
                </div>
                <div className="p-3.5 space-y-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#0E141B] leading-snug">
                      {ev.title}
                    </h3>
                    <p className="text-[11.5px] text-[#64748B] mt-0.5 truncate">
                      By {ev.organizer}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#4A5568]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#037E32]" />
                      {ev.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 truncate max-w-[190px]">
                      <MapPin className="w-3.5 h-3.5 text-[#64748B]" />
                      {venue.area}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
                    <span className="text-[13px] font-extrabold text-[#037E32] tabular-nums">
                      {ev.startingPrice === 0 ? 'Free Public Pass' : `₹${ev.startingPrice} onwards`}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748B]">
                      {ev.entryMode === 'assigned_seats' ? 'Seat selection' : 'Unassigned entry'}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })
        )}
      </div>
    </div>
  );
}
