# HuntMyShow — Screen Inventory (`C01–C34`, V1.3)

**Note:** Per `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` p.08, the **34 screen groups** represent the functional design inventory — not a fixed Figma frame count. Sub-screens, bottom sheets, dialogs, and interaction states expand frame count during Gate 3–5. **No screens have been designed or implemented yet.**  
**Wider Brief Note:** V2.0 also requires responsive website parity (tracked as open decision **`B6`**; a mobile preview on desktop does not satisfy website parity).  
**Governance Note:** `C01–C34` screen requirements are **Company-Confirmed (V2.0)**; specific UI layout proposals (e.g., `Skip Food →` styling, punch above 68% seam, `#090A0F` button ink) are **Design Recommendations**; commercial/policy parameters remain **Pending Founder Decisions** — see [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) §1. **Named URL routing & preview states:** see [screen-route-registry.md](screen-route-registry.md).

| ID | Screen Group | Mod | Figma Frame ID | Sub-Screens / Bottom Sheets / Dialogs | Key Requirements & States |
| :-: | :--- | :-: | :--- | :--- | :--- |
| `C01` | Splash / Entry | M1 | `HMS-Cust/C01-Splash` | Splash · **Max 2 optional skippable onboarding slides** · Guest continue | Auto-route returning users; zero forced login |
| `C02` | Login / Sign-Up (OTP) | M1 *(gate)* | `HMS-Cust/C02-LoginOTP` | Mobile input · OTP input · Resend timer · Error dialog · Checkout-gate sheet | Guest gate at `C19`, Wallet, Gifts, Profile; preserves caller draft |
| `C03` | City Selection | M1 | `HMS-Cust/C03-CitySelect` | Location primer · Suggested city review (confirm/change) · Popular cities · Search list · Permission-denied fallback | Also opens as quick-switch sheet from header |
| `C04` | Home | M2 | `HMS-Cust/C04-Home` | Hero carousel · Category strip · Recommended · Sponsored scrolling ad banners | Clearly badge ads; city + search accessible |
| `C05` | Movies | M2 | `HMS-Cust/C05-Movies` | Now Showing / Upcoming tabs · Language/Genre/Format filter sheet | `2:3` poster ratio; availability state |
| `C06` | Movie Details | M2 | `HMS-Cust/C06-MovieDetail` | Subtle hero tint · Synopsis · Cast/cert/duration/format · Venue directions link · `Book Tickets` | Movie-only metadata template |
| `C07` | All Events & Attractions | M2 | `HMS-Cust/C07-Events` | Category pills (Concert, Stand-up, Theatre, Sports, Govt/Public, Museum, Other) · Date/Price filter | Non-movie discovery framework |
| `C08` | Event Details | M2 | `HMS-Cust/C08-EventDetail` | Organizer · Admission window/time · Entry/age rules · Cancellation terms · `Book Now` | Distinct non-movie template |
| `C09` | Search | M2 | `HMS-Cust/C09-Search` | Recent & trending · Live suggestions · Tabbed results · Filter sheet · No-results | Instant clear; city-scoped notice |
| `C10` | Profile | M2 | `HMS-Cust/C10-Profile` | Guest sign-in banner vs User card · Bookings, Wallet, Gifts, Offers, Help, Legal · Logout confirm | Keeps 5-tab bar uncluttered |
| `C11` | Show / Slot Selection | M3 | `HMS-Cust/C11-ShowSlots` | Date strip · Format/language filter · `VenueShowCard` accordion · Admission slot list | Wrapping `ShowtimePill`, tabular price + availability bar |
| `C12` | Ticket Quantity | M3 | `HMS-Cust/C12-TicketQty` | Seated path: stepper/chips (1–max placeholder) · Tier preview · Continue *(rule reused inline in `C14`)* | Avoids duplicate qty screen on GA events |
| `C13` | Seat Map | M3 | `HMS-Cust/C13-SeatMap` | Screen/stage arc · Zoom/pan map · Price zone legend · Live summary bar | Accessible border/pattern/`×` states *(no AI-Pick — quarantined in Design System §6)* |
| `C14` | General Admission | M3 | `HMS-Cust/C14-GeneralAdm` | Tier cards (General/VIP/Early Bird) · **Inline per-tier stepper (`C12` qty-limit rule)** · Entry rule note | Standing concerts, museums, govt/public events *(no forced seat map, no duplicate `C12` step)* |
| `C15` | Cafeteria / Food Menu | M4 | `HMS-Cust/C15-FoodMenu` | Category tabs · Veg/Non-veg filter · `FoodComboCard` · Floating cart bar · `Skip Food →` | Hidden when `hasCafeteria === false`; optional only |
| `C16` | Food Item / Food Cart | M4 | `HMS-Cust/C16-FoodCart` | Variant/size sheet · Cart drawer · Pickup instruction card · Price-change / sold-out notice | Food-only subtotal separated from tickets |
| `C17` | Booking Summary | M5 | `HMS-Cust/C17-Summary` | Hold timer · Edit rows (show/seats/food) · Itemized bill · Cancellation rules | Edit without losing context where possible |
| `C18` | Offers & Coupons | M5 | `HMS-Cust/C18-Offers` | Available list · Manual code input · T&C sheet · Eligible/Ineligible/Expired groups | Hides internal sponsor classification |
| `C19` | Checkout | M5 | `HMS-Cust/C19-Checkout` | Contact details · Payment modes (UPI, Cards, Wallet, Gateway) · Non-dup offer slot · `Pay Now` | Invokes `C02` if Guest; `#04BB49` button + `#090A0F` text |
| `C20` | Payment Status | M5 | `HMS-Cust/C20-PayStatus` | Processing · Pending · Received-booking-pending · Failed · Cancelled · Expired hold | Locks retry/double-pay while unresolved |
| `C21` | Confirmation | M5 | `HMS-Cust/C21-Confirmation` | Success feedback · Booking ID · Ticket+Food summary · Actions: Ticket, Directions, Cab, Gift, Coupon | Peak-End confirmation moment |
| `C22` | Wallet Home | M5 | `HMS-Cust/C22-Wallet` | Cash balance vs Promo benefits · `Add Money` · Benefit info · Txn ledger | Wallet recharge ≠ earned platform revenue |
| `C23` | Wallet Recharge | M5 | `HMS-Cust/C23-WalletTopUp` | Amount presets + input · Review & Pay · Status states · Updated balance receipt | Placeholder limits only |
| `C24` | Wallet Payment | M5 | `HMS-Cust/C24-WalletPay` | Balance check · Eligible benefit preview · Insufficient sheet + Recharge shortcut | Split-pay hidden unless approved |
| `C25` | Coupon Reward | M5 | `HMS-Cust/C25-CouponReward` | Post-booking reward card · Code copy · Validity/T&C · Used/Expired states | Sample `20%` marked mock data only |
| `C26` | Premium 3D Ticket | M6 | `HMS-Cust/C26-3DTicket` | `Ticket3DCard` (perforation at 68%) · Legible QR · Per-ticket swipe carousel | Reduced-motion static fallback; offline cached view |
| `C27` | Ticket-Punch Animation | M6 | `HMS-Cust/C27-TicketPunch` | Prototype validation simulator · `PunchHoleOverlay` above 68% seam · `TICKET USED` stamp · Scan error banners | Never punches on failed scan; per-ticket state |
| `C28` | My Bookings | M6 | `HMS-Cust/C28-MyBookings` | 5 tabs (Upcoming, Past, Used, Cancelled, Gifted/Received) · **`Pending verification` card** (ref, status, `Check status`, `Help`; **no QR issued while unresolved**) · Unavailable & guest sign-in states | Auth-guarded with friendly guest empty state |
| `C29` | Gift Your Tickets | M6 | `HMS-Cust/C29-GiftSend` | Eligible ticket picker · Recipient name/contact · Optional note · Review & Send · Status tracker | Pending/accepted/unsuccessful/expired |
| `C30` | Receive a Gift | M6 | `HMS-Cust/C30-GiftClaim` | Claim preview · Accept/Decline confirm · Ownership transfer receipt | Exclusive ownership — sender revoked on accept |
| `C31` | Cancellation / Refund | M6 | `HMS-Cust/C31-CancelRefund` | Eligibility check · Ticket/item picker · Refund breakdown · Policy · Status tracker | Pending/completed/failed/unavailable |
| `C32` | Support / Policies | M6 | `HMS-Cust/C32-Support` | Booking-linked help (**incl. unresolved payment help**) · FAQs · Lost ticket & gift support · Contact form · Legal/Privacy/Refund | Reachable from `C10`, `C20` & `C28` |
| `C33` | Get Directions | M7 | `HMS-Cust/C33-Directions` | Venue address card · `Open in Google Maps` preview sheet · Permission/app-missing fallback · Copy address | External handoff only |
| `C34` | Book a Cab | M7 | `HMS-Cust/C34-BookCab` | Third-party partner notice (prefilled dest) · Partner picker mock · Unavailable state | Zero HuntMyShow-operated cab service |

---

## 2. Internal UX Review Views (Outside Customer Navigation)

| ID | View Name | Route | Purpose | Status |
| :-: | :--- | :--- | :--- | :---: |
| `UX-DIR` | Screen Directory | `/screen-directory` | Module-grouped index, copy/open active implemented screens only, search/filter | `Not Started` |
| `UX-PROTO` | Prototype View | `/prototype` | Interactive mobile-first customer experience, history & deterministic mock simulation | `Not Started` |
| `UX-FIGMA` | Figma Export View | `/figma-export` | Static frozen HTML artboards reusing real components & tokens for `html.to.design` (all states, dialogs, sheets, overlays) | `Not Started` |

## 3. Ten Mandatory Interaction States (+ Domain States)

Every screen implements **applicable** states via `data-state` attributes:
- **Standard 10:** `default` · `loading` · `skeleton` · `empty` · `error` · `success` · `disabled` · `selected` · `offline` · `permission-denied`
- **Domain-specific:** `sold-out` · `fast-filling` · `hold-expiring` · `expired-hold` · `skipped-food` · `payment-pending` · `received-booking-pending` · `insufficient-balance` · `coupon-used` · `coupon-expired` · `used` (`punched`) · `already-used` · `invalid-scan` · `cancelled` · `gift-pending` · `gift-accepted` · `gift-declined` · `gift-expired` · `reduced-motion`
