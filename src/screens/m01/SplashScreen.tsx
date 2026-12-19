import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BtnPrimary, BtnSecondary, ScreenFrame } from '../../components/ui';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const SplashScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { savedCity, session, demoOffline } = useAppState();

  const state = forcedState ?? params.get('state') ?? (demoOffline ? 'offline' : 'default');
  const isOffline = state === 'offline';

  useEffect(() => {
    if (staticMode || isOffline || state === 'loading') return;
    const t = window.setTimeout(() => {
      if (state === 'returning') {
        navigate('/home', { replace: true });
      } else if (session.isAuthenticated) {
        navigate(savedCity ? '/home' : '/location-permission', { replace: true });
      } else if (session.onboardingSeen) {
        navigate('/guest-entry', { replace: true });
      } else {
        navigate('/onboarding', { replace: true });
      }
    }, 850);
    return () => window.clearTimeout(t);
  }, [staticMode, isOffline, state, savedCity, session.isAuthenticated, session.onboardingSeen, navigate]);

  return (
    <ScreenFrame frameId="HMS-Cust/C01-Splash" dataState={state} ambient={isOffline ? 'none' : 'emerald'} staticMode={staticMode}>
      <main className="flex flex-1 flex-col items-center justify-center gap-3.5 px-6 pb-10 text-center">
        <img
          src="/assets/graphics/m01-guest-entry/hms-brand-mark.svg"
          alt="HuntMyShow brand emblem"
          width={isOffline ? 76 : 92}
          height={isOffline ? 76 : 92}
          className={isOffline ? 'opacity-75' : ''}
        />
        {isOffline ? (
          <>
            <h1 className="font-display m-0 text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#F8FAFC]">
              You're offline
            </h1>
            <p className="m-0 max-w-[260px] text-[14px] leading-[21px] text-[#94A3B8]">
              Check your connection to refresh listings, or continue with your saved city.
            </p>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-1.5">
              <h1 className="font-display m-0 text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#F8FAFC]">
                Hunt<span className="text-[#04BB49]">My</span>Show
              </h1>
              <p className="m-0 text-[14px] leading-5 text-[#94A3B8]">Shows, events &amp; live experiences</p>
            </div>
            <div className="mt-6 flex flex-col items-center gap-2.5" role="status" aria-live="polite">
              <div className={staticMode ? 'h-6 w-6 rounded-full border-[2.5px] border-white/15 border-t-[#04BB49]' : 'hms-spinner'} aria-hidden="true" />
              <span className="text-[12.5px] leading-4 text-[#94A3B8]">Checking saved city…</span>
            </div>
          </>
        )}
      </main>
      <footer className="hms-safe-footer flex flex-col gap-2.5 px-5 pt-3">
        {isOffline ? (
          <>
            <BtnPrimary onClick={() => navigate('/splash', { replace: true })}>Retry</BtnPrimary>
            <BtnSecondary onClick={() => navigate(savedCity ? '/home' : '/select-city')}>
              Continue with saved city
            </BtnSecondary>
          </>
        ) : (
          <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#94A3B8]/85">
            Provisional emblem · Mock session check
          </p>
        )}
      </footer>
    </ScreenFrame>
  );
};
