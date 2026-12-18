# HuntMyShow — Named Screen Routing Architecture & Route Registry (V1.3)

> **Status:** Planning Specification Only (V1.3) — **No application code, `src/routes/routeRegistry.ts`, `vercel.json`, or `react-router-dom` package created/installed yet.**  
> **Source Status (`B1` Resolved):** `HuntMyShow_Customer_App_Flow_Skill.md` has been verified and reconciled against `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`.  
> **Route Total:** **45 routes** = **40 Customer App routes** (`C01–C34`) + **3 System / Internal routes** (`/`, `/screen-directory`, `*`) + **2 New Internal Review routes** (`/prototype`, `/figma-export`).  
> **Governance Separation:** See [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) §1 for the 4-bucket split (`Company-Confirmed`, `User-Confirmed`, `Design Recommendations`, `Pending Approvals`).

---

## 1. Mandatory Routing Architecture (`React Router DOM` + `BrowserRouter`)

1. **Router Engine:** `react-router-dom` with **`BrowserRouter`** *(User-Confirmed Decision)*.
2. **Naming Rules:** Every full-page screen has a **unique, meaningful, human-readable, lowercase kebab-case URL**. Generic paths (`/page1`, `/screen2`, `/module1-screen3`) are prohibited.
3. **Browser Navigation Parity:** Support direct URL access, refresh (`F5`), Back/Forward history, and nested route resolution.
4. **Dynamic Parameters:** Semantic IDs `:movieId`, `:eventId`, `:venueId`, `:showId`, `:slotId`, `:bookingId`, `:ticketId`, `:giftId`, `:offerId`. Every dynamic route defines a **concrete non-PII mock URL** below.
5. **Query Parameters:** Filters (`?status=`, `?lang=`, `?genre=`, `?format=`, `?category=`, `?date=`, `?price=`, `?q=`, `?tab=`, `?diet=`), safe relative return context (`?returnTo=`), review scope (`?module=`), and deterministic preview states (`?state=`).
6. **Zero Sensitive Data in URLs:** **NEVER** expose OTPs, mobile numbers, emails, authentication tokens, card/UPI details, or recipient contact info in path segments or query strings. Use opaque mock IDs only (e.g., `gft-demo-01`).
7. **GA Quantity Flow Rule (V1.3 Unified):**
   - **Seated (`C13`):** `C11` → `C12` (`/venues/:venueId/shows/:showId/quantity`) → `C13` (`/venues/:venueId/shows/:showId/seats`).
   - **General Admission (`C14`):** `C11` → `C14` (`/venues/:venueId/slots/:slotId/passes`), where `C14` **embeds the `C12` quantity-limit rule/component inline** (General/VIP tier + per-tier count inside booking cap) so users are never asked for quantity twice. *(Optional `?qty=` query param reserved if founder ever prefers a standalone `C12` step before `C14`.)*
8. **Future Module Placeholder Rule:** `/home` renders **only a minimal transition placeholder** until Module 02 is approved.
9. **Preview-State Disclaimer:** `?state=...` values are strictly for design review against local mock data and **must never bypass real production authentication, authorization, or payment validation**.

---

## 2. Internal Review Views *(Strictly Outside Customer Navigation)*

Neither `/screen-directory`, `/prototype`, nor `/figma-export` may appear in the Customer App bottom tabs, header, or `C10` Profile menu.

### 2.1 Prototype View (`/prototype`)
- **Purpose:** Interactive mobile-first customer experience for stakeholder walkthroughs.
- **Capabilities:**
  - Centered mobile viewport shell on desktop (`390px` default with `360px` / `430px` toggles); full-bleed viewport on mobile devices.
  - Real `React Router DOM` (`BrowserRouter`) navigation, clickable flows, browser Back/Forward history, and booking context (`D3`).
  - Local mock JSON data + deterministic simulation controls (located solely in the external desktop review bezel — never mixed into customer UI).
  - Supports `?module=M1` and `?state=` deep links; `/home` remains a minimal transition placeholder until M02 approval.

### 2.2 Figma Export View (`/figma-export`)
- **Purpose:** Clean static artboard gallery optimized for **`html.to.design` Figma export**.
- **Capabilities:**
  - Renders **every approved screen and interaction state** as individual named HTML artboards (`HMS-Cust/CXX-*` frame wrappers, Flex/Grid auto-layout compliant).
  - Includes **errors, loading, skeleton, empty states, dialogs, bottom sheets, and overlays** (e.g., `C02` OTP sheet, `C16` variant sheet, `C18` T&C sheet, `C27` punched static overlay, `C33–C34` handoff sheets).
  - Reuses the **exact same React components** (`src/components/ui/*`) and **CSS variable design tokens** (`src/design-system/tokens.css`) — zero duplicate lookalike markup.
  - **Freezes timers and animations** (`data-export-mode="static"`: hold timers frozen at deterministic sample values e.g. `04:32`, CSS transitions/pulses/3D tilt disabled, `PunchHoleOverlay` frozen at `scale(1)` final `TICKET USED` state).
  - Keeps **editable HTML text** and **inline SVG / Lucide vector elements** (never canvas/raster snapshots).
  - Supports `?module=` filter to export approved modules cleanly without unimplemented stubs.

### 2.3 Screen Directory (`/screen-directory`)
- Module-grouped index displaying Requirement IDs, screen names, route patterns, concrete mock URLs, **Copy URL** action, **Open Screen** action, search & module filters, implementation status, and preview-state quick links.
- **Only implemented screens (or active placeholders like `/home`) expose active clickable links.**

---

## 3. Planned Centralized Route Registry (`src/routes/routeRegistry.ts`)

```ts
export type AuthRequirement = 'public' | 'guest-or-auth' | 'auth-required' | 'internal-review';
export type ImplementationStatus = 'not-started' | 'placeholder' | 'in-review' | 'implemented' | 'approved';

export interface ScreenRouteEntry {
  moduleId: 'M0' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'SYS';
  requirementId: string;           // 'C01'..'C34', 'UX-DIR', 'UX-PROTO', 'UX-FIGMA', 'SYS-ROOT', 'SYS-404'
  screenName: string;
  routePath: string;               // unique lowercase kebab-case pattern
  sampleMockUrl: string;           // concrete deterministic URL (non-PII)
  componentName: string;
  authRequirement: AuthRequirement;
  mockDataDependencies: string[];
  supportedStates: string[];       // allowed ?state= review values
  implementationStatus: ImplementationStatus;
  showInCustomerNav: boolean;      // false for internal review & system routes
}
```

---

## 4. Route Protection, Direct URL Access, Refresh & Context Recovery

| Scenario | Required Handling Rule | Failure / Recovery Path |
| :--- | :--- | :--- |
| **Auth Guard (`public` / `guest-or-auth`)** | Accessible directly without signing in. Preserves guest browsing across `M1–M4` & discovery. | No redirect wall. |
| **Auth Guard (`auth-required`)** | Protected Customer App actions (`C19–C25`, `C26–C27`, `C29–C31`). Unauthenticated visits redirect to `/login?context=checkout&returnTo=<safe-relative-path>`. | Allowlist validation rejects external/protocol-relative `?returnTo=` values (falls back to `/home`). Zero OTP/phone/tokens in URL. |
| **Auth Guard (`internal-review`)** | `/screen-directory`, `/prototype`, `/figma-export` — prototype review routes excluded from customer nav. | Never shown to customers in production builds (feature-flag gate note). |
| **Direct URL Access (Cold Entry)** | Opening any concrete URL (e.g., `/booking/summary`, `/tickets/tkt-hms-0101-a/validation?state=valid-punch`) works directly via `vercel.json` rewrite. | Hydrates deterministic **seed mock context** when draft/booking is absent so UX reviewers never see blank screens *(labeled with subtle `Mock Preview Context` indicator in review mode)*. |
| **Browser Refresh (`F5`)** | Re-reads persisted client state: `hms.session.v1` (`localStorage`), `hms.city.v1` (`localStorage`), `hms.bookings.v1` (`localStorage`), and `hms.draft.v1` (`sessionStorage`). | Recomputes hold expiry against stored `holdExpiresAt` epoch timestamp — expired timers transition cleanly to `?state=expired-hold` instead of resetting! |
| **Invalid / Unknown Dynamic ID** | Valid route pattern with nonexistent ID (e.g., `/movies/invalid-id`, `/tickets/missing-id`, `/gifts/claim/expired-demo`). | Renders **Entity Not Found** recovery state (distinct from unknown path `*` 404) with clear explanation + safe CTA back to parent catalog (`/movies`, `/events`, `/my-bookings`, `/home`). |
| **Unknown Path (`*`)** | Any unregistered URL path. | Custom `NotFoundScreen` (`SYS-404`) — zero blank screen; CTAs to `/splash` or `/home`. |
| **Booking Context Recovery (Draft Loss / Pending Pay)** | If `hms.draft.v1` is missing/corrupt on `/booking/checkout`, show recovery card back to `/movies` or `/events`. If a **payment is unresolved (`pending` / `received-booking-pending`)**, block starting a duplicate payment attempt and surface status check + `My Bookings (C28)` + `Support (C32)`. | Preserves reference ID in `hms.bookings.v1` so refreshing or clicking Back never causes accidental double-pay prompts. |

---

## 5. Complete Screen Route Registry (45 Routes: 40 Customer + 3 System + 2 Internal Review)

### 5.1 System & Internal UX Review Routes (5 Routes)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `SYS` | `SYS-ROOT` | Root Entry Redirect | `/` | `/` | `RootRedirect` | `public` | `session.mock` | Redirects to `/splash` (respects returning check) | `Not Started` |
| `M0` | `UX-DIR` | **Internal Screen Directory** *(hidden)* | `/screen-directory` | `/screen-directory` | `ScreenDirectoryScreen` | `internal-review` | `routeRegistry.ts` | `default`, search, module filter, copy/open active only | `Not Started` |
| `M0` | `UX-PROTO` | **Internal Prototype View** *(hidden)* | `/prototype` | `/prototype?module=M1` | `PrototypeViewScreen` | `internal-review` | `routeRegistry.ts`, all approved mocks | Mobile-first shell, live history, `?module=&route=&state=` | `Not Started` |
| `M0` | `UX-FIGMA` | **Internal Figma Export View** *(hidden)* | `/figma-export` | `/figma-export?module=M1` | `FigmaExportViewScreen` | `internal-review` | `routeRegistry.ts`, shared UI & tokens | Static frozen artboards, all states/sheets/overlays, `html.to.design` | `Not Started` |
| `SYS` | `SYS-404` | Custom Not Found | `*` | `/unknown-route-demo` | `NotFoundScreen` | `public` | — | `not-found` recovery to `/splash` or `/home` | `Not Started` |

### 5.2 Module 01 — Guest Entry & City Setup (7 Customer Routes, `C01–C03`) *(User-Confirmed Route Slugs)*

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M1` | `C01` | Splash / Entry | `/splash` | `/splash` | `SplashScreen` | `guest-or-auth` | `session.mock` | `default`, `loading`, `returning`, `offline` | `Not Started` |
| `M1` | `C01` | Optional Onboarding | `/onboarding` | `/onboarding` | `OnboardingScreen` | `guest-or-auth` | `onboarding.mock.json` | `default`, `step-1`, `step-2`, `reduced-motion` *(max 2 slides; Skip visible on both)* | `Not Started` |
| `M1` | `C01` | Guest Browsing Entry | `/guest-entry` | `/guest-entry` | `GuestEntryScreen` | `guest-or-auth` | `session.mock` | `default`, `loading`, `offline` | `Not Started` |
| `M1` | `C02` | Login (Mobile Number) | `/login` | `/login?context=checkout` | `LoginScreen` | `public` | `auth.mock` | `default`, `invalid`, `loading`, `error`, `disabled`, `offline` *(no phone in URL)* | `Not Started` |
| `M1` | `C02` | Verify OTP | `/verify-otp` | `/verify-otp?state=invalid` | `VerifyOtpScreen` | `public` | `auth.mock` | `default`, `invalid`, `expired`, `rate-limited`, `no-challenge`, `loading`, `success`, `error`, `offline` *(no OTP/phone in URL; `Cancel` ≠ `Change Number`)* | `Not Started` |
| `M1` | `C03` | Location Permission Primer | `/location-permission` | `/location-permission?state=denied` | `LocationPermissionScreen` | `guest-or-auth` | `location.mock` | `default`, `loading`, `granted`, `denied`, `unavailable`, `offline` | `Not Started` |
| `M1` | `C03` | Select / Search City | `/select-city` | `/select-city?state=empty` | `SelectCityScreen` | `guest-or-auth` | `cities.mock.json`, `location.mock` | `default`, `loading`, `skeleton`, `empty`, `selected` *(review suggested city: confirm or change)*, `error`, `offline`, `permission-denied` | `Not Started` |

### 5.3 Module 02 — Discovery & Search (7 Customer Routes, `C04–C10`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M2` | `C04` | Home *(M01 uses minimal transition placeholder)* | `/home` | `/home` | `HomeScreen` *(M01: `HomePlaceholder`)* | `guest-or-auth` | `home-feed.mock.json`, `ads.mock.json`, `cities.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M2` | `C05` | Movies Listing | `/movies` | `/movies?status=now-showing` | `MoviesListScreen` | `guest-or-auth` | `movies.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M2` | `C06` | Movie Details | `/movies/:movieId` | `/movies/mov-neon-horizon` | `MovieDetailScreen` | `guest-or-auth` | `movies.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `error`, `not-found`, `offline` | `Not Started` |
| `M2` | `C07` | All Events & Attractions | `/events` | `/events?category=concert` | `EventsListScreen` | `guest-or-auth` | `events.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M2` | `C08` | Event & Attraction Details | `/events/:eventId` | `/events/evt-indie-arena-live` | `EventDetailScreen` | `guest-or-auth` | `events.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `error`, `not-found`, `offline` | `Not Started` |
| `M2` | `C09` | Unified Search | `/search` | `/search?q=horizon&tab=all` | `SearchScreen` | `guest-or-auth` | `movies.mock.json`, `events.mock.json`, `venues.mock.json` | `default`, `loading`, `empty`, `error`, `offline` | `Not Started` |
| `M2` | `C10` | Profile Hub | `/profile` | `/profile` | `ProfileScreen` | `guest-or-auth` | `session.mock`, `wallet.mock.json`, `bookings.mock.json` | `default`, `guest`, `loading`, `error`, `offline` | `Not Started` |

### 5.4 Module 03 — Show, Seat & Pass Selection (5 Customer Routes, `C11–C14`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M3` | `C11` | Movie Showtime Selection | `/movies/:movieId/showtimes` | `/movies/mov-neon-horizon/showtimes?date=2026-12-20` | `ShowSlotSelectionScreen` | `guest-or-auth` | `movies.mock.json`, `shows.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `fast-filling`, `error`, `offline` | `Not Started` |
| `M3` | `C11` | Event Slot Selection | `/events/:eventId/slots` | `/events/evt-indie-arena-live/slots?date=2026-12-21` | `ShowSlotSelectionScreen` | `guest-or-auth` | `events.mock.json`, `shows.mock.json`, `venues.mock.json` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `fast-filling`, `error`, `offline` | `Not Started` |
| `M3` | `C12` | Ticket Quantity *(Seated path; rule reused inline in `C14`)* | `/venues/:venueId/shows/:showId/quantity` | `/venues/ven-aurora-imax/shows/shw-2030-imax/quantity` | `TicketQuantityScreen` | `guest-or-auth` | `shows.mock.json`, `bookingDraft.mock` | `default`, `selected`, `disabled`, `error`, `offline` | `Not Started` |
| `M3` | `C13` | Interactive Seat Map | `/venues/:venueId/shows/:showId/seats` | `/venues/ven-aurora-imax/shows/shw-2030-imax/seats` | `SeatMapScreen` | `guest-or-auth` | `seatmaps.mock.json`, `shows.mock.json` | `default`, `loading`, `skeleton`, `selected`, `sold-out`, `hold-expiring`, `error`, `offline` *(no AI-Pick)* | `Not Started` |
| `M3` | `C14` | General Admission Tiers *(embeds `C12` qty-limit rule)* | `/venues/:venueId/slots/:slotId/passes` | `/venues/ven-skyline-arena/slots/slt-1900-ga/passes` | `GeneralAdmissionScreen` | `guest-or-auth` | `passes.mock.json`, `shows.mock.json` | `default`, `loading`, `skeleton`, `selected`, `sold-out`, `error`, `offline` | `Not Started` |

### 5.5 Module 04 — Food & Cafeteria (2 Customer Routes, `C15–C16`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M4` | `C15` | Venue Cafeteria / Food Menu | `/venues/:venueId/cafeteria` | `/venues/ven-aurora-imax/cafeteria` | `CafeteriaMenuScreen` | `guest-or-auth` | `cafeteria.mock.json`, `bookingDraft.mock` | `default`, `loading`, `skeleton`, `empty`, `sold-out`, `skipped-food`, `error`, `offline` | `Not Started` |
| `M4` | `C16` | Food Item & Cart | `/booking/food-cart` | `/booking/food-cart` | `FoodCartScreen` | `guest-or-auth` | `cafeteria.mock.json`, `bookingDraft.mock` | `default`, `loading`, `empty`, `selected`, `sold-out`, `price-changed`, `error`, `offline` | `Not Started` |

### 5.6 Module 05 — Summary, Offers, Wallet & Checkout (10 Customer Routes, `C17–C25`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M5` | `C17` | Booking Summary & Hold Timer | `/booking/summary` | `/booking/summary` | `BookingSummaryScreen` | `guest-or-auth` | `bookingDraft.mock`, `offers.mock.json` | `default`, `loading`, `skeleton`, `hold-expiring`, `expired-hold`, `error`, `offline` | `Not Started` |
| `M5` | `C18` | Offers & Coupons | `/offers` | `/offers?context=booking` | `OffersScreen` | `guest-or-auth` | `offers.mock.json` | `default`, `loading`, `empty`, `applied`, `ineligible`, `expired`, `error`, `offline` | `Not Started` |
| `M5` | `C18` | Offer Details | `/offers/:offerId` | `/offers/off-weekend-100` | `OfferDetailScreen` | `guest-or-auth` | `offers.mock.json` | `default`, `loading`, `eligible`, `ineligible`, `expired`, `not-found`, `error` | `Not Started` |
| `M5` | `C19` | Checkout & Payment Modes | `/booking/checkout` | `/booking/checkout` | `CheckoutScreen` | `auth-required` *(C02 gate)* | `bookingDraft.mock`, `wallet.mock.json`, `offers.mock.json` | `default`, `loading`, `selected`, `disabled`, `error`, `offline` | `Not Started` |
| `M5` | `C20` | Payment Status Resolver *(double-pay locked while unresolved)* | `/booking/payment-status` | `/booking/payment-status?state=failed` | `PaymentStatusScreen` | `auth-required` | `payments.mock.json`, `bookingDraft.mock` | `processing`, `pending`, `received-booking-pending`, `failed`, `cancelled`, `expired-hold`, `success` | `Not Started` |
| `M5` | `C21` | Booking Confirmation | `/booking/confirmation/:bookingId` | `/booking/confirmation/bkg-hms-2026-0101` | `BookingConfirmationScreen` | `auth-required` | `bookings.mock.json`, `rewards.mock.json` | `default`, `success`, `loading`, `not-found`, `error`, `offline` | `Not Started` |
| `M5` | `C22` | Wallet Home | `/wallet` | `/wallet` | `WalletHomeScreen` | `auth-required` | `wallet.mock.json` | `default`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M5` | `C23` | Wallet Recharge | `/wallet/recharge` | `/wallet/recharge` | `WalletRechargeScreen` | `auth-required` | `wallet.mock.json` | `default`, `loading`, `pending`, `failed`, `success`, `disabled`, `offline` | `Not Started` |
| `M5` | `C24` | Wallet Payment Option | `/booking/wallet-payment` | `/booking/wallet-payment` | `WalletPaymentScreen` | `auth-required` | `wallet.mock.json`, `bookingDraft.mock` | `default`, `insufficient-balance`, `selected`, `error`, `offline` | `Not Started` |
| `M5` | `C25` | Post-Booking Coupon Reward | `/rewards/coupon/:offerId` | `/rewards/coupon/rwd-next-20-mock` | `CouponRewardScreen` | `auth-required` | `rewards.mock.json` | `default`, `copied`, `used`, `expired`, `not-found`, `error` | `Not Started` |

### 5.7 Module 06 — 3D Ticket, Punch & Gifting (7 Customer Routes, `C26–C32`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M6` | `C28` | My Bookings Hub *(incl. Pending Verification cards — no QR while unresolved)* | `/my-bookings` | `/my-bookings?tab=upcoming` | `MyBookingsScreen` | `guest-or-auth` | `bookings.mock.json` | `default`, `guest`, `pending-verification`, `unavailable`, `loading`, `skeleton`, `empty`, `error`, `offline` | `Not Started` |
| `M6` | `C26` | Premium 3D Digital Ticket | `/tickets/:ticketId` | `/tickets/tkt-hms-0101-a` | `Ticket3DScreen` | `auth-required` | `tickets.mock.json`, `bookings.mock.json` | `default`, `valid`, `used`, `cancelled`, `offline`, `reduced-motion`, `not-found`, `error` | `Not Started` |
| `M6` | `C27` | Ticket-Punch Validation *(sim only; no V07 app)* | `/tickets/:ticketId/validation` | `/tickets/tkt-hms-0101-a/validation?state=valid-punch` | `TicketPunchScreen` | `auth-required` | `tickets.mock.json` | `valid-punch`, `used`, `already-used`, `invalid`, `wrong-show`, `expired`, `cancelled`, `reduced-motion` | `Not Started` |
| `M6` | `C29` | Gift Your Tickets (Send) | `/tickets/:ticketId/gift` | `/tickets/tkt-hms-0101-a/gift` | `GiftSendScreen` | `auth-required` | `tickets.mock.json`, `gifts.mock.json` | `default`, `ineligible`, `pending`, `accepted`, `unsuccessful`, `expired`, `offline` | `Not Started` |
| `M6` | `C30` | Receive / Claim a Gift | `/gifts/claim/:giftId` | `/gifts/claim/gft-demo-01` | `GiftClaimScreen` | `auth-required` | `gifts.mock.json` | `default`, `accepted`, `declined`, `expired`, `already-claimed`, `not-found`, `error`, `offline` | `Not Started` |
| `M6` | `C31` | Cancellation & Refund | `/bookings/:bookingId/cancel` | `/bookings/bkg-hms-2026-0101/cancel` | `CancelRefundScreen` | `auth-required` | `bookings.mock.json`, `refunds.mock.json` | `default`, `selected`, `ineligible`, `pending`, `completed`, `failed`, `not-found`, `offline` | `Not Started` |
| `M6` | `C32` | Support & Policies | `/support` | `/support?bookingId=bkg-hms-2026-0101&topic=payment` | `SupportPoliciesScreen` | `public` | `support.mock.json` | `default`, `loading`, `empty`, `success`, `error`, `offline` | `Not Started` |

### 5.8 Module 07 — Last-mile Companion (2 Customer Routes, `C33–C34`)

| Module | Req ID | Screen Name | Route Path | Concrete Mock URL | Component Name | Auth Req | Mock Data Dependencies | Supported Interaction States (`?state=`) | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `M7` | `C33` | Get Directions (Google Maps Handoff) | `/venues/:venueId/directions` | `/venues/ven-aurora-imax/directions?bookingId=bkg-hms-2026-0101` | `DirectionsScreen` | `guest-or-auth` | `venues.mock.json`, `location.mock` | `default`, `loading`, `permission-denied`, `app-missing`, `not-found`, `error`, `offline` | `Not Started` |
| `M7` | `C34` | Book a Cab (3P Handoff) | `/venues/:venueId/book-cab` | `/venues/ven-aurora-imax/book-cab?bookingId=bkg-hms-2026-0101` | `BookCabScreen` | `guest-or-auth` | `venues.mock.json`, `cabPartners.mock.json` | `default`, `loading`, `unavailable`, `not-found`, `error`, `offline` | `Not Started` |

---

## 6. Vercel Hosting & SPA Fallback Specification (`vercel.json`)

To be created **only when implementation is approved** (not created yet):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Vercel Deployment Readiness Checklist *(Tested at Gate 6 Per Module)*
- [ ] Production build succeeds cleanly (`npm run build`)
- [ ] Direct nested-route access & refresh (`F5`) return `200` SPA shell (zero HTTP `404`)
- [ ] Custom `*` `NotFoundScreen` & entity-not-found recovery views verified
- [ ] Responsive mobile layouts (`360px`, `390px`, `430px`) + desktop review views (`/prototype`, `/figma-export`, `/screen-directory`)
- [ ] Root-relative `/assets/...` paths prevent broken SVGs on nested routes
- [ ] Direct mock preview hydration works without navigating from `/splash`
- [ ] Zero OTPs, phone numbers, tokens, or PII appear in URLs or history
