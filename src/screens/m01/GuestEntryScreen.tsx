import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BtnPrimary, BtnSecondary, InlineAlert, ScreenFrame } from '../../components/ui';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const GuestEntryScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { enterAsGuest, demoOffline } = useAppState();

  const state = forcedState ?? params.get('state') ?? (demoOffline ? 'offline' : 'default');
  const isOffline = state === 'offline';

  const handleExplore = () => {
    enterAsGuest();
    navigate('/location-permission');
  };

  const handleSignIn = () => {
    enterAsGuest();
    navigate('/login?context=optional&returnTo=/guest-entry');
  };

  return (
    <ScreenFrame
      frameId="HMS-Cust/C01-GuestEntry"
      dataState={state}
      ambient={isOffline ? 'none' : 'emerald'}
      staticMode={staticMode}
    >
      <div className="flex flex-1 flex-col gap-4 px-5 pt-2">
        <header className="flex h-11 items-center gap-2.5">
          <img
            src="/assets/graphics/m01-guest-entry/hms-brand-mark.svg"
            alt="HuntMyShow"
            width={32}
            height={32}
          />
          <span className="font-display text-[20px] font-extrabold tracking-[-0.025em] text-[#090A0F]">
            Hunt<span className="text-[#027A30]">My</span>Show
          </span>
        </header>

        <main className="flex flex-1 flex-col gap-4">
          {isOffline && (
            <InlineAlert tone="offline" title="Offline mode">
              You can still explore saved sample cities as a guest.
            </InlineAlert>
          )}

          <div className="mt-4 flex w-full items-center justify-center rounded-[20px] border border-[#E2E8F0] bg-[#F4F6F9] px-3 py-5">
            <div className="aspect-[16/9] w-full">
              <img src="/assets/graphics/m01-guest-entry/city-skyline-3d.svg" alt="" className="h-full w-full object-contain" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono-tabular inline-flex w-fit items-center rounded-full border border-[#04BB49]/50 bg-[#E8F8EE] px-2.5 py-1 text-[11px] font-semibold leading-none text-[#027A30]">
              Guest-First Browsing
            </span>
            <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#090A0F]">
              Movies, concerts &amp; experiences
            </h1>
            <p className="m-0 text-[14px] leading-[21px] text-[#475569]">
              {isOffline
                ? 'Sign-in requires connectivity. Guest city browsing stays available.'
                : "Browse everything freely. Sign in only when you're ready to pay."}
            </p>
          </div>
        </main>
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2.5 px-5 pt-3.5">
        <BtnPrimary onClick={handleExplore}>Explore as Guest</BtnPrimary>
        <BtnSecondary disabled={isOffline} onClick={handleSignIn}>
          {isOffline ? 'Sign In (Offline)' : 'Sign In (Optional)'}
        </BtnSecondary>
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#64748B]">
          Demo preview · Illustrative mock data
        </p>
      </footer>
    </ScreenFrame>
  );
};
