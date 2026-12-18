# HuntMyShow — Product Information Architecture (V1.1)

**Status:** **Ready for Module Selection — V1.3 Documentation** (`B1` Resolved: `HuntMyShow_Customer_App_Flow_Skill.md` verified & reconciled; `B2–B7` open)  
**Scope:** Customer App Only (`C01–C34`) · 7 Modules · **45 Planned Routes** (40 Customer + 3 System + 2 Internal Review)  
**Governance Separation:** 4-bucket split (`Company-Confirmed`, `User-Confirmed`, `Design Recommendations`, `Pending Approvals`) — see [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) §1.  
**Benchmark:** BookMyShow functional UX only (original HuntMyShow nocturnal green `#04BB49` identity)

---

## 1. Architectural Principle: Dual Booking Paradigms

HuntMyShow does **not** force cinema assumptions onto non-movie listings. The discovery and fulfillment architecture separates two experience types cleanly:

| Paradigm | Experience Categories | Slot / Timing Unit | Allocation Screen | Metadata Template |
| :--- | :--- | :--- | :--- | :--- |
| **Timed & Seated** | Movies, seated concerts, theatre/drama, assigned-seat sports | Showtime (`Date + Time + Screen/Hall + Language/Format`) | `C13` Interactive Seat Map | `C06` Movie Details (movies) or `C08` Event Details (non-movies) |
| **Admission / Unassigned** | Standing concerts, stand-up comedy (tiered), government/public events, museums, attractions | Admission Window / Date Slot | `C14` General Admission Pass Tiers | `C08` Event & Attraction Details (organizer, rules, entry window, cancellation terms) |

---

## 2. Five-Layer Information Hierarchy

1. **Entry & Context Layer (`M1`)**
   - Brand splash & optional onboarding → Guest browsing enabled immediately
   - Active city context (GPS-assisted with **suggested-city review, confirm, or change** — plus immediate manual fallback if denied/unavailable; always editable from discovery)
   - Deferred authentication (`C02` OTP Login Gate — skipped at entry, enforced at Checkout `C19`, Wallet `C22–C24`, Gifts `C29–C30`, and Booking actions)
2. **Discovery & Evaluation Layer (`M2`)**
   - Home (`C04`): City pill, Search icon, Hero featured rail, Category grid, Recommended cards, clearly badged Sponsored scrolling ad placements
   - Movies (`C05`–`C06`): Now Showing / Upcoming, language/genre/format filters, movie-specific synopsis/duration/rating/format
   - Events & Attractions (`C07`–`C08`): Concerts, stand-up, theatre/drama, sports, government/public events, museums, other; city/date/price/category filters
   - Unified Search (`C09`): Movies, events, venues, attractions; suggestions, recent queries, filters, empty recovery
   - Profile Hub (`C10`): Account summary, My Bookings, Wallet, Gifts, Offers/Coupons, Support/Legal, Logout
3. **Selection & Optional Add-On Layer (`M3` + `M4`)**
   - **Seated path:** Show Picker (`C11`) → Ticket Quantity (`C12`) → Interactive Seat Map (`C13`)
   - **General-Admission path (V1.3 unified):** Slot Picker (`C11`) → General Admission Tiers (`C14`), which **embeds the `C12` quantity-limit rule/component inline** (no duplicate quantity screen)
   - Conditional Venue Cafeteria (`C15`–`C16`): Shown **only** when `venue.hasCafeteria === true`; prominent `Skip Food →` CTA; hidden automatically when venue has no menu; add-on only (never standalone food delivery)
4. **Transaction, Offers & Wallet Layer (`M5`)**
   - Booking Summary (`C17`): Itemized tickets/food, fees/taxes, discount slot, live hold timer (`tabular-nums`), edit-in-place
   - Offers & Coupons (`C18`): Customer-facing benefit & eligibility/T&C only (**internal sponsor taxonomy hidden**)
   - Checkout (`C19`) & Payment Status (`C20`): Login gate check (`C02`), UPI/card/wallet/gateway modes, unresolved-status double-pay lock
   - Confirmation (`C21`) & Earned Coupon Reward (`C25`)
   - Wallet (`C22`–`C24`): Cash balance vs. promotional benefits separated; recharge flow; checkout wallet option (no unapproved split-pay)
5. **Fulfillment, Ownership & Last-Mile Layer (`M6` + `M7`)**
   - My Bookings (`C28`): Upcoming, Past, Used, Cancelled, Gifted/Received
   - Premium 3D Digital Ticket (`C26`) & Simulated Punch-Hole Validation (`C27`): Per-ticket consumption for multi-ticket bookings; QR kept clear of punch cutout; reduced-motion static state
   - Ticket Gifting (`C29` Send, `C30` Receive/Claim): Exclusive ownership transfer (sender QR revoked on acceptance)
   - Cancellation & Refund (`C31`): Eligibility, itemized refund estimate, status tracker
   - Support & Policies (`C32`): Booking-linked help, FAQs, lost-ticket/gift support, legal/privacy/refund pages
   - Last-Mile Companion (`C33` Google Maps handoff, `C34` third-party cab referral handoff — zero in-app ride dispatch)

---

## 3. Navigation Architecture

### 3.1 Mobile App Primary Tabs (5 Tabs, `>= 48px` touch targets)

| Tab # | Label | Root Screen | Guest Access Behavior |
| :-: | :--- | :--- | :--- |
| 1 | `Home` | `C04` | Full browse access |
| 2 | `Movies` | `C05` | Full browse access |
| 3 | `Events` | `C07` | Full browse access |
| 4 | `My Bookings` | `C28` | Friendly sign-in empty state invoking `C02` |
| 5 | `Profile` | `C10` | Sign-in banner + Support/Policies/Legal remain accessible |

### 3.2 Persistent Discovery Header (`C04`, `C05`, `C07`)
- **Left:** City selector pill (`C03`, pin icon + city name + chevron)
- **Right:** Search button (`C09`); Wallet and Offers remain cleanly discoverable inside `Home` rails and `Profile` (`C10`) to prevent nav bar clutter

### 3.3 Focused Booking Funnel (`C11–C20`)
- Bottom tab bar **hides** during active selection/checkout to prevent accidental context loss
- Sticky top bar: Back arrow + Show/Event title + `JetBrains Mono` hold timer once seats/passes are locked (`C17–C19`)
- Sticky bottom bar: Live subtotal + primary CTA (`#04BB49` fill with `#090A0F` dark text)

### 3.4 Secondary Modals & Bottom Sheets
- `C03` City quick-switch · `C02` Checkout/account OTP login gate · `C16` Food variant sheet & cart drawer · `C18` Offer terms sheet · `C24` Wallet insufficient balance helper · `C27` Prototype scan simulator panel · `C33` Directions handoff sheet · `C34` Third-party cab handoff sheet

### 3.5 Named Screen Routing & Internal UX Review Console
- Every full-page screen exposes a unique lowercase kebab-case URL via **React Router DOM (`BrowserRouter`)** with dynamic IDs (`:movieId`, `:eventId`, `:venueId`, `:showId`, `:slotId`, `:bookingId`, `:ticketId`, `:giftId`, `:offerId`) and zero sensitive info (OTPs, phone numbers, tokens) in URLs — see [screen-route-registry.md](screen-route-registry.md).
- **`/home` Transition Placeholder Rule:** Until Module 02 is approved, `/home` renders only a minimal transition placeholder.
- **Internal Review Views (Strictly Outside Customer Navigation):**
  - `/screen-directory` (`UX-DIR`): Module-grouped index, copy/open active implemented screens only, search & module filters.
  - `/prototype` (`UX-PROTO`): Interactive mobile-first customer experience with live navigation, browser history, and deterministic mock simulation.
  - `/figma-export` (`UX-FIGMA`): Static frozen HTML artboards reusing the exact same components & tokens for `html.to.design` Figma export (all states, dialogs, sheets, overlays).

### 3.6 Responsive Website Parity Hook (Future Scope Note)
Desktop web parity is not built in this Customer App phase, but flex/grid layouts and locked aspect ratios (`2:3`, `16:9`, `1:1`) keep the same 5 top-level sections convertible to a horizontal desktop header later.

---

## 4. Module & Sub-Module Hierarchy

| Module | Name | Owned Screens | Sub-Modules |
| :-: | :--- | :--- | :--- |
| `M1` | Guest Entry & City Setup | `C01`, `C02` *(gate)*, `C03` | `M1.1` Splash · `M1.2` Optional Onboarding · `M1.3` Guest Entry · `M1.4` City GPS & Fallback · `M1.5` Popular Cities & Search · `M1.6` Mobile OTP Auth Gate |
| `M2` | Discovery & Search | `C04–C10` | `M2.1` Home & Ad Placements · `M2.2` Movies Listing · `M2.3` Movie Details · `M2.4` Events Listing · `M2.5` Event Details · `M2.6` Unified Search · `M2.7` Profile Hub |
| `M3` | Show, Seat & Pass Selection | `C11–C14` | `M3.1` Date/Venue/Slot Picker · `M3.2` Ticket Quantity · `M3.3` Interactive Seat Map · `M3.4` General Admission Tiers |
| `M4` | Food & Cafeteria | `C15–C16` | `M4.1` Venue Menu & Skip · `M4.2` Item Details & Variants · `M4.3` Food Cart & Pickup Notes |
| `M5` | Summary, Offers, Wallet & Checkout | `C17–C25` | `M5.1` Summary & Timer · `M5.2` Offers & Coupons · `M5.3` Checkout & Auth Check · `M5.4` Payment Status Resolver · `M5.5` Confirmation · `M5.6` Wallet Home/Recharge/Pay · `M5.7` Earned Coupon Reward |
| `M6` | 3D Ticket, Punch & Gifting | `C26–C32` | `M6.1` My Bookings · `M6.2` 3D Ticket · `M6.3` Simulated Scan & Punch · `M6.4` Gift Send · `M6.5` Gift Receive/Claim · `M6.6` Cancel & Refund · `M6.7` Support & Policies |
| `M7` | Last-mile Companion | `C33–C34` | `M7.1` Get Directions (Maps Handoff) · `M7.2` Book a Cab (3P Referral Handoff) |

**Total Coverage:** 7 Modules · 34/34 Screen Groups (`C01–C34`) · 0 orphans · 0 duplicates.
