import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import citiesData from '../data/mock/cities.mock.json';

export const SESSION_KEY = 'hms.session.v1';
export const CITY_KEY = 'hms.city.v1';
export const DRAFT_KEY = 'hms.draft.v1';

/** Illustrative mock valid OTP code (documented ONLY inside /prototype bezel, never in URLs) */
export const MOCK_DEMO_OTP = '123456';
export const MOCK_RESEND_COOLDOWN_SEC = 30;
export const MOCK_HOLD_DURATION_MS = 4 * 60 * 1000;

export interface CityRecord {
  id: string;
  name: string;
  state: string;
  popular: boolean;
}

export interface SessionState {
  onboardingSeen: boolean;
  guestFlag: boolean;
  isAuthenticated: boolean;
  userId: string | null;
  maskedPhone: string | null;
}

export interface SavedCityState {
  cityId: string;
  cityName: string;
  state: string;
  updatedAt: number;
}

export interface MockDraftState {
  showTitle: string;
  seats: string[];
  holdExpiresAt: number;
}

export interface ActiveOtpChallenge {
  maskedPhone: string;
  expiresAt: number;
  resendAvailableAt: number;
  attempts: number;
  context: 'optional' | 'checkout';
  returnTo: string;
}

export type GpsOutcome = 'suggest-madurai' | 'denied' | 'unavailable';

interface AppContextValue {
  cities: CityRecord[];
  session: SessionState;
  savedCity: SavedCityState | null;
  suggestedCity: CityRecord | null;
  draft: MockDraftState | null;
  otpChallenge: ActiveOtpChallenge | null;
  demoOffline: boolean;
  demoGpsOutcome: GpsOutcome;
  setDemoOffline: (v: boolean) => void;
  setDemoGpsOutcome: (v: GpsOutcome) => void;
  markOnboardingSeen: () => void;
  enterAsGuest: () => void;
  confirmCity: (city: CityRecord) => void;
  setSuggestedCity: (city: CityRecord | null) => void;
  startOtpChallenge: (rawPhone: string, context: 'optional' | 'checkout', returnTo: string) => { ok: boolean; error?: string; rateLimited?: boolean };
  resendOtpChallenge: () => { ok: boolean; error?: string; rateLimited?: boolean };
  verifyOtpCode: (code: string) => { status: 'verified' | 'invalid' | 'expired' | 'rate-limited' | 'no-challenge'; error?: string };
  clearOtpChallenge: () => void;
  logout: () => void;
  ensureMockCheckoutDraft: (expired?: boolean) => MockDraftState;
  resetDemo: () => void;
}

const defaultSession: SessionState = {
  onboardingSeen: false,
  guestFlag: true,
  isAuthenticated: false,
  userId: null,
  maskedPhone: null,
};

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(storage: Storage, key: string, val: unknown): void {
  try {
    storage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage quota errors in restricted sandboxes
  }
}

const AppStateContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cities = citiesData.cities as CityRecord[];

  const [session, setSession] = useState<SessionState>(() => readJson<SessionState>(localStorage, SESSION_KEY) ?? defaultSession);
  const [savedCity, setSavedCity] = useState<SavedCityState | null>(() => readJson<SavedCityState>(localStorage, CITY_KEY));
  const [draft, setDraft] = useState<MockDraftState | null>(() => readJson<MockDraftState>(sessionStorage, DRAFT_KEY));
  const [suggestedCity, setSuggestedCity] = useState<CityRecord | null>(null);
  const [otpChallenge, setOtpChallenge] = useState<ActiveOtpChallenge | null>(null);
  const [demoOffline, setDemoOffline] = useState(false);
  const [demoGpsOutcome, setDemoGpsOutcome] = useState<GpsOutcome>('suggest-madurai');

  useEffect(() => {
    writeJson(localStorage, SESSION_KEY, session);
  }, [session]);

  useEffect(() => {
    if (savedCity) {
      writeJson(localStorage, CITY_KEY, savedCity);
    } else {
      try { localStorage.removeItem(CITY_KEY); } catch { /* noop */ }
    }
  }, [savedCity]);

  useEffect(() => {
    if (draft) {
      writeJson(sessionStorage, DRAFT_KEY, draft);
    } else {
      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* noop */ }
    }
  }, [draft]);

  const markOnboardingSeen = useCallback(() => {
    setSession((prev) => ({ ...prev, onboardingSeen: true }));
  }, []);

  const enterAsGuest = useCallback(() => {
    setSession((prev) => ({ ...prev, onboardingSeen: true, guestFlag: true }));
  }, []);

  const confirmCity = useCallback((city: CityRecord) => {
    setSavedCity({ cityId: city.id, cityName: city.name, state: city.state, updatedAt: Date.now() });
    setSuggestedCity(null);
  }, []);

  const startOtpChallenge = useCallback(
    (rawPhone: string, context: 'optional' | 'checkout', returnTo: string) => {
      const cleaned = rawPhone.replace(/[\s-]/g, '');
      if (!/^[6-9]\d{9}$/.test(cleaned)) {
        return { ok: false, error: 'Enter a valid 10-digit Indian mobile number (starts with 6–9).' };
      }
      const masked = `+91 ••••• ${cleaned.slice(-5)}`;
      const now = Date.now();
      const prevAttempts = otpChallenge?.maskedPhone === masked ? otpChallenge.attempts : 0;
      if (prevAttempts >= 4 && otpChallenge && now < otpChallenge.resendAvailableAt) {
        return { ok: false, rateLimited: true, error: 'Too many attempts. Please wait before requesting another code.' };
      }
      setOtpChallenge({
        maskedPhone: masked,
        expiresAt: now + 2 * 60 * 1000,
        resendAvailableAt: now + MOCK_RESEND_COOLDOWN_SEC * 1000,
        attempts: prevAttempts,
        context,
        returnTo,
      });
      return { ok: true };
    },
    [otpChallenge]
  );

  const resendOtpChallenge = useCallback(() => {
    if (!otpChallenge) return { ok: false, error: 'No active verification session.' };
    const now = Date.now();
    if (now < otpChallenge.resendAvailableAt) {
      return { ok: false, rateLimited: true, error: 'Please wait for the cooldown timer before resending.' };
    }
    setOtpChallenge({
      ...otpChallenge,
      expiresAt: now + 2 * 60 * 1000,
      resendAvailableAt: now + MOCK_RESEND_COOLDOWN_SEC * 1000,
      attempts: 0,
    });
    return { ok: true };
  }, [otpChallenge]);

  const verifyOtpCode = useCallback(
    (code: string) => {
      if (!otpChallenge) return { status: 'no-challenge' as const };
      const now = Date.now();
      if (otpChallenge.attempts >= 3) {
        return { status: 'rate-limited' as const, error: 'Too many attempts. Please wait before requesting another demo code.' };
      }
      if (now > otpChallenge.expiresAt) {
        return { status: 'expired' as const, error: 'This demo code has expired. Request a new code to continue.' };
      }
      if (!/^\d{6}$/.test(code) || code !== MOCK_DEMO_OTP) {
        setOtpChallenge({ ...otpChallenge, attempts: otpChallenge.attempts + 1 });
        return { status: 'invalid' as const, error: "That code doesn't match the demo OTP. Try again." };
      }
      setSession((prev) => ({
        ...prev,
        onboardingSeen: true,
        guestFlag: false,
        isAuthenticated: true,
        userId: 'usr-demo-01',
        maskedPhone: otpChallenge.maskedPhone,
      }));
      return { status: 'verified' as const };
    },
    [otpChallenge]
  );

  const clearOtpChallenge = useCallback(() => {
    setOtpChallenge(null);
  }, []);

  const logout = useCallback(() => {
    setSession((prev) => ({ ...prev, guestFlag: true, isAuthenticated: false, userId: null, maskedPhone: null }));
    setOtpChallenge(null);
  }, []);

  const ensureMockCheckoutDraft = useCallback((expired = false) => {
    const next: MockDraftState = {
      showTitle: 'Neon Horizon (Sample IMAX)',
      seats: ['F10', 'F11'],
      holdExpiresAt: expired ? Date.now() - 5000 : Date.now() + MOCK_HOLD_DURATION_MS,
    };
    setDraft(next);
    return next;
  }, []);

  const resetDemo = useCallback(() => {
    setSession(defaultSession);
    setSavedCity(null);
    setSuggestedCity(null);
    setOtpChallenge(null);
    setDraft(null);
    setDemoOffline(false);
    setDemoGpsOutcome('suggest-madurai');
    try {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(CITY_KEY);
      sessionStorage.removeItem(DRAFT_KEY);
    } catch { /* noop */ }
  }, []);

  // Same-origin bridge so the desktop /prototype review bezel can toggle mock simulation states cleanly
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; cmd?: string; value?: unknown } | null;
      if (!data || data.type !== 'HMS_PROTO_CMD') return;
      if (data.cmd === 'set-offline' && typeof data.value === 'boolean') {
        setDemoOffline(data.value);
      } else if (
        data.cmd === 'set-gps' &&
        (data.value === 'suggest-madurai' || data.value === 'denied' || data.value === 'unavailable')
      ) {
        setDemoGpsOutcome(data.value);
      } else if (data.cmd === 'set-draft') {
        ensureMockCheckoutDraft(data.value === 'expired');
      } else if (data.cmd === 'reset') {
        resetDemo();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [ensureMockCheckoutDraft, resetDemo]);

  return (
    <AppStateContext.Provider
      value={{
        cities,
        session,
        savedCity,
        suggestedCity,
        draft,
        otpChallenge,
        demoOffline,
        demoGpsOutcome,
        setDemoOffline,
        setDemoGpsOutcome,
        markOnboardingSeen,
        enterAsGuest,
        confirmCity,
        setSuggestedCity,
        startOtpChallenge,
        resendOtpChallenge,
        verifyOtpCode,
        clearOtpChallenge,
        logout,
        ensureMockCheckoutDraft,
        resetDemo,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
