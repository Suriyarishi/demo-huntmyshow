/**
 * HuntMyShow v2.0 — Core Domain Type Contracts
 * Covers Customer Modules M1–M8 (C01–C34) with strict separation between
 * Movie metadata and Event/Attraction metadata, offer source privacy,
 * per-ticket punch-hole consumption, and gift ownership transfer states.
 */

export type ModuleId =
  | 'M1'
  | 'M2'
  | 'M3'
  | 'M4'
  | 'M5'
  | 'M6'
  | 'M7'
  | 'M8';

export type ScreenId =
  | 'C01' | 'C02' | 'C03'
  | 'C04' | 'C05' | 'C06' | 'C07' | 'C08' | 'C09' | 'C10'
  | 'C11' | 'C12' | 'C13' | 'C14'
  | 'C15' | 'C16' | 'C17'
  | 'C18' | 'C19' | 'C20' | 'C21' | 'C25'
  | 'C22' | 'C23' | 'C24'
  | 'C26' | 'C27' | 'C28' | 'C29' | 'C30'
  | 'C31' | 'C32' | 'C33' | 'C34';

export type UIPreviewState =
  | 'default'
  | 'loading'
  | 'empty'
  | 'error'
  | 'sold_out'
  | 'permission_denied'
  | 'price_changed'
  | 'expired'
  | 'applied' | 'pending' | 'received' | 'success' | 'failed' | 'cancelled' | 'insufficient' | 'used';

export type BottomTabId = 'home' | 'movies' | 'events' | 'bookings' | 'profile';

export type EventCategory =
  | 'concert'
  | 'comedy'
  | 'theatre'
  | 'sports'
  | 'government_public'
  | 'museum'
  | 'other';

export type EntryMode = 'assigned_seats' | 'general_admission';

export interface City {
  id: string;
  name: string;
  state: string;
  popular: boolean;
  venueCount: number;
}

export interface Venue {
  id: string;
  name: string;
  cityId: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  hasCafeteria: boolean;
  pickupInstructions?: string;
}

/** Movie-specific metadata — NEVER reuse directly for non-movie events */
export interface MovieItem {
  kind: 'movie';
  id: string;
  title: string;
  synopsis: string;
  languages: string[];
  formats: string[]; // e.g., 2D, IMAX 2D, Dolby Atmos
  durationMinutes: number;
  ageRating: string; // e.g., UA 13+, U, A
  genres: string[];
  releaseDate: string;
  status: 'now_showing' | 'upcoming';
  ratingIllustrative?: number;
  posterAccent: string;
  isIllustrative: true;
}

/** Non-movie Event & Attraction metadata */
export interface EventItem {
  kind: 'event';
  id: string;
  category: EventCategory;
  title: string;
  organizer: string;
  description: string;
  venueId: string;
  dateLabel: string;
  admissionWindow: string; // e.g., "10:00 AM – 6:00 PM" or "7:00 PM onwards"
  entryMode: EntryMode;
  startingPrice: number;
  ageAndEntryRules: string;
  cancellationTerms: string;
  posterAccent: string;
  isIllustrative: true;
}

export type ShowAvailability = 'available' | 'filling_fast' | 'almost_full' | 'sold_out';

export interface ShowSlot {
  id: string;
  itemId: string;
  venueId: string;
  dateISO: string;
  label: string; // Showtime or admission slot window
  formatOrTierNote?: string;
  language?: string;
  startingPrice: number;
  availability: ShowAvailability;
  entryMode: EntryMode;
}

export type SeatStatus = 'available' | 'selected' | 'blocked' | 'sold';

export interface SeatCell {
  id: string;
  row: string;
  number: number;
  zoneName: string;
  price: number;
  status: SeatStatus;
}

export interface GeneralAdmissionTier {
  id: string;
  name: string;
  description: string;
  price: number;
  remaining: number;
  maxPerOrder: number;
  status: 'available' | 'sold_out';
}

export interface FoodItem {
  id: string;
  venueId: string;
  category: 'Popcorn' | 'Beverages' | 'Combos' | 'Snacks' | 'Water';
  name: string;
  portion: string;
  price: number;
  available: boolean;
  priceChangedFrom?: number;
  variants?: { id: string; label: string; delta: number }[];
  vectorKey: 'popcorn' | 'drink' | 'combo' | 'water' | 'snacks';
}

/**
 * Customer-facing offer — intentionally omits internal sponsor classification
 * (payment provider / producer / venue / advertiser live ONLY in Super Admin S07).
 */
export interface CustomerOffer {
  id: string;
  code: string;
  title: string;
  benefitSummary: string;
  terms: string;
  validUntil: string;
  minSpend: number;
  status: 'eligible' | 'ineligible' | 'applied' | 'expired';
  ineligibleReason?: string;
  isIllustrative: true;
}

export type PaymentStatusType =
  | 'success'
  | 'pending'
  | 'failed'
  | 'cancelled'
  | 'hold_expired'
  | 'payment_received_booking_pending';

export interface WalletSummary {
  availableCashBalance: number;
  promotionalBenefitBalance: number;
  currency: 'INR';
  isPlaceholderRules: true;
}

export type TicketScanVerdict =
  | 'valid'
  | 'already_used'
  | 'invalid'
  | 'expired'
  | 'cancelled'
  | 'wrong_show';

export type GiftTransferState =
  | 'none'
  | 'pending_acceptance'
  | 'accepted_transferred'
  | 'declined'
  | 'expired'
  | 'applied' | 'pending' | 'received' | 'success' | 'failed' | 'cancelled' | 'insufficient' | 'used';

export interface DigitalTicket {
  ticketId: string;
  bookingId: string;
  itemTitle: string;
  itemKind: 'movie' | EventCategory;
  venueName: string;
  venueAddress: string;
  dateTimeLabel: string;
  seatOrTierLabel: string;
  qrCodeValue: string;
  /** Per-ticket punch state — group bookings never mark all tickets used from one scan */
  consumed: boolean;
  punchedAtLabel?: string;
  giftState: GiftTransferState;
  recipientLabel?: string;
  isReceivedGift?: boolean;
  senderLabel?: string;
  status: 'upcoming' | 'used' | 'cancelled' | 'transferred_out';
}

export interface CabHandoffProvider {
  id: 'uber' | 'ola' | 'partner_other';
  name: string;
  available: boolean;
  estimatedEtaNote: string;
}
