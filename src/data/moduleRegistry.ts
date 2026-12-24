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
  { id: 'M4', title: 'Cafeteria Food', screensRange: 'C15–C16', unlocked: true },
  { id: 'M5', title: 'Summary, Offers, Wallet & Checkout', screensRange: 'C17–C25', unlocked: true },
  { id: 'M6', title: 'Tickets, Gifting, Bookings & Help', screensRange: 'C26–C32', unlocked: false },
  { id: 'M7', title: 'Directions & Cab', screensRange: 'C33–C34', unlocked: false },
];

export const SCREEN_META: Record<
  'C01' | 'C02' | 'C03' | 'C04' | 'C05' | 'C06' | 'C07' | 'C08' | 'C09' | 'C10' | 'C11' | 'C12' | 'C13' | 'C14' | 'C15' | 'C16' | 'C17' | 'C18' | 'C19' | 'C20' | 'C21' | 'C22' | 'C23' | 'C24' | 'C25',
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
    id: 'C17', moduleId: 'M5', title: 'Booking Summary',
    shortDesc: 'Review every cost before paying.',
    availableStates: ['default', 'loading', 'error', 'expired'],
    uxLaws: [{ law: 'Recognition over recall', applied: 'Review every cost before paying.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C18: {
    id: 'C18', moduleId: 'M5', title: 'Offers & Coupons',
    shortDesc: 'Show the actual saving and the reason a code is unavailable.',
    availableStates: ['default', 'applied', 'empty', 'expired', 'error'],
    uxLaws: [{ law: 'Visibility', applied: 'Show the actual saving and the reason a code is unavailable.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C19: {
    id: 'C19', moduleId: 'M5', title: 'Checkout',
    shortDesc: 'Confirm the contact, total and payment method in one place.',
    availableStates: ['default', 'loading', 'error', 'expired'],
    uxLaws: [{ law: 'Progressive disclosure', applied: 'Confirm the contact, total and payment method in one place.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C20: {
    id: 'C20', moduleId: 'M5', title: 'Payment Status',
    shortDesc: 'Keep the reference visible and block repeat payments while verifying.',
    availableStates: ['default', 'pending', 'received', 'success', 'failed', 'cancelled', 'expired'],
    uxLaws: [{ law: 'Error prevention', applied: 'Keep the reference visible and block repeat payments while verifying.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C21: {
    id: 'C21', moduleId: 'M5', title: 'Booking Confirmed',
    shortDesc: 'Keep admission, pickup and next steps together.',
    availableStates: ['default', 'loading', 'error'],
    uxLaws: [{ law: 'Peak-end rule', applied: 'Keep admission, pickup and next steps together.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C22: {
    id: 'C22', moduleId: 'M5', title: 'Hunt Wallet',
    shortDesc: 'Separate spendable money from promotional credit.',
    availableStates: ['default', 'empty', 'loading', 'error'],
    uxLaws: [{ law: 'Mental models', applied: 'Separate spendable money from promotional credit.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C23: {
    id: 'C23', moduleId: 'M5', title: 'Add Money',
    shortDesc: 'Review the top-up separately from the purchase.',
    availableStates: ['default', 'pending', 'success', 'failed'],
    uxLaws: [{ law: 'Error prevention', applied: 'Review the top-up separately from the purchase.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C24: {
    id: 'C24', moduleId: 'M5', title: 'Wallet Payment',
    shortDesc: 'Show the exact shortfall and balance after purchase.',
    availableStates: ['default', 'insufficient', 'expired'],
    uxLaws: [{ law: 'Cognitive load', applied: 'Show the exact shortfall and balance after purchase.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
  },
  C25: {
    id: 'C25', moduleId: 'M5', title: 'Your Reward',
    shortDesc: 'Keep validity and redemption terms close to the code.',
    availableStates: ['default', 'used', 'expired'],
    uxLaws: [{ law: 'Recognition over recall', applied: 'Keep validity and redemption terms close to the code.' }],
    benchmarkNote: 'Demo transactions only. Prices and policies are illustrative.',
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
    title: 'Sign in or sign up',
    shortDesc: 'Indian +91 input, 6-box chunked OTP, paste support, resend timer, invalid/expired errors, and checkout gate.',
    availableStates: ['default', 'loading', 'error', 'expired'],
    uxLaws: [
      { law: 'Miller’s Law', applied: '6 individual OTP digit cells make memorization and scanning effortless.' },
      { law: 'Postel’s Law', applied: 'Accepts pasted OTP strings and strips spaces/dashes automatically.' },
      { law: 'Fitts’s Law', applied: 'The main action sits beside its input group and stays within reach.' },
    ],
    benchmarkNote: 'Cinema entry and ticket envelope illustrations. One mobile flow for sign-in and sign-up. Demo OTP 123456.',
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
    shortDesc: 'Explore films by language and release date, events by date and budget, live shows, venues and sponsored offers.',
    availableStates: ['default', 'loading', 'empty', 'error'],
    uxLaws: [
      { law: 'Jakob’s Law', applied: 'City and search are both above the featured show. The dock keeps search beside the four tabs.' },
      { law: 'Gestalt Similarity', applied: 'Portrait movie posters form a shelf. Event rows pair times with admission prices.' },
      { law: 'Von Restorff Effect', applied: 'Single featured CTA per banner; sponsored banners tagged discreetly without sponsor-source leaks.' },
    ],
    benchmarkNote: 'See all opens the matching date, price or movie tab. Back returns to the same section.',
  },
  C05: {
    id: 'C05',
    moduleId: 'M2',
    title: 'Movies Catalog',
    shortDesc: 'Now Showing / Upcoming toggle, language & genre filters, availability and poster rows.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Hick’s Law', applied: 'Two tabs separate bookable films from upcoming releases.' },
      { law: 'Miller’s Law', applied: 'Fixed positions for duration, language and availability support comparisons.' },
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
      { law: 'Fitts’s Law', applied: 'Sticky 50px Hunt Green "Book Tickets" CTA anchored in the bottom thumb zone.' },
      { law: 'Progressive Disclosure', applied: 'Read the synopsis before opening offers or picking a show.' },
    ],
    benchmarkNote: 'A scrollable poster opens a concept preview. Rating, cast, reviews, gallery and similar movies follow.',
  },
  C07: {
    id: 'C07',
    moduleId: 'M2',
    title: 'All Events & Attractions',
    shortDesc: 'Concerts, stand-up comedy, theatre/drama, sports, government/public events, and museums with category/date/price filters.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Mental Model Match', applied: 'Each category renders domain-native details (admission window for museums, standing/seated for concerts).' },
      { law: 'Hick’s Law', applied: 'Each filter opens one list and shows the current choice.' },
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
      { law: 'Gestalt Common Region', applied: 'Time and venue sit together above separate entry and cancellation sections.' },
      { law: 'Aesthetic-Usability', applied: 'Calm editorial hierarchy increases trust for non-refundable or public-entry passes.' },
    ],
    benchmarkNote: 'The venue row previews a future directions handoff.',
  },
  C09: {
    id: 'C09',
    moduleId: 'M2',
    title: 'Unified Search',
    shortDesc: 'Cross-catalog search covering movies, events, venues, and attractions with suggestions, scoped filters, and no-results state.',
    availableStates: ['default', 'loading', 'empty'],
    uxLaws: [
      { law: 'Doherty Threshold', applied: 'Results update as you type. Quick searches change with the active tab.' },
      { law: 'Postel’s Law', applied: 'Matches partial titles, genres, organizers, venues, and categories forgivingly.' },
    ],
    benchmarkNote: 'Start again clears the search and its scope.',
  },
  C10: {
    id: 'C10',
    moduleId: 'M2',
    title: 'Profile & Account Hub',
    shortDesc: 'Account identity (or Guest card), Bookings, Wallet, Gifts, Offers/Coupons, Help, Legal pages, and Logout.',
    availableStates: ['default', 'loading'],
    uxLaws: [
      { law: 'Miller’s Law', applied: 'Bookings, benefits and support form separate groups.' },
      { law: 'Transparency Principle', applied: 'Guest mode and upcoming features are labelled.' },
    ],
    benchmarkNote: 'Exposes Wallet & Offers without cluttering the bottom navigation bar.',
  },
};

export const M1_SCREEN_META = SCREEN_META;
