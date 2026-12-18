# HuntMyShow — Named Screen Routing Architecture & Route Registry (V1.2)

> **Status:** Planning Specification Only — **No application code, `src/routes/routeRegistry.ts`, `vercel.json`, or `react-router-dom` installation has been created yet.**  
> **Missing Mandatory Input (`B1`):** `HuntMyShow_Customer_App_Flow_Skill.md` is still not in the workspace; route flows remain derived from `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`.  
> **Governance:** Named routing architecture, `/screen-directory`, and `vercel.json` SPA hosting are **User-Confirmed Protocol Requirements**; specific URL slugs not explicitly listed in the prompt (e.g., M02–M07 paths) are **Design Recommendations** subject to confirmation at each module's Gate 1/2.

---

## 1. Mandatory Routing Architecture (`React Router DOM` + `BrowserRouter`)

1. **Router Engine:** `react-router-dom` using **`BrowserRouter`** (added to the approved working stack alongside React, Vite, TypeScript, Tailwind CSS, CSS variable tokens, Lucide icons, custom SVGs, local mock JSON, and CSS micro-interactions).
2. **Naming Rules:** Every full-page screen has a **unique, meaningful, human-readable, lowercase kebab-case URL**. Generic routes (`/page1`, `/screen2`, `/module1-screen3`) are strictly prohibited.
3. **Browser Navigation Parity:** Must support direct URL entry, browser refresh (`F5`), browser Back/Forward history, and nested route resolution.
4. **Dynamic Route Parameters:** Use semantic ID params for entities: `:movieId`, `:eventId`, `:venueId`, `:showId`, `:slotId`, `:bookingId`, `:ticketId`, `:giftId`, `:offerId`.
5. **Query Parameters:** Use query params for filters (`?lang=`, `?genre=`, `?format=`, `?category=`, `?date=`, `?price=`, `?q=`, `?tab=`, `?diet=`), non-sensitive context (`?context=checkout|account`, `?returnTo=`), and deterministic UX preview states (`?state=...`).
6. **Booking Context Preservation:** Draft selections (`D3`: seats/passes, venue, hold timer, optional food cart, applied offer) persist in React context / `sessionStorage` across route transitions and auth-gate redirects (`/login` → `/verify-otp` → return to `/booking/checkout`). Direct preview URL entry hydrates deterministic fallback mock context so no screen ever renders blank.
7. **URL Privacy & Security Prohibition:** **NEVER** place OTPs, mobile numbers, emails, authentication tokens, session secrets, card/UPI details, or personal gift-recipient contact info in path segments or query strings. Use opaque mock IDs only (e.g., `gft-demo-01`).
8. **Preview States Disclaimer:** Deterministic `?state=...` query parameters exist **solely for UI/UX design review** against mock data and **must never bypass real authentication, authorization, or payment validation controls in production**.
9. **Future Module Placeholder Rule:** `/home` is reserved as Module 02's destination. While building Module 01, `/home` renders **only a minimal transition placeholder** (active city + Guest/Auth badge + return link to M01 / `/screen-directory`) — **not** the Module 02 Home implementation.

---

## 2. Planned Centralized Route Registry (`src/routes/routeRegistry.ts`)

When implementation is approved at Gate 5, `src/routes/routeRegistry.ts` will be the single source of truth feeding both `<Routes>` and `/screen-directory`:

```ts
export type AuthRequirement = 'public' | 'guest-or-auth' | 'auth-required' | 'internal-review';
export type ImplementationStatus = 'not-started' | 'placeholder' | 'in-review' | 'implemented' | 'approved';

export interface ScreenRouteEntry {
  moduleId: 'M0' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'SYS';
  requirementId: string;           // e.g., 'C01'..'C34', 'UX-DIR', 'SYS-404'
  screenName: string;
  routePath: string;               // lowercase kebab-case pattern
  sampleDirectUrl?: string;        // concrete mock URL for dynamic routes
  componentName: string;
  authRequirement: AuthRequirement;
  mockDataDependencies: string[];  // e.g., ['cities.mock.json']
  supportedStates: string[];       // allowed ?state= values for design review
  implementationStatus: ImplementationStatus;
  showInCustomerNav: boolean;      // false for /screen-directory & internal helpers
}
```

---

## 3. Complete Screen Route Registry (`C01–C34` + System & Internal Routes)

**Legend — Status:** Every Customer App screen is currently **`Not Started`** (no code built yet).

### 3.1 System & Internal UX Review Routes

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `SYS` | `SYS-ROOT` | Root Entry Redirect | `/` | `RootRedirect` | `public` | `session.mock` | Redirects to `/splash` (respecting returning-user check) | `Not Started` |
| `M0` | `UX-DIR` | **Internal Screen Directory** *(hidden from customer nav)* | `/screen-directory` | `ScreenDirectoryScreen` | `internal-review` | `routeRegistry.ts` | `default`, search filter, module filter, copy URL, active links only for implemented screens | `Not Started` |
| `SYS` | `SYS-404` | Custom Not Found | `*` | `NotFoundScreen` | `public` | — | `not-found` with recovery link to `/splash` or `/home` | `Not Started` |

### 3.2 Module 01 — Guest Entry & City Setup (`C01–C03`) *(User-Confirmed Route Examples)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M1` | `C01` | Splash / Entry | `/splash` | `SplashScreen` | `guest-or-auth` | `session.mock` | `default`, `loading`, `returning`, `offline` | `Not Started` |
| `M1` | `C01` | Optional Onboarding | `/onboarding` | `OnboardingScreen` | `guest-or-auth` | `onboarding.mock.json` | `default`, `step-1`, `step-2`, `step-3`, `reduced-motion` | `Not Started` |
| `M1` | `C01` | Guest Browsing Entry | `/guest-entry` | `GuestEntryScreen` | `guest-or-auth` | `session.mock` | `default`, `loading`, `offline` | `Not Started` |
| `M1` | `C02` | Login (Mobile Number) | `/login` | `LoginScreen` | `public` | `auth.mock` | `default`, `invalid`, `loading`, `error`, `disabled`, `offline` *(no phone in URL)* | `Not Started` |
| `M1` | `C02` | Verify OTP | `/verify-otp` | `VerifyOtpScreen` | `public` | `auth.mock` | `default`, `invalid`, `expired`, `rate-limited`, `loading`, `success`, `error`, `offline` *(no OTP/phone in URL)* | `Not Started` |
| `M1` | `C03` | Location Permission Primer | `/location-permission` | `LocationPermissionScreen` | `guest-or-auth` | `location.mock` | `default`, `loading`, `granted`, `denied`, `unavailable`, `offline` | `Not Started` |
| `M1` | `C03` | Select / Search City | `/select-city` | `SelectCityScreen` | `guest-or-auth` | `cities.mock.json`, `location.mock` | `default`, `loading`, `skeleton`, `empty`, `selected`, `error`, `offline`, `permission-denied` | `Not Started` |

### 3.3 Module 02 — Discovery & Search (`C04–C10`) *(Planned Paths — Confirm at M02 Gate 1/2)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M2` | `C04` | Home *(M01 uses minimal transition placeholder)* | `/home` | `HomeScreen` *(M01: `HomePlaceholder`)* | `guest-or-auth` | `home-feed.mock.json`, `ads.mock.json`, `cities.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` *(Placeholder planned for M01)* |
| `M2` | `C05` | Movies Listing | `/movies` | `MoviesListScreen` | `guest-or-auth` | `movies.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` (`?status=&lang=&genre=&format=`) | `Not Started` |
| `M2` | `C06` | Movie Details | `/movies/:movieId` | `MovieDetailScreen` | `guest-or-auth` | `movies.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `error`, `not-found`, `offline` | `Not Started` |
| `M2` | `C07` | All Events & Attractions | `/events` | `EventsListScreen` | `guest-or-auth` | `events.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` (`?category=&date=&price=`) | `Not Started` |
| `M2` | `C08` | Event & Attraction Details | `/events/:eventId` | `EventDetailScreen` | `guest-or-auth` | `events.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `error`, `not-found`, `offline` | `Not Started` |
| `M2` | `C09` | Unified Search | `/search` | `SearchScreen` | `guest-or-auth` | `movies.mock.json`, `events.mock.json`, `venues.mock.json` | `default`, `loading`, `empty`, `error`, `offline` (`?q=&tab=`) | `Not Started` |
| `M2` | `C10` | Profile Hub | `/profile` | `ProfileScreen` | `guest-or-auth` | `session.mock`, `wallet.mock.json`, `bookings.mock.json` | `default`, `guest`, `loading`, `error`, `offline` | `Not Started` |

### 3.4 Module 03 — Show, Seat & Pass Selection (`C11–C14`) *(Planned Paths)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M3` | `C11` | Movie Showtime Selection | `/movies/:movieId/showtimes` | `ShowSlotSelectionScreen` | `guest-or-auth` | `movies.mock.json`, `shows.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `fast-filling`, `error`, `offline` | `Not Started` |
| `M3` | `C11` | Event Slot Selection | `/events/:eventId/slots` | `ShowSlotSelectionScreen` | `guest-or-auth` | `events.mock.json`, `shows.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `fast-filling`, `error`, `offline` | `Not Started` |
| `M3` | `C12` | Ticket Quantity | `/venues/:venueId/shows/:showId/quantity` | `TicketQuantityScreen` | `guest-or-auth` | `shows.mock.json`, `bookingDraft.mock` | `default`, `selected`, `disabled`, `error`, `offline` | `Not Started` |
| `M3` | `C13` | Interactive Seat Map | `/venues/:venueId/shows/:showId/seats` | `SeatMapScreen` | `guest-or-auth` | `seatmaps.mock.json`, `shows.mock.json` | `default`, `loading`, `skeleton`, `selected`, `sold-out`, `hold-expiring`, `error`, `offline` *(no AI-Pick)* | `Not Started` |
| `M3` | `C14` | General Admission Tiers | `/venues/:venueId/slots/:slotId/passes` | `GeneralAdmissionScreen` | `guest-or-auth` | `passes.mock.json`, `shows.mock.json` | `default`, `loading`, `skeleton`, `selected`, `sold-out`, `error`, `offline` | `Not Started` |

### 3.5 Module 04 — Food & Cafeteria (`C15–C16`) *(Planned Paths)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M4` | `C15` | Venue Cafeteria / Food Menu | `/venues/:venueId/cafeteria` | `CafeteriaMenuScreen` | `guest-or-auth` | `cafeteria.mock.json`, `bookingDraft.mock` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `skipped-food`, `error`, `offline` | `Not Started` |
| `M4` | `C16` | Food Item & Cart | `/booking/food-cart` | `FoodCartScreen` | `guest-or-auth` | `cafeteria.mock.json`, `bookingDraft.mock` | `default`, `loading`, `empty`, `selected`, `sold-out`, `price-changed`, `error`, `offline` | `Not Started` |

### 3.6 Module 05 — Summary, Offers, Wallet & Checkout (`C17–C25`) *(Planned Paths)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M5` | `C17` | Booking Summary & Hold Timer | `/booking/summary` | `BookingSummaryScreen` | `guest-or-auth` | `bookingDraft.mock`, `offers.mock.json` | `default`, `loading`, `skeleton`, `hold-expiring`, `expired-hold`, `error`, `offline` | `Not Started` |
| `M5` | `C18` | Offers & Coupons | `/offers` | `OffersScreen` | `guest-or-auth` | `offers.mock.json` | `default`, `loading`, `empty`, `applied`, `ineligible`, `expired`, `error`, `offline` | `Not Started` |
| `M5` | `C18` | Offer Details | `/offers/:offerId` | `OfferDetailScreen` | `guest-or-auth` | `offers.mock.json` | `default`, `loading`, `eligible`, `ineligible`, `expired`, `error` | `Not Started` |
| `M5` | `C19` | Checkout & Payment Modes | `/booking/checkout` | `CheckoutScreen` | `auth-required` *(C02 gate)* | `bookingDraft.mock`, `wallet.mock.json`, `offers.mock.json` | `default`, `loading`, `selected`, `disabled`, `error`, `offline` | `Not Started` |
| `M5` | `C20` | Payment Status Resolver | `/booking/payment-status` | `PaymentStatusScreen` | `auth-required` | `payments.mock.json`, `bookingDraft.mock` | `processing`, `pending`, `received-booking-pending`, `failed`, `cancelled`, `expired-hold`, `success` | `Not Started` |
| `M5` | `C21` | Booking Confirmation | `/booking/confirmation/:bookingId` | `BookingConfirmationScreen` | `auth-required` | `bookings.mock.json`, `rewards.mock.json` | `default`, `success`, `loading`, `error`, `offline` | `Not Started` |
| `M5` | `C22` | Wallet Home | `/wallet` | `WalletHomeScreen` | `auth-required` | `wallet.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M5` | `C23` | Wallet Recharge | `/wallet/recharge` | `WalletRechargeScreen` | `auth-required` | `wallet.mock.json` | `default`, `loading`, `pending`, `failed`, `success`, `disabled`, `offline` | `Not Started` |
| `M5` | `C24` | Wallet Payment Option | `/booking/wallet-payment` | `WalletPaymentScreen` | `auth-required` | `wallet.mock.json`, `bookingDraft.mock` | `default`, `insufficient-balance`, `selected`, `error`, `offline` | `Not Started` |
| `M5` | `C25` | Post-Booking Coupon Reward | `/rewards/coupon/:offerId` | `CouponRewardScreen` | `auth-required` | `rewards.mock.json` | `default`, `copied`, `used`, `expired`, `error` | `Not Started` |

### 3.7 Module 06 — 3D Ticket, Punch & Gifting (`C26–C32`) *(Planned Paths)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M6` | `C28` | My Bookings Hub | `/my-bookings` | `MyBookingsScreen` | `guest-or-auth` *(guest prompt)* | `bookings.mock.json` | `default`, `guest`, `loading`, `skeleton`, `empty`, `error`, `offline` (`?tab=`) | `Not Started` |
| `M6` | `C26` | Premium 3D Digital Ticket | `/tickets/:ticketId` | `Ticket3DScreen` | `auth-required` | `tickets.mock.json`, `bookings.mock.json` | `default`, `valid`, `used`, `cancelled`, `offline`, `reduced-motion`, `error` | `Not Started` |
| `M6` | `C27` | Ticket-Punch Validation View *(sim only; no V07 app)* | `/tickets/:ticketId/validation` | `TicketPunchScreen` | `auth-required` | `tickets.mock.json` | `valid-punch`, `used`, `already-used`, `invalid`, `wrong-show`, `expired`, `cancelled`, `reduced-motion` | `Not Started` |
| `M6` | `C29` | Gift Your Tickets (Send) | `/tickets/:ticketId/gift` | `GiftSendScreen` | `auth-required` | `tickets.mock.json`, `gifts.mock.json` | `default`, `ineligible`, `pending`, `accepted`, `unsuccessful`, `expired`, `offline` | `Not Started` |
| `M6` | `C30` | Receive / Claim a Gift | `/gifts/claim/:giftId` | `GiftClaimScreen` | `auth-required` | `gifts.mock.json` | `default`, `accepted`, `declined`, `expired`, `already-claimed`, `error`, `offline` | `Not Started` |
| `M6` | `C31` | Cancellation & Refund | `/bookings/:bookingId/cancel` | `CancelRefundScreen` | `auth-required` | `bookings.mock.json`, `refunds.mock.json` | `default`, `selected`, `ineligible`, `pending`, `completed`, `failed`, `offline` | `Not Started` |
| `M6` | `C32` | Support & Policies | `/support` | `SupportPoliciesScreen` | `public` | `support.mock.json` | `default`, `loading`, `empty`, `success`, `error`, `offline` (`?bookingId=&topic=`) | `Not Started` |

### 3.8 Module 07 — Last-mile Companion (`C33–C34`) *(Planned Paths)*

| Module | Req ID | Screen Name | Route Path | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M7` | `C33` | Get Directions (Google Maps Handoff) | `/venues/:venueId/directions` | `DirectionsScreen` | `guest-or-auth` | `venues.mock.json`, `location.mock` | `default`, `loading`, `permission-denied`, `app-missing`, `error`, `offline` | `Not Started` |
| `M7` | `C34` | Book a Cab (3P Handoff) | `/venues/:venueId/book-cab` | `BookCabScreen` | `guest-or-auth` | `venues.mock.json`, `cabPartners.mock.json` | `default`, `loading`, `unavailable`, `error`, `offline` | `Not Started` |

---

## 4. Internal UX Review Page Specification (`/screen-directory`)

- **Purpose:** Single internal review console for Rishi, Vinay, and founder sign-off — **strictly excluded from customer bottom tabs, header, and profile menu**.
- **Required Capabilities:**
  1. Module-wise grouped sections (`M1` through `M7` + `SYS`).
  2. Columns: Requirement ID, Screen Name, Route Pattern, Implementation Status badge, Supported Preview States (`?state=...` quick-chips).
  3. Actions: **Copy URL** (copies full absolute origin + path + optional state) and **Open Screen** (navigates via React Router).
  4. **Search box** (filters by screen name, route path, or requirement ID) and **Module filter pills**.
  5. **Strict Active-Link Rule:** Only screens with `implementationStatus` in `['implemented', 'in-review', 'approved', 'placeholder']` render clickable links; `not-started` screens remain visually disabled with a `Not Implemented Yet` label.

---

## 5. Vercel Hosting & SPA Fallback Specification (`vercel.json`)

When implementation is approved, create `vercel.json` at repository root with SPA rewrite fallback so direct URLs (e.g., `/verify-otp?state=expired`, `/movies/mov-01/showtimes`, `/booking/payment-status?state=failed`) and browser refreshes return `index.html` instead of HTTP `404`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Vercel Deployment Readiness Checklist *(Verified at Gate 6 Per Module)*
- [ ] `npm run build` succeeds with zero TypeScript or bundler errors
- [ ] Direct access & `F5` refresh verified on nested dynamic URLs (e.g., `/tickets/:ticketId/validation`, `/booking/payment-status?state=failed`)
- [ ] Custom `*` `NotFoundScreen` renders cleanly for unknown paths (zero blank screens)
- [ ] Responsive mobile layouts verified (`360px`, `390px`, `430px`) + desktop preview frame check
- [ ] All SVG/image asset URLs use root-relative `/assets/...` paths (no broken relative nested-route URLs!)
- [ ] Direct screen previews hydrate mock data without requiring multi-step clicking from `/splash`
- [ ] Zero OTPs, mobile numbers, auth tokens, or PII appear in any URL, query string, or browser history entry

---

## 6. Verification Checklist (Planning Phase)
- [x] Every `C01–C34` requirement has a unique lowercase kebab-case named route.
- [x] Zero generic paths (`/page1`, `/screen2`, `/module1-screen3`).
- [x] Dynamic route parameters used for `:movieId`, `:eventId`, `:venueId`, `:showId`, `:slotId`, `:bookingId`, `:ticketId`, `:giftId`, `:offerId`.
- [x] Zero sensitive info (OTP, mobile, token, email, card) exposed in URLs.
- [x] All 7 Module 01 examples included verbatim (`/splash`, `/onboarding`, `/guest-entry`, `/login`, `/verify-otp`, `/location-permission`, `/select-city`) + `/home` placeholder rule.
- [x] `/screen-directory` specified and excluded from customer navigation.
- [x] All 5 preview-state examples covered (`/verify-otp?state=invalid`, `/verify-otp?state=expired`, `/select-city?state=empty`, `/location-permission?state=denied`, `/booking/payment-status?state=failed`).
