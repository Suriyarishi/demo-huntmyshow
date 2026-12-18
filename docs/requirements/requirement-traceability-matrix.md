# HuntMyShow — Requirement Traceability Matrix (RTM, V1.3)

**Source Authority:** `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` (Version 2.0, 16 Dec 2026) + verified `HuntMyShow_Customer_App_Flow_Skill.md` (V1.3, 18 Dec 2026)  
**Blocker `B1` Status:** **RESOLVED** — `HuntMyShow_Customer_App_Flow_Skill.md` verified in project root and reconciled against V2.0 (34 `C` IDs, 45 routes, 6 gates aligned). **`B2–B7` remain pending.**  
**Scope:** Customer App Only (`C01–C34`, **45 planned routes**: 40 customer + 3 system + 2 internal review). Admin (`S01–S10`, `V01–V06`), Scanner App (`V07`), Group Booking, Split-Bill, Standalone Food Delivery, and AI features are **Out of Scope**.

---

## 1. Four-Bucket Governance Separation (V1.3)

### 1.1 Company-Confirmed Requirements *(Source: `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`)*
- Multi-category India ticketing platform (`Movies`, `Concerts`, `Stand-up Comedy`, `Theatre/Drama`, `Sports`, `Government/Public Events`, `Museums`, `Other`) with BookMyShow as functional UX benchmark and original HuntMyShow branding.
- Customer App screens **`C01–C34`** (guest browsing + login gate at checkout; distinct movie vs. non-movie metadata; timed/seated `C13` vs. GA `C14`; optional venue-specific cafeteria `C15–C16` with Skip option; itemized summary & hold timer `C17`; customer offers hiding internal sponsor category `C18`; checkout & unresolved payment recovery `C19–C20`; confirmation `C21`; wallet home/recharge/checkout `C22–C24`; post-booking coupon reward `C25`; 3D ticket + punch-hole validation metaphor `C26–C27` keeping QR legible; My Bookings `C28`; gifting & exclusive transfer `C29–C30`; cancellation/refund `C31`; support/policies `C32`; Google Maps directions `C33`; third-party cab handoff `C34`).
- UI/UX design & mock prototype only — no backend, live payments, live inventory, or real QR validation.
- Phase 1 exclusions: AI features, reviews, advanced loyalty, standalone food delivery.

### 1.2 User-Confirmed Decisions *(Explicit Project Instructions & Approvals)*
- Current scope is **Customer App only** (`M1–M7`); no admin dashboards, scanner apps, group booking, or split-bill.
- Working primary brand color: **`#04BB49`** (no white text on primary green button).
- Working technical stack: **React, Vite, TypeScript, React Router DOM (`BrowserRouter`), Tailwind CSS, CSS variable tokens, Lucide icons (`strokeWidth={1.75}`), original custom SVG illustrations, local mock JSON, CSS micro-interactions**.
- **Named Screen Routing & Vercel Protocol:** Unique lowercase kebab-case URLs, dynamic entity params, concrete mock URLs, zero OTPs/phones/tokens in URLs, minimal `/home` placeholder until M02, `vercel.json` SPA rewrite spec (created at implementation gate).
- **Internal Review Routes** (hidden from customer nav): **`/screen-directory`**, **`/prototype`**, **`/figma-export`**.
- **6 Approval Gates** (`Gate 1–6`) + **12-column Work Status Sheet** + single-module execution (never build all modules simultaneously).
- Out-of-scope `AI Smart Pick` removed from active Design System; Admin/Scanner primitives quarantined separately.

### 1.3 Design Recommendations *(UX Proposals — Pending Sign-Off)*
- Dark cinematic theme (`#090A0F` canvas, `#12141D` surface, `#1A1D2B` elevated, `#F8FAFC` / `#94A3B8` text) as prototype default.
- Mandatory **`#090A0F` dark text/icons** inside solid `#04BB49` buttons (`7.73:1` design-phase calc; white fails `2.56:1`).
- Non-color `SeatNode` differentiation (`outline` Available, `solid + check` Selected, `hatch + border` Blocked, `× + border` Sold).
- **Unified GA quantity rule (`V1.3`):** `C14` embeds `C12` quantity-limit rule inline (avoids asking GA users for quantity twice); seated `C13` retains standalone `C12`.
- Hiding bottom tab bar during focused funnel (`C11–C20`) and single restrained header ambient tint (`opacity <= 0.28`, `blur(64px)`).
- Positioning `C27` `44px` circular punch cutout **above** the 68% perforation seam (`B5`) and `prefers-reduced-motion` static `TICKET USED` fallback.
- Concrete mock URL slugs for M02–M07 routes and `sessionStorage` / `localStorage` key layout (`hms.draft.v1`, `hms.session.v1`, `hms.city.v1`, `hms.bookings.v1`).
- Recommended module sequence `M1 → M7` and baseline 12-column Work Status Sheet (`B2`).

### 1.4 Pending Approvals *(Founder / User Open Items)*
- **`B1` (`RESOLVED` — 18 Dec 2026):** `HuntMyShow_Customer_App_Flow_Skill.md` verified in workspace root and reconciled with V2.0 `.docx` (`C01–C34`, 45 routes, 6 gates).
- **`B2`:** Confirm adopting `docs/work-status/work-status-sheet.md`.
- **`B3`:** `--semantic-success` (`#10B981`) vs. `#04BB49` (`1.01:1` collision): keep icon/outline separation or shift success hue?
- **`B4`:** Confirm light mode (`#F7F8FC`) deferred from dark-only prototype (`#04BB49` fails `2.41:1` on `#F7F8FC`).
- **`B5`:** Confirm `C27` punch-hole placement above the 68% perforation seam.
- **`B6`:** Confirm `V2.0` responsive desktop website parity deferred while executing Customer App only *(note: a desktop preview of the mobile app does **not** satisfy website parity)*.
- **`B7`:** Final brand logo, typography, secondary colors, launch cities, venue partners, commission rules, food fulfilment rules, ad pricing, coupon sponsor eligibility, wallet provider/limits/benefits/split-pay, refund policy, gift eligibility/expiry/transfer rules, and cab referral partners.
- **`FUT-AI-01`:** AI Smart Pick halo / `AI-Pick` `SeatNode` *(Unapproved future concept — quarantined in `huntmyshow_design_system_skill.md` §6)*.

---

## 2. End-to-End Traceability (`V2.0` / Internal → Module → Route → DFD → Flow → Planned SVG → Status)

| Req ID | Requirement Summary | Module | Route Pattern | DFD | Flow / State Diagram | Planned SVG *(Not Built)* | Status |
| :-: | :--- | :-: | :--- | :-: | :--- | :--- | :---: |
| `UX-DIR` | Internal Screen Directory *(hidden)* | M0 | `/screen-directory` | — | — | — | Planned |
| `UX-PROTO` | Internal Prototype View *(hidden)* | M0 | `/prototype` | — | — | — | Planned |
| `UX-FIGMA` | Internal Figma Export View *(hidden)* | M0 | `/figma-export` | — | — | — | Planned |
| `C01` | Splash / entry, onboarding, guest browse | M1 | `/splash`, `/onboarding`, `/guest-entry` | `1.1` | `nav-m01-guest-entry`, `application-sitemap` | `hms-brand-mark.svg`, `city-skyline-3d.svg` | Awaiting Module Selection |
| `C02` | Login / OTP gate at checkout | M1 *(gate)* | `/login`, `/verify-otp` | `1.4–1.5` | `nav-m01-guest-entry`, `decision-checkout-auth-payment`, `error-recovery-flows` | `otp-shield-3d.svg` | Awaiting Module Selection |
| `C03` | City selection, confirm/change & GPS fallback | M1 | `/location-permission`, `/select-city` | `1.2–1.3` | `nav-m01-guest-entry`, `application-sitemap`, `error-recovery-flows` | `city-location-pin-3d.svg` | Awaiting Module Selection |
| `C04` | Home + ad placements *(M01 placeholder)* | M2 | `/home` | `2.0` | `application-sitemap`, `nav-m01-guest-entry`, `nav-movie-booking-flow`, `nav-event-ga-flow` | `cat-*-3d.svg` (7) | Planned |
| `C05` | Movies listing | M2 | `/movies` | `2.0` | `nav-movie-booking-flow` | `cat-movies-3d.svg`, `empty-search-3d.svg` | Planned |
| `C06` | Movie details (cinema template) | M2 | `/movies/:movieId` | `2.0` | `nav-movie-booking-flow`, `nav-last-mile-handoff` | — | Planned |
| `C07` | All events & attractions | M2 | `/events` | `2.0` | `nav-event-ga-flow` | `cat-concerts/comedy/theatre/sports/museum/public-3d.svg` | Planned |
| `C08` | Event details (non-movie template) | M2 | `/events/:eventId` | `2.0` | `nav-event-ga-flow`, `nav-last-mile-handoff` | — | Planned |
| `C09` | Unified search | M2 | `/search` | `2.0` | `application-sitemap` | `empty-search-3d.svg` | Planned |
| `C10` | Profile hub | M2 | `/profile` | `2.0` | `application-sitemap` | — | Planned |
| `C11` | Show / slot selection | M3 | `/movies/:movieId/showtimes`, `/events/:eventId/slots` | `3.0` | `nav-movie-booking-flow`, `nav-event-ga-flow` | — | Planned |
| `C12` | Ticket quantity *(seated step; rule embedded in `C14`)* | M3 | `/venues/:venueId/shows/:showId/quantity` | `3.0` | `nav-movie-booking-flow`, `nav-event-ga-flow` | — | Planned |
| `C13` | Seat map *(no AI-Pick)* | M3 | `/venues/:venueId/shows/:showId/seats` | `3.0` | `nav-movie-booking-flow` | `cinema-stage-screen-3d.svg` | Planned (`B3`) |
| `C14` | General admission tiers *(embeds `C12` qty rule)* | M3 | `/venues/:venueId/slots/:slotId/passes` | `3.0` | `nav-event-ga-flow` | `ga-pass-tier-3d.svg` | Planned |
| `C15` | Cafeteria / food menu (optional) | M4 | `/venues/:venueId/cafeteria` | `4.0` | `nav-movie-booking-flow`, `nav-event-ga-flow` | `food-popcorn/drink/combo/snack-water-3d.svg` | Planned |
| `C16` | Food item / cart | M4 | `/booking/food-cart` | `4.0` | `nav-movie-booking-flow` | `food-combo-3d.svg` | Planned |
| `C17` | Booking summary & hold timer | M5 | `/booking/summary` | `5.0` | `nav-movie-booking-flow`, `nav-event-ga-flow`, `decision-checkout-auth-payment` | — | Planned |
| `C18` | Offers & coupons (no sponsor tag) | M5 | `/offers`, `/offers/:offerId` | `5.0` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned (`B7`) |
| `C19` | Checkout *(idempotent submit lock + `C02` gate)* | M5 | `/booking/checkout` | `5.0 ↔ 1.4–1.5` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | — | Planned |
| `C20` | Payment status & pending recovery *(poll/lock/support)* | M5 | `/booking/payment-status` | `5.0` | `nav-movie-booking-flow`, `decision-checkout-auth-payment`, `error-recovery-flows` | `payment-status-3d.svg` | Planned |
| `C21` | Confirmation | M5 | `/booking/confirmation/:bookingId` | `5.0` | `nav-movie-booking-flow`, `decision-checkout-auth-payment`, `nav-last-mile-handoff` | `booking-confirmed-3d.svg` | Planned |
| `C22` | Wallet home | M5 | `/wallet` | `5.0` | `application-sitemap` | `wallet-card-3d.svg` | Planned (`B7`) |
| `C23` | Wallet recharge (mock limits) | M5 | `/wallet/recharge` | `5.0` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned (`B7`) |
| `C24` | Wallet payment at checkout | M5 | `/booking/wallet-payment` | `5.0` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned (`B7`) |
| `C25` | Coupon reward (mock 20%) | M5 | `/rewards/coupon/:offerId` | `5.0` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned (`B7`) |
| `C26` | Premium 3D ticket | M6 | `/tickets/:ticketId` | `6.0` | `nav-movie-booking-flow`, `state-ticket-punch-lifecycle`, `error-recovery-flows` | `ticket-stub-ornament-3d.svg` | Planned |
| `C27` | Ticket-punch animation (sim scan) | M6 | `/tickets/:ticketId/validation` | `6.0` | `nav-movie-booking-flow`, `state-ticket-punch-lifecycle` | `ticket-stub-ornament-3d.svg` | Planned (`B5`) |
| `C28` | My Bookings *(incl. `Pending verification` — no QR while unresolved)* | M6 | `/my-bookings` | `6.0` | `application-sitemap`, `decision-checkout-auth-payment`, `state-gift-ownership-lifecycle` | `empty-bookings-3d.svg` | Planned |
| `C29` | Gift your tickets (send) | M6 | `/tickets/:ticketId/gift` | `6.0` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned (`B7`) |
| `C30` | Receive / claim gift (exclusive) | M6 | `/gifts/claim/:giftId` | `6.0` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned (`B7`) |
| `C31` | Cancellation / refund | M6 | `/bookings/:bookingId/cancel` | `6.0` | `state-ticket-punch-lifecycle` | — | Planned (`B7`) |
| `C32` | Support / policies *(incl. pending-pay help)* | M6 | `/support` | `6.0` | `application-sitemap`, `decision-checkout-auth-payment` | — | Planned |
| `C33` | Get Directions (Google Maps) | M7 | `/venues/:venueId/directions` | `7.0` | `nav-last-mile-handoff`, `error-recovery-flows` | `maps-directions-3d.svg` | Planned |
| `C34` | Book a Cab (3P handoff) | M7 | `/venues/:venueId/book-cab` | `7.0` | `nav-last-mile-handoff`, `error-recovery-flows` | `cab-handoff-3d.svg` | Planned (`B7`) |
| `GLB` | Cross-module offline / error state | All | `*` / `?state=offline` | All | `error-recovery-flows` | `error-offline-3d.svg` | Planned |

---

## 3. Out-of-Scope & Unapproved Future Concepts (Quarantined)

| Excluded / Quarantined Item | Source Reference | Handling |
| :--- | :--- | :--- |
| Company Super Admin (`S01–S10`) & Venue Admin (`V01–V06`) | V2.0 p.06–07 / Design System §5 | Excluded from Customer App; frame prefixes & primitives separated |
| Standalone Entry Scanner App (`V07`) | V2.0 p.06 / Design System §5 | Excluded (`C27` simulates scan trigger only) |
| Group Booking & Split-Bill | User-Confirmed Scope | Excluded |
| Standalone Food Delivery & Advertiser Self-Service Portal | V2.0 p.03 / p.07 / p.09 | Excluded |
| **`FUT-AI-01` — AI Smart Pick / Best View Auto-Pick / AI mood / auto coupon matching** | Design System §6 / Flow Skill §3 / V2.0 p.09 | Removed from active tokens/components; preserved as **Unapproved — Excluded** |
| User Reviews & Advanced Loyalty | V2.0 p.09 | Excluded |
| Real Backend / Live Payment / QR Auth / Partner APIs | V2.0 p.09 | Local mock JSON & simulated state only |
