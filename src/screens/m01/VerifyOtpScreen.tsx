import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, KeyRound } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BtnGhost,
  BtnPrimary,
  BtnSecondary,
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

const DIGIT_COUNT = 6;

export const VerifyOtpScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const {
    otpChallenge,
    savedCity,
    draft,
    demoOffline,
    verifyOtpCode,
    resendOtpChallenge,
    clearOtpChallenge,
  } = useAppState();

  const stateParam = forcedState ?? params.get('state');
  const contextParam: 'optional' | 'checkout' =
    otpChallenge?.context ?? (params.get('context') === 'checkout' ? 'checkout' : 'optional');
  const returnToRaw = sanitizeReturnTo(
    otpChallenge?.returnTo ?? params.get('returnTo'),
    contextParam === 'checkout' ? '/booking/checkout' : '/home'
  );
  // Optional OTP success with a saved city must always resolve to /home (never bounce back to /guest-entry)
  const optionalSuccessTarget = savedCity
    ? returnToRaw === '/guest-entry'
      ? '/home'
      : returnToRaw
    : '/location-permission';

  // Determine effective screen state
  const derivedState =
    stateParam ??
    (demoOffline
      ? 'offline'
      : !otpChallenge
        ? 'no-challenge'
        : 'default');

  const [uiState, setUiState] = useState<string>(derivedState);
  const effectiveState = stateParam ?? (demoOffline ? 'offline' : uiState);

  const initialDigits = (): string[] => {
    if (effectiveState === 'invalid') return ['4', '8', '2', '9', '1', '0'];
    if (effectiveState === 'success') return ['1', '2', '3', '4', '5', '6'];
    return Array(DIGIT_COUNT).fill('');
  };

  const [digits, setDigits] = useState<string[]>(initialDigits);
  const [errorMsg, setErrorMsg] = useState<string | null>(() => {
    if (effectiveState === 'invalid') return "That code doesn't match the demo OTP. Try again.";
    if (effectiveState === 'expired') return 'This demo code has expired. Request a new code to continue.';
    if (effectiveState === 'rate-limited') return 'Too many attempts. Please wait before requesting another demo code.';
    return null;
  });
  const [postVerifyNotice, setPostVerifyNotice] = useState<'none' | 'checkout-valid' | 'checkout-expired'>('none');
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (staticMode) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [staticMode]);

  // Sync local error message when query state changes in preview
  useEffect(() => {
    if (stateParam) {
      setUiState(stateParam);
      if (stateParam === 'invalid') {
        setDigits(['4', '8', '2', '9', '1', '0']);
        setErrorMsg("That code doesn't match the demo OTP. Try again.");
      } else if (stateParam === 'expired') {
        setErrorMsg('This demo code has expired. Request a new code to continue.');
      } else if (stateParam === 'rate-limited') {
        setErrorMsg('Too many attempts. Please wait before requesting another demo code.');
      } else if (stateParam === 'success') {
        setDigits(['1', '2', '3', '4', '5', '6']);
        setErrorMsg(null);
      } else {
        setErrorMsg(null);
      }
    }
  }, [stateParam]);

  const cooldownSec = staticMode
    ? 24
    : otpChallenge
      ? Math.max(0, Math.ceil((otpChallenge.resendAvailableAt - nowMs) / 1000))
      : 0;

  const holdRemainingSec = staticMode
    ? 222
    : draft
      ? Math.max(0, Math.floor((draft.holdExpiresAt - nowMs) / 1000))
      : 222;

  const code = digits.join('');
  const isNoChallenge = effectiveState === 'no-challenge';
  const isSuccess = effectiveState === 'success';
  const isInvalid = effectiveState === 'invalid';
  const isExpired = effectiveState === 'expired';
  const isRateLimited = effectiveState === 'rate-limited';
  const isOffline = effectiveState === 'offline';
  const isLoading = effectiveState === 'loading';
  const inputsDisabled = isExpired || isRateLimited || isOffline || isLoading || isSuccess;

  const handleDigitChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[idx] = '';
      setDigits(next);
      return;
    }
    if (clean.length > 1) {
      const next = [...digits];
      for (let i = 0; i < DIGIT_COUNT && idx + i < DIGIT_COUNT; i += 1) {
        next[idx + i] = clean[i] ?? '';
      }
      setDigits(next);
      const focusIdx = Math.min(DIGIT_COUNT - 1, idx + clean.length - 1);
      inputRefs.current[focusIdx]?.focus();
      if (isInvalid) {
        setUiState('default');
        setErrorMsg(null);
      }
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (isInvalid) {
      setUiState('default');
      setErrorMsg(null);
    }
    if (idx < DIGIT_COUNT - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowRight' && idx < DIGIT_COUNT - 1) {
      inputRefs.current[idx + 1]?.focus();
    } else if (e.key === 'Enter' && code.length === DIGIT_COUNT) {
      handleVerify();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, DIGIT_COUNT);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(DIGIT_COUNT).fill('');
    for (let i = 0; i < pasted.length; i += 1) next[i] = pasted[i];
    setDigits(next);
    inputRefs.current[Math.min(DIGIT_COUNT - 1, pasted.length - 1)]?.focus();
    if (isInvalid) {
      setUiState('default');
      setErrorMsg(null);
    }
  };

  const handleVerify = () => {
    if (code.length !== DIGIT_COUNT || inputsDisabled) return;
    if (staticMode) return;
    if (stateParam) {
      setUiState('invalid');
      setErrorMsg("Preview state locked — open live /login to test OTP verification.");
      return;
    }
    const res = verifyOtpCode(code);
    if (res.status === 'no-challenge') {
      setUiState('no-challenge');
      return;
    }
    if (res.status !== 'verified') {
      setUiState(res.status);
      setErrorMsg(res.error ?? 'Verification failed.');
      return;
    }
    setUiState('success');
    setErrorMsg(null);
    if (contextParam === 'checkout') {
      const stillValid = draft ? Date.now() < draft.holdExpiresAt : true;
      setPostVerifyNotice(stillValid ? 'checkout-valid' : 'checkout-expired');
      return;
    }
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      navigate(optionalSuccessTarget, { replace: true });
    }, 550);
  };

  const handleResend = () => {
    if (cooldownSec > 0 && !isExpired) return;
    if (!otpChallenge) {
      navigate(`/login?context=${contextParam}&returnTo=${encodeURIComponent(returnToRaw)}`);
      return;
    }
    const res = resendOtpChallenge();
    if (res.ok) {
      setUiState('default');
      setErrorMsg(null);
      setResendNotice('New demo verification code generated.');
      setDigits(Array(DIGIT_COUNT).fill(''));
      inputRefs.current[0]?.focus();
    } else if (res.rateLimited) {
      setUiState('rate-limited');
      setErrorMsg(res.error ?? 'Please wait before resending.');
    }
  };

  // Separated actions per Gate 3 refinement: Change Number vs Cancel
  const handleChangeNumber = () => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    navigate(`/login?context=${contextParam}&returnTo=${encodeURIComponent(returnToRaw)}`);
  };

  const handleCancel = () => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    clearOtpChallenge();
    if (contextParam === 'checkout') {
      navigate('/home');
    } else {
      navigate(savedCity ? (returnToRaw === '/guest-entry' ? '/home' : returnToRaw) : '/guest-entry');
    }
  };

  const maskedPhone = otpChallenge?.maskedPhone ?? '+91 ••••• 43210';

  return (
    <ScreenFrame frameId="HMS-Cust/C02-VerifyOtp" dataState={effectiveState} staticMode={staticMode}>
      <div className="flex flex-1 flex-col gap-4 px-5 pt-3">
        <header className="flex h-11 items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleChangeNumber}
            className="-ml-2 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-1 rounded-[10px] px-2 text-[14px] font-medium text-[#F8FAFC] hover:bg-white/5"
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            Change
          </button>
          {contextParam === 'checkout' && !isNoChallenge && (
            <HoldChip formatted={formatMmSs(holdRemainingSec)} />
          )}
        </header>

        {isNoChallenge ? (
          <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFB020]/35 bg-[#FFB020]/12 text-[#FCD34D]">
              <KeyRound size={26} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h1 className="font-display m-0 text-[24px] font-bold leading-[30px] text-[#F8FAFC]">
                No active verification code
              </h1>
              <p className="m-0 max-w-[280px] text-[14px] leading-[21px] text-[#94A3B8]">
                Direct access to verification requires starting from Login so a fresh mock code can be created.
              </p>
            </div>
          </main>
        ) : (
          <main className="flex flex-1 flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#F8FAFC]">
                {isSuccess ? 'Mobile verified' : 'Verify OTP'}
              </h1>
              <p className="m-0 text-[14px] leading-[21px] text-[#94A3B8]">
                Enter the 6-digit demo code for{' '}
                <strong className="font-mono-tabular whitespace-nowrap font-semibold text-[#F8FAFC]">{maskedPhone}</strong>
              </p>
              <button
                type="button"
                onClick={handleChangeNumber}
                className="-ml-2 inline-flex min-h-[44px] w-fit cursor-pointer items-center rounded-[10px] px-2 text-[13px] font-semibold text-[#6EE79B] underline-offset-4 hover:underline"
              >
                Change Number
              </button>
            </div>

            {isOffline && (
              <InlineAlert tone="offline" title="Offline mode">
                Verification requires connectivity. Your masked session stays intact until you reconnect.
              </InlineAlert>
            )}

            {isInvalid && (
              <InlineAlert tone="danger" title="Incorrect OTP">
                {errorMsg ?? "That code doesn't match the demo OTP. Try again."}
              </InlineAlert>
            )}

            {isExpired && (
              <InlineAlert tone="warning" title="Code expired">
                {errorMsg ?? 'This demo code has expired. Request a new code to continue.'}
              </InlineAlert>
            )}

            {isRateLimited && (
              <InlineAlert tone="danger" title="Too many attempts">
                {errorMsg ?? 'Too many attempts. Please wait before requesting another demo code.'}
              </InlineAlert>
            )}

            {isSuccess && (
              <InlineAlert
                tone={postVerifyNotice === 'checkout-expired' ? 'danger' : 'success'}
                title={
                  postVerifyNotice === 'checkout-expired'
                    ? 'Verified — seat hold expired'
                    : postVerifyNotice === 'checkout-valid'
                      ? 'Verified — ready for checkout'
                      : 'Mobile verified'
                }
              >
                {postVerifyNotice === 'checkout-expired'
                  ? 'Your seat hold expired during sign-in. Module 03 seat selection is not built yet — return to /home placeholder.'
                  : postVerifyNotice === 'checkout-valid'
                    ? 'Seat hold is still valid. Module 05 /booking/checkout is not built yet — returning to /home placeholder.'
                    : savedCity
                      ? `Signed in securely. Routing to ${savedCity.cityName} discovery.`
                      : 'Signed in! Next step: pick your city.'}
              </InlineAlert>
            )}

            {/* 6 segmented OTP inputs (fluid 6-col grid — fits 360px, 390px, 430px & container artboards cleanly) */}
            <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
              <legend className="sr-only">6-digit verification code</legend>
              <div className="grid grid-cols-6 gap-2">
                {digits.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      inputRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={i === 0 ? 'one-time-code' : 'off'}
                    maxLength={1}
                    value={d}
                    disabled={inputsDisabled}
                    aria-label={`Digit ${i + 1} of 6`}
                    aria-invalid={isInvalid}
                    onChange={(e) => handleDigitChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    className={`font-mono-tabular h-[52px] w-full min-w-0 rounded-[12px] border text-center text-[20px] font-bold outline-none transition-colors ${
                      isSuccess
                        ? 'border-[#10B981] bg-[#10B981]/14 text-[#6EE7B7]'
                        : isInvalid
                          ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#FCA5A5]'
                          : isExpired || isRateLimited || isOffline
                            ? 'border-white/10 bg-[#12141D] text-[#64748B] opacity-65'
                            : d
                              ? 'border-[#04BB49]/75 bg-[#12141D] text-[#F8FAFC] focus:border-[#04BB49]'
                              : 'border-white/16 bg-[#12141D] text-[#F8FAFC] focus:border-[#04BB49]'
                    }`}
                  />
                ))}
              </div>
            </fieldset>

            {/* Resend cooldown line */}
            {!isSuccess && (
              <div className="flex items-center justify-between pt-1 text-[13px]">
                <span className="font-mono-tabular text-[#94A3B8]">
                  {isExpired
                    ? 'Demo code expired'
                    : cooldownSec > 0
                      ? `Resend in 00:${String(cooldownSec).padStart(2, '0')}`
                      : 'Didn’t get the code?'}
                </span>
                <button
                  type="button"
                  disabled={(cooldownSec > 0 && !isExpired) || isRateLimited || isOffline}
                  onClick={handleResend}
                  className={`inline-flex min-h-[44px] items-center rounded-[10px] px-2.5 text-[13px] font-semibold ${
                    (cooldownSec > 0 && !isExpired) || isRateLimited || isOffline
                      ? 'cursor-not-allowed text-[#64748B]'
                      : 'cursor-pointer text-[#6EE79B] hover:underline'
                  }`}
                >
                  Resend code
                </button>
              </div>
            )}
            {resendNotice && !isSuccess && !isInvalid && !isExpired && (
              <p className="sr-only" role="status" aria-live="polite">
                {resendNotice}
              </p>
            )}

            {isSuccess && (
              <div className="mt-2 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/50 bg-[#10B981]/14 px-4 py-2 text-[13px] font-semibold text-[#6EE7B7]">
                  <CheckCircle2 size={16} strokeWidth={2.2} aria-hidden="true" />
                  Verification complete
                </span>
              </div>
            )}
          </main>
        )}
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2 px-5 pt-3">
        {isNoChallenge ? (
          <>
            <BtnPrimary onClick={handleChangeNumber}>Go to Login</BtnPrimary>
            <BtnSecondary onClick={handleCancel}>Cancel &amp; return</BtnSecondary>
          </>
        ) : isSuccess ? (
          <BtnPrimary
            onClick={() => {
              if (navTimerRef.current !== null) {
                window.clearTimeout(navTimerRef.current);
                navTimerRef.current = null;
              }
              navigate(contextParam === 'checkout' ? '/home' : optionalSuccessTarget, { replace: true });
            }}
          >
            {!savedCity && contextParam !== 'checkout' ? 'Continue to City Setup' : 'Continue to /home'}
          </BtnPrimary>
        ) : isExpired ? (
          <>
            <BtnPrimary onClick={handleResend}>Request new code</BtnPrimary>
            <BtnGhost onClick={handleCancel}>Cancel</BtnGhost>
          </>
        ) : (
          <>
            <BtnPrimary
              loading={isLoading}
              disabled={code.length !== DIGIT_COUNT || inputsDisabled}
              onClick={handleVerify}
            >
              Verify &amp; Continue
            </BtnPrimary>
            <BtnGhost onClick={handleCancel}>Cancel</BtnGhost>
          </>
        )}
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#94A3B8]/85">
          Zero OTPs or numbers stored in URL · Mock simulation
        </p>
      </footer>
    </ScreenFrame>
  );
};
