import React, { useMemo } from 'react';
import { List, Play } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { GuestEntryScreen } from '../m01/GuestEntryScreen';
import { LocationPermissionScreen } from '../m01/LocationPermissionScreen';
import { LoginScreen } from '../m01/LoginScreen';
import { OnboardingScreen } from '../m01/OnboardingScreen';
import { SelectCityScreen } from '../m01/SelectCityScreen';
import { SplashScreen } from '../m01/SplashScreen';
import { VerifyOtpScreen } from '../m01/VerifyOtpScreen';
import { HomePlaceholderScreen } from '../placeholders/HomePlaceholderScreen';

interface ArtboardSpec {
  id: string;
  section: string;
  screenGroup: 'C01' | 'C02' | 'C03' | 'M2' | 'RESP';
  label: string;
  state: string;
  width: number;
  height: number;
  render: () => React.ReactNode;
}

const ARTBOARDS: ArtboardSpec[] = [
  // 1. Entry (C01) — 6 artboards
  { id: 'c01-splash-default', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-Splash', state: 'default', width: 390, height: 844, render: () => <SplashScreen forcedState="default" staticMode /> },
  { id: 'c01-splash-offline', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-Splash', state: 'offline', width: 390, height: 844, render: () => <SplashScreen forcedState="offline" staticMode /> },
  { id: 'c01-onboarding-1', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-Onboarding', state: 'step-1 (1/2)', width: 390, height: 844, render: () => <OnboardingScreen forcedState="step-1" staticMode /> },
  { id: 'c01-onboarding-2', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-Onboarding', state: 'step-2 (2/2)', width: 390, height: 844, render: () => <OnboardingScreen forcedState="step-2" staticMode /> },
  { id: 'c01-guest-default', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-GuestEntry', state: 'default', width: 390, height: 844, render: () => <GuestEntryScreen forcedState="default" staticMode /> },
  { id: 'c01-guest-offline', section: '1. Entry (C01)', screenGroup: 'C01', label: 'HMS-Cust/C01-GuestEntry', state: 'offline', width: 390, height: 844, render: () => <GuestEntryScreen forcedState="offline" staticMode /> },

  // 2. City Setup (C03) — 9 artboards
  { id: 'c03-loc-default', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-LocationPermission', state: 'default', width: 390, height: 844, render: () => <LocationPermissionScreen forcedState="default" staticMode /> },
  { id: 'c03-loc-denied', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-LocationPermission', state: 'permission-denied', width: 390, height: 844, render: () => <LocationPermissionScreen forcedState="permission-denied" staticMode /> },
  { id: 'c03-loc-unavailable', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-LocationPermission', state: 'unavailable', width: 390, height: 844, render: () => <LocationPermissionScreen forcedState="unavailable" staticMode /> },
  { id: 'c03-city-default', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'default', width: 390, height: 844, render: () => <SelectCityScreen forcedState="default" staticMode /> },
  { id: 'c03-city-selected', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'selected (C03-D)', width: 390, height: 844, render: () => <SelectCityScreen forcedState="selected" staticMode /> },
  { id: 'c03-city-empty', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'empty (Zzzqq)', width: 390, height: 844, render: () => <SelectCityScreen forcedState="empty" staticMode /> },
  { id: 'c03-city-skeleton', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'skeleton', width: 390, height: 844, render: () => <SelectCityScreen forcedState="skeleton" staticMode /> },
  { id: 'c03-city-error', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'error', width: 390, height: 844, render: () => <SelectCityScreen forcedState="error" staticMode /> },
  { id: 'c03-city-offline', section: '2. City Setup (C03)', screenGroup: 'C03', label: 'HMS-Cust/C03-SelectCity', state: 'offline', width: 390, height: 844, render: () => <SelectCityScreen forcedState="offline" staticMode /> },

  // 3. Authentication (C02) — 10 artboards
  { id: 'c02-login-default', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-Login', state: 'default', width: 390, height: 844, render: () => <LoginScreen forcedState="default" staticMode /> },
  { id: 'c02-login-checkout', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-Login', state: 'checkout-gate (03:42 frozen)', width: 390, height: 844, render: () => <LoginScreen forcedState="checkout-gate" staticMode /> },
  { id: 'c02-login-invalid', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-Login', state: 'invalid', width: 390, height: 844, render: () => <LoginScreen forcedState="invalid" staticMode /> },
  { id: 'c02-login-offline', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-Login', state: 'offline', width: 390, height: 844, render: () => <LoginScreen forcedState="offline" staticMode /> },
  { id: 'c02-otp-default', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'default (00:24 frozen)', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="default" staticMode /> },
  { id: 'c02-otp-invalid', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'invalid', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="invalid" staticMode /> },
  { id: 'c02-otp-expired', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'expired', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="expired" staticMode /> },
  { id: 'c02-otp-rate', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'rate-limited', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="rate-limited" staticMode /> },
  { id: 'c02-otp-none', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'no-challenge', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="no-challenge" staticMode /> },
  { id: 'c02-otp-success', section: '3. Auth (C02)', screenGroup: 'C02', label: 'HMS-Cust/C02-VerifyOtp', state: 'success', width: 390, height: 844, render: () => <VerifyOtpScreen forcedState="success" staticMode /> },

  // 4. Transition Placeholder (M2) — 1 artboard
  { id: 'm2-home-placeholder', section: '4. Transition (M2)', screenGroup: 'M2', label: 'HMS-Cust/M2-HomePlaceholder', state: 'placeholder', width: 390, height: 844, render: () => <HomePlaceholderScreen staticMode /> },

  // 5. Responsive Proofs — 3 artboards
  { id: 'resp-guest-360', section: '5. Responsive Proofs', screenGroup: 'RESP', label: 'HMS-Cust/C01-GuestEntry', state: 'default (360×800)', width: 360, height: 800, render: () => <GuestEntryScreen forcedState="default" staticMode /> },
  { id: 'resp-otp-360', section: '5. Responsive Proofs', screenGroup: 'RESP', label: 'HMS-Cust/C02-VerifyOtp', state: 'default (360×800)', width: 360, height: 800, render: () => <VerifyOtpScreen forcedState="default" staticMode /> },
  { id: 'resp-city-430', section: '5. Responsive Proofs', screenGroup: 'RESP', label: 'HMS-Cust/C03-SelectCity', state: 'selected (430×932)', width: 430, height: 932, render: () => <SelectCityScreen forcedState="selected" staticMode /> },
];

const FILTERS: Array<{ key: string; label: string }> = [
  { key: 'ALL', label: 'All (29)' },
  { key: 'C01', label: 'C01 Entry (6)' },
  { key: 'C03', label: 'C03 City (9)' },
  { key: 'C02', label: 'C02 Auth (10)' },
  { key: 'M2', label: 'M2 Placeholder (1)' },
  { key: 'RESP', label: 'Responsive (3)' },
];

export const FigmaExportViewScreen: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const screenFilter = params.get('screen') ?? 'ALL';

  const visible = useMemo(() => {
    if (screenFilter === 'ALL') return ARTBOARDS;
    return ARTBOARDS.filter((a) => a.screenGroup === screenFilter);
  }, [screenFilter]);

  const sections = useMemo(() => {
    const map = new Map<string, ArtboardSpec[]>();
    for (const a of visible) {
      const list = map.get(a.section) ?? [];
      list.push(a);
      map.set(a.section, list);
    }
    return Array.from(map.entries());
  }, [visible]);

  const selectFilter = (key: string) => {
    const next = new URLSearchParams(params);
    next.set('module', 'M1');
    if (key === 'ALL') {
      next.delete('screen');
    } else {
      next.set('screen', key);
    }
    setParams(next);
  };

  return (
    <div data-export-mode="static" className="min-h-dvh bg-[#0D0F16] text-[#F8FAFC]">
      <div className="mx-auto flex max-w-[1720px] flex-col gap-6 px-5 py-6">
        {/* External Review Header — outside every artboard frame */}
        <header className="flex flex-wrap items-start justify-between gap-4 rounded-[16px] border border-white/10 bg-[#12141D] p-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono-tabular inline-flex w-fit items-center gap-1.5 rounded-full border border-[#04BB49]/40 bg-[#04BB49]/12 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6EE79B]">
              data-export-mode="static" · Animations &amp; Timers Frozen
            </span>
            <h1 className="font-display m-0 text-[24px] font-bold leading-8 text-[#F8FAFC]">
              HuntMyShow Figma Export Canvas — Module 01 ({visible.length}/{ARTBOARDS.length})
            </h1>
            <p className="m-0 max-w-[740px] text-[13px] leading-5 text-[#94A3B8]">
              Renders the exact same React screen components as the live prototype inside named static artboards with editable HTML &amp; inline SVG icons for <code className="text-[#CBD5E1]">html.to.design</code>. Actual Figma import testing is queued for Gate 6 (not claimed complete yet).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/screen-directory"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-white/14 bg-[#1A1D2B] px-3.5 text-[13px] font-semibold text-[#F8FAFC] no-underline hover:border-white/30"
            >
              <List size={14} strokeWidth={2} aria-hidden="true" />
              Directory
            </Link>
            <Link
              to="/prototype?module=M1"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] bg-[#04BB49] px-3.5 text-[13px] font-semibold text-[#090A0F] no-underline hover:opacity-95"
            >
              <Play size={14} strokeWidth={2.2} aria-hidden="true" />
              Interactive Prototype
            </Link>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 border-t border-white/8 pt-3" role="tablist" aria-label="Filter artboards">
            {FILTERS.map((f) => {
              const active = screenFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectFilter(f.key)}
                  className={`min-h-[34px] cursor-pointer rounded-full border px-3 text-[12px] font-semibold transition-colors ${
                    active
                      ? 'border-[#04BB49] bg-[#04BB49] text-[#090A0F]'
                      : 'border-white/12 bg-[#1A1D2B] text-[#94A3B8] hover:border-white/25 hover:text-[#F8FAFC]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Named Static Artboards */}
        <main className="flex flex-col gap-10">
          {sections.map(([sectionTitle, list]) => (
            <section key={sectionTitle} className="flex flex-col gap-4">
              <h2 className="font-display m-0 border-b border-white/10 pb-2 text-[19px] font-bold text-[#F8FAFC]">
                {sectionTitle}
              </h2>
              <div className="flex flex-wrap items-start gap-7">
                {list.map((ab) => (
                  <figure key={ab.id} className="m-0 flex flex-col gap-2">
                    <figcaption className="flex items-center justify-between gap-2 px-1">
                      <span className="font-mono-tabular text-[11.5px] font-semibold text-[#F8FAFC]">{ab.label}</span>
                      <span className="font-mono-tabular text-[11px] text-[#94A3B8]">
                        {ab.state} · {ab.width}×{ab.height}
                      </span>
                    </figcaption>
                    <div className="rounded-[34px] bg-[#1E2128] p-[7px] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65),inset_0_0_0_1px_rgba(255,255,255,0.12)]">
                      <div
                        data-artboard={ab.id}
                        data-viewport={`${ab.width}x${ab.height}`}
                        className="hms-artboard-inner overflow-hidden rounded-[28px] bg-[#090A0F]"
                        style={{ width: ab.width, height: ab.height }}
                      >
                        {ab.render()}
                      </div>
                    </div>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};
