# HuntMyShow — Requirement Traceability Matrix (RTM, V1.2 Docs Revision)

**Source Authority:** `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` (Version 2.0, 16 Dec 2026)  
**Missing Mandatory Input (`B1`):** `HuntMyShow_Customer_App_Flow_Skill.md` — **NOT present in workspace; content NOT invented. Hard blocker before Gate 1 implementation.**  
**Scope:** Customer App Only (`C01–C34`). Admin (`S01–S10`, `V01–V06`), Scanner App (`V07`), Group Booking, Split-Bill, Standalone Food Delivery, and AI features are **Out of Scope**.

---

## 1. Governance Separation: Confirmed vs. Recommended vs. Pending Founder Decisions

Every planning statement is strictly separated into one of three buckets so unapproved UX proposals are never mistaken for company-confirmed requirements:

### 1.1 Company-Confirmed Requirements *(Source: `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` + Explicit User Confirmations)*
- Multi-category India ticketing platform (`Movies`, `Concerts`, `Stand-up Comedy`, `Theatre/Drama`, `Sports`, `Government/Public Events`, `Museums`, `Other`) with BookMyShow as functional UX benchmark and original HuntMyShow branding.
- Customer App screens **`C01–C34`** (guest browsing + login gate at checkout; distinct movie vs. non-movie metadata; timed/seated `C13` vs. general admission `C14`; optional venue-specific cafeteria `C15–C16` with Skip option; itemized summary & hold timer `C17`; customer offers hiding internal sponsor category `C18`; checkout & unresolved payment status recovery `C19–C20`; confirmation `C21`; wallet home/recharge/checkout `C22–C24`; post-booking coupon reward `C25`; 3D ticket + punch-hole validation metaphor `C26–C27` keeping QR legible; My Bookings `C28`; gifting & exclusive transfer `C29–C30`; cancellation/refund `C31`; support/policies `C32`; Google Maps directions `C33`; third-party cab handoff `C34`).
- Customer App **only** for current execution (no admin dashboards, no scanner app, no group booking, no split-bill, no standalone food delivery, no AI features in Phase 1).
- UI/UX design & mock front-end prototype only — no backend, live payments, live inventory, or real QR validation.
- Working primary color **`#04BB49`** (explicitly confirmed by user on 16 Dec 2026), working prototype stack (`React`, `Vite`, `TypeScript`, `React Router DOM` with `BrowserRouter`, `Tailwind CSS`, CSS variable tokens, `Lucide icons`, custom SVGs, local mock JSON, CSS micro-interactions), and **Named Screen Routing & Vercel Deployment Protocol** (`docs/project-plan/screen-route-registry.md`, planned `src/routes/routeRegistry.ts`, `/screen-directory`, `vercel.json` SPA fallback, zero sensitive data in URLs).

### 1.2 Design Recommendations *(UX Proposals — NOT Approved Company Requirements Until Signed Off)*
- Dark cinematic theme (`#090A0F` canvas, `#12141D` surface, `#1A1D2B` elevated, `#F8FAFC` / `#94A3B8` text) as working default.
- Mandatory **`#090A0F` dark text/icons** on solid `#04BB49` buttons (`7.73:1` design-phase calc; white fails at `2.56:1`).
- Non-color semantic state cues on `SeatNode` (`outline` Available, `solid + check` Selected, `hatch + border` Blocked, `× + border` Sold).
- Hiding bottom tab bar during focused booking funnel (`C11–C20`) and placing `C02` OTP login gate as a reusable bottom sheet/flow returning to `C17` intact.
- Positioning `C27` `44px` circular punch cutout **above** the 68% perforation seam so the QR matrix stays legible (`B5`).
- Single restrained header ambient tint (`opacity <= 0.28`, `blur(64px)`) and `prefers-reduced-motion` static `TICKET USED` fallback.
- Module execution order `M1 → M7` with **6 approval gates** and 3D SVG asset inventory (`public/assets/graphics/<module>/`).
- Baseline 12-column Work Status Sheet (`docs/work-status/work-status-sheet.md`) adopted pending confirmation (`B2`).

### 1.3 Pending Founder Decisions *(Source: V2.0 p.09 + Open Review Items)*
- **`B1`** — Supply `HuntMyShow_Customer_App_Flow_Skill.md` OR formally waive in favor of V2.0 `.docx`.
- **`B2`** — Confirm adopting baseline `docs/work-status/work-status-sheet.md`.
- **`B3`** — `--semantic-success` (`#10B981`) vs. `#04BB49` primary (`1.01:1` collision): keep icon/outline separation or shift success hue?
- **`B4`** — Light mode (`#F7F8FC`) scope: deferred out of dark-only prototype? (Note: `#04BB49` fails `2.41:1` on `#F7F8FC`.)
- **`B5`** — Approve `C27` punch-hole placement above the 68% perforation seam.
- **`B6`** — Confirm `V2.0` responsive desktop website parity is deferred while executing Customer App only.
- **`B7`** — Final brand logo, typography, secondary colors, initial launch cities, venue partners & category rollout; commission model/rates; food fulfilment rules; ad placement/pricing; coupon sponsor eligibility rules; wallet provider/recharge limits/benefits/split-pay policy; refund rules; gift eligibility/claim expiry/ownership transfer rules; cab referral partners & agreements.
- **`FUT-AI-01`** — AI Smart Pick halo / `AI-Pick` seat state *(unapproved future concept — quarantined in `huntmyshow_design_system_skill.md` §6, excluded from Phase 1)*.

---

## 2. End-to-End Traceability (`V2.0` → Module → Screen → DFD → Flow → Planned SVG → Status)

| Req ID | V2.0 Requirement (Confirmed) | Module | DFD Process | Data Store(s) | Primary Flow / State Diagram | Planned SVG Asset(s) *(Not Built)* | Approval / Status |
| :-: | :--- | :-: | :-: | :--- | :--- | :--- | :--- |
| `C01` | p.02 Splash / entry, optional onboarding, guest browse | M1 | `1.1` | `D1` | `nav-m01-guest-entry`, `application-sitemap` | `hms-brand-mark.svg`, `city-skyline-3d.svg` | Planned (`B1` blocked) |
| `C02` | p.02 Login / sign-up (OTP gate at checkout) | M1 *(gate)* | `1.4`, `1.5` | `D1` | `nav-m01-guest-entry`, `nav-movie-booking-flow`, `decision-checkout-auth-payment`, `error-recovery-flows` | `otp-shield-3d.svg` | Planned (`B1` blocked) |
| `C03` | p.02 City selection & GPS fallback | M1 | `1.2`, `1.3` | `D1`, `D2` | `nav-m01-guest-entry`, `application-sitemap`, `error-recovery-flows` | `city-location-pin-3d.svg`, `city-skyline-3d.svg` | Planned (`B1` blocked) |
| `C04` | p.02 Home + ad placements | M2 | `2.0` | `D1`, `D2`, `D4` | `application-sitemap`, `nav-m01-guest-entry`, `nav-movie-booking-flow`, `nav-event-ga-flow` | `cat-*-3d.svg` (7 icons) | Planned |
| `C05` | p.02 Movies listing | M2 | `2.0` | `D2` | `nav-movie-booking-flow` | `cat-movies-3d.svg`, `empty-search-3d.svg` | Planned |
| `C06` | p.02 Movie details (cinema template) | M2 | `2.0` | `D2` | `nav-movie-booking-flow`, `nav-last-mile-handoff` | — *(poster ratio 2:3)* | Planned |
| `C07` | p.02 All events & attractions | M2 | `2.0` | `D2` | `nav-event-ga-flow` | `cat-concerts/comedy/theatre/sports/museum/public-3d.svg` | Planned |
| `C08` | p.02 Event details (non-movie template) | M2 | `2.0` | `D2` | `nav-event-ga-flow`, `nav-last-mile-handoff` | — *(category-specific)* | Planned |
| `C09` | p.02 Unified search | M2 | `2.0` | `D2` | `application-sitemap` | `empty-search-3d.svg` | Planned |
| `C10` | p.02 Profile hub | M2 | `2.0` | `D1`, `D4`, `D5`, `D6` | `application-sitemap` | — *(Lucide icons)* | Planned |
| `C11` | p.03 Show / slot selection | M3 | `3.0` | `D2`, `D3` | `nav-movie-booking-flow`, `nav-event-ga-flow` | — *(UI component)* | Planned |
| `C12` | p.03 Ticket quantity | M3 | `3.0` | `D3` | `nav-movie-booking-flow` | — *(UI component)* | Planned |
| `C13` | p.03 Seat map *(no AI-Pick)* | M3 | `3.0` | `D2`, `D3` | `nav-movie-booking-flow` | `cinema-stage-screen-3d.svg` | Planned (`B3` open) |
| `C14` | p.03 General admission tiers | M3 | `3.0` | `D2`, `D3` | `nav-event-ga-flow` | `ga-pass-tier-3d.svg` | Planned |
| `C15` | p.03 Cafeteria / food menu (optional) | M4 | `4.0` | `D2`, `D3` | `nav-movie-booking-flow`, `nav-event-ga-flow` | `food-popcorn/drink/combo/snack-water-3d.svg` | Planned |
| `C16` | p.03 Food item / food cart | M4 | `4.0` | `D2`, `D3` | `nav-movie-booking-flow` | `food-combo-3d.svg` | Planned |
| `C17` | p.03 Booking summary & hold timer | M5 | `5.0` | `D3`, `D4` | `nav-movie-booking-flow`, `nav-event-ga-flow`, `decision-checkout-auth-payment`, `error-recovery-flows` | — *(UI + timer)* | Planned |
| `C18` | p.04 Offers & coupons (no sponsor tag) | M5 | `5.0` | `D4` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned (`B7` open) |
| `C19` | p.04 Checkout (guest auth gate) | M5 | `5.0` ↔ `1.4/1.5` | `D1`, `D3`, `D4`, `D5` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | — *(UI + Lucide)* | Planned |
| `C20` | p.04 Payment status (no double-pay) | M5 | `5.0` | `D3`, `D5`, `D6` | `nav-movie-booking-flow`, `decision-checkout-auth-payment`, `error-recovery-flows` | `payment-status-3d.svg` | Planned |
| `C21` | p.04 Confirmation | M5 | `5.0` | `D6` | `nav-movie-booking-flow`, `decision-checkout-auth-payment`, `nav-last-mile-handoff` | `booking-confirmed-3d.svg` | Planned |
| `C22` | p.04 Wallet home | M5 | `5.0` | `D5` | `application-sitemap` | `wallet-card-3d.svg` | Planned (`B7` open) |
| `C23` | p.04 Wallet recharge (mock limits) | M5 | `5.0` | `D5` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned (`B7` open) |
| `C24` | p.04 Wallet payment at checkout | M5 | `5.0` | `D3`, `D5` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned (`B7` open) |
| `C25` | p.04 Coupon reward (mock 20%) | M5 | `5.0` | `D4`, `D6` | `nav-movie-booking-flow`, `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned (`B7` open) |
| `C26` | p.05 Premium 3D ticket | M6 | `6.0` | `D6` | `nav-movie-booking-flow`, `state-ticket-punch-lifecycle`, `error-recovery-flows` | `ticket-stub-ornament-3d.svg` | Planned |
| `C27` | p.05 Ticket-punch animation (sim scan) | M6 | `6.0` | `D6` | `nav-movie-booking-flow`, `state-ticket-punch-lifecycle` | `ticket-stub-ornament-3d.svg` | Planned (`B5` open) |
| `C28` | p.05 My Bookings | M6 | `6.0` | `D6` | `application-sitemap`, `state-gift-ownership-lifecycle` | `empty-bookings-3d.svg` | Planned |
| `C29` | p.05 Gift your tickets (send) | M6 | `6.0` | `D6` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned (`B7` open) |
| `C30` | p.05 Receive a gift (claim/transfer) | M6 | `6.0` | `D6` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned (`B7` open) |
| `C31` | p.05 Cancellation / refund | M6 | `6.0` | `D5`, `D6` | `state-ticket-punch-lifecycle` | — *(UI + Lucide)* | Planned (`B7` open) |
| `C32` | p.05 Support / policies | M6 | `6.0` | `D6`, `D7` | `application-sitemap` | — *(UI + Lucide)* | Planned |
| `C33` | p.06 Get Directions (Google Maps) | M7 | `7.0` | `D2`, `D6` | `nav-last-mile-handoff`, `error-recovery-flows` | `maps-directions-3d.svg` | Planned |
| `C34` | p.06 Book a Cab (3P handoff) | M7 | `7.0` | `D2`, `D6` | `nav-last-mile-handoff`, `error-recovery-flows` | `cab-handoff-3d.svg` | Planned (`B7` open) |
| `GLB` | Cross-module offline / error state | All | All | — | `error-recovery-flows` | `error-offline-3d.svg` | Planned |

---

## 3. Out-of-Scope & Unapproved Future Concepts (Quarantined)

| Excluded / Quarantined Item | Source Reference | Handling |
| :--- | :--- | :--- |
| Company Super Admin (`S01–S10`) & Venue Admin (`V01–V06`) | V2.0 p.06–07 / Design System §5 | Excluded from Customer App; frame prefixes & primitives separated |
| Standalone Entry Scanner App (`V07`) | V2.0 p.06 / Design System §5 | Excluded (`C27` simulates scan trigger only) |
| Group Booking & Split-Bill | Master Instructions §5 | Excluded |
| Standalone Food Delivery | V2.0 p.03 / p.09 | Excluded |
| Advertiser Self-Service Portal | V2.0 p.07 | Excluded |
| **`FUT-AI-01` — AI Smart Pick Halo / `AI-Pick` SeatNode** | Earlier Design System draft / V2.0 p.09 | Removed from active tokens/components; preserved in Design System §6 as **Unapproved — Excluded** |
| User Reviews & Advanced Loyalty | V2.0 p.09 | Excluded |
| Real Backend / Live Payment / QR Auth / Partner APIs | V2.0 p.09 | Local mock JSON & simulated state only |
