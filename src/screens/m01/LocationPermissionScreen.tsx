import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BtnPrimary, BtnSecondary, InlineAlert, ScreenFrame } from '../../components/ui';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const LocationPermissionScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { cities, demoGpsOutcome, demoOffline, setSuggestedCity } = useAppState();

  const initialState = forcedState ?? params.get('state') ?? 'default';
  const [localState, setLocalState] = useState<string>(initialState);
  const activeState = forcedState ?? params.get('state') ?? (demoOffline ? 'offline' : localState);

  const returnTo = params.get('returnTo');
  const citySuffix = returnTo ? `&returnTo=${encodeURIComponent(returnTo)}` : '';

  const gpsTimerRef = useRef<number | null>(null);

  const clearGpsTimer = useCallback(() => {
    if (gpsTimerRef.current !== null) {
      window.clearTimeout(gpsTimerRef.current);
      gpsTimerRef.current = null;
    }
  }, []);

  // Always cancel any pending mock location-detection timer when leaving this screen
  useEffect(() => clearGpsTimer, [clearGpsTimer]);

  const handleUseLocation = () => {
    clearGpsTimer();
    setLocalState('loading');
    gpsTimerRef.current = window.setTimeout(() => {
      gpsTimerRef.current = null;
      if (demoOffline) {
        setLocalState('unavailable');
        return;
      }
      if (demoGpsOutcome === 'denied') {
        setLocalState('denied');
        return;
      }
      if (demoGpsOutcome === 'unavailable') {
        setLocalState('unavailable');
        return;
      }
      const detected = cities.find((c) => c.id === 'madurai') ?? cities[0];
      setSuggestedCity(detected);
      navigate(`/select-city?state=selected${citySuffix}`);
    }, 350);
  };

  const handleManual = () => {
    clearGpsTimer();
    setSuggestedCity(null);
    const qs = activeState === 'denied' ? '?state=permission-denied' : '?state=default';
    navigate(`/select-city${qs}${returnTo ? `&returnTo=${encodeURIComponent(returnTo)}` : ''}`);
  };

  const handleBack = () => {
    clearGpsTimer();
    navigate('/guest-entry');
  };

  const isDenied = activeState === 'denied' || activeState === 'permission-denied';
  const isUnavailable = activeState === 'unavailable';

  return (
    <ScreenFrame frameId="HMS-Cust/C03-LocationPermission" dataState={activeState} ambient={isDenied || isUnavailable ? 'none' : 'emerald'} staticMode={staticMode}>
      <div className="flex flex-1 flex-col gap-4 px-5 pt-3">
        <header className="flex h-11 items-center">
          <button
            type="button"
            onClick={handleBack}
            className="-ml-2 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-1 rounded-[10px] px-2 text-[14px] font-medium text-[#F8FAFC] hover:bg-white/5"
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            Back
          </button>
        </header>

        <main className="flex flex-1 flex-col gap-4">
          {isDenied && (
            <InlineAlert tone="warning" title="Location access skipped">
              No problem — pick your city manually below. We won't ask again.
            </InlineAlert>
          )}
          {isUnavailable && (
            <InlineAlert tone="danger" title="Couldn't detect your city">
              GPS signal is unavailable right now. Select from the list instead.
            </InlineAlert>
          )}
          {activeState === 'offline' && (
            <InlineAlert tone="offline" title="Offline mode">
              Live detection is unavailable offline. Pick from saved sample cities.
            </InlineAlert>
          )}

          <div className="flex flex-1 items-center justify-center">
            <div className={isDenied || isUnavailable ? 'aspect-square w-[176px] opacity-65' : 'aspect-square w-[232px]'}>
              <img src="/assets/graphics/m01-guest-entry/city-location-pin-3d.svg" alt="" className="h-full w-full object-contain" />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pb-1">
            <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#F8FAFC] sm:text-[28px] sm:leading-[34px]">
              {isDenied ? 'Choose your city manually' : isUnavailable ? 'Pick your city instead' : 'Find shows near you'}
            </h1>
            <p className="m-0 text-[14px] leading-[21px] text-[#94A3B8]">
              {isDenied
                ? 'Browse popular sample cities or search by city or state.'
                : isUnavailable
                  ? 'You can change your city anytime from discovery.'
                  : 'Location helps suggest your city faster. You can pick or change it manually anytime.'}
            </p>
          </div>
        </main>
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2.5 px-5 pt-3.5">
        {isDenied ? (
          <BtnPrimary onClick={handleManual}>Choose city manually</BtnPrimary>
        ) : isUnavailable ? (
          <>
            <BtnPrimary onClick={handleManual}>Choose city manually</BtnPrimary>
            <BtnSecondary onClick={handleUseLocation}>Try location again</BtnSecondary>
          </>
        ) : (
          <>
            <BtnPrimary loading={activeState === 'loading'} disabled={activeState === 'offline'} onClick={handleUseLocation}>
              Use my location
            </BtnPrimary>
            <BtnSecondary onClick={handleManual}>Choose city manually</BtnSecondary>
            <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#94A3B8]/85">
              Simulated location · Mock only
            </p>
          </>
        )}
      </footer>
    </ScreenFrame>
  );
};
