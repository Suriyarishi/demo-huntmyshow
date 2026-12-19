import { useMemo, useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Check,
  ChevronRight,
  Compass,
  Landmark,
  LocateFixed,
  MapPin,
  MapPinOff,
  Search,
  Sparkles,
  Trees,
  X,
} from 'lucide-react';
import { ILLUSTRATIVE_CITIES } from '../../data/cities';
import { CityPin3D } from '../../components/vectors3d/Module1Vectors';
import { HuntButton, SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { City, UIPreviewState } from '../../types/huntmyshow';

interface CitySelectionProps {
  selectedCityId: string;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onConfirmCity: (city: City) => void;
}

function CityGlyph({ id, selected }: { id: string; selected: boolean }) {
  const cls = `w-[18px] h-[18px] ${selected ? 'text-[#037E32]' : 'text-[#4A5568]'}`;
  switch (id) {
    case 'bengaluru':
      return <Trees className={cls} strokeWidth={1.9} />;
    case 'mumbai':
    case 'chennai':
    case 'kolkata':
      return <Landmark className={cls} strokeWidth={1.9} />;
    case 'delhi-ncr':
    case 'hyderabad':
      return <Sparkles className={cls} strokeWidth={1.9} />;
    case 'pune':
    case 'ahmedabad':
      return <Compass className={cls} strokeWidth={1.9} />;
    default:
      return <Building2 className={cls} strokeWidth={1.9} />;
  }
}

export function CitySelectionScreen({
  selectedCityId,
  previewState,
  reducedMotion,
  onBack,
  onConfirmCity,
}: CitySelectionProps) {
  const [query, setQuery] = useState('');
  const [draftCityId, setDraftCityId] = useState(selectedCityId);
  const [detectStatus, setDetectStatus] = useState<'idle' | 'detecting' | 'found' | 'denied'>('idle');

  const effectiveQuery = previewState === 'empty' ? 'ZzzNoCity' : query;
  const gpsDenied = previewState === 'permission_denied' || detectStatus === 'denied';

  const popularCities = useMemo(
    () => ILLUSTRATIVE_CITIES.filter((c) => c.popular),
    []
  );

  const filteredCities = useMemo(() => {
    const q = effectiveQuery.trim().toLowerCase();
    if (!q) return ILLUSTRATIVE_CITIES.filter((c) => !c.popular);
    return ILLUSTRATIVE_CITIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    );
  }, [effectiveQuery]);

  const draftCity = ILLUSTRATIVE_CITIES.find((c) => c.id === draftCityId) ?? ILLUSTRATIVE_CITIES[0];

  const pending = useRef<number | undefined>(undefined)
  useEffect(()=>()=>window.clearTimeout(pending.current),[])
  const choose = (id:string) => {
    window.clearTimeout(pending.current)
    setDetectStatus('idle')
    setDraftCityId(id)
  }
  const handleDetectLocation = () => {
    if (previewState === 'permission_denied') {
      setDetectStatus('denied');
      return;
    }
    setDetectStatus('detecting');
    window.clearTimeout(pending.current)
    pending.current = window.setTimeout(() => {
      setDraftCityId('bengaluru');
      setDetectStatus('found');
    }, 650);
  };

  if (previewState === 'loading') {
    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-4 pb-6 gap-4">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="w-10 h-10 rounded-full" />
          <SkeletonBlock className="flex-1 h-7" />
        </div>
        <SkeletonBlock className="w-full h-12 rounded-[14px]" />
        <SkeletonBlock className="w-full h-14 rounded-[16px]" />
        <div className="grid grid-cols-2 gap-2.5 mt-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-[74px] rounded-[16px]" />
          ))}
        </div>
        <SkeletonBlock className="w-full h-[52px] rounded-[14px] mt-auto" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white relative overflow-hidden">
      {/* Header */}
      <header className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#0E141B] hover:bg-[#F1F3F6] cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1
                className="text-[19px] leading-[24px] font-bold tracking-[-0.02em] text-[#0E141B] truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Pick your city
              </h1>
              <p className="text-[11.5px] text-[#64748B] truncate">
                Find shows nearby
              </p>
            </div>
          </div>
          <SampleDataChip label="Sample" />
        </div>

        {/* Search Input */}
        <div className="flex items-center h-[48px] px-3.5 gap-2.5 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] focus-within:border-[#04BB49] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#04BB49]/12 transition-all">
          <Search className="w-[18px] h-[18px] text-[#64748B] shrink-0" />
          <input
            type="text"
            value={effectiveQuery}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search city or state" placeholder="Search city or state…"
            className="flex-1 bg-transparent outline-none text-[14px] font-medium text-[#0E141B] placeholder:text-[#94A3B8]"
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
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto phone-scroll px-4 pt-2 pb-4 space-y-5">
        {/* GPS Location Card OR Permission-Denied Fallback */}
        {gpsDenied ? (
          <div className="p-3.5 rounded-[16px] bg-[#FFF1EE] border border-[#FECACA] flex items-start gap-3">
            <div className="w-9 h-9 rounded-[11px] bg-white border border-[#FECACA] flex items-center justify-center shrink-0">
              <MapPinOff className="w-4 h-4 text-[#C83718]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-[#9A2710]">
                Location access turned off
              </div>
              <p className="text-[12px] leading-[1.4] text-[#9A2710]/90 mt-0.5">
                No problem — pick your city manually below or enable location later in Android Settings.
              </p>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleDetectLocation}
            className="w-full p-3.5 rounded-[16px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-between gap-3 text-left hover:bg-[#DCF8E6] active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-[12px] bg-white border border-[#9EEBB9] flex items-center justify-center shrink-0 shadow-[0_3px_8px_-3px_rgba(4,187,73,0.3)]">
                <LocateFixed
                  className={`w-[18px] h-[18px] text-[#037E32] ${
                    detectStatus === 'detecting' && !reducedMotion ? 'animate-spin' : ''
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#026E2B]">
                  {detectStatus === 'detecting'
                    ? 'Detecting nearest city…'
                    : detectStatus === 'found'
                      ? 'Detected: Bengaluru (Sample GPS)'
                      : 'Detect my location'}
                </div>
                <div className="text-[11.5px] text-[#037E32] truncate">
                  {detectStatus === 'found'
                    ? 'Tap any city below to change manually'
                    : 'Demo location · No GPS access'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#037E32] shrink-0" />
          </button>
        )}

        {/* Empty State (no search match) */}
        {effectiveQuery.trim() && filteredCities.length === 0 ? (
          <div className="py-10 px-4 flex flex-col items-center text-center">
            <CityPin3D size={92} tone="muted" reducedMotion={reducedMotion} />
            <h2
              className="mt-3 text-[16px] font-bold text-[#0E141B]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              No cities matched “{effectiveQuery}”
            </h2>
            <p className="mt-1 text-[13px] text-[#64748B] max-w-[260px]">
              Try searching for a nearby metro hub or browse our popular Indian cities.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 h-10 px-4 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[13px] font-bold text-[#026E2B] hover:bg-[#DCF8E6] cursor-pointer"
            >
              Show all cities
            </button>
          </div>
        ) : (
          <>
            {/* Popular Hubs Grid (only when search is empty) */}
            {!effectiveQuery.trim() && (
              <section>
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Popular Cities
                  </h2>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {popularCities.length} metro hubs
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {popularCities.map((city) => {
                    const selected = city.id === draftCityId;
                    return (
                      <motion.button
                        key={city.id}
                        type="button"
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        aria-pressed={selected} onClick={() => choose(city.id)}
                        className={`relative p-3 rounded-[16px] border text-left flex items-center gap-2.5 transition-all cursor-pointer min-h-[64px] ${
                          selected
                            ? 'bg-[#E9FBF0] border-[#04BB49] shadow-[0_6px_16px_-8px_rgba(4,187,73,0.42)]'
                            : 'bg-[#F7F8FA] border-[#E6EAEF] hover:bg-white hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0 border ${
                            selected
                              ? 'bg-white border-[#9EEBB9]'
                              : 'bg-white border-[#E6EAEF]'
                          }`}
                        >
                          <CityGlyph id={city.id} selected={selected} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13.5px] font-bold text-[#0E141B] leading-tight truncate">
                            {city.name}
                          </div>
                          <div className="text-[11px] text-[#64748B] tabular-nums mt-0.5">
                            {city.venueCount} venues
                          </div>
                        </div>
                        {selected && (
                          <span className="w-5 h-5 rounded-full bg-[#04BB49] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Other / Filtered Cities List */}
            <section>
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-2 px-0.5">
                {effectiveQuery.trim() ? 'Search Results' : 'More Cities'}
              </h2>
              <div className="rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] divide-y divide-[#E6EAEF] overflow-hidden">
                {filteredCities.map((city) => {
                  const selected = city.id === draftCityId;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      aria-pressed={selected} onClick={() => choose(city.id)}
                      className={`w-full px-3.5 py-3 flex items-center justify-between text-left min-h-[52px] transition-colors cursor-pointer ${
                        selected ? 'bg-[#E9FBF0]' : 'hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <MapPin
                          className={`w-4 h-4 shrink-0 ${
                            selected ? 'text-[#04BB49]' : 'text-[#94A3B8]'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="text-[14px] font-semibold text-[#0E141B] truncate">
                            {city.name}
                          </div>
                          <div className="text-[11.5px] text-[#64748B] truncate">
                            {city.state} · <span className="tabular-nums">{city.venueCount} venues</span>
                          </div>
                        </div>
                      </div>
                      {selected ? (
                        <span className="w-5 h-5 rounded-full bg-[#04BB49] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>

      {/* Sticky Confirm Bar */}
      <footer className="px-4 pt-3 pb-5 bg-white border-t border-[#F1F5F9]">
        <HuntButton
          reducedMotion={reducedMotion}
          disabled={detectStatus==='detecting' || (!!effectiveQuery.trim() && !filteredCities.some(c=>c.id===draftCityId))}
          onClick={() => onConfirmCity(draftCity)}
          iconLeft={<MapPin className="w-[17px] h-[17px]" />}
        >
          {effectiveQuery.trim() && !filteredCities.some(c=>c.id===draftCityId) ? 'Select a city' : 'Continue to '+draftCity.name}
        </HuntButton>
      </footer>
    </div>
  );
}
