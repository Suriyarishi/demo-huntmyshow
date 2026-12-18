import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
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
import { AppStateProvider } from './state/AppStateContext';

export const App: React.FC = () => (
  <BrowserRouter>
    <AppStateProvider>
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
    </AppStateProvider>
  </BrowserRouter>
);

export default App;
