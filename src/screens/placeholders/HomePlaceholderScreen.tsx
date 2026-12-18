import React from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BtnSecondary, ScreenFrame } from '../../components/ui';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  staticMode?: boolean;
}

/** Minimal transition placeholder for /home pending Module 02 approval. */
export const HomePlaceholderScreen: React.FC<Props> = ({ staticMode = false }) => {
  const navigate = useNavigate();
  const { savedCity, session, logout } = useAppState();
  const cityLabel = savedCity?.cityName ?? 'No city selected';

  return (
    <ScreenFrame frameId="HMS-Cust/M2-HomePlaceholder" dataState="placeholder" staticMode={staticMode}>
      <div className="flex flex-1 flex-col gap-6 px-5 pt-2">
        <header className="flex h-11 items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/select-city?returnTo=/home')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F4F6F9] px-3 text-[13px] font-semibold text-[#090A0F] hover:border-[#04BB49]"
            aria-label={`Change city, current city ${cityLabel}`}
          >
            <MapPin size={15} strokeWidth={2} className="text-[#027A30]" aria-hidden="true" />
            <span>{cityLabel}</span>
            <ChevronDown size={14} strokeWidth={1.75} className="text-[#475569]" aria-hidden="true" />
          </button>

          {session.isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="min-h-[44px] cursor-pointer rounded-[10px] px-2.5 text-[13px] font-semibold text-[#475569] hover:bg-[#F4F6F9] hover:text-[#090A0F]"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login?context=optional&returnTo=/home')}
              className="min-h-[44px] cursor-pointer rounded-[10px] px-2.5 text-[14px] font-semibold text-[#027A30] hover:bg-[#E8F8EE]"
            >
              Sign In
            </button>
          )}
        </header>

        <main className="flex flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#F4F6F9] p-4">
          <span className="font-mono-tabular inline-flex w-fit items-center rounded-full border border-[#F59E0B] bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold leading-none text-[#92400E]">
            Module 02 Transition Placeholder
          </span>
          <h1 className="font-display m-0 text-[22px] font-bold leading-[28px] text-[#090A0F]">
            Home arrives in Module 02
          </h1>
          <p className="m-0 text-[14px] leading-[21px] text-[#475569]">
            Active city: <strong className="text-[#090A0F]">{cityLabel} (Sample)</strong>
            <br />
            Session:{' '}
            <strong className="text-[#090A0F]">
              {session.isAuthenticated ? `Signed In (${session.maskedPhone ?? 'Demo'})` : 'Guest Mode'}
            </strong>
          </p>
          <BtnSecondary onClick={() => navigate('/select-city?returnTo=/home')}>Change City</BtnSecondary>
        </main>
      </div>
      <footer className="hms-safe-footer px-5 pt-3">
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#64748B]">
          Module 02 is not built yet · Cancel keeps {savedCity?.cityName ?? 'saved city'}
        </p>
      </footer>
    </ScreenFrame>
  );
};
