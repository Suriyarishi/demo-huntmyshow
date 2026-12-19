import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, SlidersHorizontal, Star } from 'lucide-react';
import { ILLUSTRATIVE_MOVIES, type CatalogMovie } from '../../data/catalogM2';
import { SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { City, UIPreviewState } from '../../types/huntmyshow';

interface MoviesScreenProps {
  city: City;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onSelectMovie: (movie: CatalogMovie) => void;
  onOpenSearch: () => void;
}

const LANGUAGES = ['All', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'English'];
const GENRES = ['All', 'Sci-Fi', 'Drama', 'Thriller', 'Action', 'Comedy', 'Romance'];

export function MoviesScreen({
  city,
  previewState,
  reducedMotion,
  onSelectMovie,
  onOpenSearch,
}: MoviesScreenProps) {
  const [tab, setTab] = useState<'now_showing' | 'upcoming'>('now_showing');
  const [lang, setLang] = useState('All');
  const [genre, setGenre] = useState('All');

  const filtered = useMemo(() => {
    if (previewState === 'empty') return [];
    return ILLUSTRATIVE_MOVIES.filter((m) => {
      if (m.status !== tab) return false;
      if (lang !== 'All' && !m.languages.includes(lang)) return false;
      if (genre !== 'All' && !m.genres.includes(genre)) return false;
      return true;
    });
  }, [tab, lang, genre, previewState]);

  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white px-4 pt-3 space-y-4">
        <SkeletonBlock className="w-40 h-8" />
        <SkeletonBlock className="w-full h-11 rounded-[12px]" />
        <div className="grid grid-cols-2 gap-3 pt-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBlock key={i} className="aspect-[3/4] rounded-[18px]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      {/* Header */}
      <header className="shrink-0 px-4 pt-3 pb-2.5 border-b border-[#F1F5F9] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-[20px] font-bold tracking-[-0.02em] text-[#0E141B] leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Movies
            </h1>
            <p className="text-[11.5px] text-[#64748B]">Cinemas in {city.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <SampleDataChip label="Illustrative" />
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search movies"
              className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center text-[#0E141B] cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Now Showing / Upcoming Segmented Control */}
        <div className="grid grid-cols-2 p-1 rounded-[12px] bg-[#F1F3F6] border border-[#E6EAEF]">
          {[
            { id: 'now_showing' as const, label: 'Now Showing' },
            { id: 'upcoming' as const, label: 'Upcoming' },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`h-9 rounded-[9px] text-[13px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#0E141B] shadow-[0_2px_6px_rgba(14,20,27,0.08)]'
                    : 'text-[#64748B] hover:text-[#0E141B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Language & Genre Filters */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
            {LANGUAGES.map((l) => {
              const active = lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#04BB49] border-[#04BB49] text-white'
                      : 'bg-white border-[#E6EAEF] text-[#4A5568]'
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B] shrink-0 mr-0.5" />
            {GENRES.map((g) => {
              const active = genre === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenre(g)}
                  className={`shrink-0 h-7 px-2.5 rounded-full text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E9FBF0] border-[#9EEBB9] text-[#026E2B]'
                      : 'bg-[#F7F8FA] border-transparent text-[#64748B]'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Poster Grid */}
      <div className="flex-1 overflow-y-auto phone-scroll p-4">
        {filtered.length === 0 ? (
          <div className="py-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center mb-3">
              <Calendar className="w-6 h-6 text-[#64748B]" />
            </div>
            <h2
              className="text-[16px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              No movies match these filters
            </h2>
            <p className="mt-1 text-[12.5px] text-[#64748B] max-w-[240px]">
              Try resetting language or genre filters to view available releases.
            </p>
            <button
              type="button"
              onClick={() => {
                setLang('All');
                setGenre('All');
              }}
              className="mt-4 h-9 px-4 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[12.5px] font-bold text-[#026E2B] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-5">
            {filtered.map((mv) => (
              <motion.button
                key={mv.id}
                type="button"
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                onClick={() => onSelectMovie(mv)}
                className="text-left cursor-pointer group"
              >
                <div className="relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#F1F3F6] shadow-[0_10px_22px_-12px_rgba(14,20,27,0.22)]">
                  <img
                    src={mv.posterUrl}
                    alt={mv.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-[0.04em] ${
                      mv.availabilityLabel === 'Filling Fast'
                        ? 'bg-[#E84A27] text-white'
                        : mv.availabilityLabel === 'Coming Soon'
                          ? 'bg-[#0E141B]/80 text-white backdrop-blur'
                          : 'bg-[#04BB49] text-white'
                    }`}
                  >
                    {mv.availabilityLabel}
                  </span>
                  {mv.ratingIllustrative && (
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[10.5px] font-bold text-[#0E141B] tabular-nums shadow-sm">
                      <Star className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
                      {mv.ratingIllustrative.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-[14px] font-bold text-[#0E141B] leading-tight truncate">
                  {mv.title}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#64748B] truncate">
                  {mv.ageRating} · {mv.genres[0]} · {mv.languages[0]}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#037E32]">
                  {mv.status === 'upcoming' ? mv.releaseDate : mv.formats.slice(0, 2).join(' · ')}
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
