import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import onboardingData from '../../data/mock/onboarding.mock.json';
import { BtnPrimary, ScreenFrame } from '../../components/ui';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const OnboardingScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { markOnboardingSeen } = useAppState();

  const slides = onboardingData.slides.slice(0, 2); // Max 2 slides enforced
  const stateParam = forcedState ?? params.get('state');
  const initialStep = stateParam === 'step-2' ? 1 : 0;
  const [index, setIndex] = useState(initialStep);

  const activeIdx = staticMode && stateParam ? (stateParam === 'step-2' ? 1 : 0) : index;
  const slide = slides[activeIdx];
  const isLast = activeIdx >= slides.length - 1;

  const handleSkip = () => {
    markOnboardingSeen();
    navigate('/guest-entry');
  };

  const handleNext = () => {
    if (isLast) {
      markOnboardingSeen();
      navigate('/guest-entry');
    } else {
      setIndex(1);
    }
  };

  return (
    <ScreenFrame
      frameId="HMS-Cust/C01-Onboarding"
      dataState={forcedState ?? `step-${activeIdx + 1}`}
      ambient={activeIdx === 0 ? 'violet' : 'emerald'}
      staticMode={staticMode}
    >
      <div className="flex flex-1 flex-col gap-4 px-5 pt-3">
        <header className="flex h-11 items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {slides.map((s, i) => (
              <span
                key={s.step}
                className={`h-2 rounded-full transition-all ${
                  i === activeIdx ? 'w-[22px] bg-[#04BB49]' : 'w-2 bg-[#334155]'
                }`}
              />
            ))}
          </div>
          <span aria-live="polite" className="font-mono-tabular text-[12px] font-medium text-[#94A3B8]">
            <span className="sr-only">Slide </span>
            {activeIdx + 1}
            <span className="sr-only"> of </span>
            <span aria-hidden="true"> / </span>
            {slides.length}
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end rounded-[10px] px-2 text-[14px] font-semibold text-[#6EE79B] hover:opacity-85"
          >
            Skip
          </button>
        </header>

        <main className="flex flex-1 flex-col gap-4">
          <div className="flex flex-1 items-center justify-center">
            <div className="aspect-square w-[232px] max-w-full">
              <img src={slide.artwork} alt="" className="h-full w-full object-contain" />
            </div>
          </div>
          <div className="flex flex-col gap-2.5 pb-2">
            <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#F8FAFC] sm:text-[28px] sm:leading-[34px]">
              {slide.title}
            </h1>
            <p className="m-0 text-[14px] leading-[21px] text-[#94A3B8]">{slide.subtitle}</p>
          </div>
        </main>
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2.5 px-5 pt-3.5">
        <BtnPrimary onClick={handleNext}>{slide.primaryCta}</BtnPrimary>
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#94A3B8]/85">
          Optional intro · Max 2 slides · Skip anytime
        </p>
      </footer>
    </ScreenFrame>
  );
};
