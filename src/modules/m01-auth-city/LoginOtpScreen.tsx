import { useEffect, useState, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleAlert,
  Pencil,
  RotateCw,
  Sparkles,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react'
import { HuntWordmark, SkeletonBlock } from '../../components/design-system/Primitives'
import type { UIPreviewState } from '../../types/huntmyshow'
import cinema from '../../assets/generated/authhero.webp'
import envelope from '../../assets/generated/authotp.webp'
import './access.css'

interface AccessProps {
  otpOpen: boolean
  onStep: (step: 'otp' | 'phone') => void
  onAuthenticated: (phone: string) => void
  previewState?: UIPreviewState
  checkout?: boolean
  initialNumber?: string
}
interface LoginOtpProps extends AccessProps {
  reducedMotion: boolean
  onBack: () => void
  onContinueGuest: () => void
}
const sample = '123456'
function localNumber(raw: string) {
  const digits = raw.replace(/\D/g, '')
  return (digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits).slice(0, 10)
}
function Flag() {
  return (
    <svg aria-hidden="true" width="23" height="16" viewBox="0 0 24 16">
      <rect fill="white" width="24" height="16" rx="2" />
      <path fill="#ff9037" d="M0 2Q0 0 2 0H22Q24 0 24 2V5.33H0Z" />
      <path fill="#148a3a" d="M0 10.66H24V14Q24 16 22 16H2Q0 16 0 14Z" />
      <circle cx="12" cy="8" r="2.1" stroke="#13368b" fill="none" strokeWidth=".6" />
      <path d="M12 6v4M10 8h4M10.5 6.5l3 3m-3 0 3-3" stroke="#13368b" strokeWidth=".5" />
    </svg>
  )
}

export function AccessForm({
  otpOpen,
  onStep,
  onAuthenticated,
  checkout,
  initialNumber,
  previewState = 'default',
}: AccessProps) {
  const [number, setNumber] = useState(() => localNumber(initialNumber || '9876543210'))
  const [code, setCode] = useState('')
  const [problem, issue] = useState<'' | 'number' | 'invalid' | 'expired'>('')
  const [stage, setStage] = useState<'idle' | 'checking' | 'success'>('idle')
  const [until, deadline] = useState(0)
  const [left, count] = useState(0)
  const [resent, setResent] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const phone = useRef<HTMLInputElement>(null)
  const successTimer = useRef<number>(undefined)
  const valid = /^[6-9]\d{9}$/.test(number)
  const expired = problem === 'expired'
  const busy = stage !== 'idle'
  const success = stage === 'success'
  const prettified = number.replace(/(\d{5})(\d+)/, '$1 $2')
  useEffect(() => {
    if (previewState === 'error' || previewState === 'expired') {
      onStep('otp')
      setCode(previewState === 'error' ? '000000' : '')
      issue(previewState === 'error' ? 'invalid' : 'expired')
      count(previewState === 'error' ? 30 : 0)
      deadline(previewState === 'error' ? Date.now() + 30000 : 0)
    } else if (!checkout) {
      issue('')
      setCode('')
      onStep('phone')
    }
    setStage('idle')
    return () => window.clearTimeout(successTimer.current)
  }, [previewState])
  useEffect(() => {
    if (!otpOpen) {
      window.clearTimeout(successTimer.current)
      setStage('idle')
      issue('')
      return
    }
    if (!until) return
    const update = () => {
      const seconds = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      count(seconds)
      if (!seconds) window.clearInterval(timer)
    }
    const timer = window.setInterval(update, 500)
    return () => window.clearInterval(timer)
  }, [otpOpen, until])
  function edit() {
    issue('')
    setCode('')
    onStep('phone')
    requestAnimationFrame(() => phone.current?.select())
  }
  function send() {
    if (!valid) {
      issue('number')
      phone.current?.focus()
      return
    }
    issue('')
    setCode('')
    count(30)
    deadline(Date.now() + 30000)
    setResent(otpOpen)
    if (!otpOpen) onStep('otp')
    requestAnimationFrame(() => input.current?.focus())
  }
  function verify() {
    if (busy || expired || code.length !== 6) return
    if (code !== sample) {
      issue('invalid')
      input.current?.select()
      return
    }
    setStage('checking')
    successTimer.current = window.setTimeout(() => {
      setStage('success')
      successTimer.current = window.setTimeout(() => onAuthenticated(number), 390)
    }, 280)
  }
  return (
    <form
      className={'access-form' + (checkout ? ' access-mini' : '')}
      onSubmit={(e) => {
        e.preventDefault()
        if (otpOpen) verify()
        else send()
      }}
    >
      {checkout && <img className="access-banner" src={otpOpen ? envelope : cinema} alt="" />}
      {!checkout && <h1>{otpOpen ? 'Enter your OTP' : 'Welcome to the show'}</h1>}
      {otpOpen ? (
        <div className="access-sub">
          Enter the 6-digit code for
          <div className="access-edit">
            <strong>+91 {prettified}</strong>
            <button type="button" onClick={edit} disabled={busy}>
              <Pencil size={14} /> Edit
            </button>
          </div>
        </div>
      ) : (
        <div className="access-sub">
          {checkout ? 'Verify your number to continue.' : 'Sign in or sign up with your mobile number.'}
        </div>
      )}
      {otpOpen ? (
        <div className="access-pin">
          <label className="access-cells" data-error={!!problem} data-success={success}>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} data-next={i === Math.min(5, code.length)} data-filled={!!code[i]}>
                {code[i]}
              </span>
            ))}
            <input
              key="otp"
              ref={input}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              onPaste={(event) => {
                event.preventDefault()
                if (!busy && !expired) {
                  const text = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
                  if (text) {
                    issue('')
                    setCode(text)
                  }
                }
              }}
              aria-label="Verification code"
              aria-invalid={!!problem}
              aria-describedby="access-info"
              readOnly={busy || expired}
              value={code}
              onChange={(e) => {
                if (!expired) {
                  issue('')
                  setCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                }
              }}
              onClick={(e) => {
                const field = e.currentTarget
                if (field.value.length === 6) field.select()
                else field.setSelectionRange(field.value.length, field.value.length)
              }}
            />
          </label>
        </div>
      ) : (
        <div className="access-phone-wrap">
          <label htmlFor="hms-phone">Mobile number</label>
          <div className="access-phone" data-error={!!problem}>
            <span>
              <Flag /> +91
            </span>
            <input
              key="phone"
              id="hms-phone"
              ref={phone}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={number}
              aria-invalid={!!problem}
              aria-describedby="access-info"
              placeholder="10-digit number"
              onChange={(e) => {
                setNumber(localNumber(e.target.value))
                issue('')
              }}
            />
            {valid && <CheckCircle2 aria-label="Valid number" size={21} fill="#03863c" color="white" />}
          </div>
        </div>
      )}
      <div id="access-info" aria-live="polite">
        {problem ? (
          <div className="access-issue">
            <CircleAlert size={16} />
            {problem === 'number'
              ? 'Enter 10 digits starting with 6, 7, 8 or 9.'
              : expired
                ? 'This code expired. Request a new one.'
                : 'Incorrect code. Try again.'}
          </div>
        ) : otpOpen && resent ? (
          <div className="access-resent">New demo code ready</div>
        ) : null}
      </div>
      {otpOpen && (
        <div className="access-repeat">
          <span>Didn’t get a code?</span>
          {left > 0 && !expired ? (
            <span>
              Resend in <b>00:{String(left).padStart(2, '0')}</b>
            </span>
          ) : (
            <button type="button" onClick={send} disabled={busy}>
              <RotateCw size={14} />
              Resend OTP
            </button>
          )}
        </div>
      )}
      <button
        type="submit"
        className="access-cta"
        disabled={otpOpen ? expired || code.length !== 6 || busy : number.length !== 10}
        aria-live="polite"
      >
        {success ? (
          <>
            <Check size={21} /> Verified
          </>
        ) : busy ? (
          <>
            <LoaderCircle size={20} /> Verifying…
          </>
        ) : (
          <>
            {otpOpen ? 'Verify & continue' : 'Get OTP'}
            <ArrowRight size={20} />
          </>
        )}
      </button>
      {otpOpen ? (
        <button
          type="button"
          className="access-demo"
          disabled={expired || busy}
          onClick={() => {
            setCode(sample)
            issue('')
            setResent(false)
          }}
        >
          <Sparkles size={15} />
          Use demo code 123456
        </button>
      ) : (
        <div className="access-disclaimer">
          <ShieldCheck size={15} /> Demo only · No SMS will be sent
        </div>
      )}
    </form>
  )
}

export function LoginOtpScreen(props: LoginOtpProps) {
  const { otpOpen, onStep, onBack, onContinueGuest, previewState } = props
  if (previewState === 'loading')
    return (
      <div
        className="flex-1 flex flex-col bg-white px-5 py-6 gap-6"
        role="status"
        aria-label="Loading sign-in"
      >
        <SkeletonBlock className="h-72 w-full rounded-3xl" />
        <SkeletonBlock className="w-60 h-8 mx-auto" />
        <SkeletonBlock className="w-full h-14" />
        <SkeletonBlock className="w-full h-14" />
      </div>
    )
  return (
    <div className="access-page phone-scroll" data-code={otpOpen}>
      <div className="access-layout">
        <div className="access-hero">
          <img
            className="access-scene"
            key={otpOpen ? 'otp' : 'phone'}
            src={otpOpen ? envelope : cinema}
            alt=""
          />
          <div className="access-top">
            <button aria-label="Go back" onClick={() => (otpOpen ? onStep('phone') : onBack())}>
              <ArrowLeft size={21} />
            </button>
            <HuntWordmark size="sm" />
          </div>
        </div>
        <div className="access-paper">
          <div className="access-ornament" aria-hidden="true">
            <i />✦<i />
          </div>
          <AccessForm {...props} onAuthenticated={(value) => props.onAuthenticated('+91 ' + value)} />
          <div className="access-guest">
            <button onClick={onContinueGuest}>
              Continue as guest <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
