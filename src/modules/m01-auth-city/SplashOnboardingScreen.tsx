import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import splashDiscoverImg from '../../assets/generated/splash-01-discover.jpg';
import splashSeatsFoodImg from '../../assets/generated/splash-02-seats-food.jpg';
import splashTicketPunchImg from '../../assets/generated/splash-03-ticket-punch.jpg';
import { HuntTicketEmblem3D } from '../../components/vectors3d/Module1Vectors';
import { HuntButton, HuntWordmark, SampleDataChip } from '../../components/design-system/Primitives';
import type { UIPreviewState } from '../../types/huntmyshow';

interface Slide {
  id: 'discover' | 'book' | 'ticket';
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  highlight: string;
  body: string;
  chips: string[];
  /** Vertical offset framing so the 3D subject floats gracefully above the bottom copy */
  artShiftClass: string;
}

const SLIDES: Slide[] = [
  {
    id: 'discover',
    image: splashDiscoverImg,
    imageAlt: '3D sculpted cinema clapperboard, museum arch, vinyl disc, and concert microphone',
    eyebrow: 'Beyond just movies',
    title: 'Every live experience,',
    highlight: 'one clean pass.',
    body: 'Book cinema, concerts, stand-up comedy, theatre, sports, public events, and museums across India.',
    chips: ['Movies', 'Concerts', 'Sports', 'Museums'],
    artShiftClass: '-translate-y-[15%]',
  },
  {
    id: 'book',
    image: splashSeatsFoodImg,
    imageAlt: '3D curved cinema screen diorama with Hunt Green seats, popcorn bucket, and iced drink',
    eyebrow: 'Seats & optional snacks',
    title: 'Pick your exact spot,',
    highlight: 'add bites or skip.',
    body: 'Zoomable seat maps, standing tiers, and venue cafeteria combos — hidden whenever a venue has no menu.',
    chips: ['Seat Map', 'GA Tiers', 'Optional Food'],
    artShiftClass: '-translate-y-[13%]',
  },
  {
    id: 'ticket',
    image: splashTicketPunchImg,
    imageAlt: '3D frosted emerald glass admission ticket with punched center hole, gift box, and map pin',
    eyebrow: 'Signature 3D ticket',
    title: 'Watch your pass punch',
    highlight: 'when you walk in.',
    body: 'Interactive 3D ticket with physical punch-hole validation, clean gift transfers, Maps, and cab handoff.',
    chips: ['3D Punch', 'Gift Transfer', 'Maps & Cab'],
    artShiftClass: '-translate-y-[14%]',
  },
];

interface SplashOnboardingProps {
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onStartLogin: () => void;
  onBrowseGuest: () => void;
}

export function SplashOnboardingScreen({
  previewState,
  reducedMotion,
  onStartLogin,
  onBrowseGuest,
}: SplashOnboardingProps) {
  const [showSplash, setShowSplash] = useState(previewState === 'loading');
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (previewState === 'loading') {
      setShowSplash(true);
      return;
    }
    setShowSplash(false);
  }, [previewState]);

  const slide = SLIDES[slideIdx];
  const isLast = slideIdx === SLIDES.length - 1;

  // Brand Splash Screen (Loading state pill in Inspector Rail)
  if (showSplash) {
    return (
      <div className="flex-1 flex flex-col items-center justify-between bg-[#04BB49] text-white px-7 py-10 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[280px] h-[280px] rounded-full bg-white/18 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-[260px] h-[260px] rounded-full bg-[#014D1E]/28 blur-3xl"
          aria-hidden="true"
        />

        <div className="w-full flex justify-end relative z-10">
          <span className="px-2.5 py-1 rounded-full bg-white/18 border border-white/25 text-[10px] font-bold uppercase tracking-[0.06em]">
            C01 · Splash
          </span>
        </div>

        <div className="flex flex-col items-center text-center relative z-10">
          <div className="w-[172px] h-[172px] rounded-[42px] bg-white shadow-[0_26px_52px_-16px_rgba(1,77,30,0.44)] flex items-center justify-center mb-6 overflow-hidden p-1.5">
            <HuntTicketEmblem3D size={156} reducedMotion={reducedMotion} />
          </div>
          <h1
            className="text-[30px] font-extrabold tracking-[-0.035em] leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              textShadow: '0 2px 6px rgba(1,77,30,0.22)',
            }}
          >
            HuntMyShow
          </h1>
          <p className="mt-2.5 text-[14px] font-medium text-white/90 max-w-[240px]">
            Movies, live events & venues — ticketed beautifully.
          </p>
        </div>

        <div className="relative z-10 w-full flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="w-2 h-2 rounded-full bg-white"
                animate={
                  reducedMotion
                    ? { opacity: 0.7 }
                    : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay: dot * 0.18,
                }}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold tracking-[0.04em] uppercase text-white/80">
            Loading your city experience…
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white relative overflow-hidden">
      {/* FULL-BLEED 9:16 GEMINI 3D ARTWORK LAYER */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden bg-white"
        >
          <img
            src={slide.image}
            alt={slide.imageAlt}
            draggable={false}
            className={`w-full h-full object-cover object-center transition-transform duration-500 ${slide.artShiftClass}`}
          />
          {/* Top whisper fade so wordmark & Skip remain razor-sharp */}
          <div
            className="absolute inset-x-0 top-0 h-[112px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 55%, rgba(255,255,255,0) 100%)',
            }}
          />
          {/* Bottom porcelain scrim cradling headline, dots & CTA buttons cleanly */}
          <div
            className="absolute inset-x-0 bottom-0 h-[400px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.78) 26%, rgba(255,255,255,0.97) 44%, #FFFFFF 60%)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Tap zones on the open full-bleed hero image for effortless swipe/tap stepping */}
      <div className="absolute inset-x-0 top-[62px] bottom-[340px] z-10 flex">
        <button
          type="button"
          aria-label="Previous splash screen"
          onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
          className="w-1/3 h-full cursor-pointer opacity-0"
        />
        <button
          type="button"
          aria-label="Next splash screen"
          onClick={() => setSlideIdx((p) => Math.min(SLIDES.length - 1, p + 1))}
          className="w-2/3 h-full cursor-pointer opacity-0"
        />
      </div>

      {/* Floating Top Header */}
      <header className="relative z-20 px-5 pt-4 pb-2 flex items-center justify-between">
        <HuntWordmark size="md" />
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-[#E6EAEF] text-[10.5px] font-bold text-[#64748B] tabular-nums"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            0{slideIdx + 1}/03
          </span>
          <button
            type="button"
            onClick={onBrowseGuest}
            className="h-9 px-3 rounded-full bg-white/85 backdrop-blur-sm border border-[#E6EAEF]/80 text-[12.5px] font-semibold text-[#4A5568] hover:bg-white hover:text-[#0E141B] transition-colors inline-flex items-center gap-0.5 cursor-pointer shadow-[0_2px_8px_-3px_rgba(14,20,27,0.08)]"
          >
            <span>Skip</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Open Full-Bleed Artwork Showcase Band */}
      <div className="relative z-20 flex-1 min-h-0 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-center pt-1">
          <SampleDataChip label="Phase 1 · V2.0 Concept" />
        </div>

        {/* Bottom Editorial Copy Overlay */}
        <div className="pointer-events-auto px-5 pb-2 pt-4 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${slide.id}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[#026E2B] text-[10.5px] font-bold uppercase tracking-[0.05em] mb-2.5 shadow-[0_4px_12px_-6px_rgba(4,187,73,0.3)]">
                <Sparkles className="w-3 h-3" />
                {slide.eyebrow}
              </span>

              <h1
                className="text-[25px] leading-[31px] font-extrabold tracking-[-0.03em] text-[#0E141B] max-w-[328px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {slide.title}
                <br />
                <span className="text-[#037E32]">{slide.highlight}</span>
              </h1>

              <p className="mt-2 text-[13.5px] leading-[19.5px] text-[#4A5568] max-w-[316px]">
                {slide.body}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                {slide.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-0.5 rounded-full bg-[#F7F8FA] border border-[#E6EAEF] text-[11px] font-medium text-[#4A5568]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 3-Screen Progress Dots */}
          <div className="flex items-center justify-center gap-2 pt-3 pb-0.5">
            {SLIDES.map((item, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View splash screen ${idx + 1}: ${item.eyebrow}`}
                  onClick={() => setSlideIdx(idx)}
                  className="h-6 flex items-center cursor-pointer"
                >
                  <span
                    className={`block h-[7px] rounded-full transition-all duration-200 ${
                      active ? 'w-7 bg-[#04BB49]' : 'w-[7px] bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Thumb-Zone CTA Stack */}
      <footer className="relative z-20 px-5 pt-2 pb-4 bg-white space-y-2">
        {isLast ? (
          <HuntButton
            reducedMotion={reducedMotion}
            onClick={onStartLogin}
            iconRight={<ArrowRight className="w-[18px] h-[18px]" />}
          >
            Get Started
          </HuntButton>
        ) : (
          <HuntButton
            reducedMotion={reducedMotion}
            onClick={() => setSlideIdx((p) => Math.min(SLIDES.length - 1, p + 1))}
            iconRight={<ArrowRight className="w-[18px] h-[18px]" />}
          >
            Next
          </HuntButton>
        )}

        <HuntButton
          variant="secondary"
          reducedMotion={reducedMotion}
          onClick={onBrowseGuest}
        >
          Browse as guest
        </HuntButton>

        <p className="text-center text-[11px] text-[#64748B] pt-0.5">
          Sign in later at checkout · Preview build with sample data
        </p>
      </footer>
    </div>
  );
}
