import { useMemo } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Clapperboard,
  Compass,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  EVENT_CATEGORY_META,
  ILLUSTRATIVE_EVENTS,
  ILLUSTRATIVE_MOVIES,
  ILLUSTRATIVE_VENUES,
  type CatalogEvent,
  type CatalogMovie,
} from '../../data/catalogM2';
import { SkeletonBlock } from '../../components/design-system/Primitives';
import type { UIPreviewState, Venue } from '../../types/huntmyshow';

interface SearchScreenProps {
  query: string;
  setQuery: (q:string) => void;
  scope: 'all' | 'movies' | 'events' | 'venues';
  setScope: (s:'all' | 'movies' | 'events' | 'venues') => void;
  previewState: UIPreviewState;
  onBack: () => void;
  onSelectMovie: (movie: CatalogMovie) => void;
  onSelectEvent: (event: CatalogEvent) => void;
  onSelectVenue: (venue: Venue) => void;
}

const TRENDING = ['Eclipse', 'Concert', 'Museum', 'Cricket', 'Stand-Up', 'Free'];

export function SearchScreen({ query,setQuery,scope,setScope,
  previewState,
  onBack,
  onSelectMovie,
  onSelectEvent,
  onSelectVenue,
}: SearchScreenProps) {

  const effectiveQuery = previewState === 'empty' ? 'xyznomatch' : query;
  const q = effectiveQuery.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q && scope==='all') {
      return { movies: ILLUSTRATIVE_MOVIES.slice(0, 3), events: ILLUSTRATIVE_EVENTS.slice(0, 3), venues: ILLUSTRATIVE_VENUES.slice(0, 2) };
    }
    const movies =
      scope === 'all' || scope === 'movies'
        ? ILLUSTRATIVE_MOVIES.filter(
            (m) =>
              m.title.toLowerCase().includes(q) ||
              m.genres.some((g) => g.toLowerCase().includes(q)) ||
              m.languages.some((l) => l.toLowerCase().includes(q))
          )
        : [];
    const events =
      scope === 'all' || scope === 'events'
        ? ILLUSTRATIVE_EVENTS.filter(
            (e) =>
              e.title.toLowerCase().includes(q) ||
              e.category.toLowerCase().includes(q) ||
              e.organizer.toLowerCase().includes(q) ||
              EVENT_CATEGORY_META[e.category].label.toLowerCase().includes(q) ||
              (q === 'free' && e.startingPrice === 0)
          )
        : [];
    const venues =
      scope === 'all' || scope === 'venues'
        ? ILLUSTRATIVE_VENUES.filter(
            (v) =>
              v.name.toLowerCase().includes(q) ||
              v.area.toLowerCase().includes(q) ||
              v.address.toLowerCase().includes(q)
          )
        : [];
    return { movies, events, venues };
  }, [q, scope]);

  const totalMatches = results.movies.length + results.events.length + results.venues.length;

  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white p-4 space-y-3">
        <SkeletonBlock className="w-full h-12 rounded-[14px]" />
        <SkeletonBlock className="w-full h-16 rounded-[14px]" />
        <SkeletonBlock className="w-full h-16 rounded-[14px]" />
        <SkeletonBlock className="w-full h-16 rounded-[14px]" />
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      <header className="shrink-0 px-4 pt-3 pb-2.5 border-b border-[#F1F5F9] space-y-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#0E141B] hover:bg-[#F1F3F6] shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 h-[46px] px-3 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] focus-within:border-[#04BB49] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#04BB49]/12 flex items-center gap-2">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="search" autoFocus
              value={effectiveQuery}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search movies, events and venues" placeholder="Movies, events, venues…"
              className="min-w-0 flex-1 bg-transparent outline-none text-[13.5px] font-medium text-[#0E141B] placeholder:text-[#94A3B8]"
            />
            {effectiveQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#E6EAEF] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Scope Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'movies' as const, label: 'Movies' },
            { id: 'events' as const, label: 'Events' },
            { id: 'venues' as const, label: 'Venues' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scope === s.id}
              onClick={() => setScope(s.id)}
              className={`h-8 px-3.5 rounded-full text-[12px] font-semibold border cursor-pointer shrink-0 ${
                scope === s.id
                  ? 'bg-[#04BB49] border-[#04BB49] text-white'
                  : 'bg-white border-[#E6EAEF] text-[#4A5568]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-5">
        {!q && (
          <section>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-[#037E32]" />
              <span>Trending searches</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TRENDING.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="h-8 px-3 rounded-full bg-[#F7F8FA] border border-[#E6EAEF] text-[12px] font-semibold text-[#0E141B] hover:border-[#04BB49] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </section>
        )}

        {q && totalMatches === 0 ? (
          <div className="py-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6 text-[#64748B]" />
            </div>
            <h2
              className="text-[16px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              No results for “{effectiveQuery}”
            </h2>
            <p className="mt-1 text-[12.5px] text-[#64748B] max-w-[250px]">
              Try searching a movie title, concert, museum, area, or venue name.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScope('all');
              }}
              className="mt-4 h-9 px-4 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[12.5px] font-bold text-[#026E2B] cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            {results.movies.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] flex items-center gap-1.5">
                  <Clapperboard className="w-3.5 h-3.5 text-[#037E32]" />
                  {q ? 'Movies' : 'Popular Movies'}
                </h2>
                <div className="space-y-2">
                  {results.movies.map((mv) => (
                    <button
                      key={mv.id}
                      type="button"
                      onClick={() => onSelectMovie(mv)}
                      className="w-full p-2.5 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center gap-3 text-left hover:bg-white cursor-pointer"
                    >
                      <img src={mv.posterUrl} alt={mv.title} className="w-11 h-14 rounded-[9px] object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-bold text-[#0E141B] truncate">{mv.title}</div>
                        <div className="text-[11.5px] text-[#64748B] truncate">
                          Movie · {mv.ageRating} · {mv.languages[0]}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {results.events.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#037E32]" />
                  {q ? 'Events & Attractions' : 'Featured Events'}
                </h2>
                <div className="space-y-2">
                  {results.events.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="w-full p-2.5 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center gap-3 text-left hover:bg-white cursor-pointer"
                    >
                      <img src={ev.posterUrl} alt={ev.title} className="w-14 h-12 rounded-[9px] object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-bold text-[#0E141B] truncate">{ev.title}</div>
                        <div className="text-[11.5px] text-[#64748B] truncate">
                          {EVENT_CATEGORY_META[ev.category].label} · {ev.startingPrice === 0 ? 'Free Pass' : `₹${ev.startingPrice}+`}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {results.venues.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Venues
                </h2>
                <div className="space-y-2">
                  {results.venues.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onSelectVenue(v)}
                      className="w-full p-3 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-between gap-3 text-left hover:bg-white cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold text-[#0E141B] truncate">{v.name}</div>
                        <div className="text-[11.5px] text-[#64748B] truncate">{v.area} · {v.address}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
