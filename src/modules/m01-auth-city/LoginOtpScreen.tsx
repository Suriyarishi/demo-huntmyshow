import { type ClipboardEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import { OtpShield3D } from '../../components/vectors3d/Module1Vectors';
import { HuntButton, SkeletonBlock } from '../../components/design-system/Primitives';
import type { UIPreviewState } from '../../types/huntmyshow';

interface LoginOtpProps {
  otpOpen:boolean
  onStep:(step:'otp'|'phone')=>void
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onBack: () => void;
  onAuthenticated: (phone: string) => void;
  onContinueGuest: () => void;
}

const DEMO_VALID_OTP = '123456';

export function LoginOtpScreen({ otpOpen,onStep,
  previewState,
  reducedMotion,
  onBack,
  onAuthenticated,
  onContinueGuest,
}: LoginOtpProps) {
  const step = otpOpen ? 'otp' : 'phone'
  const timers = useRef<number[]>([])
  const stopTimers = () => timers.current.splice(0).forEach(id=>window.clearTimeout(id))
  const delay = (fn:()=>void, ms:number) => timers.current.push(window.setTimeout(fn,ms))
  useEffect(()=>stopTimers,[])
  const setStep = (next:'phone'|'otp') => {
    stopTimers()
    setVerifying(false)
    setVerifiedSuccess(false)
    onStep(next)
  }
  const [contextMode, setContextMode] = useState<'signin' | 'checkout_gate'>('signin');
  const [phone, setPhone] = useState('9876543210');
  const [phoneError, setPhoneError] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState<'' | 'invalid' | 'expired'>('');
  const [resendLeft, setResendLeft] = useState(30);
  const [verifying, setVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Sync Inspector Rail state shortcuts cleanly
  useEffect(() => {
    if (previewState === 'error') {
      setStep('otp');
      setOtpDigits(['0', '0', '0', '0', '0', '0']);
      setOtpError('invalid');
      setVerifiedSuccess(false);
    } else if (previewState === 'expired') {
      setStep('otp');
      setOtpDigits(['1', '2', '3', '4', '5', '6']);
      setOtpError('expired');
      setResendLeft(0);
      setVerifiedSuccess(false);
    } else if (previewState === 'default') {
      setOtpError('');
    }
  }, [previewState]);

  // Resend countdown timer
  useEffect(() => {
    if (step !== 'otp' || resendLeft <= 0 || otpError === 'expired') return;
    const t = window.setInterval(() => {
      setResendLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [step, resendLeft, otpError]);

  const handleSendOtp = () => {
    const cleaned = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setPhoneError('Enter a valid 10-digit Indian mobile number starting with 6–9.');
      return;
    }
    setPhoneError('');
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setResendLeft(30);
    setStep('otp');
    delay(() => inputRefs.current[0]?.focus(), 80);
  };

  const handleOtpChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (otpError) setOtpError('');
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] ?? '');
    setOtpDigits(next);
    setOtpError('');
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerify = () => {
    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError('invalid');
      return;
    }
    if (otpError === 'expired') return;

    setVerifying(true);
    delay(() => {
      setVerifying(false);
      if (code === DEMO_VALID_OTP) {
        setOtpError('');
        setVerifiedSuccess(true);
        delay(() => onAuthenticated(`+91 ${phone}`), 550);
      } else {
        setOtpError('invalid');
      }
    }, 450);
  };

  const handleResend = () => {
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setResendLeft(30);
    inputRefs.current[0]?.focus();
  };

  if (previewState === 'loading') {
    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-4 pb-6 gap-5">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="w-10 h-10 rounded-full" />
          <SkeletonBlock className="w-24 h-6 rounded-full" />
        </div>
        <div className="flex flex-col items-center py-4 gap-3">
          <SkeletonBlock className="w-24 h-24 rounded-[24px]" />
          <SkeletonBlock className="w-48 h-7" />
          <SkeletonBlock className="w-60 h-4" />
        </div>
        <SkeletonBlock className="w-full h-14 rounded-[14px]" />
        <SkeletonBlock className="w-full h-12 rounded-[14px] mt-auto" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white relative overflow-hidden">
      {/* Top Bar */}
      <header className="px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => (step === 'otp' ? setStep('phone') : onBack())}
          aria-label="Go back"
          className="w-11 h-11 rounded-full flex items-center justify-center text-[#0E141B] hover:bg-[#F1F3F6] active:bg-[#E6EAEF] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Contextual mode preview pill (lets reviewer check checkout login gate!) */}
        <div className="review-only inline-flex p-0.5 rounded-full bg-[#F1F3F6] border border-[#E6EAEF]">
          <button
            type="button"
            onClick={() => setContextMode('signin')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
              contextMode === 'signin' ? 'bg-white text-[#0E141B] shadow-sm' : 'text-[#64748B]'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setContextMode('checkout_gate')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
              contextMode === 'checkout_gate' ? 'bg-white text-[#037E32] shadow-sm' : 'text-[#64748B]'
            }`}
          >
            Checkout gate
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto phone-scroll px-5 pt-2 pb-4 flex flex-col">
        {/* Contextual Banner when opened at Checkout */}
        {contextMode === 'checkout_gate' && (
          <div className="mb-4 p-3 rounded-[14px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[10px] bg-white flex items-center justify-center border border-[#9EEBB9] shrink-0">
              <Ticket className="w-4 h-4 text-[#037E32]" />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-[#026E2B]">
                Seats held for 07:42 · Login to pay
              </div>
              <div className="text-[11px] text-[#037E32] truncate">
                Your seat hold may expire during sign-in.
              </div>
            </div>
          </div>
        )}

        {/* Hero 3D Studio Render — floats cleanly on pure white */}
        <div className="flex flex-col items-center text-center mt-1 mb-5">
          <div className="mb-3 flex items-center justify-center">
            <OtpShield3D size={142} reducedMotion={reducedMotion} />
          </div>
          <h1
            className="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0E141B]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {step === 'phone'
              ? contextMode === 'checkout_gate'
                ? 'Verify mobile to confirm tickets'
                : 'Sign in or create account'
              : 'Enter 6-digit verification code'}
          </h1>
          <p className="mt-1.5 text-[13.5px] leading-[20px] text-[#64748B] max-w-[300px]">
            {step === 'phone'
              ? 'Use the sample number to try signing in.'
              : (
                <>
                  Demo code for{' '}
                  <span className="font-semibold text-[#0E141B] tabular-nums">
                    +91 {phone.replace(/(\d{5})(\d{5})/, '$1 $2')}
                  </span>{' '}
                  <button
                    type="button"
                    onClick={() => setStep('phone')}
                    className="font-semibold text-[#037E32] hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </>
              )}
          </p>
        </div>

        {step === 'phone' ? (
          <div className="space-y-4">
            {/* Indian +91 Input Card */}
            <div>
              <label
                htmlFor="hms-phone"
                className="block text-[12px] font-semibold text-[#4A5568] mb-1.5"
              >
                Mobile number
              </label>
              <div
                className={`flex items-center h-[54px] rounded-[14px] bg-[#F7F8FA] border transition-all px-3.5 gap-2.5 ${
                  phoneError
                    ? 'border-[#E84A27] bg-[#FFF1EE]/40 ring-2 ring-[#E84A27]/15'
                    : 'border-[#E6EAEF] focus-within:border-[#04BB49] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#04BB49]/12'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 pr-2.5 border-r border-[#DCE2E8] shrink-0">
                  <span className="w-5 h-3.5 rounded-[2px] overflow-hidden inline-flex flex-col border border-[#CBD5E1]/70" aria-hidden="true">
                    <span className="flex-1 bg-[#FF9933]" />
                    <span className="flex-1 bg-white" />
                    <span className="flex-1 bg-[#138808]" />
                  </span>
                  <span
                    className="text-[14px] font-semibold text-[#0E141B] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    +91
                  </span>
                </div>
                <input
                  id="hms-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setPhone(digits);
                    if (phoneError) setPhoneError('');
                  }}
                  placeholder="98765 43210"
                  className="flex-1 bg-transparent outline-none text-[16px] font-semibold text-[#0E141B] placeholder:text-[#94A3B8] tracking-[0.04em] tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                />
                {phone.length === 10 && /^[6-9]/.test(phone) && (
                  <CheckCircle2 className="w-5 h-5 text-[#04BB49] shrink-0" />
                )}
              </div>
              {phoneError && (
                <p className="mt-1.5 text-[12px] font-medium text-[#C83718] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {phoneError}
                </p>
              )}
            </div>

            {/* Trust Micro-reassurance */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-[12px] bg-[#F7F8FA] border border-[#E6EAEF]">
              <ShieldCheck className="w-4 h-4 text-[#037E32] shrink-0" />
              <span className="text-[12px] text-[#4A5568]">
                Demo code{' '}
                <strong className="font-mono text-[#0E141B]">123456</strong> (no SMS sent).
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* 6 Chunked OTP Cells */}
            <div className="grid grid-cols-6 gap-2" onPaste={handleOtpPaste}>
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    inputRefs.current[i] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`OTP digit ${i + 1}`}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  className={`h-[56px] rounded-[14px] text-center text-[20px] font-bold tabular-nums outline-none border transition-all ${
                    verifiedSuccess
                      ? 'border-[#04BB49] bg-[#E9FBF0] text-[#026E2B]'
                      : otpError
                        ? 'border-[#E84A27] bg-[#FFF1EE]/60 text-[#C83718]'
                        : digit
                          ? 'border-[#04BB49] bg-[#E9FBF0]/50 text-[#0E141B]'
                          : 'border-[#E6EAEF] bg-[#F7F8FA] text-[#0E141B] focus:border-[#04BB49] focus:bg-white focus:ring-4 focus:ring-[#04BB49]/14'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                />
              ))}
            </div>

            {/* Error / Expired / Success Feedback */}
            {otpError === 'invalid' && (
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 rounded-[12px] bg-[#FFF1EE] border border-[#FECACA] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-[#C83718] mt-0.5 shrink-0" />
                <div className="text-[12px] leading-[1.4] text-[#9A2710]">
                  <strong className="font-bold">Incorrect code.</strong> Double-check the 6 digits
                  or use sample OTP <span className="font-mono font-bold">123456</span>.
                </div>
              </motion.div>
            )}

            {otpError === 'expired' && (
              <div className="p-3 rounded-[12px] bg-[#FFF8EB] border border-[#FDE68A] flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#B45309] mt-0.5 shrink-0" />
                <div className="text-[12px] leading-[1.4] text-[#78350F]">
                  <strong className="font-bold">This OTP has expired.</strong> Request a fresh
                  code below to continue safely.
                </div>
              </div>
            )}

            {verifiedSuccess && (
              <div className="p-3 rounded-[12px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center gap-2 text-[12.5px] font-semibold text-[#026E2B]">
                <CheckCircle2 className="w-4 h-4 text-[#04BB49]" />
                Verified! Taking you to city selection…
              </div>
            )}

            {/* Quick Fill Demo Helper */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  setOtpDigits(['1', '2', '3', '4', '5', '6']);
                  setOtpError('');
                }}
                className="text-[12px] font-semibold text-[#037E32] hover:underline cursor-pointer"
              >
                Autofill sample (123456)
              </button>

              {resendLeft > 0 && otpError !== 'expired' ? (
                <span className="text-[12px] font-medium text-[#64748B] tabular-nums">
                  Resend in <strong className="font-mono text-[#0E141B]">00:{String(resendLeft).padStart(2, '0')}</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="inline-flex items-center gap-1 text-[12px] font-bold text-[#037E32] hover:underline cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        )}

        {/* Guest escape / Terms note pushed gently */}
        <div className="mt-auto pt-6 text-center space-y-2">
          {contextMode === 'signin' && (
            <button
              type="button"
              onClick={()=>{stopTimers();onContinueGuest()}}
              className="text-[13px] font-semibold text-[#4A5568] hover:text-[#0E141B] cursor-pointer"
            >
              Continue browsing as guest
            </button>
          )}
          <p className="text-[11px] leading-[16px] text-[#64748B] px-3">
            Demo only · No SMS will be sent.
          </p>
        </div>
      </div>

      {/* Sticky Thumb-Zone CTA */}
      <footer className="px-5 pt-3 pb-5 bg-white border-t border-[#F1F5F9]">
        {step === 'phone' ? (
          <HuntButton
            reducedMotion={reducedMotion}
            onClick={handleSendOtp}
            disabled={phone.length !== 10}
            iconRight={<ArrowRight className="w-[18px] h-[18px]" />}
          >
            Continue
          </HuntButton>
        ) : (
          <HuntButton
            reducedMotion={reducedMotion}
            loading={verifying}
            disabled={otpError === 'expired' || otpDigits.join('').length < 6 || verifiedSuccess}
            onClick={handleVerify}
          >
            {verifiedSuccess ? 'Verified' : 'Verify & Continue'}
          </HuntButton>
        )}
      </footer>
    </div>
  );
}
