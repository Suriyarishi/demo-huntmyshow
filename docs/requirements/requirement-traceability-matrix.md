# HuntMyShow — Requirement Traceability Matrix (RTM, V1.1)

**Source Authority:** `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` (Version 2.0, 16 Dec 2026)  
**Missing Mandatory Input:** `HuntMyShow_Customer_App_Flow_Skill.md` — **BLOCKER before Gate 1 implementation**  
**Scope:** Customer App Only (`C01–C34`). Admin (`S01–S10`, `V01–V06`), Scanner App (`V07`), Group Booking, Split-Bill, Standalone Food Delivery, and AI features are **Out of Scope**.

---

## 1. End-to-End Traceability (`V2.0` → Module → Screen → DFD → Flow → Planned SVG → Status)

| Req ID | V2.0 Section / Screen | Module | DFD Process | Data Store(s) | Primary Flow / State Diagram | Planned SVG Asset(s) *(Not Built)* | Approval / Status |
| :-: | :--- | :-: | :-: | :--- | :--- | :--- | :--- |
| `C01` | p.02 Splash / entry | M1 | `1.1` | `D1` | `application-sitemap` | `hms-brand-mark.svg`, `city-skyline-3d.svg` | Planned (Gate 1 blocked) |
| `C02` | p.02 Login / sign-up (OTP gate) | M1 *(gate)* | `1.4`, `1.5` | `D1` | `decision-checkout-auth-payment`, `error-recovery-flows` | `otp-shield-3d.svg` | Planned (Gate 1 blocked) |
| `C03` | p.02 City selection & GPS fallback | M1 | `1.2`, `1.3` | `D1`, `D2` | `application-sitemap`, `error-recovery-flows` | `city-location-pin-3d.svg`, `city-skyline-3d.svg` | Planned (Gate 1 blocked) |
| `C04` | p.02 Home + ad placements | M2 | `2.0` | `D1`, `D2`, `D4` | `application-sitemap`, `nav-movie-booking-flow` | `cat-*-3d.svg` (7 icons) | Planned |
| `C05` | p.02 Movies listing | M2 | `2.0` | `D2` | `nav-movie-booking-flow` | `cat-movies-3d.svg`, `empty-search-3d.svg` | Planned |
| `C06` | p.02 Movie details (cinema template) | M2 | `2.0` | `D2` | `nav-movie-booking-flow`, `nav-last-mile-handoff` | — *(poster ratio 2:3)* | Planned |
| `C07` | p.02 All events & attractions | M2 | `2.0` | `D2` | `nav-event-ga-flow` | `cat-concerts/comedy/theatre/sports/museum/public-3d.svg` | Planned |
| `C08` | p.02 Event details (non-movie template) | M2 | `2.0` | `D2` | `nav-event-ga-flow`, `nav-last-mile-handoff` | — *(category-specific)* | Planned |
| `C09` | p.02 Unified search | M2 | `2.0` | `D2` | `application-sitemap` | `empty-search-3d.svg` | Planned |
| `C10` | p.02 Profile hub | M2 | `2.0` | `D1`, `D4`, `D5`, `D6` | `application-sitemap` | — *(Lucide icons)* | Planned |
| `C11` | p.03 Show / slot selection | M3 | `3.0` | `D2`, `D3` | `nav-movie-booking-flow`, `nav-event-ga-flow` | — *(UI component)* | Planned |
| `C12` | p.03 Ticket quantity | M3 | `3.0` | `D3` | `nav-movie-booking-flow`, `nav-event-ga-flow` | — *(UI component)* | Planned |
| `C13` | p.03 Seat map (no AI-Pick) | M3 | `3.0` | `D2`, `D3` | `nav-movie-booking-flow` | `cinema-stage-screen-3d.svg` | Planned |
| `C14` | p.03 General admission tiers | M3 | `3.0` | `D2`, `D3` | `nav-event-ga-flow` | `ga-pass-tier-3d.svg` | Planned |
| `C15` | p.03 Cafeteria / food menu (optional) | M4 | `4.0` | `D2`, `D3` | `nav-movie-booking-flow`, `nav-event-ga-flow` | `food-popcorn/drink/combo/snack-water-3d.svg` | Planned |
| `C16` | p.03 Food item / food cart | M4 | `4.0` | `D2`, `D3` | `nav-movie-booking-flow` | `food-combo-3d.svg` | Planned |
| `C17` | p.03 Booking summary & hold timer | M5 | `5.0` | `D3`, `D4` | `decision-checkout-auth-payment`, `error-recovery-flows` | — *(UI + timer)* | Planned |
| `C18` | p.04 Offers & coupons (no sponsor tag) | M5 | `5.0` | `D4` | `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned |
| `C19` | p.04 Checkout (guest auth gate) | M5 | `5.0` → `1.4/1.5` | `D1`, `D3`, `D4`, `D5` | `decision-checkout-auth-payment` | — *(UI + Lucide)* | Planned |
| `C20` | p.04 Payment status (no double-pay) | M5 | `5.0` | `D3`, `D5`, `D6` | `decision-checkout-auth-payment`, `error-recovery-flows` | `payment-status-3d.svg` | Planned |
| `C21` | p.04 Confirmation | M5 | `5.0` | `D6` | `decision-checkout-auth-payment`, `nav-last-mile-handoff` | `booking-confirmed-3d.svg` | Planned |
| `C22` | p.04 Wallet home | M5 | `5.0` | `D5` | `application-sitemap` | `wallet-card-3d.svg` | Planned |
| `C23` | p.04 Wallet recharge (mock limits) | M5 | `5.0` | `D5` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned |
| `C24` | p.04 Wallet payment at checkout | M5 | `5.0` | `D3`, `D5` | `decision-checkout-auth-payment` | `wallet-card-3d.svg` | Planned |
| `C25` | p.04 Coupon reward (mock 20%) | M5 | `5.0` | `D4`, `D6` | `decision-checkout-auth-payment` | `coupon-ticket-3d.svg` | Planned |
| `C26` | p.05 Premium 3D ticket | M6 | `6.0` | `D6` | `state-ticket-punch-lifecycle`, `error-recovery-flows` | `ticket-stub-ornament-3d.svg` | Planned |
| `C27` | p.05 Ticket-punch animation (sim scan) | M6 | `6.0` | `D6` | `state-ticket-punch-lifecycle` | `ticket-stub-ornament-3d.svg` | Planned |
| `C28` | p.05 My Bookings | M6 | `6.0` | `D6` | `application-sitemap`, `state-gift-ownership-lifecycle` | `empty-bookings-3d.svg` | Planned |
| `C29` | p.05 Gift your tickets (send) | M6 | `6.0` | `D6` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned |
| `C30` | p.05 Receive a gift (claim/transfer) | M6 | `6.0` | `D6` | `state-gift-ownership-lifecycle` | `gift-box-ticket-3d.svg` | Planned |
| `C31` | p.05 Cancellation / refund | M6 | `6.0` | `D5`, `D6` | `state-ticket-punch-lifecycle` | — *(UI + Lucide)* | Planned |
| `C32` | p.05 Support / policies | M6 | `6.0` | `D6`, `D7` | `application-sitemap` | — *(UI + Lucide)* | Planned |
| `C33` | p.06 Get Directions (Google Maps) | M7 | `7.0` | `D2`, `D6` | `nav-last-mile-handoff`, `error-recovery-flows` | `maps-directions-3d.svg` | Planned |
| `C34` | p.06 Book a Cab (3P handoff) | M7 | `7.0` | `D2`, `D6` | `nav-last-mile-handoff`, `error-recovery-flows` | `cab-handoff-3d.svg` | Planned |
| `GLB` | Cross-module offline / error state | All | All | — | `error-recovery-flows` | `error-offline-3d.svg` | Planned |

---

## 2. Out-of-Scope Requirements (Tracked to Prevent Drift)

| Excluded Item | Source Reference | Handling in Customer App Prototype |
| :--- | :--- | :--- |
| Company Super Admin (`S01–S10`) | V2.0 p.07 / Master §5 | Excluded |
| Venue Admin (`V01–V06`) | V2.0 p.06 / Master §5 | Excluded |
| Standalone Entry Scanner App (`V07`) | V2.0 p.06 / Master §5 | Excluded (`C27` includes prototype-only validation trigger control) |
| Group Booking & Split-Bill | Master §5 / V1.1 §2 | Excluded |
| Standalone Food Delivery | V2.0 p.03 / p.09 | Excluded (food strictly ticket add-on) |
| Advertiser Self-Service Portal | V2.0 p.07 | Excluded |
| AI Seat Pick / AI Features | V2.0 p.09 / V1.1 §2 | Excluded (`AI-Pick` halo removed from scope unless approved) |
| User Reviews & Advanced Loyalty | V2.0 p.09 | Excluded |
| Real Backend / Live Payment / QR Auth / Partner APIs | V2.0 p.09 / Master §11 | Mock local JSON + simulated state only |

---

## 3. Open Blockers & Governance Decisions Log

| ID | Category | Item / Blocker | Severity | Owner |
| :-: | :--- | :--- | :-: | :--- |
| `B1` | **Missing Mandatory File** | `HuntMyShow_Customer_App_Flow_Skill.md` not in workspace — **must be provided or formally waived before Gate 1 implementation** | **Critical Blocker** | User / Rishi / Vinay |
| `B2` | **Missing Mandatory File** | Existing Work Status Sheet not found — baseline created at `docs/work-status/work-status-sheet.md` | **Blocker (confirm)** | User / Vinay |
| `B3` | Design System | Confirm `#04BB49` primary vs `#10B981` `--semantic-success` (`1.01:1` collision): keep icon/outline distinction or shift success hue? | High | Founder / User |
| `B4` | Design System | Confirm whether light mode (`#F7F8FC`) is deferred out of dark-theme prototype (note `#04BB49` fails contrast on `#F7F8FC`) | Medium | Founder / User |
| `B5` | Design System | Confirm `C27` punch-hole placement above the 68% perforation seam so QR stays legible | Medium | User |
| `B6` | Scope | Confirm `V2.0` responsive website parity is deferred while executing Customer App only | Medium | User |
| `B7` | Commercial Rules | Final logo, launch cities, wallet limits/benefits, split-pay rule (hidden by default), refund policy, gift expiry, sponsor/commission rules, cab partners | Medium (placeholders used) | Founder / Vinay |
