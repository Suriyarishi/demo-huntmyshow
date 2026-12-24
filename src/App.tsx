import { latestBooking, resetCheckout } from './modules/m05-checkout/model'
import { Checkout, isCheckout } from './modules/m05-checkout/Checkout'
import { FoodFlow } from './modules/m04-food/FoodFlow'
import { Booking } from './modules/m03-booking/Booking'
import {studio, readCity, readScreen, screenPath} from './routes';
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

const initial = readScreen()
export function App() {
  const [bookingItem, setBookingItem] = useState<CatalogMovie | CatalogEvent>(initial.item ?? ILLUSTRATIVE_MOVIES[0])
  const [missing, setMissing] = useState(initial.missing)
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth)
  // Keep the inspector independent of /prototype so shared screen links still work.
  const compact = viewportWidth < 600
  const showInspector = studio || !compact || window.matchMedia('(pointer: fine)').matches
  const [searchText, setSearchText] = useState<string>(history.state?.term || '')
  const [searchScope, setSearchScope] = useState<'all'|'movies'|'events'|'venues'>(history.state?.scope || 'all')
  const [otpOpen, setOtpOpen] = useState(false)
  const [introStep, setIntroStep] = useState<number>(history.state?.slide ?? 0)
  const [activeScreen, setActiveScreen] = useState<ActiveAppScreen>(initial.screen);
  const [prevScreen, setPrevScreen] = useState<ActiveAppScreen>(history.state?.from || 'C04');
  const [previewState, setPreviewState] = useState<UIPreviewState>('default');
  const [selectedCity, setSelectedCity] = useState<City>(readCity);
  const [authenticatedPhone, setAuthenticatedPhone] = useState<string | null>(null);

  // Module 2 navigation context
  const [selectedMovie, setSelectedMovie] = useState<CatalogMovie>(initial.movie ?? ILLUSTRATIVE_MOVIES[0]);
  const [selectedEvent, setSelectedEvent] = useState<CatalogEvent>(initial.event ?? ILLUSTRATIVE_EVENTS[0]);
  const [eventCatInit, setEventCatInit] = useState<'all' | EventCategory>(history.state?.initialCategory || 'all');
  const [gatePrompt, setGatePrompt] = useState<GatePrompt | null>(null);

  // Studio Inspector Controls
  const [railCollapsed, setRailCollapsed] = useState(compact);
  const [showGrid, setShowGrid] = useState(false);
  const [showSafeArea, setShowSafeArea] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [zoomMode, setZoomMode] = useState<'fit' | '100%'>('fit');
  const [fitScale, setFitScale] = useState(0.84);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, []);

  useEffect(() => {
    const computeScale = () => {
      const width = window.innerWidth
      setViewportWidth(width)
      const narrow = width < 600
      const availH = window.innerHeight - (narrow ? 132 : railCollapsed ? 176 : 120)
      const sidebar = railCollapsed || narrow ? 0 : width < 768 ? 294 : 348
      const availW = width - sidebar - (width < 768 ? 32 : 48)
      const scaleH = availH / 939;
      const scaleW = availW / 436;
      const next = Math.max(0.56, Math.min(1, Math.min(scaleH, scaleW)));
      setFitScale(Number(next.toFixed(3)));
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, [railCollapsed]);

  useEffect(() => {
    if (!showInspector) {
      setPreviewState('default')
      setShowGrid(false)
      setShowSafeArea(false)
      setZoomMode('fit')
    }
  }, [showInspector])

  const effectiveScale = zoomMode === '100%' ? 1 : fitScale;
  const screenMeta = useMemo(() => SCREEN_META[activeScreen], [activeScreen]);

  useEffect(() => {
    if (location.pathname === '/' || location.pathname === '/verify-otp') {
      history.replaceState({}, '', screenPath(initial.screen))
    }
    const restore = () => {
      if (location.pathname === '/verify-otp') history.replaceState(history.state, '', '/login')
      const route = readScreen()
      if (route.item) setBookingItem(route.item)
      setMissing(route.missing)
      if (route.screen === 'C01') setIntroStep(history.state?.slide ?? 0)
      setGatePrompt(null)
      setPreviewState('default')
      setOtpOpen(false)
      setPrevScreen(history.state?.from || 'C04')
      if (route.movie) setSelectedMovie(route.movie)
      if (route.event) setSelectedEvent(route.event)
      if (route.screen === 'C07') setEventCatInit(history.state?.initialCategory || 'all')
      if (route.screen === 'C09') {
        setSearchText(history.state?.term || '')
        setSearchScope(history.state?.scope || 'all')
      }
      setActiveScreen(route.screen)
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  useEffect(() => {
    document.title = screenMeta.title + ' · HuntMyShow'
  }, [screenMeta])
  const navigate = (next: ActiveAppScreen, id = '', replace = false) => {
    if(next==='C01') setIntroStep(0)
    if (next === 'C06' && !id) id = selectedMovie.id
    if (next === 'C08' && !id) id = selectedEvent.id
    if (['C11','C12','C13','C14','C15','C16','C17', 'C18', 'C19', 'C20', 'C21', 'C22', 'C23', 'C24', 'C25'].includes(next)) {
      const item = [...ILLUSTRATIVE_MOVIES,...ILLUSTRATIVE_EVENTS].find(it=>it.id===id)
        ?? (next==='C14' ? ILLUSTRATIVE_EVENTS[0] : ILLUSTRATIVE_MOVIES[0])
      id = item.id
      setBookingItem(item)
      if (item.kind === 'movie') setSelectedMovie(item)
      else setSelectedEvent(item)
    }
    const url = screenPath(next, id)
    if (url !== location.pathname + location.search) {
      history[replace ? 'replaceState' : 'pushState']({from: activeScreen}, '', url)
    }
    setMissing(false)
    setOtpOpen(false)
    if (next === 'C09' && activeScreen !== 'C06' && activeScreen !== 'C08') {
      setSearchText('')
      const scope = activeScreen==='C05' ? 'movies' : activeScreen==='C07' ? 'events' : 'all'
      setSearchScope(scope)
      history.replaceState({...history.state, scope}, '')
    }
    setGatePrompt(null);
    setPrevScreen(activeScreen);
    setPreviewState('default');
    setActiveScreen(next);
  };

  function browseOffers() {
    navigate('C18', selectedMovie.id)
    history.replaceState({...history.state, browse:true}, '')
  }

  // Swiping changes the current URL, keeping Back tied to the original list.
  const swipeDetail = (item:CatalogMovie|CatalogEvent) => {
    const focusSkip=document.activeElement?.matches('.film-skip:focus-visible')
      ? document.activeElement.classList.contains('next')?'next':'prev' : null
    const screen=item.kind==='movie'?'C06':'C08'
    history.replaceState({from:history.state?.from,focusSkip},'',screenPath(screen,item.id))
    if(item.kind==='movie')setSelectedMovie(item)
    else setSelectedEvent(item)
  }

  const back = (fallback: ActiveAppScreen) => {
    if (history.state?.from) history.back()
    else navigate(fallback, '', true)
  }
  const handleReset = () => {
    resetCheckout()
    setIntroStep(0)
    try { localStorage.removeItem('hunt.city') } catch { /* session only */ }
    navigate('C04', '', true)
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
  const darkSplashStatusBar = (activeScreen === 'C01' && previewState === 'loading') || activeScreen === 'C06';

  const Frame = !showInspector ? MobileFrame : AndroidPhoneFrame
  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div data-studio={showInspector} className={`h-dvh w-full flex studio-backdrop overflow-hidden ${compact || railCollapsed ? 'flex-col' : 'flex-row'}`}>
        {showInspector && <InspectorRail
          collapsed={railCollapsed}
          onToggleCollapse={() => setRailCollapsed((c) => !c)}
          activeScreen={activeScreen}
          onSelectScreen={screen => { navigate(screen); if (compact) setRailCollapsed(true) }}
          previewState={previewState}
          onChangeState={state => { setPreviewState(state); if (compact) setRailCollapsed(true) }}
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
        />}

        {/* Center Android Studio Stage */}
        <main inert={compact && showInspector && !railCollapsed} className="flex-1 min-w-0 min-h-0 flex flex-col items-center justify-center-safe p-4 lg:p-6 overflow-auto">
          {showInspector && <div className="mb-3 shrink-0 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#E6EAEF] shadow-[0_4px_12px_-6px_rgba(14,20,27,0.12)] text-[12px] text-[#4A5568]">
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
          </div>}

          <Frame
            scale={effectiveScale}
            showGrid={showGrid}
            showSafeArea={showSafeArea}
            darkStatusBar={darkSplashStatusBar}
          >
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
              {missing && <div className="absolute inset-0 z-50 bg-white grid place-content-center text-center p-6"><h1 className="text-2xl font-bold">Page unavailable</h1><button className="mt-6 rounded-xl p-3 hunt-cta-primary" onClick={() => navigate('C04','',true)}>Go home</button></div>}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeScreen}-${previewState === 'loading' && activeScreen === 'C01' ? 'splash' : 'view'}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="hms-scene flex-1 min-h-0 flex flex-col overflow-hidden"
                  data-screen={activeScreen} data-still={reducedMotion}
                >
                  {activeScreen === 'C01' && (
                    <SplashOnboardingScreen slideIdx={introStep} setSlideIdx={slide=>{setIntroStep(slide);history.replaceState({...history.state,slide},'')}}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onStartLogin={() => navigate('C02')}
                      onBrowseGuest={() => navigate('C03')}
                    />
                  )}
                  {activeScreen === 'C02' && (
                    <LoginOtpScreen otpOpen={otpOpen} onStep={(step) => {
                        setOtpOpen(step === 'otp')
                        if (!studio) history.replaceState(history.state, '', step === 'otp' ? '/verify-otp' : '/login')
                      }}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => back('C04')}
                      onAuthenticated={(phone) => {
                        setAuthenticatedPhone(phone);
                        if (prevScreen === 'C10') back('C10')
                        else navigate('C03', '', true);
                      }}
                      onContinueGuest={() => prevScreen==='C10' ? back('C10') : navigate('C03','',true)}
                    />
                  )}
                  {activeScreen === 'C03' && (
                    <CitySelectionScreen
                      selectedCityId={selectedCity.id}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => back('C04')}
                      onConfirmCity={(city) => {
                        setSelectedCity(city);
                        try { localStorage.setItem('hunt.city', city.id) } catch { /* session only */ }
                        if (['C07','C10','C04','C05','C09'].includes(prevScreen) && history.state?.from) back('C04')
                        else navigate('C04', '', true);
                      }}
                    />
                  )}

                  {activeScreen === 'C04' && (
                    <HomeScreen
                      onOpenGifts={() => setGatePrompt(GATE_PROMPTS.gifts)}
                      reset={() => setPreviewState('default')}
                      onSearch={() => navigate('C09')}
                      city={selectedCity}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onChangeCity={() => navigate('C03')}
                      onOpenMoviesTab={(filters = {}) => {
                        navigate('C05')
                        history.replaceState({...history.state, filters}, '')
                      }}
                      onOpenVenue={(venue) => {
                        navigate('C09')
                        const term = venue?.name ?? ''
                        setSearchScope('venues')
                        setSearchText(term)
                        history.replaceState({...history.state, scope:'venues', term, filters:{venue:venue?.id}}, '')
                      }}
                      onOpenEventsTab={(cat, filters = {}) => {
                        navigate('C07');
                        setEventCatInit(cat ?? 'all');
                        history.replaceState({...history.state, initialCategory:cat || 'all', filters}, '')
                      }}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06', mv.id);
                      }}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08', ev.id);
                      }}
                      onOpenOffersGate={browseOffers}
                    />
                  )}
                  {activeScreen === 'C05' && (
                    <MoviesScreen reset={()=>setPreviewState('default')} onChangeCity={()=>navigate('C03')}
                      city={selectedCity}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06', mv.id);
                      }}
                    />
                  )}
                  {activeScreen === 'C06' && (
                    <MovieDetailsScreen key={selectedMovie.id}
                      onSwipe={swipeDetail}
                      onSelectMovie={film=>{setSelectedMovie(film);navigate('C06',film.id)}}
                      movie={selectedMovie}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => back('C05')}
                      onBookTickets={() => navigate('C11',selectedMovie.id)}
                      onOpenOffersGate={browseOffers}
                    />
                  )}
                  {activeScreen === 'C07' && (
                    <EventsAttractionsScreen reset={()=>setPreviewState('default')}
                      key={`ev-${eventCatInit}`}
                      city={selectedCity}
                      initialCategory={eventCatInit}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08', ev.id);
                      }}
                      onChangeCity={() => navigate('C03')}
                    />
                  )}
                  {activeScreen === 'C08' && (
                    <EventDetailsScreen key={selectedEvent.id} city={selectedCity.name}
                      onSwipe={swipeDetail}
                      event={selectedEvent}
                      previewState={previewState}
                      reducedMotion={reducedMotion}
                      onBack={() => back('C07')}
                      onBookNow={() => navigate(['museum','government_public'].includes(selectedEvent.category) ? 'C11' : selectedEvent.entryMode==='general_admission' ? 'C14' : 'C12',selectedEvent.id)}
                      onOpenMapsGate={() => setGatePrompt(GATE_PROMPTS.maps)}
                    />
                  )}
                  {activeScreen === 'C09' && (
                    <SearchScreen
                      reset={() => setPreviewState('default')}
                      city={selectedCity}
                      onChangeCity={() => navigate('C03')}
                      query={searchText}
                      setQuery={term => {
                        setSearchText(term)
                        history.replaceState({...history.state, term}, '')
                      }}
                      scope={searchScope}
                      setScope={scope => {
                        setSearchScope(scope)
                        history.replaceState({...history.state, scope}, '')
                      }}
                      previewState={previewState}
                      onBack={() => back('C04')}
                      onSelectMovie={(mv) => {
                        setSelectedMovie(mv);
                        navigate('C06', mv.id);
                      }}
                      onSelectEvent={(ev) => {
                        setSelectedEvent(ev);
                        navigate('C08', ev.id);
                      }}

                    />
                  )}
                  {(activeScreen === 'C11' || activeScreen === 'C12' || activeScreen === 'C13' || activeScreen === 'C14') && (
                    <Booking reducedMotion={reducedMotion} key={bookingItem.id + activeScreen} screen={activeScreen} item={bookingItem}
                      city={selectedCity.name} state={previewState}
                      reset={() => setPreviewState('default')}
                      back={() => back(bookingItem.kind === 'movie' ? 'C06' : 'C08')}
                      next={(step, draft) => {
                        navigate(step, bookingItem.id)
                        history.replaceState({...history.state, draft}, '')
                      }}
                    />
                  )}
                  {(activeScreen==='C15'||activeScreen==='C16') && (
                    <FoodFlow screen={activeScreen} item={bookingItem} key={bookingItem.id+activeScreen}
                      state={previewState} reset={()=>setPreviewState('default')}
                      done={()=>navigate('C04')}
                      next={(step,draft)=>{
                        navigate(step,bookingItem.id)
                        history.replaceState({...history.state,draft},'')
                      }}/>
                  )}
                  {isCheckout(activeScreen) && (
                    <Checkout key={bookingItem.id+activeScreen} screen={activeScreen}
                      item={bookingItem} state={previewState} reset={()=>setPreviewState('default')}
                      phone={authenticatedPhone} authenticate={setAuthenticatedPhone}
                      leave={()=>back('C04')}
                      go={(screen,extra={},replace=false)=>{
                        navigate(screen,screen==='C04'?'':bookingItem.id,replace)
                        history.replaceState({...history.state,...extra},'')
                      }} />
                  )}
                  {activeScreen === 'C10' && (
                    <ProfileScreen recent={latestBooking()?.order} onRecent={()=>{
                       const last=latestBooking()
                       if(!last)return
                       navigate(last.order.status==='success'?'C21':'C20',last.itemId)
                       history.replaceState({...history.state,draft:last.order.draft},'')
                     }} onShow={s=>{
                        if(s.kind==='movie'){setSelectedMovie(s);navigate('C06',s.id)}
                        else {setSelectedEvent(s);navigate('C08',s.id)}
                      }} onTour={()=>{setIntroStep(0);navigate('C01')}}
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
                      onOpenGate={kind=>kind==='wallet'?navigate('C22',bookingItem.id):kind==='offers'?browseOffers():setGatePrompt(GATE_PROMPTS[kind])}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {showBottomTabs && (
                <BottomNavBar
                  activeTab={activeTab}
                  onSelectTab={handleSelectTab}
                  onSearch={() => navigate('C09')}
                  reducedMotion={reducedMotion}
                />
              )}

              <ModuleGateSheet
                gate={gatePrompt}
                onClose={() => setGatePrompt(null)}
                reducedMotion={reducedMotion}
              />
            </div>
          </Frame>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

function MobileFrame({children}: {children: React.ReactNode}) {
  return <div className="mobile-screen">{children}</div>
}
