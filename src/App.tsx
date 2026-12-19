import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AndroidPhoneFrame } from './components/android-frame/AndroidPhoneFrame';
import { InspectorRail, type ActiveAppScreen } from './components/android-frame/InspectorRail';
import { ILLUSTRATIVE_CITIES } from './data/cities';
import {
  ILLUSTRATIVE_EVENTS,
  ILLUSTRATIVE_MOVIES,
  type CatalogEvent,
  type CatalogMovie,
} from './data/catalogM2';
import { SCREEN_META } from './data/moduleRegistry';
import { SplashOnboardingScreen } from './modules/m01-auth-city/SplashOnboardingScreen';
import { LoginOtpScreen } from './modules/m01-auth-city/LoginOtpScreen';
import { CitySelectionScreen } from './modules/m01-auth-city/CitySelectionScreen';
import { HomeScreen } from './modules/m02-discovery-home/HomeScreen';
import { MoviesScreen } from './modules/m02-discovery-home/MoviesScreen';
import { MovieDetailsScreen } from './modules/m02-discovery-home/MovieDetailsScreen';
import { EventsAttractionsScreen } from './modules/m02-discovery-home/EventsAttractionsScreen';
import { EventDetailsScreen } from './modules/m02-discovery-home/EventDetailsScreen';
import { SearchScreen } from './modules/m02-discovery-home/SearchScreen';
import { ProfileScreen } from './modules/m02-discovery-home/ProfileScreen';
import { BottomNavBar } from './modules/m02-discovery-home/components/BottomNavBar';
import {
  ModuleGateSheet,
  type GatePrompt,
} from './modules/m02-discovery-home/components/ModuleGateSheet';
import type { BottomTabId, City, EventCategory, UIPreviewState } from './types/huntmyshow';

const TAB_SCREENS = new Set<ActiveAppScreen>(['C04', 'C05', 'C07', 'C10']);

const GATE_PROMPTS: Record<string, GatePrompt> = {
  m3_movie: {
    moduleLabel: 'Module 3',
    screenRange: 'C11–C13',
    title: 'Showtimes & Interactive Seat Map',
    description:
      'Pick cinema, date, format/language, showtime, quantity, and zoom into a curved-screen interactive seat map with price zones and legend.',
  },
  m3_event: {
    moduleLabel: 'Module 3',
    screenRange: 'C11, C13–C14',
    title: 'Slots, Seat Map or GA Tiers',
    description:
      'Choose admission windows and either assigned seats (stadiums/theatre) or General/VIP standing tiers (concerts/museums/public events).',
  },
  offers: {
    moduleLabel: 'Module 5',
    screenRange: 'C18, C25',
    title: 'Offers, Coupons & Rewards',
    description:
      'Apply/remove eligible coupons, review terms & expiry, and claim post-booking rewards (without exposing internal sponsor source categories).',
  },
  wallet: {
    moduleLabel: 'Module 6',
    screenRange: 'C22–C24',
    title: 'Hunt Wallet & Recharge',
    description:
      'View separated Cash Balance vs Promotional Benefits, recharge history, receipts, and wallet checkout recovery paths.',
  },
  bookings: {
    moduleLabel: 'Module 7',
    screenRange: 'C26–C28',
    title: 'My Bookings & 3D Punch Ticket',
    description:
      'View upcoming, used, and cancelled passes featuring our signature tilted 3D ticket with physical punch-hole validation animation.',
  },
  gifts: {
    moduleLabel: 'Module 7',
    screenRange: 'C29–C30',
    title: 'Gift & Claim Tickets',
    description:
      'Transfer eligible tickets to friends with atomic ownership transfer so a gifted pass is never usable by both parties.',
  },
  maps: {
    moduleLabel: 'Module 8',
    screenRange: 'C33–C34',
    title: 'Google Maps & Cab Handoff',
    description:
      'Launch external Google Maps directions and prefilled third-party Uber/Ola cab handoff with graceful fallbacks.',
  },
  help: {
    moduleLabel: 'Module 8',
    screenRange: 'C31–C32',
    title: 'Support & Cancellations',
    description:
      'Booking-based FAQs, lost-ticket help, gifting support, and itemized cancellation/refund breakdowns.',
  },
  legal: {
    moduleLabel: 'Module 8',
    screenRange: 'C32',
    title: 'Legal & Policy Templates',
    description:
      'Terms of service, privacy notice, and venue refund/cancellation templates.',
  },
};

export function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveAppScreen>('C04');
  const [prevScreen, setPrevScreen] = useState<ActiveAppScreen>('C04');
  const [previewState, setPreviewState] = useState<UIPreviewState>('default');
  const [selectedCity, setSelectedCity] = useState<City>(ILLUSTRATIVE_CITIES[0]);
  const [authenticatedPhone, setAuthenticatedPhone] = useState<string | null>(null);

  // Module 2 navigation context
  const [selectedMovie, setSelectedMovie] = useState<CatalogMovie>(ILLUSTRATIVE_MOVIES[0]);
  const [selectedEvent, setSelectedEvent] = useState<CatalogEvent>(ILLUSTRATIVE_EVENTS[0]);
  const [eventCatInit, setEventCatInit] = useState<'all' | EventCategory>('all');
  const [gatePrompt, setGatePrompt] = useState<GatePrompt | null>(null);

  // Studio Inspector Controls
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showSafeArea, setShowSafeArea] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [zoomMode, setZoomMode] = useState<'fit' | '100%'>('fit');
  const [fitScale, setFitScale] = useState(0.84);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setReducedMotion(true);
  }, []);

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
  const screenMeta = useMemo(() => SCREEN_META[activeScreen], [activeScreen]);

  const navigate = (next: ActiveAppScreen) => {
    setGatePrompt(null);
    setPrevScreen(activeScreen);
    setPreviewState('default');
    setActiveScreen(next);
  };

  const handleReset = () => {
    setAuthenticatedPhone(null);
    setSelectedCity(ILLUSTRATIVE_CITIES[0]);
    setSelectedMovie(ILLUSTRATIVE_MOVIES[0]);
    setSelectedEvent(ILLUSTRATIVE_EVENTS[0]);
    setEventCatInit('all');
    setGatePrompt(null);
    setPreviewState('default');
    setActiveScreen('C04');
  };

  const activeTab: BottomTabId =
    activeScreen === 'C05' || activeScreen === 'C06'
      ? 'movies'
      : activeScreen === 'C07' || activeScreen === 'C08'
        ? 'events'
        : activeScreen === 'C10'
          ? 'profile'
          : 'home';

  const handleSelectTab = (tab: BottomTabId) => {
    if (tab === 'home') navigate('C04');
    else if (tab === 'movies') navigate('C05');
    else if (tab === 'events') {
      setEventCatInit('all');
      navigate('C07');
    } else if (tab === 'bookings') {
      setGatePrompt(GATE_PROMPTS.bookings);
    } else if (tab === 'profile') {
      navigate('C10');
    }
  };

  const showBottomTabs = TAB_SCREENS.has(activeScreen);
  const darkSplashStatusBar = activeScreen === 'C01' && previewState === 'loading';

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen lg:h-screen w-full flex flex-col lg:flex-row studio-backdrop lg:overflow-hidden">
        <InspectorRail
          collapsed={railCollapsed}
          onToggleCollapse={() => setRailCollapsed((c) => !c)}
          activeScreen={activeScreen}
          onSelectScreen={navigate}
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
          onResetDemo={handleReset}
        />

        {/* Center Android Studio Stage */}
        <main className="flex-1 min-w-0 flex flex-col items-center justify-center p-4 lg:p-6 overflow-auto">
          <div className="mb-3 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#E6EAEF] shadow-[0_4px_12px_-6px_rgba(14,20,27,0.12)] text-[12px] text-[#4A5568]">
            <span
              className="px-1.5 py-0.5 rounded-[6px] bg-[#04BB49] text-white text-[10.5px] font-bold"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {activeScreen}
            </span>
            <span className="font-semibold text-[#0E141B]">{screenMeta.title}</span>
            <span className="text-[#CBD5E1]">|</span>
            <span className="tabular-nums font-medium text-[#64748B]">
              {selectedCity.name} · 412×915 · {Math.round(effectiveScale * 100)}%
            </span>
          </div>

          <AndroidPhoneFrame
            scale={effectiveScale}
            showGrid={showGrid}
            showSafeArea={showSafeArea}
            darkStatusBar={darkSplashStatusBar}
          >
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeScreen}-${previewState === 'loading' && activeScreen === 'C01' ? 'splash' : 'view'}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 min-h-0 flex flex-col overflow-hidden"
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
                      onBack={() => navigate(prevScreen === 'C10' ? 'C10' : 'C01')}
                      onAuthenticated={(phone) => {
                        setAuthenticatedPhone(phone);
                        navigate(prevScreen === 'C10' ? 'C10' : 'C03');
                      }}
                      onContinueGuest={() => navigate('C03')}
                    />
                  )}
                  {activeScreen === 'C03' && (
                    <CitySelectionScreen
                      selectedCityId={selectedCity.id}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => navigate(prevScreen === 'C01' || prevScreen === 'C02' ? prevScreen : 'C04')}
                      onConfirmCity={(city) => {
                        setSelectedCity(city);
                        navigate('C04');
                      }}
                    />
                  )}

                  {activeScreen === 'C04' && (
                    <HomeScreen
                      city={selectedCity}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onChangeCity={() => navigate('C03')}
                      onOpenSearch={() => navigate('C09')}
                      onOpenMoviesTab={() => navigate('C05')}
                      onOpenEventsTab={(cat) => {
                        setEventCatInit(cat ?? 'all');
                        navigate('C07');
                      }}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06');
                      }}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08');
                      }}
                      onOpenOffersGate={() => setGatePrompt(GATE_PROMPTS.offers)}
                    />
                  )}
                  {activeScreen === 'C05' && (
                    <MoviesScreen
                      city={selectedCity}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06');
                      }}
                      onOpenSearch={() => navigate('C09')}
                    />
                  )}
                  {activeScreen === 'C06' && (
                    <MovieDetailsScreen
                      movie={selectedMovie}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => navigate(prevScreen === 'C04' || prevScreen === 'C09' ? prevScreen : 'C05')}
                      onBookTickets={() => setGatePrompt(GATE_PROMPTS.m3_movie)}
                      onOpenOffersGate={() => setGatePrompt(GATE_PROMPTS.offers)}
                    />
                  )}
                  {activeScreen === 'C07' && (
                    <EventsAttractionsScreen
                      key={`ev-${eventCatInit}`}
                      city={selectedCity}
                      initialCategory={eventCatInit}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08');
                      }}
                      onOpenSearch={() => navigate('C09')}
                      onChangeCity={() => navigate('C03')}
                    />
                  )}
                  {activeScreen === 'C08' && (
                    <EventDetailsScreen
                      event={selectedEvent}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => navigate(prevScreen === 'C04' || prevScreen === 'C09' ? prevScreen : 'C07')}
                      onBookNow={() => setGatePrompt(GATE_PROMPTS.m3_event)}
                      onOpenMapsGate={() => setGatePrompt(GATE_PROMPTS.maps)}
                    />
                  )}
                  {activeScreen === 'C09' && (
                    <SearchScreen
                      previewState={previewState}
                      onBack={() => navigate(prevScreen === 'C09' ? 'C04' : prevScreen)}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06');
                      }}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08');
                      }}
                      onSelectVenue={() => setGatePrompt(GATE_PROMPTS.maps)}
                    />
                  )}
                  {activeScreen === 'C10' && (
                    <ProfileScreen
                      city={selectedCity}
                      authenticatedPhone={authenticatedPhone}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onChangeCity={() => navigate('C03')}
                      onSignIn={() => navigate('C02')}
                      onLogout={() => {
                        setAuthenticatedPhone(null);
                        navigate('C01');
                      }}
                      onOpenGate={(kind) => setGatePrompt(GATE_PROMPTS[kind])}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {showBottomTabs && (
                <BottomNavBar
                  activeTab={activeTab}
                  onSelectTab={handleSelectTab}
                  reducedMotion={reducedMotion}
                />
              )}

              <ModuleGateSheet
                gate={gatePrompt}
                onClose={() => setGatePrompt(null)}
                reducedMotion={reducedMotion}
              />
            </div>
          </AndroidPhoneFrame>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
