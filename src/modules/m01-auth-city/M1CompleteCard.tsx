import { CheckCircle2, Lock, MapPin, RotateCcw, UserCheck } from 'lucide-react';
import { HuntTicketEmblem3D } from '../../components/vectors3d/Module1Vectors';
import { HuntButton, HuntWordmark } from '../../components/design-system/Primitives';
import type { City } from '../../types/huntmyshow';

interface M1CompleteCardProps {
  city: City;
  authenticatedPhone: string | null;
  reducedMotion: boolean;
  onChangeCity: () => void;
  onOpenLogin: () => void;
  onRestartM1: () => void;
}

/**
 * Clean gating handoff shown inside the Android frame once a user completes M1 (C01 → C02 → C03).
 * Respects AGENTS.md rule: do NOT build M2–M8 until explicitly approved!
 */
export function M1CompleteCard({
  city,
  authenticatedPhone,
  reducedMotion,
  onChangeCity,
  onOpenLogin,
  onRestartM1,
}: M1CompleteCardProps) {
  return (
    <div className="flex-1 flex flex-col bg-white px-5 pt-4 pb-5 justify-between relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-16 inset-x-0 h-[156px]"
        style={{
          background:
            'radial-gradient(ellipse 82% 72% at 50% 0%, #E9FBF0 0%, rgba(233,251,240,0.28) 55%, rgba(255,255,255,0) 100%)',
        }}
        aria-hidden="true"
      />

      <header className="relative z-10 flex items-center justify-between">
        <HuntWordmark size="sm" />
        <button
          type="button"
          onClick={onChangeCity}
          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[12px] font-bold text-[#026E2B] cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5 text-[#04BB49]" />
          <span>{city.name}</span>
        </button>
      </header>

      <div className="flex flex-col items-center text-center my-auto py-4">
        <HuntTicketEmblem3D size={172} reducedMotion={reducedMotion} />

        <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9FBF0] border border-[#9EEBB9] text-[#026E2B] text-[11px] font-bold uppercase tracking-[0.05em]">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#04BB49]" />
          Module 1 Complete (C01–C03)
        </span>

        <h1
          className="mt-3 text-[23px] leading-[29px] font-extrabold tracking-[-0.025em] text-[#0E141B]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          You’re all set in {city.name}
        </h1>
        <p className="mt-1.5 text-[13.5px] leading-[20px] text-[#4A5568] max-w-[300px]">
          {authenticatedPhone ? (
            <>
              Signed in as <strong className="font-mono text-[#0E141B]">{authenticatedPhone}</strong>.
            </>
          ) : (
            'Browsing in Guest Mode — sign in anytime at checkout.'
          )}
        </p>

        {/* Session Summary Pill */}
        <div className="w-full mt-5 p-3.5 rounded-[18px] bg-[#F7F8FA] border border-[#E6EAEF] space-y-2.5 text-left">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#04BB49]" />
              Selected City
            </span>
            <span className="font-bold text-[#0E141B]">
              {city.name}, {city.state}
            </span>
          </div>
          <div className="flex items-center justify-between text-[12.5px] pt-2 border-t border-[#E6EAEF]">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#04BB49]" />
              Account State
            </span>
            <span className="font-bold text-[#037E32]">
              {authenticatedPhone ? 'Verified (Demo OTP)' : 'Guest Session'}
            </span>
          </div>
        </div>

        {/* Next Module Gate */}
        <div className="w-full mt-4 p-3.5 rounded-[16px] border border-dashed border-[#CBD5E1] bg-[#FCFCFD] flex items-center gap-3 text-left">
          <div className="w-9 h-9 rounded-[10px] bg-[#F1F3F6] flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4 text-[#64748B]" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-bold text-[#0E141B]">
              Next: Module 2 — Home & Discovery
            </div>
            <div className="text-[11.5px] text-[#64748B]">
              C04–C10 waiting for your approval (“Start Module 2”).
            </div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 space-y-2">
        <HuntButton
          reducedMotion={reducedMotion}
          onClick={onRestartM1}
          iconLeft={<RotateCcw className="w-4 h-4" />}
        >
          Replay Module 1
        </HuntButton>
        <div className="grid grid-cols-2 gap-2">
          <HuntButton variant="secondary" reducedMotion={reducedMotion} onClick={onOpenLogin}>
            {authenticatedPhone ? 'Auth (C02)' : 'Sign in (C02)'}
          </HuntButton>
          <HuntButton variant="secondary" reducedMotion={reducedMotion} onClick={onChangeCity}>
            City (C03)
          </HuntButton>
        </div>
      </footer>
    </div>
  );
}
