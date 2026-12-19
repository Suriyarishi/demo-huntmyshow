import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  Info,
  MapPin,
  Navigation,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import {
  EVENT_CATEGORY_META,
  getVenueById,
  type CatalogEvent,
} from '../../data/catalogM2';
import { HuntButton, SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { UIPreviewState } from '../../types/huntmyshow';

interface EventDetailsProps {
  event: CatalogEvent;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onBookNow: () => void;
  onOpenMapsGate: () => void;
}

/**
 * C08 Event Details — Strictly domain-native metadata (Organizer, Admission Window, Entry Rules,
 * Cancellation Terms, Venue). ZERO movie metadata leaked!
 */
export function EventDetailsScreen({
  event,
  previewState,
  reducedMotion,
  onBack,
  onBookNow,
  onOpenMapsGate,
}: EventDetailsProps) {
  const venue = getVenueById(event.venueId);
  const catMeta = EVENT_CATEGORY_META[event.category];

  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white flex flex-col gap-4 pb-5">
        <SkeletonBlock className="w-full h-[250px] rounded-none" />
        <div className="px-4 space-y-3">
          <SkeletonBlock className="w-60 h-7" />
          <SkeletonBlock className="w-full h-20 rounded-[16px]" />
          <SkeletonBlock className="w-full h-24 rounded-[16px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white relative">
      <div className="flex-1 overflow-y-auto phone-scroll pb-6">
        {/* Hero */}
        <div className="relative h-[258px] bg-[#0E141B]">
          <img
            src={event.posterUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,20,27,0.42) 0%, rgba(14,20,27,0.08) 46%, rgba(255,255,255,0.92) 86%, #FFFFFF 100%)',
            }}
          />
          <div className="absolute top-3 inset-x-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full bg-white/92 backdrop-blur border border-white/60 flex items-center justify-center text-[#0E141B] shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Share event"
              className="w-10 h-10 rounded-full bg-white/92 backdrop-blur border border-white/60 flex items-center justify-center text-[#0E141B] shadow-sm cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 inset-x-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span
                className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold"
                style={{ backgroundColor: catMeta.accentBg, color: catMeta.accentText }}
              >
                {catMeta.label}
              </span>
              <SampleDataChip label="Illustrative" />
            </div>
            <h1
              className="text-[22px] leading-[27px] font-extrabold tracking-[-0.025em] text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {event.title}
            </h1>
            <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4A5568]">
              <Building2 className="w-3.5 h-3.5 text-[#037E32]" />
              {event.organizer}
            </p>
          </div>
        </div>

        <div className="px-4 pt-2 space-y-3.5">
          {/* Date / Admission Window / Entry Mode Card */}
          <div className="p-3.5 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#037E32] mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
                  Date
                </div>
                <div className="text-[13.5px] font-bold text-[#0E141B]">{event.dateLabel}</div>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E6EAEF] flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#037E32] mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
                  Time / Admission Window
                </div>
                <div className="text-[13px] font-semibold text-[#0E141B]">
                  {event.admissionWindow}
                </div>
                <div className="text-[11px] text-[#64748B] mt-0.5">
                  {event.entryMode === 'assigned_seats'
                    ? 'Assigned seat selection on map'
                    : 'Unassigned pass / tier entry — no seat map forced'}
                </div>
              </div>
            </div>
          </div>

          {/* Venue + Directions Preview */}
          <div className="p-3.5 rounded-[18px] bg-white border border-[#E6EAEF] flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-[11px] bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#1D4ED8]" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold text-[#0E141B] leading-snug">
                  {venue.name}
                </div>
                <div className="text-[11.5px] text-[#64748B] mt-0.5 leading-[1.4]">
                  {venue.address}
                </div>
                <div className="text-[10.5px] font-semibold text-[#64748B] mt-1">
                  {venue.hasCafeteria ? 'Cafeteria available at venue' : 'No cafeteria add-on (food step auto-hidden)'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenMapsGate}
              className="shrink-0 h-8 px-2.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-bold text-[#1D4ED8] inline-flex items-center gap-1 cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
              Maps
            </button>
          </div>

          {/* About */}
          <section className="space-y-1.5">
            <h2
              className="text-[15px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              About this experience
            </h2>
            <p className="text-[13.5px] leading-[20.5px] text-[#4A5568]">
              {event.description}
            </p>
          </section>

          {/* Age / Entry Rules */}
          <div className="p-3.5 rounded-[16px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#037E32] mt-0.5 shrink-0" />
            <div>
              <div className="text-[12px] font-bold text-[#0E141B]">Age & Entry Rules</div>
              <p className="text-[12px] leading-[1.45] text-[#4A5568] mt-0.5">
                {event.ageAndEntryRules}
              </p>
            </div>
          </div>

          {/* Cancellation Terms */}
          <div className="p-3.5 rounded-[16px] bg-[#FFF8EB] border border-[#FDE68A] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#B45309] mt-0.5 shrink-0" />
            <div>
              <div className="text-[12px] font-bold text-[#78350F]">Cancellation Terms</div>
              <p className="text-[12px] leading-[1.45] text-[#78350F]/90 mt-0.5">
                {event.cancellationTerms}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Price + CTA Bar */}
      <footer className="shrink-0 px-4 pt-3 pb-4 bg-white border-t border-[#E6EAEF] shadow-[0_-6px_22px_rgba(14,20,27,0.06)] flex items-center gap-3">
        <div className="shrink-0">
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#64748B]">
            {event.startingPrice === 0 ? 'Public Entry' : 'Starts from'}
          </div>
          <div
            className="text-[18px] font-extrabold text-[#0E141B] tabular-nums leading-tight"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {event.startingPrice === 0 ? 'FREE' : `₹${event.startingPrice}`}
          </div>
        </div>
        <div className="flex-1">
          <HuntButton reducedMotion={reducedMotion} onClick={onBookNow}>
            {event.startingPrice === 0 ? 'Get Free Pass' : 'Book Now'}
          </HuntButton>
        </div>
      </footer>
    </div>
  );
}
