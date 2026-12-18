import React, { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BtnGhost,
  BtnPrimary,
  HoldChip,
  InlineAlert,
  ScreenFrame,
  formatMmSs,
} from '../../components/ui';
import { sanitizeReturnTo } from '../../routes/routeRegistry';
import { useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const LoginScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { draft, demoOffline, startOtpChallenge, ensureMockCheckoutDraft } = useAppState();

  const rawState = forcedState ?? params.get('state') ?? (demoOffline ? 'offline' : 'default');
  const context: 'optional' | 'checkout' =
    rawState === 'checkout-gate' || params.get('context') === 'checkout' ? 'checkout' : 'optional';
  const returnTo = sanitizeReturnTo(
    params.get('returnTo'),
    context === 'checkout' ? '/booking/checkout' : '/home'
  );

  const [phone, setPhone] = useState(rawState === 'invalid' ? '12345' : '');
  const [errorMsg, setErrorMsg] = useState<string | null>(
    rawState === 'invalid' ? 'Enter a valid 10-digit Indian mobile number (starts with 6–9).' : null
  );
  const [loading, setLoading] = useState(rawState === 'loading');
  const [nowMs, setNowMs] = useState(() => Date.now());

  const isOffline = rawState === 'offline' || (!forcedState && !params.get('state') && demoOffline);
  const isDisabled = rawState === 'disabled';
  const isInvalid = Boolean(errorMsg) || rawState === 'invalid';

  useEffect(() => {
    if (staticMode) return;
    if (context === 'checkout' && !draft) {
      ensureMockCheckoutDraft(false);
    }
  }, [staticMode, context, draft, ensureMockCheckoutDraft]);

  useEffect(() => {
    if (staticMode || context !== 'checkout') return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [staticMode, context]);

  const holdRemainingSec = staticMode
    ? 222
    : draft
      ? Math.max(0, Math.floor((draft.holdExpiresAt - nowMs) / 1000))
      : 222;
  const holdExpired = !staticMode && context === 'checkout' && draft !== null && holdRemainingSec <= 0;

  const cleanedDigits = phone.replace(/\D/g, '').slice(0, 10);
  const canSubmit = !isOffline && !isDisabled && !loading && cleanedDigits.length === 10 && !holdExpired;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isOffline || isDisabled || holdExpired) return;
    const result = startOtpChallenge(cleanedDigits, context, returnTo);
    if (!result.ok) {
      setErrorMsg(result.error ?? 'Invalid mobile number.');
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      navigate(`/verify-otp?context=${context}&returnTo=${encodeURIComponent(returnTo)}`);
    }, 280);
  };

  const handleCancel = () => {
    if (context === 'checkout') {
      navigate('/home');
    } else {
      navigate(returnTo === '/home' ? '/guest-entry' : returnTo);
    }
  };

  const displayState = isOffline
    ? 'offline'
    : isDisabled
      ? 'disabled'
      : isInvalid
        ? 'invalid'
        : context === 'checkout'
          ? 'checkout-gate'
          : rawState;

  return (
    <ScreenFrame frameId="HMS-Cust/C02-Login" dataState={displayState} staticMode={staticMode}>
      <div className="flex flex-1 flex-col gap-4 px-5 pt-2">
        <header className="flex h-11 items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="-ml-2 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-1 rounded-[10px] px-2 text-[14px] font-medium text-[#090A0F] hover:bg-[#F4F6F9]"
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            Back
          </button>
          {context === 'checkout' && <HoldChip formatted={formatMmSs(holdRemainingSec)} />}
        </header>

        <main className="flex flex-1 flex-col gap-4">
          {context === 'checkout' && !holdExpired && (
            <InlineAlert tone="warning" title="Hold timer keeps running">
              Your seat-hold timer continues during sign-in — complete verification before time runs out or seats may expire.
            </InlineAlert>
          )}

          {holdExpired && (
            <InlineAlert tone="danger" title="Seat hold expired">
              Your simulated seat hold ended. Return to browsing to pick seats again.
            </InlineAlert>
          )}

          {isOffline && (
            <InlineAlert tone="offline" title="Offline mode">
              Connect to the internet to request a verification code.
            </InlineAlert>
          )}

          {rawState === 'error' && (
            <InlineAlert tone="danger" title="Unable to send code">
              Mock OTP service returned a temporary error. Please try again.
            </InlineAlert>
          )}

          <div className="flex items-center justify-center py-1">
            <div className={isOffline ? 'aspect-square w-[132px] opacity-70' : 'aspect-square w-[144px]'}>
              <img src="/assets/graphics/m01-guest-entry/otp-shield-3d.svg" alt="" className="h-full w-full object-contain" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#090A0F]">
              {context === 'checkout' ? 'Sign in to complete booking' : 'Sign in with mobile'}
            </h1>
            <p className="m-0 text-[14px] leading-[21px] text-[#475569]">
              {context === 'checkout'
                ? 'We need a verified number to issue your mock digital ticket.'
                : 'Optional anytime. We’ll send a simulated 6-digit code.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-2" noValidate>
            <label htmlFor="hms-mobile-input" className="text-[13px] font-semibold text-[#090A0F]">
              Mobile number
            </label>
            <div
              className={`flex h-[52px] items-center overflow-hidden rounded-[14px] border bg-[#FFFFFF] ${
                isInvalid
                  ? 'border-[#DC2626]'
                  : 'border-[#CBD5E1] focus-within:border-[#027A30]'
              } ${isOffline || isDisabled ? 'bg-[#F4F6F9] opacity-65' : ''}`}
            >
              <span className="font-mono-tabular inline-flex h-full shrink-0 items-center border-r border-[#E2E8F0] bg-[#F4F6F9] px-3.5 text-[14px] font-semibold text-[#090A0F]">
                +91
              </span>
              <input
                id="hms-mobile-input"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={cleanedDigits}
                disabled={isOffline || isDisabled || loading || holdExpired}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setPhone(digits);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="98765 43210"
                aria-invalid={isInvalid}
                aria-describedby="hms-mobile-hint"
                className="font-mono-tabular h-full w-full flex-1 border-0 bg-transparent px-3.5 text-[16px] tracking-[0.06em] text-[#090A0F] placeholder-[#94A3B8] outline-none"
              />
            </div>
            <p
              id="hms-mobile-hint"
              role={isInvalid ? 'alert' : undefined}
              className={`m-0 text-[12.5px] leading-[17px] ${isInvalid ? 'font-medium text-[#B91C1C]' : 'text-[#64748B]'}`}
            >
              {isInvalid
                ? errorMsg ?? 'Enter a valid 10-digit Indian mobile number (starts with 6–9).'
                : 'Illustrative Indian format only (B2 OTP rules pending). Never stored in URL.'}
            </p>
          </form>
        </main>
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2 px-5 pt-3">
        <BtnPrimary loading={loading} disabled={!canSubmit} onClick={() => handleSubmit()}>
          {isOffline ? 'Unavailable Offline' : 'Send OTP'}
        </BtnPrimary>
        <BtnGhost onClick={handleCancel}>
          {context === 'checkout' ? 'Cancel & return' : 'Continue as Guest'}
        </BtnGhost>
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#64748B]">
          Mock OTP simulation · No SMS sent
        </p>
      </footer>
    </ScreenFrame>
  );
};
