import type { ModuleId, ScreenId, UIPreviewState } from '../types/huntmyshow';

export interface ScreenInspectorMeta {
  id: ScreenId;
  moduleId: ModuleId;
  title: string;
  shortDesc: string;
  availableStates: UIPreviewState[];
  uxLaws: { law: string; applied: string }[];
  benchmarkNote: string;
}

export interface ModuleRegistryItem {
  id: ModuleId;
  title: string;
  screensRange: string;
  unlocked: boolean;
}

export const MODULE_REGISTRY: ModuleRegistryItem[] = [
  { id: 'M1', title: 'Onboarding, Auth & City', screensRange: 'C01–C03', unlocked: true },
  { id: 'M2', title: 'Home, Discovery, Search & Profile', screensRange: 'C04–C10', unlocked: true },
  { id: 'M3', title: 'Show/Slot, Qty, Seat Map & GA', screensRange: 'C11–C14', unlocked: true },
  { id: 'M4', title: 'Cafeteria Food & Summary', screensRange: 'C15–C17', unlocked: true },
  { id: 'M5', title: 'Offers, Checkout & Reward', screensRange: 'C18–C21, C25', unlocked: false },
  { id: 'M6', title: 'Hunt Wallet System', screensRange: 'C22–C24', unlocked: false },
  { id: 'M7', title: '3D Ticket, Punch & Gifting', screensRange: 'C26–C30', unlocked: false },
  { id: 'M8', title: 'Directions, Cab, Refunds & Help', screensRange: 'C31–C34', unlocked: false },
];

export const SCREEN_META: Record<
  'C01' | 'C02' | 'C03' | 'C04' | 'C05' | 'C06' | 'C07' | 'C08' | 'C09' | 'C10' | 'C11' | 'C12' | 'C13' | 'C14' | 'C15' | 'C16' | 'C17',
  ScreenInspectorMeta
> = {
  C15: {
    id: 'C15', moduleId: 'M4', title: 'Food & Drinks',
    shortDesc: 'Skip food at any point without losing tickets.',
    availableStates: ['default', 'loading', 'error', 'expired', 'empty', 'sold_out', 'price_changed'],
    uxLaws: [{ law: 'User control', applied: 'Skip food at any point without losing tickets.' }],
    benchmarkNote: 'Sample menu, pricing and pickup instructions.',
  },
  C16: {
    id: 'C16', moduleId: 'M4', title: 'Food Cart',
    shortDesc: 'Resolve sold-out items and price changes before continuing.',
    availableStates: ['default', 'loading', 'error', 'expired', 'empty', 'sold_out', 'price_changed'],
    uxLaws: [{ law: 'Error recovery', applied: 'Resolve sold-out items and price changes before continuing.' }],
    benchmarkNote: 'Sample menu, pricing and pickup instructions.',
  },
  C17: {
    id: 'C17', moduleId: 'M4', title: 'Booking Summary',
    shortDesc: 'Keep the booking, pickup and costs visible together.',
    availableStates: ['default', 'loading', 'error', 'expired'],
    uxLaws: [{ law: 'Recognition over recall', applied: 'Keep the booking, pickup and costs visible together.' }],
    benchmarkNote: 'Sample menu, pricing and pickup instructions.',
  },
  C11: {
    id: 'C11', moduleId: 'M3', title: 'Showtimes & Slots',
    shortDesc: 'Only show options relevant to the selected experience.',
    availableStates: ['default', 'loading', 'sold_out', 'error', 'empty'],
    uxLaws: [{ law: 'Hick’s Law', applied: 'Only show options relevant to the selected experience.' }],
    benchmarkNote: 'Sample inventory only. No real reservation.',
  },
  C12: {
    id: 'C12', moduleId: 'M3', title: 'Ticket Quantity',
    shortDesc: 'Set the group size before opening the map.',
    availableStates: ['default', 'loading', 'sold_out', 'error', 'empty'],
    uxLaws: [{ law: 'Hick’s Law', applied: 'Set the group size before opening the map.' }],
    benchmarkNote: 'Sample inventory only. No real reservation.',
  },
  C13: {
    id: 'C13', moduleId: 'M3', title: 'Choose Seats',
    shortDesc: 'Pair seat colours with symbols and a live subtotal.',
    availableStates: ['default', 'loading', 'sold_out', 'error', 'expired'],
    uxLaws: [{ law: 'Hick’s Law', applied: 'Pair seat colours with symbols and a live subtotal.' }],
    benchmarkNote: 'Sample inventory only. No real reservation.',
  },
  C14: {
    id: 'C14', moduleId: 'M3', title: 'Admission Passes',
    shortDesc: 'Adjust pass counts without a separate quantity screen.',
    availableStates: ['default', 'loading', 'sold_out', 'error', 'expired'],
    uxLaws: [{ law: 'Hick’s Law', applied: 'Adjust pass counts without a separate quantity screen.' }],
    benchmarkNote: 'Sample inventory only. No real reservation.',
  },
  C01: {
    id: 'C01',
    moduleId: 'M1',
    title: 'Splash & Onboarding',
    shortDesc: '3 full-bleed Gemini 3D splash screens, brand intro, guest browse, and entry to sign-in or city.',
    availableStates: ['default', 'loading'],
    uxLaws: [
      { law: 'Hick’s Law', applied: 'Single primary Hunt Green CTA + subtle "Browse as guest" escape path.' },
      { law: 'Aesthetic-Usability', applied: 'Studio-lit 3D multi-category renders build instant trust.' },
      { law: 'Peak-End Rule', applied: 'Slide 3 previews the signature 3D punch-hole ticket souvenir early.' },
    ],
    benchmarkNote: '3 full-bleed Gemini-generated 9:16 daylight porcelain 3D splash screens + frosted glass H ticket emblem.',
  },
  C02: {
    id: 'C02',
    moduleId: 'M1',
    title: 'Mobile & OTP Sign-Up',
    shortDesc: 'Indian +91 input, 6-box chunked OTP, paste support, resend timer, invalid/expired errors, and checkout gate.',
    availableStates: ['default', 'loading', 'error', 'expired'],
    uxLaws: [
      { law: 'Miller’s Law', applied: '6 individual OTP digit cells make memorization and scanning effortless.' },
      { law: 'Postel’s Law', applied: 'Accepts pasted OTP strings and strips spaces/dashes automatically.' },
      { law: 'Fitts’s Law', applied: '52px sticky thumb-zone button with 48dp minimum touch targets.' },
    ],
    benchmarkNote: 'Matched frosted Hunt Green glass shield render; sample OTP 123456 with zero real SMS.',
  },
  C03: {
    id: 'C03',
    moduleId: 'M1',
    title: 'City Selection',
    shortDesc: 'Popular city tiles with venue counts, live instant search, manual A–Z list, and GPS permission fallback.',
    availableStates: ['default', 'loading', 'empty', 'permission_denied'],
    uxLaws: [
      { law: 'Jakob’s Law', applied: 'Familiar popular-city grid + search bar used by Indian ticketing apps.' },
      { law: 'Tesler’s Law', applied: 'One-tap GPS detect with calm manual fallback if location is denied.' },
      { law: 'Gestalt Common Region', applied: 'Soft alabaster cards cleanly separate Popular Hubs from All Cities.' },
    ],
    benchmarkNote: 'Clean elevated tile rhythm modeled on Behance senior mobile case studies.',
  },
  C04: {
    id: 'C04',
    moduleId: 'M2',
    title: 'Home Discovery',
    shortDesc: 'City header, quick search, 7-category rail, featured hero carousel, promo & scrolling ad placements, and recommended cards.',
    availableStates: ['default', 'loading', 'empty', 'error'],
    uxLaws: [
      { law: 'Jakob’s Law', applied: 'Top-left city chip, top-right search, 5-tab bar matching Indian ticketing habits.' },
      { law: 'Gestalt Similarity', applied: 'Movie posters stay 2:3 vertical while events/museums use editorial landscape cards.' },
      { law: 'Von Restorff Effect', applied: 'Single featured CTA per banner; sponsored banners tagged discreetly without sponsor-source leaks.' },
    ],
    benchmarkNote: 'Editorial whitespace inspired by District by Zomato + crisp porcelain light theme vs BookMyShow clutter.',
  },
  C05: {
    id: 'C05',
    moduleId: 'M2',
    title: 'Movies Catalog',
    shortDesc: 'Now Showing / Upcoming toggle, language & genre filters, availability chips, and crisp 2:3 movie poster grid.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Hick’s Law', applied: 'Segmented Now Showing / Upcoming switcher cuts decision noise in half.' },
      { law: 'Miller’s Law', applied: 'Max 3 metadata signals per poster card (title, language/format, availability).' },
    ],
    benchmarkNote: 'Pure movie-only template — metadata never leaks onto non-movie event categories.',
  },
  C06: {
    id: 'C06',
    moduleId: 'M2',
    title: 'Movie Details',
    shortDesc: 'Poster hero, rating, language, format, duration, age rating, genre, release date, synopsis, and Book Tickets CTA.',
    availableStates: ['default', 'loading'],
    uxLaws: [
      { law: 'Fitts’s Law', applied: 'Sticky 52px Hunt Green "Book Tickets" CTA anchored in the bottom thumb zone.' },
      { law: 'Progressive Disclosure', applied: 'Synopsis expands on tap; offers teaser hides internal sponsor source.' },
    ],
    benchmarkNote: 'High-contrast light editorial header with floating porcelain metadata card.',
  },
  C07: {
    id: 'C07',
    moduleId: 'M2',
    title: 'All Events & Attractions',
    shortDesc: 'Concerts, stand-up comedy, theatre/drama, sports, government/public events, and museums with category/date/price filters.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Mental Model Match', applied: 'Each category renders domain-native details (admission window for museums, standing/seated for concerts).' },
      { law: 'Hick’s Law', applied: 'Scrollable category pills + compact Date & Price filter bar keep filtering effortless.' },
    ],
    benchmarkNote: 'Zero movie-only assumptions — dedicated templates for sports, public events, theatre, and museums.',
  },
  C08: {
    id: 'C08',
    moduleId: 'M2',
    title: 'Event Details',
    shortDesc: 'Hero, organizer, venue, date/admission window, starting price, age/entry rules, cancellation terms, and Book Now CTA.',
    availableStates: ['default', 'loading'],
    uxLaws: [
      { law: 'Gestalt Common Region', applied: 'Separate elevated cards group Entry Rules, Venue Info, and Cancellation Terms.' },
      { law: 'Aesthetic-Usability', applied: 'Calm editorial hierarchy increases trust for non-refundable or public-entry passes.' },
    ],
    benchmarkNote: 'Includes venue location preview pill (full Google Maps / Cab handoff lands in M8).',
  },
  C09: {
    id: 'C09',
    moduleId: 'M2',
    title: 'Unified Search',
    shortDesc: 'Cross-catalog search covering movies, events, venues, and attractions with suggestions, scoped filters, and no-results state.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Doherty Threshold', applied: 'Instant zero-latency filtering as you type with trending quick-tap pills.' },
      { law: 'Postel’s Law', applied: 'Matches partial titles, genres, organizers, venues, and categories forgivingly.' },
    ],
    benchmarkNote: 'Dedicated empty-search illustration with one-tap "Clear search" recovery.',
  },
  C10: {
    id: 'C10',
    moduleId: 'M2',
    title: 'Profile & Account Hub',
    shortDesc: 'Account identity (or Guest card), Bookings, Wallet balance preview, Gifts, Offers/Coupons, Help, Legal pages, and Logout.',
    availableStates: ['default', 'loading'],
    uxLaws: [
      { law: 'Miller’s Law', applied: 'Grouped into 3 clear lists: Passes & Wallet, Rewards & Offers, Support & Legal.' },
      { law: 'Transparency Principle', applied: 'Wallet preview marks placeholder balance and separates promo credits clearly.' },
    ],
    benchmarkNote: 'Exposes Wallet & Offers without cluttering the 5-tab bottom navigation bar.',
  },
};

export const M1_SCREEN_META = SCREEN_META;
