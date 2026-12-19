import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AndroidPhoneFrame } from './components/android-frame/AndroidPhoneFrame';
import { InspectorRail } from './components/android-frame/InspectorRail';
import { ILLUSTRATIVE_CITIES } from './data/cities';
import { M1_SCREEN_META } from './data/moduleRegistry';
import { SplashOnboardingScreen } from './modules/m01-auth-city/SplashOnboardingScreen';
import { LoginOtpScreen } from './modules/m01-auth-city/LoginOtpScreen';
import { CitySelectionScreen } from './modules/m01-auth-city/CitySelectionScreen';
import { M1CompleteCard } from './modules/m01-auth-city/M1CompleteCard';
import type { City, UIPreviewState } from './types/huntmyshow';

type ActiveM1Screen = 'C01' | 'C02' | 'C03' | 'M1_DONE';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveM1Screen>('C01');
  const [previewState, setPreviewState] = useState<UIPreviewState>('default');
  const [selectedCity, setSelectedCity] = useState<City>(ILLUSTRATIVE_CITIES[0]);
  const [authenticatedPhone, setAuthenticatedPhone] = useState<string | null>(null);

  // Studio Inspector Controls
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showSafeArea, setShowSafeArea] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [zoomMode, setZoomMode] = useState<'fit' | '100%'>('fit');
  const [fitScale, setFitScale] = useState(0.84);

  // Detect OS prefers-reduced-motion on first mount
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setReducedMotion(true);
  }, []);

  // Auto-fit Android 436x939 outer shell smoothly inside browser viewport
  useEffect(() => {
    const computeScale = () => {
      const availH = window.innerHeight - 56;
      const availW = window.innerWidth - (railCollapsed || window.innerWidth < 1024 ? 48 : 400);
      const scaleH = availH / 939;
      const scaleW = availW / 436;
      const next = Math.max(0.56, Math.min(1, Math.min(scaleH, scaleW)));
      setFitScale(Number(next.toFixed(3)));
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, [railCollapsed]);

  const effectiveScale = zoomMode === '100%' ? 1 : fitScale;

  const metaKey: 'C01' | 'C02' | 'C03' =
    activeScreen === 'M1_DONE' ? 'C03' : activeScreen;
  const screenMeta = useMemo(() => M1_SCREEN_META[metaKey], [metaKey]);

  const navigate = (screen: ActiveM1Screen) => {
    setPreviewState('default');
    setActiveScreen(screen);
  };

  const resetM1 = () => {
    setAuthenticatedPhone(null);
    setSelectedCity(ILLUSTRATIVE_CITIES[0]);
    setPreviewState('default');
    setActiveScreen('C01');
  };

  const darkSplashStatusBar = activeScreen === 'C01' && previewState === 'loading';

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen lg:h-screen w-full flex flex-col lg:flex-row studio-backdrop lg:overflow-hidden">
        <InspectorRail
          collapsed={railCollapsed}
          onToggleCollapse={() => setRailCollapsed((c) => !c)}
          activeScreen={activeScreen}
          onSelectScreen={(s) => navigate(s)}
          previewState={previewState}
          onChangeState={setPreviewState}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid((g) => !g)}
          showSafeArea={showSafeArea}
          onToggleSafeArea={() => setShowSafeArea((s) => !s)}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((m) => !m)}
          zoomMode={zoomMode}
          onChangeZoom={setZoomMode}
          screenMeta={screenMeta}
          onResetDemo={resetM1}
        />

        {/* Center Android Studio Stage */}
        <main className="flex-1 min-w-0 flex flex-col items-center justify-center p-4 lg:p-6 overflow-auto">
          {/* Subtle Stage Caption Pill */}
          <div className="mb-3 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#E6EAEF] shadow-[0_4px_12px_-6px_rgba(14,20,27,0.12)] text-[12px] text-[#4A5568]">
            <span
              className="px-1.5 py-0.5 rounded-[6px] bg-[#04BB49] text-white text-[10.5px] font-bold"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {activeScreen === 'M1_DONE' ? 'M1 ✓' : activeScreen}
            </span>
            <span className="font-semibold text-[#0E141B]">
              {activeScreen === 'M1_DONE'
                ? 'Module 1 Complete · Ready for M2'
                : screenMeta.title}
            </span>
            <span className="text-[#CBD5E1]">|</span>
            <span className="tabular-nums font-medium text-[#64748B]">
              412 × 915 dp · {Math.round(effectiveScale * 100)}%
            </span>
          </div>

          <AndroidPhoneFrame
            scale={effectiveScale}
            showGrid={showGrid}
            showSafeArea={showSafeArea}
            darkStatusBar={darkSplashStatusBar}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeScreen}-${previewState === 'loading' && activeScreen === 'C01' ? 'splash' : 'main'}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 min-h-0 flex flex-col"
              >
                {activeScreen === 'C01' && (
                  <SplashOnboardingScreen
                    previewState={previewState}
                    reducedMotion={reducedMotion}
                    onStartLogin={() => navigate('C02')}
                    onBrowseGuest={() => navigate('C03')}
                  />
                )}
                {activeScreen === 'C02' && (
                  <LoginOtpScreen
                    previewState={previewState}
                    reducedMotion={reducedMotion}
                    onBack={() => navigate('C01')}
                    onAuthenticated={(phone) => {
                      setAuthenticatedPhone(phone);
                      navigate('C03');
                    }}
                    onContinueGuest={() => navigate('C03')}
                  />
                )}
                {activeScreen === 'C03' && (
                  <CitySelectionScreen
                    selectedCityId={selectedCity.id}
                    previewState={previewState}
                    reducedMotion={reducedMotion}
                    onBack={() => navigate('C01')}
                    onConfirmCity={(city) => {
                      setSelectedCity(city);
                      navigate('M1_DONE');
                    }}
                  />
                )}
                {activeScreen === 'M1_DONE' && (
                  <M1CompleteCard
                    city={selectedCity}
                    authenticatedPhone={authenticatedPhone}
                    reducedMotion={reducedMotion}
                    onChangeCity={() => navigate('C03')}
                    onOpenLogin={() => navigate('C02')}
                    onRestartM1={resetM1}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </AndroidPhoneFrame>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
