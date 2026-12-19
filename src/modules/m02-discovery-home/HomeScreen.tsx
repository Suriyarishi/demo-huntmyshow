import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Clapperboard,
  Compass,
  Landmark,
  MapPin,
  Mic2,
  Music2,
  Search,
  Sparkles,
  Star,
  Tag,
  Trophy,
  Users,
} from 'lucide-react';
import {
  EVENT_CATEGORY_META,
  HOME_PROMO_BANNERS,
  ILLUSTRATIVE_EVENTS,
  ILLUSTRATIVE_MOVIES,
  SCROLLING_ADS,
  getVenueById,
  type CatalogEvent,
  type CatalogMovie,
} from '../../data/catalogM2';
import { HuntWordmark, SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { City, EventCategory, UIPreviewState } from '../../types/huntmyshow';

interface HomeScreenProps {
  city: City;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onChangeCity: () => void;
  onOpenSearch: () => void;
  onOpenMoviesTab: () => void;
  onOpenEventsTab: (cat?: EventCategory) => void;
  onSelectMovie: (movie: CatalogMovie) => void;
  onSelectEvent: (event: CatalogEvent) => void;
  onOpenOffersGate: () => void;
}

const CATEGORY_QUICK: {
  id: 'movies' | EventCategory;
  label: string;
  icon: typeof Clapperboard;
  tint: string;
  iconColor: string;
}[] = [
  { id: 'movies', label: 'Movies', icon: Clapperboard, tint: '#E9FBF0', iconColor: '#037E32' },
  { id: 'concert', label: 'Concerts', icon: Music2, tint: '#ECFDF5', iconColor: '#047857' },
  { id: 'comedy', label: 'Comedy', icon: Mic2, tint: '#FEF3C7', iconColor: '#B45309' },
  { id: 'sports', label: 'Sports', icon: Trophy, tint: '#EFF6FF', iconColor: '#1D4ED8' },
  { id: 'museum', label: 'Museums', icon: Landmark, tint: '#F1F5F9', iconColor: '#334155' },
  { id: 'theatre', label: 'Theatre', icon: Compass, tint: '#F3E8FF', iconColor: '#6B21A8' },
  { id: 'government_public', label: 'Public', icon: Users, tint: '#FFF1EE', iconColor: '#C83718' },
];

export function HomeScreen({
  city,
  previewState,
  reducedMotion,
  onChangeCity,
  onOpenSearch,
  onOpenMoviesTab,
  onOpenEventsTab,
  onSelectMovie,
  onSelectEvent,
  onOpenOffersGate,
}: HomeScreenProps) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const activeBanner = HOME_PROMO_BANNERS[bannerIdx];

  if (previewState === 'loading') {
    return (
      <div className="flex-1 overflow-y-auto phone-scroll px-4 pt-3 pb-5 space-y-5 bg-white">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="w-32 h-9 rounded-full" />
          <SkeletonBlock className="w-10 h-10 rounded-full" />
        </div>
        <SkeletonBlock className="w-full h-[186px] rounded-[22px]" />
        <div className="flex gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonBlock key={i} className="w-16 h-20 rounded-[16px] shrink-0" />
          ))}
        </div>
        <div className="flex gap-3">
          <SkeletonBlock className="w-[144px] h-[220px] rounded-[18px] shrink-0" />
          <SkeletonBlock className="w-[144px] h-[220px] rounded-[18px] shrink-0" />
        </div>
      </div>
    );
  }

  if (previewState === 'error') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 bg-white">
        <div className="w-16 h-16 rounded-[20px] bg-[#FFF1EE] border border-[#FECACA] flex items-center justify-center mb-4">
          <Sparkles className="w-7 h-7 text-[#C83718]" />
        </div>
        <h2
          className="text-[18px] font-bold text-[#0E141B]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Couldn’t load {city.name} feed
        </h2>
        <p className="mt-1.5 text-[13px] text-[#64748B] max-w-[260px]">
          This is a simulated error state preview. Switch back to Default in the Inspector Rail.
        </p>
      </div>
    );
  }

  if (previewState === 'empty') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 bg-white">
        <div className="w-16 h-16 rounded-[20px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center mb-4">
          <MapPin className="w-7 h-7 text-[#64748B]" />
        </div>
        <h2
          className="text-[18px] font-bold text-[#0E141B]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          No live shows listed yet in {city.name}
        </h2>
        <p className="mt-1.5 text-[13px] text-[#64748B] max-w-[270px]">
          Switch city to browse upcoming movies, concerts, sports, and museums.
        </p>
        <button
          type="button"
          onClick={onChangeCity}
          className="mt-4 h-10 px-5 rounded-full bg-[#04BB49] text-white text-[13px] font-bold cursor-pointer"
        >
          Change City
        </button>
      </div>
    );
  }

  const nowShowing = ILLUSTRATIVE_MOVIES.filter((m) => m.status === 'now_showing');

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      {/* Top Discovery Bar */}
      <header className="shrink-0 px-4 pt-3 pb-2.5 bg-white/95 backdrop-blur-sm border-b border-[#F1F5F9] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <HuntWordmark size="sm" />
          <span className="h-4 w-[1px] bg-[#E6EAEF]" aria-hidden="true" />
          <button
            type="button"
            onClick={onChangeCity}
            className="inline-flex items-center gap-1 h-8 px-2 rounded-full hover:bg-[#F7F8FA] text-[12.5px] font-bold text-[#0E141B] cursor-pointer max-w-[118px]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#04BB49] shrink-0" />
            <span className="truncate">{city.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenOffersGate}
            aria-label="Offers and coupons"
            className="w-9 h-9 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-center text-[#037E32] hover:bg-[#DCF8E6] cursor-pointer"
          >
            <Tag className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search movies, events, venues"
            className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center text-[#0E141B] hover:bg-[#F1F3F6] cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Discovery Feed */}
      <div className="flex-1 overflow-y-auto phone-scroll pb-6 space-y-6">
        {/* Search Trigger Bar (Jakob's Law quick access) */}
        <div className="px-4 pt-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full h-[46px] px-3.5 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-between text-left hover:border-[#CBD5E1] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-[13.5px] text-[#64748B]">
              <Search className="w-4 h-4 text-[#64748B]" />
              <span>Search movies, concerts, museums…</span>
            </span>
            <SampleDataChip label="Mock" />
          </button>
        </div>

        {/* Featured Hero Carousel */}
        <section className="px-4">
          <div className="relative h-[196px] rounded-[22px] overflow-hidden shadow-[0_16px_34px_-16px_rgba(14,20,27,0.34)] bg-[#0E141B]">
            <img
              src={activeBanner.imageUrl}
              alt={activeBanner.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(14,20,27,0.88) 0%, rgba(14,20,27,0.52) 55%, rgba(14,20,27,0.12) 100%)',
              }}
            />
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-[10px] font-bold uppercase tracking-[0.06em] text-white">
                  {activeBanner.tag}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-white/75">
                  Illustrative
                </span>
              </div>
              <div>
                <h2
                  className="text-[20px] leading-[24px] font-extrabold text-white tracking-[-0.02em] max-w-[235px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeBanner.title}
                </h2>
                <p className="mt-1 text-[12px] text-white/85 max-w-[230px]">
                  {activeBanner.subtitle}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeBanner.target.kind === 'movie') {
                        const mv = ILLUSTRATIVE_MOVIES.find((m) => m.id === activeBanner.target.id);
                        if (mv) onSelectMovie(mv);
                      } else if (activeBanner.target.kind === 'event') {
                        const ev = ILLUSTRATIVE_EVENTS.find((e) => e.id === activeBanner.target.id);
                        if (ev) onSelectEvent(ev);
                      }
                    }}
                    className="hunt-cta-primary h-9 px-4 rounded-full inline-flex items-center gap-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    <span>{activeBanner.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {HOME_PROMO_BANNERS.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        aria-label={`Banner ${i + 1}`}
                        onClick={() => setBannerIdx(i)}
                        className="h-5 flex items-center cursor-pointer"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            i === bannerIdx ? 'w-5 bg-[#04BB49]' : 'w-1.5 bg-white/55'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Category Quick Navigation Rail */}
        <section>
          <div className="flex items-center justify-between px-4 mb-2.5">
            <h2
              className="text-[16px] font-bold text-[#0E141B] tracking-[-0.015em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Explore categories
            </h2>
            <button
              type="button"
              onClick={() => onOpenEventsTab()}
              className="text-[12px] font-semibold text-[#037E32] hover:underline cursor-pointer"
            >
              See all
            </button>
          </div>
          <div className="flex gap-2.5 overflow-x-auto phone-scroll px-4 pb-1">
            {CATEGORY_QUICK.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                  onClick={() =>
                    cat.id === 'movies' ? onOpenMoviesTab() : onOpenEventsTab(cat.id)
                  }
                  className="shrink-0 w-[68px] flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <div
                    className="w-[56px] h-[56px] rounded-[18px] border border-[#E6EAEF]/80 flex items-center justify-center shadow-[0_6px_14px_-8px_rgba(14,20,27,0.16),inset_0_1px_0_#FFFFFF]"
                    style={{ backgroundColor: cat.tint }}
                  >
                    <Icon className="w-[22px] h-[22px]" style={{ color: cat.iconColor }} strokeWidth={2} />
                  </div>
                  <span className="text-[11px] font-semibold text-[#0E141B] leading-tight">
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Recommended Movies (Strict Movie-Only Template!) */}
        <section>
          <div className="flex items-center justify-between px-4 mb-2.5">
            <div>
              <h2
                className="text-[16px] font-bold text-[#0E141B] tracking-[-0.015em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Now showing in cinemas
              </h2>
              <p className="text-[11.5px] text-[#64748B]">Top picks in {city.name}</p>
            </div>
            <button
              type="button"
              onClick={onOpenMoviesTab}
              className="text-[12px] font-semibold text-[#037E32] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto phone-scroll px-4 pb-1">
            {nowShowing.map((mv) => (
              <motion.button
                key={mv.id}
                type="button"
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                onClick={() => onSelectMovie(mv)}
                className="shrink-0 w-[144px] text-left group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#F1F3F6] shadow-[0_10px_22px_-12px_rgba(14,20,27,0.22)]">
                  <img
                    src={mv.posterUrl}
                    alt={mv.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  {mv.availabilityLabel === 'Filling Fast' && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#E84A27] text-white text-[9.5px] font-bold uppercase tracking-[0.04em]">
                      Filling Fast
                    </span>
                  )}
                  {mv.ratingIllustrative && (
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/94 backdrop-blur text-[10.5px] font-bold text-[#0E141B] tabular-nums shadow-sm">
                      <Star className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
                      {mv.ratingIllustrative.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-[13.5px] font-bold text-[#0E141B] leading-tight truncate">
                  {mv.title}
                </div>
                <div className="mt-0.5 text-[11px] text-[#64748B] truncate">
                  {mv.ageRating} · {mv.languages[0]} · {mv.formats[0]}
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Scrolling Sponsored Ad Placement Rail (No internal sponsor-source leakage!) */}
        <section>
          <div className="flex items-center justify-between px-4 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Promotions & Offers
            </span>
            <button
              type="button"
              onClick={onOpenOffersGate}
              className="text-[11.5px] font-semibold text-[#037E32] cursor-pointer"
            >
              All offers
            </button>
          </div>
          <div className="flex gap-2.5 overflow-x-auto phone-scroll px-4">
            {SCROLLING_ADS.map((ad) => (
              <button
                key={ad.id}
                type="button"
                onClick={onOpenOffersGate}
                className="shrink-0 w-[264px] p-3.5 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] text-left hover:bg-white hover:border-[#CBD5E1] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
                    {ad.badge}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: ad.accent }}
                    aria-hidden="true"
                  />
                </div>
                <div className="text-[13.5px] font-bold text-[#0E141B] leading-snug">
                  {ad.headline}
                </div>
                <div className="mt-1 text-[11.5px] text-[#64748B] leading-[1.35]">
                  {ad.sub}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Live Events, Sports & Museums (Non-Movie Domain Metadata!) */}
        <section>
          <div className="flex items-center justify-between px-4 mb-2.5">
            <div>
              <h2
                className="text-[16px] font-bold text-[#0E141B] tracking-[-0.015em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Events, sports & museums
              </h2>
              <p className="text-[11.5px] text-[#64748B]">Timed slots, standing & public passes</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEventsTab()}
              className="text-[12px] font-semibold text-[#037E32] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>
          <div className="space-y-3 px-4">
            {ILLUSTRATIVE_EVENTS.slice(0, 3).map((ev) => {
              const cat = EVENT_CATEGORY_META[ev.category];
              const venue = getVenueById(ev.venueId);
              return (
                <motion.button
                  key={ev.id}
                  type="button"
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  onClick={() => onSelectEvent(ev)}
                  className="w-full p-2.5 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] hover:bg-white hover:border-[#CBD5E1] transition-all flex gap-3 text-left cursor-pointer"
                >
                  <div className="w-[104px] h-[86px] rounded-[13px] overflow-hidden shrink-0 bg-[#E2E8F0]">
                    <img
                      src={ev.posterUrl}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ backgroundColor: cat.accentBg, color: cat.accentText }}
                      >
                        {cat.label}
                      </span>
                      <div className="mt-1 text-[13.5px] font-bold text-[#0E141B] leading-tight truncate">
                        {ev.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#64748B] truncate">
                        {ev.dateLabel} · {venue.area}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[12px] font-bold text-[#037E32] tabular-nums">
                        {ev.startingPrice === 0 ? 'Free Pass' : `₹${ev.startingPrice} onwards`}
                      </span>
                      <span className="text-[10.5px] font-medium text-[#64748B]">
                        {ev.badgeLabel}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
