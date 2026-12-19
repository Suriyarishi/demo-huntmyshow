import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  Film,
  Share2,
  Shield,
  Star,
  Tag,
} from 'lucide-react';
import { formatDuration, type CatalogMovie } from '../../data/catalogM2';
import { HuntButton, SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { UIPreviewState } from '../../types/huntmyshow';

interface MovieDetailsProps {
  movie: CatalogMovie;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onBookTickets: () => void;
  onOpenOffersGate: () => void;
}

export function MovieDetailsScreen({
  movie,
  previewState,
  reducedMotion,
  onBack,
  onBookTickets,
  onOpenOffersGate,
}: MovieDetailsProps) {
  const [expanded, setExpanded] = useState(false);

  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white flex flex-col gap-4 pb-5">
        <SkeletonBlock className="w-full h-[290px] rounded-none" />
        <div className="px-4 space-y-3">
          <SkeletonBlock className="w-56 h-7" />
          <SkeletonBlock className="w-full h-16 rounded-[14px]" />
          <SkeletonBlock className="w-full h-24 rounded-[14px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white relative">
      <div className="flex-1 overflow-y-auto phone-scroll pb-6">
        {/* Hero Poster Banner */}
        <div className="relative h-[304px] bg-[#0E141B]">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,20,27,0.45) 0%, rgba(14,20,27,0.08) 42%, rgba(255,255,255,0.92) 86%, #FFFFFF 100%)',
            }}
          />

          {/* Floating Back & Share */}
          <div className="absolute top-3 inset-x-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur border border-white/60 flex items-center justify-center text-[#0E141B] shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Share movie"
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur border border-white/60 flex items-center justify-center text-[#0E141B] shadow-sm cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Floating Title Header */}
          <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1.5">
                <SampleDataChip label="Movie · Illustrative" />
                <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[10px] font-bold text-[#026E2B]">
                  {movie.availabilityLabel}
                </span>
              </div>
              <h1
                className="text-[24px] leading-[28px] font-extrabold tracking-[-0.025em] text-[#0E141B]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {movie.title}
              </h1>
              <p className="text-[12.5px] font-medium text-[#4A5568] mt-0.5">
                {movie.tagline}
              </p>
            </div>
            {movie.ratingIllustrative && (
              <div className="shrink-0 px-2.5 py-2 rounded-[14px] bg-white border border-[#E6EAEF] shadow-[0_6px_14px_-6px_rgba(14,20,27,0.16)] flex flex-col items-center">
                <span className="inline-flex items-center gap-1 text-[14px] font-extrabold text-[#0E141B] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                  {movie.ratingIllustrative.toFixed(1)}
                </span>
                <span className="text-[9.5px] font-semibold text-[#64748B]">Sample</span>
              </div>
            )}
          </div>
        </div>

        <div className="px-4 space-y-4 pt-2">
          {/* Movie-Only Metadata Grid (Duration, Age Rating, Release, Format) */}
          <div className="grid grid-cols-3 gap-2">
            <MetaPill icon={<Clock className="w-3.5 h-3.5 text-[#037E32]" />} label="Duration" value={formatDuration(movie.durationMinutes)} />
            <MetaPill icon={<Shield className="w-3.5 h-3.5 text-[#037E32]" />} label="Rating" value={movie.ageRating} />
            <MetaPill icon={<Calendar className="w-3.5 h-3.5 text-[#037E32]" />} label="Release" value={movie.releaseDate} />
          </div>

          {/* Formats & Languages */}
          <div className="p-3.5 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Film className="w-4 h-4 text-[#037E32] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
                  Formats & Languages
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {movie.formats.map((f) => (
                    <span key={f} className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6EAEF] text-[11.5px] font-semibold text-[#0E141B]">
                      {f}
                    </span>
                  ))}
                  {movie.languages.map((l) => (
                    <span key={l} className="px-2.5 py-0.5 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[11.5px] font-semibold text-[#026E2B]">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E6EAEF] flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] font-semibold text-[#64748B] mr-1">Genres:</span>
              {movie.genres.map((g) => (
                <span key={g} className="text-[12px] font-bold text-[#0E141B]">
                  {g}
                </span>
              )).reduce<React.ReactNode[]>((acc, el, i) => (i === 0 ? [el] : [...acc, <span key={`dot-${i}`} className="text-[#CBD5E1]">•</span>, el]), [])}
            </div>
          </div>

          {/* Synopsis */}
          <section className="space-y-1.5">
            <h2
              className="text-[15.5px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              About the movie
            </h2>
            <p className={`text-[13.5px] leading-[21px] text-[#4A5568] ${expanded ? '' : 'line-clamp-3'}`}>
              {movie.synopsis}
            </p>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="text-[12.5px] font-bold text-[#037E32] cursor-pointer"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          </section>

          {/* Offers Teaser (NO internal sponsor source classification!) */}
          <button
            type="button"
            onClick={onOpenOffersGate}
            className="w-full p-3.5 rounded-[16px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-[11px] bg-white border border-[#9EEBB9] flex items-center justify-center shrink-0">
                <Tag className="w-4 h-4 text-[#037E32]" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold text-[#026E2B]">
                  Applicable offers & coupons
                </div>
                <div className="text-[11px] text-[#037E32] truncate">
                  Preview benefits & terms at checkout (M5)
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#037E32] shrink-0" />
          </button>
        </div>
      </div>

      {/* Sticky Thumb-Zone CTA */}
      <footer className="shrink-0 px-4 pt-3 pb-4 bg-white border-t border-[#E6EAEF] shadow-[0_-6px_22px_rgba(14,20,27,0.06)]">
        <HuntButton reducedMotion={reducedMotion} onClick={onBookTickets}>
          {movie.status === 'upcoming' ? 'Notify Me (Upcoming)' : 'Book Tickets'}
        </HuntButton>
      </footer>
    </div>
  );
}

function MetaPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-2.5 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] flex flex-col gap-0.5">
      <div className="flex items-center gap-1 text-[10.5px] font-semibold text-[#64748B]">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-[12.5px] font-bold text-[#0E141B] tabular-nums truncate">
        {value}
      </div>
    </div>
  );
}
