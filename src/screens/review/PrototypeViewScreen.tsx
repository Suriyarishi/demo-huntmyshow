import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Layers,
  List,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GpsOutcome, MOCK_DEMO_OTP } from '../../state/AppStateContext';

type ViewportPreset = { label: string; width: number; height: number };

const VIEWPORTS: ViewportPreset[] = [
  { label: '360 × 800', width: 360, height: 800 },
  { label: '390 × 844', width: 390, height: 844 },
  { label: '430 × 932', width: 430, height: 932 },
];

const QUICK_ROUTES = [
  { label: 'Splash', path: '/splash' },
  { label: 'Onboarding 1/2', path: '/onboarding?state=step-1' },
  { label: 'Guest Entry', path: '/guest-entry' },
  { label: 'Location Primer', path: '/location-permission' },
  { label: 'City Search', path: '/select-city' },
  { label: 'City Suggested', path: '/select-city?state=selected' },
  { label: 'Login (Optional)', path: '/login?context=optional' },
  { label: 'OTP No-Challenge', path: '/verify-otp' },
  { label: 'OTP Invalid', path: '/verify-otp?state=invalid' },
  { label: '/home Placeholder', path: '/home' },
];

function safeStartPath(raw: string): string {
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('://')) return '/splash';
  if (raw.startsWith('/prototype') || raw.startsWith('/figma-export') || raw.startsWith('/screen-directory')) {
    return '/splash';
  }
  return raw;
}

export const PrototypeViewScreen: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [viewport, setViewport] = useState<ViewportPreset>(VIEWPORTS[1]);
  const [iframeSrc, setIframeSrc] = useState<string>('/splash');
  const [activePath, setActivePath] = useState<string>('/splash');
  const [offline, setOffline] = useState(false);
  const [gpsOutcome, setGpsOutcome] = useState<GpsOutcome>('suggest-madurai');
  const [copied, setCopied] = useState(false);

  const sendCmd = (cmd: string, value?: unknown) => {
    try {
      iframeRef.current?.contentWindow?.postMessage({ type: 'HMS_PROTO_CMD', cmd, value }, window.location.origin);
    } catch {
      // ignore cross-context issues
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      try {
        const loc = iframeRef.current?.contentWindow?.location;
        if (loc && loc.pathname) {
          const next = `${loc.pathname}${loc.search}`;
          setActivePath((prev) => (prev === next ? prev : next));
        }
      } catch {
        // noop
      }
    }, 300);
    return () => window.clearInterval(id);
  }, []);

  const navigateIframe = (path: string) => {
    const safe = safeStartPath(path);
    setIframeSrc(safe);
    setActivePath(safe);
    try {
      iframeRef.current?.contentWindow?.location.assign(safe);
    } catch {
      // fallback relies on src change
    }
  };

  const handleToggleOffline = () => {
    const next = !offline;
    setOffline(next);
    sendCmd('set-offline', next);
  };

  const handleGpsChange = (outcome: GpsOutcome) => {
    setGpsOutcome(outcome);
    sendCmd('set-gps', outcome);
  };

  const handleLaunchCheckout = (expired: boolean) => {
    sendCmd('set-draft', expired ? 'expired' : 'valid');
    window.setTimeout(() => navigateIframe('/login?context=checkout'), 60);
  };

  const handleResetDemo = () => {
    setOffline(false);
    setGpsOutcome('suggest-madurai');
    sendCmd('reset');
    window.setTimeout(() => navigateIframe('/splash'), 60);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${activePath}`);
    } catch {
      // noop
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="min-h-dvh bg-[#EEF1F5] text-[#090A0F]">
      <div className="mx-auto flex min-h-dvh max-w-[1360px] flex-col gap-5 px-4 py-5 lg:flex-row lg:items-start lg:px-6">
        {/* External Review Control Panel */}
        <aside className="flex w-full shrink-0 flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] lg:w-[340px]">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono-tabular inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F59E0B] bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#92400E]">
              Android Frame · Always White
            </span>
            <h1 className="font-display m-0 text-[21px] font-bold leading-7 text-[#090A0F]">
              Module 01 Interactive Preview
            </h1>
            <p className="m-0 text-[12.5px] leading-[18px] text-[#475569]">
              Live Android mobile viewport simulation using real React Router history and mock local storage. Never shown to customers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/screen-directory"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-[12.5px] font-semibold text-[#090A0F] no-underline hover:bg-[#F4F6F9]"
            >
              <List size={14} strokeWidth={2} aria-hidden="true" />
              Directory
            </Link>
            <Link
              to="/figma-export?module=M1"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-[12.5px] font-semibold text-[#090A0F] no-underline hover:bg-[#F4F6F9]"
            >
              <Layers size={14} strokeWidth={2} aria-hidden="true" />
              Figma Export
            </Link>
          </div>

          {/* Viewport Switcher */}
          <div className="flex flex-col gap-2 border-t border-[#E2E8F0] pt-3.5">
            <span className="font-mono-tabular flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
              <Smartphone size={13} strokeWidth={2} aria-hidden="true" />
              Android Display Size
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {VIEWPORTS.map((vp) => {
                const active = viewport.width === vp.width;
                return (
                  <button
                    key={vp.label}
                    type="button"
                    onClick={() => setViewport(vp)}
                    className={`font-mono-tabular min-h-[36px] cursor-pointer rounded-[10px] border text-[11.5px] font-semibold transition-colors ${
                      active
                        ? 'border-[#04BB49] bg-[#04BB49] text-[#090A0F]'
                        : 'border-[#CBD5E1] bg-[#F4F6F9] text-[#334155] hover:border-[#94A3B8]'
                    }`}
                  >
                    {vp.width}px
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo OTP Info */}
          <div className="flex flex-col gap-1.5 rounded-[12px] border border-[#04BB49] bg-[#E8F8EE] p-3">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.04em] text-[#027A30]">
              Demo Valid OTP (Mock Only)
            </span>
            <span className="font-mono-tabular text-[22px] font-bold tracking-[0.2em] text-[#090A0F]">
              {MOCK_DEMO_OTP}
            </span>
            <span className="text-[11.5px] leading-4 text-[#475569]">
              Any valid 10-digit Indian mobile starting with 6–9 works. Nothing is sent or put in URLs.
            </span>
          </div>

          {/* Simulation Controls */}
          <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-3.5">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
              Demo Simulation Controls
            </span>

            <label className="flex flex-col gap-1 text-[12px] font-medium text-[#334155]">
              GPS Outcome (for /location-permission)
              <select
                value={gpsOutcome}
                onChange={(e) => handleGpsChange(e.target.value as GpsOutcome)}
                className="h-10 rounded-[10px] border border-[#CBD5E1] bg-[#F4F6F9] px-2.5 text-[12.5px] text-[#090A0F] outline-none focus:border-[#027A30]"
              >
                <option value="suggest-madurai">Suggest Madurai (Simulated Grant)</option>
                <option value="denied">Permission Denied</option>
                <option value="unavailable">GPS Unavailable / Error</option>
              </select>
            </label>

            <button
              type="button"
              onClick={handleToggleOffline}
              aria-pressed={offline}
              className={`inline-flex min-h-[40px] cursor-pointer items-center justify-between rounded-[10px] border px-3 text-[12.5px] font-semibold ${
                offline
                  ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#92400E]'
                  : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#090A0F] hover:bg-[#F4F6F9]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <WifiOff size={15} strokeWidth={2} aria-hidden="true" />
                Offline Simulation
              </span>
              <span className="font-mono-tabular text-[11px]">{offline ? 'ON' : 'OFF'}</span>
            </button>

            <div className="grid grid-cols-1 gap-1.5">
              <button
                type="button"
                onClick={() => handleLaunchCheckout(false)}
                className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-[12px] font-semibold text-[#090A0F] hover:border-[#04BB49] hover:bg-[#E8F8EE]"
              >
                <ShieldAlert size={14} strokeWidth={2} className="text-[#D97706]" aria-hidden="true" />
                Launch Checkout Gate (Valid Hold)
              </button>
              <button
                type="button"
                onClick={() => handleLaunchCheckout(true)}
                className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-[12px] font-semibold text-[#090A0F] hover:border-[#DC2626] hover:bg-[#FEF2F2]"
              >
                <ShieldAlert size={14} strokeWidth={2} className="text-[#DC2626]" aria-hidden="true" />
                Launch Checkout Gate (Expired Hold)
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#FCA5A5] bg-[#FEF2F2] px-3 text-[12.5px] font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]"
            >
              <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
              Reset Demo Session &amp; City
            </button>
          </div>

          {/* Quick Jump Links */}
          <div className="flex flex-col gap-2 border-t border-[#E2E8F0] pt-3.5">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
              Quick Jump
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ROUTES.map((r) => (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => navigateIframe(r.path)}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                    activePath === r.path
                      ? 'border-[#04BB49] bg-[#E8F8EE] text-[#027A30]'
                      : 'border-[#CBD5E1] bg-[#F4F6F9] text-[#334155] hover:border-[#94A3B8]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Preview Stage with Realistic Android Mobile Hardware Frame */}
        <section className="flex flex-1 flex-col items-center gap-4">
          <div className="flex w-full max-w-[680px] flex-wrap items-center gap-2 rounded-[14px] border border-[#E2E8F0] bg-[#FFFFFF] p-2 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
            <button
              type="button"
              aria-label="Iframe back"
              onClick={() => {
                try { iframeRef.current?.contentWindow?.history.back(); } catch { /* noop */ }
              }}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#CBD5E1] bg-[#F4F6F9] text-[#090A0F] hover:bg-[#E2E8F0]"
            >
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Iframe forward"
              onClick={() => {
                try { iframeRef.current?.contentWindow?.history.forward(); } catch { /* noop */ }
              }}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#CBD5E1] bg-[#F4F6F9] text-[#090A0F] hover:bg-[#E2E8F0]"
            >
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            <code className="font-mono-tabular min-w-0 flex-1 truncate rounded-[8px] bg-[#F4F6F9] px-3 py-2 text-[12px] font-medium text-[#027A30]">
              {activePath}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-[8px] border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 text-[12px] font-medium text-[#090A0F] hover:bg-[#F4F6F9]"
            >
              {copied ? <Check size={13} strokeWidth={2.2} className="text-[#027A30]" aria-hidden="true" /> : <Copy size={13} strokeWidth={1.75} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <a
              href={activePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1 rounded-[8px] bg-[#04BB49] px-3 text-[12px] font-semibold text-[#090A0F] no-underline hover:brightness-95"
            >
              <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
              Open
            </a>
          </div>

          {/* Android Phone Hardware Frame */}
          <div className="overflow-x-auto px-4 pb-6 pt-1">
            <div
              className="hms-android-device"
              style={{ width: viewport.width + 22, maxWidth: 'none' }}
            >
              <div
                className="overflow-hidden rounded-[35px] bg-[#FFFFFF]"
                style={{ width: viewport.width, height: viewport.height }}
              >
                <iframe
                  ref={iframeRef}
                  title="HuntMyShow Interactive Customer App Prototype"
                  src={iframeSrc}
                  onLoad={() => {
                    sendCmd('set-offline', offline);
                    sendCmd('set-gps', gpsOutcome);
                  }}
                  className="block h-full w-full border-0 bg-[#FFFFFF]"
                />
              </div>
            </div>
            <p className="font-mono-tabular mt-3 text-center text-[11px] text-[#64748B]">
              Android bezel · {viewport.label} display · White mode locked
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
