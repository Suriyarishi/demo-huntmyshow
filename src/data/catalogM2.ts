import artJazz from '../assets/lineup/jazz.webp'
import artClay from '../assets/lineup/clay.webp'
import artPuppets from '../assets/lineup/puppets.webp'
import artComic from '../assets/lineup/comic.webp'
import artRun from '../assets/lineup/run.webp'
import artDance from '../assets/lineup/dance.webp'
import artSolstice from '../assets/lineup/print-0.webp'
import artMonsoon from '../assets/lineup/print-1.webp'
import artDeccan from '../assets/lineup/print-2.webp'
import artMeridian from '../assets/lineup/print-3.webp'
import artVeranda from '../assets/lineup/print-4.webp'
import artConcert from '../assets/lineup/print-5.webp'
import artComedy from '../assets/lineup/print-6.webp'
import artStage from '../assets/lineup/print-7.webp'
import artGarden from '../assets/lineup/print-8.webp'
import posterSolstice from '../assets/generated/poster-movie-solstice.jpg';
import posterConcert from '../assets/generated/poster-event-concert.jpg';
import posterSports from '../assets/generated/poster-event-sports.jpg';
import posterMuseum from '../assets/generated/poster-event-museum.jpg';
import type { EventCategory, EventItem, MovieItem, Venue } from '../types/huntmyshow';

export interface CatalogMovie extends MovieItem {
  posterUrl: string;
  availabilityLabel: 'Booking Open' | 'Filling Fast' | 'Coming Soon';
  tagline: string;
}

export interface CatalogEvent extends EventItem {
  posterUrl: string;
  dateBucket: 'today' | 'weekend' | 'month';
  badgeLabel: string;
}

export interface PromoBanner {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  isAd?: boolean;
  target: { kind: 'movie' | 'event' | 'events_tab' | 'gate_offers'; id?: string };
  imageUrl: string;
}

/** Illustrative Indian placeholder venues (not confirmed partner contracts). */
export const ILLUSTRATIVE_VENUES: Venue[] = [
  {
    id: 'v-inox-metro',
    name: 'Orion Horizon Multiplex (Sample)',
    cityId: 'bengaluru',
    area: 'Indiranagar',
    address: '100 Feet Rd, Indiranagar, Bengaluru 560038',
    lat: 12.9784,
    lng: 77.6408,
    hasCafeteria: true,
    pickupInstructions: 'Counter B near Screen 3 Lobby',
  },
  {
    id: 'v-emerald-arena',
    name: 'Skyline Open-Air Arena (Sample)',
    cityId: 'bengaluru',
    area: 'Whitefield',
    address: 'EPIP Zone, Whitefield, Bengaluru 560066',
    lat: 12.9698,
    lng: 77.7499,
    hasCafeteria: true,
  },
  {
    id: 'v-civic-stadium',
    name: 'Central Turf Stadium (Sample)',
    cityId: 'bengaluru',
    area: 'MG Road',
    address: 'Cubbon Park East Gate, Bengaluru 560001',
    lat: 12.9788,
    lng: 77.5996,
    hasCafeteria: true,
  },
  {
    id: 'v-heritage-court',
    name: 'Deccan Art & Heritage Museum (Sample)',
    cityId: 'bengaluru',
    area: 'Vasanth Nagar',
    address: 'Palace Rd, Vasanth Nagar, Bengaluru 560052',
    lat: 12.9906,
    lng: 77.5924,
    hasCafeteria: false,
  },
  {
    id: 'v-kala-auditorium',
    name: 'Kala Courtyard Theatre (Sample)',
    cityId: 'bengaluru',
    area: 'Jayanagar',
    address: '4th Block, Jayanagar, Bengaluru 560011',
    lat: 12.9299,
    lng: 77.5834,
    hasCafeteria: false,
  },
  {
    id: 'v-civic-maidan',
    name: 'City Heritage Pavilion (Sample)',
    cityId: 'bengaluru',
    area: 'Shivajinagar',
    address: 'Queens Circle, Bengaluru 560001',
    lat: 12.9822,
    lng: 77.5988,
    hasCafeteria: false,
  },
];

export const ILLUSTRATIVE_MOVIES: CatalogMovie[] = [
  {
    kind: 'movie',
    id: 'mv-solstice',
    title: 'Eclipse Horizon',
    tagline: 'One final orbit before dawn breaks over the peaks.',
    synopsis:
      'When a deep-space relay falters above the Western Ghats, an orbital cartographer races against a total solar eclipse to guide her crew safely home across a fractured horizon.',
    languages: ['Hindi', 'Tamil', 'Telugu', 'English'],
    formats: ['IMAX 2D', 'Dolby Atmos', '2D'],
    durationMinutes: 148,
    ageRating: 'UA 13+',
    genres: ['Sci-Fi', 'Adventure'],
    releaseDate: '12 Dec 2026',
    status: 'now_showing',
    ratingIllustrative: 9.1,
    posterAccent: '#04BB49',
    posterUrl: artSolstice,
    availabilityLabel: 'Filling Fast',
    isIllustrative: true,
  },
  {
    kind: 'movie',
    id: 'mv-monsoon',
    title: 'Monsoon Letters',
    tagline: 'Some journeys linger long after the rain stops.',
    synopsis:
      'Across three quiet monsoons along Kerala’s backwaters, two strangers trade unsent postcards tucked inside a wooden ferry’s reading shelf — discovering how distance reshapes belonging.',
    languages: ['Malayalam', 'Tamil', 'Hindi'],
    formats: ['2D', 'Dolby Atmos'],
    durationMinutes: 132,
    ageRating: 'U',
    genres: ['Drama', 'Romance'],
    releaseDate: '04 Dec 2026',
    status: 'now_showing',
    ratingIllustrative: 8.8,
    posterAccent: '#D97706',
    posterUrl: artMonsoon,
    availabilityLabel: 'Booking Open',
    isIllustrative: true,
  },
  {
    kind: 'movie',
    id: 'mv-deccan',
    title: 'Deccan Protocol',
    tagline: 'One marble courtyard. Twelve hours. Zero witnesses.',
    synopsis:
      'During a torrential evening summit, a retired museum archivist uncovers a blueprint theft hidden in plain sight — triggering a razor-sharp game of cat and mouse through old city vaults.',
    languages: ['Telugu', 'Hindi', 'Kannada'],
    formats: ['2D', 'IMAX 2D'],
    durationMinutes: 141,
    ageRating: 'UA 16+',
    genres: ['Thriller', 'Action'],
    releaseDate: '18 Dec 2026',
    status: 'now_showing',
    ratingIllustrative: 8.6,
    posterAccent: '#037E32',
    posterUrl: artDeccan,
    availabilityLabel: 'Booking Open',
    isIllustrative: true,
  },
  {
    kind: 'movie',
    id: 'mv-meridian',
    title: 'Glass Meridian',
    tagline: 'Beyond the ridge lies an uncharted frequency.',
    synopsis:
      'An ensemble mystery drama following acoustic researchers mapping rare mountain echoes — until a forgotten broadcast echoes back from the future.',
    languages: ['English', 'Hindi'],
    formats: ['Dolby Atmos', '2D'],
    durationMinutes: 126,
    ageRating: 'UA 13+',
    genres: ['Sci-Fi', 'Thriller'],
    releaseDate: '15 Jan 2027',
    status: 'upcoming',
    posterAccent: '#1D4ED8',
    posterUrl: artMeridian,
    availabilityLabel: 'Coming Soon',
    isIllustrative: true,
  },
  {
    kind: 'movie',
    id: 'mv-veranda',
    title: 'Sunday on 4th Cross',
    tagline: 'One family wedding. Seven uninvited opinions.',
    synopsis:
      'A breezy neighborhood comedy about three cousins attempting to rescue a grandparent’s rooftop reception before the monsoon clouds and rival caterers arrive.',
    languages: ['Kannada', 'Tamil', 'Hindi'],
    formats: ['2D'],
    durationMinutes: 118,
    ageRating: 'U',
    genres: ['Comedy', 'Drama'],
    releaseDate: '29 Jan 2027',
    status: 'upcoming',
    posterAccent: '#D97706',
    posterUrl: artVeranda,
    availabilityLabel: 'Coming Soon',
    isIllustrative: true,
  },
];

export const EVENT_CATEGORY_META: Record<
  EventCategory,
  { label: string; shortLabel: string; accentBg: string; accentText: string }
> = {
  concert: { label: 'Concerts', shortLabel: 'Concerts', accentBg: '#E9FBF0', accentText: '#026E2B' },
  comedy: { label: 'Stand-up Comedy', shortLabel: 'Comedy', accentBg: '#FEF3C7', accentText: '#92400E' },
  theatre: { label: 'Theatre & Drama', shortLabel: 'Theatre', accentBg: '#F3E8FF', accentText: '#6B21A8' },
  sports: { label: 'Sports', shortLabel: 'Sports', accentBg: '#EFF6FF', accentText: '#1E40AF' },
  government_public: { label: 'Govt & Public', shortLabel: 'Public', accentBg: '#FFF1EE', accentText: '#9A2710' },
  museum: { label: 'Museums', shortLabel: 'Museums', accentBg: '#F1F5F9', accentText: '#334155' },
  other: { label: 'Other Events', shortLabel: 'More', accentBg: '#F1F5F9', accentText: '#475569' },
};

export const ILLUSTRATIVE_EVENTS: CatalogEvent[] = [
  {
    kind: 'event',
    id: 'ev-emerald-live',
    category: 'concert',
    title: 'Neon Monsoon Live — Tour Finale',
    organizer: 'PulseStage Collective (Sample)',
    description:
      'An open-air twilight concert blending indie-electronic percussion, live strings, and sculptural stage lighting across two hours of uninterrupted music.',
    venueId: 'v-emerald-arena',
    dateLabel: 'Sat, 26 Dec 2026',
    admissionWindow: 'Gates 5:30 PM · Show 7:00 PM',
    entryMode: 'general_admission',
    startingPrice: 999,
    ageAndEntryRules: 'Ages 12+ · Valid digital QR pass required at Gate A/B. No outside glass bottles.',
    cancellationTerms: 'Free cancellation up to 48 hours before gate opening (illustrative policy).',
    posterAccent: '#04BB49',
    posterUrl: artConcert,
    dateBucket: 'weekend',
    badgeLabel: 'Standing + VIP',
    isIllustrative: true,
  },
  {
    kind: 'event',
    id: 'ev-cricket-t20',
    category: 'sports',
    title: 'Premier T20 City Clash — Night Match',
    organizer: 'Metro Cricket Board (Sample)',
    description:
      'Floodlit evening franchise cricket under the stadium ring lights. Choose grandstand, east pavilion, or family lounge seating.',
    venueId: 'v-civic-stadium',
    dateLabel: 'Sun, 27 Dec 2026',
    admissionWindow: 'Gates 5:00 PM · First Ball 7:30 PM',
    entryMode: 'assigned_seats',
    startingPrice: 750,
    ageAndEntryRules: 'All ages welcome · Children under 3 enter free without seat. Bags screened at gate.',
    cancellationTerms: 'Non-refundable once match starts; rain-out reschedule rules apply.',
    posterAccent: '#1D4ED8',
    posterUrl: posterSports,
    dateBucket: 'weekend',
    badgeLabel: 'Assigned Seats',
    isIllustrative: true,
  },
  {
    kind: 'event',
    id: 'ev-heritage-museum',
    category: 'museum',
    title: 'Terracotta & Light: Contemporary Gallery',
    organizer: 'Deccan Heritage Trust (Sample)',
    description:
      'Walk through four sunlit limestone galleries displaying modern Indian ceramics, textile architecture, and curated sound installations.',
    venueId: 'v-heritage-court',
    dateLabel: 'Open Daily · Timed Entry',
    admissionWindow: 'Admission Window: 10:00 AM – 6:00 PM',
    entryMode: 'general_admission',
    startingPrice: 250,
    ageAndEntryRules: 'All ages · Flash photography restricted inside textile room. Free audio guide included.',
    cancellationTerms: 'Reschedule slot up to 6 hours before admission window.',
    posterAccent: '#037E32',
    posterUrl: posterMuseum,
    dateBucket: 'today',
    badgeLabel: 'Timed Entry',
    isIllustrative: true,
  },
  {
    kind: 'event',
    id: 'ev-standup-night',
    category: 'comedy',
    title: 'Late Shift Stand-Up — Raw Trial Hour',
    organizer: 'Kala Laugh Lab (Sample)',
    description:
      'An intimate 90-seat room testing sharp observational sets about metro traffic, family WhatsApp groups, and startup life.',
    venueId: 'v-kala-auditorium',
    dateLabel: 'Today, 20 Dec 2026',
    admissionWindow: 'Doors 7:30 PM · 8:00 PM – 9:30 PM',
    entryMode: 'general_admission',
    startingPrice: 399,
    ageAndEntryRules: 'Ages 18+ only · Late seating at host discretion after first 10 minutes.',
    cancellationTerms: 'Refundable up to 24 hours prior to doors opening.',
    posterAccent: '#D97706',
    posterUrl: artComedy,
    dateBucket: 'today',
    badgeLabel: '18+ · Intimate',
    isIllustrative: true,
  },
  {
    kind: 'event',
    id: 'ev-theatre-stage',
    category: 'theatre',
    title: 'The Courtyard Clerk (Two-Act Play)',
    organizer: 'Ranga Repertory (Sample)',
    description:
      'An acclaimed ensemble drama staged in the round with live acoustic scoring and minimal limestone scenography.',
    venueId: 'v-kala-auditorium',
    dateLabel: 'Thu, 31 Dec 2026',
    admissionWindow: '6:30 PM – 8:45 PM (15 min intermission)',
    entryMode: 'assigned_seats',
    startingPrice: 499,
    ageAndEntryRules: 'Ages 10+ · Phones on silent during performance.',
    cancellationTerms: 'Partial refund (75%) up to 24 hours before curtain.',
    posterAccent: '#7C3AED',
    posterUrl: artStage,
    dateBucket: 'month',
    badgeLabel: 'Two-Act Play',
    isIllustrative: true,
  },
  {
    kind: 'event',
    id: 'ev-public-civic',
    category: 'government_public',
    title: 'Winter Botanical & Craft Pavilion',
    organizer: 'City Civic Cultural Dept. (Sample)',
    description:
      'Open civic exhibition celebrating regional artisans, native botanical displays, and free evening folk performances inside the heritage pavilion.',
    venueId: 'v-civic-maidan',
    dateLabel: '22 Dec – 05 Jan',
    admissionWindow: 'Public Entry: 9:00 AM – 8:00 PM',
    entryMode: 'general_admission',
    startingPrice: 0,
    ageAndEntryRules: 'Free public pass registration required for crowd management · Wheelchair accessible.',
    cancellationTerms: 'Free pass may be cancelled anytime to release slot for others.',
    posterAccent: '#04BB49',
    posterUrl: artGarden,
    dateBucket: 'month',
    badgeLabel: 'Free Public Entry',
    isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-jazz-by-night', category: 'concert',
    title: 'Jazz Under the Stars', organizer: 'After Eight Quartet (Sample)',
    description: 'An evening of saxophone, upright bass and piano in the open air. The quartet closes with requests from the audience.',
    venueId: 'v-emerald-arena', dateLabel: 'Sun, 27 Dec 2026',
    admissionWindow: 'Gates 6:00 PM · Show 7:00 PM', entryMode: 'general_admission',
    startingPrice: 649, ageAndEntryRules: 'Ages 8 and up. Under 16s must be with an adult.',
    cancellationTerms: 'Full refund up to 24 hours before the show.',
    posterAccent: '#04BB49', posterUrl: artJazz, dateBucket: 'weekend',
    badgeLabel: 'Open air', isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-clay-studio', category: 'other',
    title: 'The Clay Studio', organizer: 'Riverbed Ceramics (Sample)',
    description: 'Try the pottery wheel, shape a small bowl and choose a glaze. Clay, firing and tools are included. Pick up your piece at the studio the following week.',
    venueId: 'v-heritage-court', dateLabel: 'Wed, 23 Dec 2026',
    admissionWindow: '3:00 PM – 5:00 PM', entryMode: 'general_admission',
    startingPrice: 449, ageAndEntryRules: 'Ages 12 and up. Beginners welcome. Wear clothes you can get muddy.',
    cancellationTerms: 'Full refund up to 48 hours before the workshop.',
    posterAccent: '#04BB49', posterUrl: artClay, dateBucket: 'month',
    badgeLabel: 'Pottery workshop', isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-shadow-tales', category: 'theatre',
    title: 'Shadow Tales', organizer: 'Little Lamp Theatre (Sample)',
    description: 'A lost elephant follows a flock of birds home. Watch the story unfold through shadow puppets, drums and a live storyteller, then meet the puppeteers.',
    venueId: 'v-kala-auditorium', dateLabel: 'Sat, 26 Dec 2026',
    admissionWindow: '11:00 AM – 12:00 PM', entryMode: 'assigned_seats',
    startingPrice: 199, ageAndEntryRules: 'Ages 4 and up. Each child needs a seat and must be with an adult.',
    cancellationTerms: 'Full refund until 24 hours before the show.',
    posterAccent: '#04BB49', posterUrl: artPuppets, dateBucket: 'weekend',
    badgeLabel: 'Puppet theatre', isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-off-script', category: 'comedy',
    title: 'Off Script', organizer: 'Kala Laugh Lab (Sample)',
    description: 'Two comics turn audience stories into an unscripted show in Tamil and English. Joining in is optional.',
    venueId: 'v-kala-auditorium', dateLabel: 'Fri, 25 Dec 2026',
    admissionWindow: '8:30 PM – 9:45 PM', entryMode: 'general_admission',
    startingPrice: 299, ageAndEntryRules: '18+ only. Bring photo ID and arrive 15 minutes early.',
    cancellationTerms: 'Tickets are non-refundable after purchase.',
    posterAccent: '#04BB49', posterUrl: artComic, dateBucket: 'month',
    badgeLabel: 'Improv comedy', isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-sunrise-run', category: 'sports',
    title: 'Sunrise 5K', organizer: 'City Striders (Sample)',
    description: 'Start at the stadium and follow a tree-lined loop back to the finish. Runners and walkers share the route. Water stations are available at the halfway point and finish.',
    venueId: 'v-civic-stadium', dateLabel: 'Sat, 26 Dec 2026',
    admissionWindow: '6:30 AM – 8:30 AM', entryMode: 'general_admission',
    startingPrice: 150, ageAndEntryRules: 'Ages 12 and up. Collect your race bib at Gate A by 6:15 AM.',
    cancellationTerms: 'Full refund up to 48 hours before the run.',
    posterAccent: '#04BB49', posterUrl: artRun, dateBucket: 'weekend',
    badgeLabel: 'Community run', isIllustrative: true,
  },
  {
    kind: 'event', id: 'ev-anjali', category: 'theatre',
    title: 'Anjali', organizer: 'Nila Dance Ensemble (Sample)',
    description: 'An evening of Bharatanatyam exploring the changing seasons through movement and rhythm, accompanied by live vocals, violin and mridangam.',
    venueId: 'v-kala-auditorium', dateLabel: 'Tue, 29 Dec 2026',
    admissionWindow: '6:00 PM – 7:30 PM', entryMode: 'assigned_seats',
    startingPrice: 550, ageAndEntryRules: 'Ages 6 and up. Late seating during the interval only.',
    cancellationTerms: 'Full refund up to 24 hours before the performance.',
    posterAccent: '#04BB49', posterUrl: artDance, dateBucket: 'month',
    badgeLabel: 'Bharatanatyam', isIllustrative: true,
  },
];

export const HOME_PROMO_BANNERS: PromoBanner[] = [
  {
    id: 'pb-1',
    tag: 'Featured Premiere',
    title: 'Eclipse Horizon in IMAX 2D',
    subtitle: 'Now showing in 4 languages · Pick prime seats',
    ctaLabel: 'Explore',
    target: { kind: 'movie', id: 'mv-solstice' },
    imageUrl: posterSolstice,
  },
  {
    id: 'pb-2',
    tag: 'Weekend Spotlight',
    title: 'Neon Monsoon Live Finale',
    subtitle: 'Standing & VIP passes open · Sat 26 Dec',
    ctaLabel: 'View Event',
    target: { kind: 'event', id: 'ev-emerald-live' },
    imageUrl: posterConcert,
  },
  {
    id: 'pb-3',
    tag: 'Match Night',
    title: 'Premier T20 City Clash',
    subtitle: 'Floodlit stadium action · From ₹750',
    ctaLabel: 'See Details',
    target: { kind: 'event', id: 'ev-cricket-t20' },
    imageUrl: posterSports,
  },
];

/** Scrolling ad placements — intentionally generic customer copy (no internal sponsor source labels!) */
export const SCROLLING_ADS = [
  {
    id: 'ad-1',
    badge: 'Sponsored · Sample',
    headline: 'Unlock up to 20% off your next booking',
    sub: 'Sample offer. Eligibility varies by show.',
    accent: '#04BB49',
  },
  {
    id: 'ad-2',
    badge: 'Sponsored · Sample',
    headline: 'Skip the snack queue at select cinemas',
    sub: 'Add popcorn & drinks directly after seat selection when available.',
    accent: '#D97706',
  },
  {
    id: 'ad-3',
    badge: 'Sponsored · Sample',
    headline: 'Gift an evening pass in seconds',
    sub: 'Ticket gifting is coming soon.',
    accent: '#1D4ED8',
  },
];

export function formatDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

export function getVenueById(venueId: string): Venue {
  return ILLUSTRATIVE_VENUES.find((v) => v.id === venueId) ?? ILLUSTRATIVE_VENUES[0];
}
