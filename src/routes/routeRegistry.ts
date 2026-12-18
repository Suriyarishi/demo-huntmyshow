export type ModuleId = 'M0' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'SYS';
export type AuthRequirement = 'public' | 'guest-or-auth' | 'auth-required' | 'internal-review';
export type ImplementationStatus = 'not-started' | 'placeholder' | 'in-review' | 'implemented' | 'approved';

export interface ScreenRouteEntry {
  moduleId: ModuleId;
  requirementId: string;
  screenName: string;
  routePath: string;
  sampleMockUrl: string;
  componentName: string;
  authRequirement: AuthRequirement;
  mockDataDependencies: string[];
  supportedStates: string[];
  implementationStatus: ImplementationStatus;
  showInCustomerNav: boolean;
}

/**
 * Centralized Route Registry — 45 routes total:
 * 40 Customer App routes (C01–C34) + 3 System/Internal + 2 Review views (/prototype, /figma-export).
 * Zero OTPs, mobile numbers, emails, or tokens allowed in URLs.
 */
export const ROUTE_REGISTRY: ScreenRouteEntry[] = [
  // System & Internal UX Review Routes (5)
  {
    moduleId: 'SYS',
    requirementId: 'SYS-ROOT',
    screenName: 'Root Entry Redirect',
    routePath: '/',
    sampleMockUrl: '/',
    componentName: 'RootRedirect',
    authRequirement: 'public',
    mockDataDependencies: ['hms.session.v1'],
    supportedStates: ['default'],
    implementationStatus: 'implemented',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M0',
    requirementId: 'UX-DIR',
    screenName: 'Internal Screen Directory',
    routePath: '/screen-directory',
    sampleMockUrl: '/screen-directory',
    componentName: 'ScreenDirectoryScreen',
    authRequirement: 'internal-review',
    mockDataDependencies: ['routeRegistry.ts'],
    supportedStates: ['default'],
    implementationStatus: 'implemented',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M0',
    requirementId: 'UX-PROTO',
    screenName: 'Internal Prototype View',
    routePath: '/prototype',
    sampleMockUrl: '/prototype?module=M1',
    componentName: 'PrototypeViewScreen',
    authRequirement: 'internal-review',
    mockDataDependencies: ['routeRegistry.ts', 'cities.mock.json', 'onboarding.mock.json'],
    supportedStates: ['default'],
    implementationStatus: 'implemented',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M0',
    requirementId: 'UX-FIGMA',
    screenName: 'Internal Figma Export View',
    routePath: '/figma-export',
    sampleMockUrl: '/figma-export?module=M1',
    componentName: 'FigmaExportViewScreen',
    authRequirement: 'internal-review',
    mockDataDependencies: ['routeRegistry.ts', 'cities.mock.json', 'onboarding.mock.json'],
    supportedStates: ['static'],
    implementationStatus: 'implemented',
    showInCustomerNav: false,
  },
  {
    moduleId: 'SYS',
    requirementId: 'SYS-404',
    screenName: 'Custom Not Found',
    routePath: '*',
    sampleMockUrl: '/unknown-route-demo',
    componentName: 'NotFoundScreen',
    authRequirement: 'public',
    mockDataDependencies: [],
    supportedStates: ['not-found'],
    implementationStatus: 'implemented',
    showInCustomerNav: false,
  },

  // Module 01 — Guest Entry & City Setup (7 Customer Routes)
  {
    moduleId: 'M1',
    requirementId: 'C01',
    screenName: 'Splash / Entry',
    routePath: '/splash',
    sampleMockUrl: '/splash',
    componentName: 'SplashScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['hms.session.v1', 'hms.city.v1'],
    supportedStates: ['default', 'loading', 'returning', 'offline'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C01',
    screenName: 'Optional Onboarding',
    routePath: '/onboarding',
    sampleMockUrl: '/onboarding?state=step-1',
    componentName: 'OnboardingScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['onboarding.mock.json'],
    supportedStates: ['default', 'step-1', 'step-2', 'reduced-motion'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C01',
    screenName: 'Guest Browsing Entry',
    routePath: '/guest-entry',
    sampleMockUrl: '/guest-entry',
    componentName: 'GuestEntryScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['hms.session.v1'],
    supportedStates: ['default', 'loading', 'offline'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C02',
    screenName: 'Login (Mobile Number)',
    routePath: '/login',
    sampleMockUrl: '/login?context=checkout',
    componentName: 'LoginScreen',
    authRequirement: 'public',
    mockDataDependencies: ['auth.mock'],
    supportedStates: ['default', 'invalid', 'loading', 'error', 'disabled', 'offline'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C02',
    screenName: 'Verify OTP',
    routePath: '/verify-otp',
    sampleMockUrl: '/verify-otp?state=invalid',
    componentName: 'VerifyOtpScreen',
    authRequirement: 'public',
    mockDataDependencies: ['auth.mock'],
    supportedStates: ['default', 'invalid', 'expired', 'rate-limited', 'no-challenge', 'loading', 'success', 'error', 'offline'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C03',
    screenName: 'Location Permission Primer',
    routePath: '/location-permission',
    sampleMockUrl: '/location-permission?state=denied',
    componentName: 'LocationPermissionScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['cities.mock.json'],
    supportedStates: ['default', 'loading', 'granted', 'denied', 'unavailable', 'offline'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },
  {
    moduleId: 'M1',
    requirementId: 'C03',
    screenName: 'Select / Search City',
    routePath: '/select-city',
    sampleMockUrl: '/select-city?state=selected',
    componentName: 'SelectCityScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['cities.mock.json', 'hms.city.v1'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'selected', 'error', 'offline', 'permission-denied'],
    implementationStatus: 'in-review',
    showInCustomerNav: false,
  },

  // Module 02 — Discovery & Search (7 Customer Routes; /home placeholder active for M01 exit)
  {
    moduleId: 'M2',
    requirementId: 'C04',
    screenName: 'Home (Transition Placeholder)',
    routePath: '/home',
    sampleMockUrl: '/home',
    componentName: 'HomePlaceholderScreen',
    authRequirement: 'guest-or-auth',
    mockDataDependencies: ['hms.city.v1', 'hms.session.v1'],
    supportedStates: ['placeholder'],
    implementationStatus: 'placeholder',
    showInCustomerNav: true,
  },
  {
    moduleId: 'M2', requirementId: 'C05', screenName: 'Movies Listing', routePath: '/movies', sampleMockUrl: '/movies?status=now-showing',
    componentName: 'MoviesListScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['movies.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: true,
  },
  {
    moduleId: 'M2', requirementId: 'C06', screenName: 'Movie Details', routePath: '/movies/:movieId', sampleMockUrl: '/movies/mov-neon-horizon',
    componentName: 'MovieDetailScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['movies.mock.json', 'venues.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'error', 'not-found', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M2', requirementId: 'C07', screenName: 'All Events & Attractions', routePath: '/events', sampleMockUrl: '/events?category=concert',
    componentName: 'EventsListScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['events.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: true,
  },
  {
    moduleId: 'M2', requirementId: 'C08', screenName: 'Event & Attraction Details', routePath: '/events/:eventId', sampleMockUrl: '/events/evt-indie-arena-live',
    componentName: 'EventDetailScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['events.mock.json', 'venues.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'error', 'not-found', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M2', requirementId: 'C09', screenName: 'Unified Search', routePath: '/search', sampleMockUrl: '/search?q=horizon&tab=all',
    componentName: 'SearchScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['movies.mock.json', 'events.mock.json', 'venues.mock.json'],
    supportedStates: ['default', 'loading', 'empty', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M2', requirementId: 'C10', screenName: 'Profile Hub', routePath: '/profile', sampleMockUrl: '/profile',
    componentName: 'ProfileScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['hms.session.v1', 'wallet.mock.json'],
    supportedStates: ['default', 'guest', 'loading', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: true,
  },

  // Module 03 — Show, Seat & Pass Selection (5 Customer Routes)
  {
    moduleId: 'M3', requirementId: 'C11', screenName: 'Movie Showtime Selection', routePath: '/movies/:movieId/showtimes', sampleMockUrl: '/movies/mov-neon-horizon/showtimes?date=2026-12-20',
    componentName: 'ShowSlotSelectionScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['movies.mock.json', 'shows.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'sold-out', 'fast-filling', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M3', requirementId: 'C11', screenName: 'Event Slot Selection', routePath: '/events/:eventId/slots', sampleMockUrl: '/events/evt-indie-arena-live/slots?date=2026-12-21',
    componentName: 'ShowSlotSelectionScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['events.mock.json', 'shows.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'sold-out', 'fast-filling', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M3', requirementId: 'C12', screenName: 'Ticket Quantity (Seated)', routePath: '/venues/:venueId/shows/:showId/quantity', sampleMockUrl: '/venues/ven-aurora-imax/shows/shw-2030-imax/quantity',
    componentName: 'TicketQuantityScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['shows.mock.json'],
    supportedStates: ['default', 'selected', 'disabled', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M3', requirementId: 'C13', screenName: 'Interactive Seat Map', routePath: '/venues/:venueId/shows/:showId/seats', sampleMockUrl: '/venues/ven-aurora-imax/shows/shw-2030-imax/seats',
    componentName: 'SeatMapScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['seatmaps.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'selected', 'sold-out', 'hold-expiring', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M3', requirementId: 'C14', screenName: 'General Admission Tiers', routePath: '/venues/:venueId/slots/:slotId/passes', sampleMockUrl: '/venues/ven-skyline-arena/slots/slt-1900-ga/passes',
    componentName: 'GeneralAdmissionScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['passes.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'selected', 'sold-out', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },

  // Module 04 — Food & Cafeteria (2 Customer Routes)
  {
    moduleId: 'M4', requirementId: 'C15', screenName: 'Venue Cafeteria Menu', routePath: '/venues/:venueId/cafeteria', sampleMockUrl: '/venues/ven-aurora-imax/cafeteria',
    componentName: 'CafeteriaMenuScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['cafeteria.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'sold-out', 'skipped-food', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M4', requirementId: 'C16', screenName: 'Food Item & Cart', routePath: '/booking/food-cart', sampleMockUrl: '/booking/food-cart',
    componentName: 'FoodCartScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['cafeteria.mock.json'],
    supportedStates: ['default', 'loading', 'empty', 'selected', 'sold-out', 'price-changed', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },

  // Module 05 — Summary, Offers, Wallet & Checkout (10 Customer Routes)
  {
    moduleId: 'M5', requirementId: 'C17', screenName: 'Booking Summary & Timer', routePath: '/booking/summary', sampleMockUrl: '/booking/summary',
    componentName: 'BookingSummaryScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['hms.draft.v1', 'offers.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'hold-expiring', 'expired-hold', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C18', screenName: 'Offers & Coupons', routePath: '/offers', sampleMockUrl: '/offers?context=booking',
    componentName: 'OffersScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['offers.mock.json'],
    supportedStates: ['default', 'loading', 'empty', 'applied', 'ineligible', 'expired', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C18', screenName: 'Offer Details', routePath: '/offers/:offerId', sampleMockUrl: '/offers/off-weekend-100',
    componentName: 'OfferDetailScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['offers.mock.json'],
    supportedStates: ['default', 'loading', 'eligible', 'ineligible', 'expired', 'not-found', 'error'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C19', screenName: 'Checkout & Payment Modes', routePath: '/booking/checkout', sampleMockUrl: '/booking/checkout',
    componentName: 'CheckoutScreen', authRequirement: 'auth-required', mockDataDependencies: ['hms.draft.v1', 'wallet.mock.json'],
    supportedStates: ['default', 'loading', 'selected', 'disabled', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C20', screenName: 'Payment Status Resolver', routePath: '/booking/payment-status', sampleMockUrl: '/booking/payment-status?state=failed',
    componentName: 'PaymentStatusScreen', authRequirement: 'auth-required', mockDataDependencies: ['payments.mock.json'],
    supportedStates: ['processing', 'pending', 'received-booking-pending', 'failed', 'cancelled', 'expired-hold', 'success'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C21', screenName: 'Booking Confirmation', routePath: '/booking/confirmation/:bookingId', sampleMockUrl: '/booking/confirmation/bkg-hms-2026-0101',
    componentName: 'BookingConfirmationScreen', authRequirement: 'auth-required', mockDataDependencies: ['bookings.mock.json'],
    supportedStates: ['default', 'success', 'loading', 'not-found', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C22', screenName: 'Wallet Home', routePath: '/wallet', sampleMockUrl: '/wallet',
    componentName: 'WalletHomeScreen', authRequirement: 'auth-required', mockDataDependencies: ['wallet.mock.json'],
    supportedStates: ['default', 'loading', 'skeleton', 'empty', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C23', screenName: 'Wallet Recharge', routePath: '/wallet/recharge', sampleMockUrl: '/wallet/recharge',
    componentName: 'WalletRechargeScreen', authRequirement: 'auth-required', mockDataDependencies: ['wallet.mock.json'],
    supportedStates: ['default', 'loading', 'pending', 'failed', 'success', 'disabled', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C24', screenName: 'Wallet Payment Option', routePath: '/booking/wallet-payment', sampleMockUrl: '/booking/wallet-payment',
    componentName: 'WalletPaymentScreen', authRequirement: 'auth-required', mockDataDependencies: ['wallet.mock.json'],
    supportedStates: ['default', 'insufficient-balance', 'selected', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M5', requirementId: 'C25', screenName: 'Post-Booking Coupon Reward', routePath: '/rewards/coupon/:offerId', sampleMockUrl: '/rewards/coupon/rwd-next-20-mock',
    componentName: 'CouponRewardScreen', authRequirement: 'auth-required', mockDataDependencies: ['rewards.mock.json'],
    supportedStates: ['default', 'copied', 'used', 'expired', 'not-found', 'error'], implementationStatus: 'not-started', showInCustomerNav: false,
  },

  // Module 06 — 3D Ticket, Punch & Gifting (7 Customer Routes)
  {
    moduleId: 'M6', requirementId: 'C28', screenName: 'My Bookings Hub', routePath: '/my-bookings', sampleMockUrl: '/my-bookings?tab=upcoming',
    componentName: 'MyBookingsScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['bookings.mock.json'],
    supportedStates: ['default', 'guest', 'pending-verification', 'unavailable', 'loading', 'skeleton', 'empty', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: true,
  },
  {
    moduleId: 'M6', requirementId: 'C26', screenName: 'Premium 3D Digital Ticket', routePath: '/tickets/:ticketId', sampleMockUrl: '/tickets/tkt-hms-0101-a',
    componentName: 'Ticket3DScreen', authRequirement: 'auth-required', mockDataDependencies: ['tickets.mock.json'],
    supportedStates: ['default', 'valid', 'used', 'cancelled', 'offline', 'reduced-motion', 'not-found', 'error'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M6', requirementId: 'C27', screenName: 'Ticket-Punch Validation', routePath: '/tickets/:ticketId/validation', sampleMockUrl: '/tickets/tkt-hms-0101-a/validation?state=valid-punch',
    componentName: 'TicketPunchScreen', authRequirement: 'auth-required', mockDataDependencies: ['tickets.mock.json'],
    supportedStates: ['valid-punch', 'used', 'already-used', 'invalid', 'wrong-show', 'expired', 'cancelled', 'reduced-motion'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M6', requirementId: 'C29', screenName: 'Gift Your Tickets (Send)', routePath: '/tickets/:ticketId/gift', sampleMockUrl: '/tickets/tkt-hms-0101-a/gift',
    componentName: 'GiftSendScreen', authRequirement: 'auth-required', mockDataDependencies: ['gifts.mock.json'],
    supportedStates: ['default', 'ineligible', 'pending', 'accepted', 'unsuccessful', 'expired', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M6', requirementId: 'C30', screenName: 'Receive / Claim a Gift', routePath: '/gifts/claim/:giftId', sampleMockUrl: '/gifts/claim/gft-demo-01',
    componentName: 'GiftClaimScreen', authRequirement: 'auth-required', mockDataDependencies: ['gifts.mock.json'],
    supportedStates: ['default', 'accepted', 'declined', 'expired', 'already-claimed', 'not-found', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M6', requirementId: 'C31', screenName: 'Cancellation & Refund', routePath: '/bookings/:bookingId/cancel', sampleMockUrl: '/bookings/bkg-hms-2026-0101/cancel',
    componentName: 'CancelRefundScreen', authRequirement: 'auth-required', mockDataDependencies: ['refunds.mock.json'],
    supportedStates: ['default', 'selected', 'ineligible', 'pending', 'completed', 'failed', 'not-found', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M6', requirementId: 'C32', screenName: 'Support & Policies', routePath: '/support', sampleMockUrl: '/support?bookingId=bkg-hms-2026-0101&topic=payment',
    componentName: 'SupportPoliciesScreen', authRequirement: 'public', mockDataDependencies: ['support.mock.json'],
    supportedStates: ['default', 'loading', 'empty', 'success', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },

  // Module 07 — Last-mile Companion (2 Customer Routes)
  {
    moduleId: 'M7', requirementId: 'C33', screenName: 'Get Directions', routePath: '/venues/:venueId/directions', sampleMockUrl: '/venues/ven-aurora-imax/directions?bookingId=bkg-hms-2026-0101',
    componentName: 'DirectionsScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['venues.mock.json'],
    supportedStates: ['default', 'loading', 'permission-denied', 'app-missing', 'not-found', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
  {
    moduleId: 'M7', requirementId: 'C34', screenName: 'Book a Cab (3P Handoff)', routePath: '/venues/:venueId/book-cab', sampleMockUrl: '/venues/ven-aurora-imax/book-cab?bookingId=bkg-hms-2026-0101',
    componentName: 'BookCabScreen', authRequirement: 'guest-or-auth', mockDataDependencies: ['venues.mock.json'],
    supportedStates: ['default', 'loading', 'unavailable', 'not-found', 'error', 'offline'], implementationStatus: 'not-started', showInCustomerNav: false,
  },
];

export const ACTIVE_STATUSES: ImplementationStatus[] = ['implemented', 'in-review', 'approved', 'placeholder'];

/** Allowed local relative return paths — blocks open redirects & PII in URLs */
const ALLOWED_RETURN_PREFIXES = ['/home', '/guest-entry', '/location-permission', '/select-city', '/booking/checkout', '/booking/summary'];

export function sanitizeReturnTo(raw: string | null | undefined, fallback = '/home'): string {
  if (!raw) return fallback;
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('://')) return fallback;
  const pathOnly = raw.split('?')[0];
  return ALLOWED_RETURN_PREFIXES.some((p) => pathOnly === p) ? pathOnly : fallback;
}
