import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { GuestEntryScreen } from './screens/m01/GuestEntryScreen';
import { LocationPermissionScreen } from './screens/m01/LocationPermissionScreen';
import { LoginScreen } from './screens/m01/LoginScreen';
import { OnboardingScreen } from './screens/m01/OnboardingScreen';
import { SelectCityScreen } from './screens/m01/SelectCityScreen';
import { SplashScreen } from './screens/m01/SplashScreen';
import { VerifyOtpScreen } from './screens/m01/VerifyOtpScreen';
import { HomePlaceholderScreen } from './screens/placeholders/HomePlaceholderScreen';
import { FigmaExportViewScreen } from './screens/review/FigmaExportViewScreen';
import { PrototypeViewScreen } from './screens/review/PrototypeViewScreen';
import { ScreenDirectoryScreen } from './screens/review/ScreenDirectoryScreen';
import { NotFoundScreen } from './screens/system/NotFoundScreen';
import { AppStateProvider, useAppState } from './state/AppStateContext';

const RELOAD_EXEMPT_PATHS = new Set([
  '/',
  '/splash',
  '/screen-directory',
  '/prototype',
  '/figma-export',
]);

function isBrowserReload(): boolean {
  try {
    const entries = performance.getEntriesByType('navigation');
    if (entries.length > 0) {
      const nav = entries[0] as PerformanceNavigationTiming;
      return nav.type === 'reload';
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Auth-aware refresh guard:
 * - Logged-out users pressing browser Refresh on customer routes restart fresh from /splash.
 * - Logged-in users (session.isAuthenticated) stay on the exact same page across Refresh.
 * - Internal UX review views (/screen-directory, /prototype, /figma-export) and explicit ?state= preview URLs stay intact.
 */
const AuthRefreshGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session } = useAppState();
  const location = useLocation();
  const [consumed, setConsumed] = useState(false);

  const hasPreviewState = new URLSearchParams(location.search).has('state');
  const shouldRestartAtSplash =
    !consumed &&
    isBrowserReload() &&
    !session.isAuthenticated &&
    !RELOAD_EXEMPT_PATHS.has(location.pathname) &&
    !hasPreviewState;

  useEffect(() => {
    if (!shouldRestartAtSplash) {
      setConsumed(true);
    }
  }, [shouldRestartAtSplash]);

  if (shouldRestartAtSplash) {
    return <Navigate to="/splash" replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => (
  <BrowserRouter>
    <AppStateProvider>
      <AuthRefreshGuard>
        <Routes>
          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/splash" replace />} />

          {/* Module 01 — Guest Entry & City Setup (C01–C03) */}
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/guest-entry" element={<GuestEntryScreen />} />
          <Route path="/location-permission" element={<LocationPermissionScreen />} />
          <Route path="/select-city" element={<SelectCityScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/verify-otp" element={<VerifyOtpScreen />} />

          {/* Module 02 transition placeholder ONLY (Module 02 not started) */}
          <Route path="/home" element={<HomePlaceholderScreen />} />

          {/* Internal UX Review Views (outside customer navigation) */}
          <Route path="/screen-directory" element={<ScreenDirectoryScreen />} />
          <Route path="/prototype" element={<PrototypeViewScreen />} />
          <Route path="/figma-export" element={<FigmaExportViewScreen />} />

          {/* Custom 404 fallback */}
          <Route path="*" element={<NotFoundScreen />} />
        </Routes>
      </AuthRefreshGuard>
    </AppStateProvider>
  </BrowserRouter>
);

export default App;
