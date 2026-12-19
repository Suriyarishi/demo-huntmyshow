---
name: ui-ux-pro-max
description: >-
  Senior Product Designer (5+ years) UI/UX intelligence system for HuntMyShow.
  Applies calibrated design dials, white-theme 60-30-10 token rules, typography
  hierarchy with tabular numerals, Behance/Pinterest craft benchmarks, core UI/UX
  psychology laws (Fitts, Hick, Jakob, Miller, Gestalt, Peak-End, Doherty,
  Zeigarnik, Von Restorff, Aesthetic-Usability, Tesler, Postel), Android Material 3
  ergonomics, WCAG AA+ accessibility, complete state coverage (loading/empty/error/
  success/disabled/permission), and pre-ship visual audit checklists.
---

# UI/UX Pro Max Skill (`5+ Years Senior Designer Standard`)

Every screen in **HuntMyShow** must pass senior product-designer review before moving to the next module. Always load and apply these rules together with `3d-graphic-vector-element`.

## 1. Design Dials (Calibrated for HuntMyShow)

| Dial | Level | Rationale |
|---|---|---|
| **Theme** | Pure White / Light Studio | Airy `#FFFFFF` canvas & `#F7F8FA` surface elevation; cinema posters & emerald ticket accents pop without fatigue. |
| **Variance** | High-Craft Editorial (`7/10`) | Distinct from BookMyShow's dense red utility grid and District's dark obsidian look. Feels like *Airbnb × Stripe × Apple Wallet* in daylight. |
| **Motion** | Purposeful Tactile (`7/10`) | Crisp spring physics (`stiffness: 380, damping: 32`), instant tap response (`<100ms`), and signature 3D ticket punch moment; `prefers-reduced-motion` always respected. |
| **Density** | Balanced Consumer Scannable (`5.5/10`) | Generous card breathing room (`16–20px` outer padding, `12px` card gutters) with high scannability for showtimes, prices, and seats. |

## 2. White-Theme Color Architecture (60–30–10 Rule)

- **60% Dominant Surfaces**:
  - Canvas Pure White: `#FFFFFF`
  - Elevated Soft Alabaster: `#F7F8FA`
  - Subtle Sunken Well: `#F1F3F6`
  - Warm Paper Ticket Face: `#FCFCFD`
- **30% Structural Neutrals & Typography** (WCAG AA/AAA verified):
  - Ink Primary: `#0E141B` (contrast `18.3:1` on white)
  - Ink Secondary: `#4A5568` (contrast `7.5:1` on white)
  - Ink Muted: `#64748B` (contrast `4.7:1` on white — minimum allowed for small text!)
  - Border Hairline: `#E6EAEF`
  - Border Strong: `#CBD5E1`
- **10% Brand Accent & Semantic Signals**:
  - **Hunt Green (Primary Brand)**: `#04BB49` with **`#FFFFFF` text** (founder/user brand lock; `2.56:1` WCAG note logged — always pair with `SemiBold/Bold ≥15px` and subtle `0 1px 1px rgba(1,77,30,0.24)` legibility shadow on primary CTAs/headers)
  - Primary Hover / Pressed: `#039E3E` (`3.52:1` w/ white) / `#028534`
  - Accessible Inline Green Text (on `#FFFFFF`): `#037E32` (`5.21:1` AA ✅)
  - Mint Wash (Selected / Soft Badge Bg): `#E9FBF0` (border `#9EEBB9`, badge text `#026E2B` `5.97:1` AA ✅)
  - **Coral Alert (Filling Fast / Urgent Hold Timer / Hot)**: `#E84A27` (sparingly!)
  - Warm Marigold (Ratings / Gold Tier): `#D97706` / fill `#FEF3C7`
  - Info Sapphire (Third-party Handoff / Directions): `#1D4ED8` / fill `#EFF6FF`
  - Disabled / Sold Seat: `#E2E8F0` with `#94A3B8` text

## 3. Typography & Spatial Grid

- **Font Pairing**:
  - Display / Headings / Brand: `Plus Jakarta Sans` (`600`, `700`, `800`, tight tracking `-0.025em` to `-0.01em`).
  - Body / UI Controls: `Inter` (`400`, `500`, `600`, comfortable line-height `1.45`).
  - Monospace Codes / IDs / Timers / Prices: `JetBrains Mono` (`500`, `600`) with `font-variant-numeric: tabular-nums` on EVERY price, seat count, OTP box, balance, and countdown timer!
- **Type Scale (Android `412 × 915` dp)**:
  - Display Hero: `26px / 32px` Bold (`-0.03em`)
  - Screen Title (H1): `22px / 28px` Bold (`-0.02em`)
  - Section Title (H2): `17px / 22px` SemiBold (`-0.01em`)
  - Card Title (H3): `15px / 20px` SemiBold
  - Body Regular: `14px / 20px` Regular
  - Caption / Meta: `12px / 16px` Medium (never drop essential labels below `11px`!)
  - Micro Chip: `11px / 14px` SemiBold uppercase (`+0.04em`)
- **Strict 8pt Spatial Grid** (`4px` half-step only inside tight badges/chips):
  - Screen horizontal margin: `16px` (`20px` on hero onboarding)
  - Section vertical gap: `24px`–`28px`
  - Card inner padding: `14px`–`16px`
  - Corner radii: Chips `999px` · Inputs/Buttons `14px` · Cards `18px`–`20px` · Bottom Sheets `28px` top · Signature Ticket `24px`

## 4. UI/UX Laws & Principles Checklist (Apply to EVERY Screen)

1. **Fitts's Law** — Primary CTAs sit in the bottom thumb zone (`height: 52px`, full width minus margins); all touch targets ≥ `48 × 48px` (Android Material 3 standard), spacing ≥ `8px` between adjacent targets (especially seat map & quantity controls).
2. **Hick's Law** — Max 5 bottom navigation tabs (`Home`, `Movies`, `Events`, `My Bookings`, `Profile`). Progressive disclosure for advanced filters, seat legends, and payment methods so no screen overwhelms the user.
3. **Jakob's Law** — Honor familiar Indian ticketing mental models (city chip top-left, search top-right, poster aspect `2:3`, date strip above showtimes, bottom sticky price + CTA bar, UPI-first Indian payment list) while elevating visual polish far above legacy apps.
4. **Miller's Law (Chunking)** — Group showtimes by venue & format, OTP into 6 distinct cells, Booking Summary into clear visual blocks (Show → Seats → Food → Pricing → Policy), max 3–4 metadata pills per poster card.
5. **Gestalt Principles** — *Proximity* binds price to CTA; *Common Region* groups itemized ticket vs food subtotals; *Similarity* ensures every movie card looks distinct from concert/museum cards while sharing grid rhythm; *Figure-Ground* isolates elevated white sheets over soft `#F7F8FA` wells and modal scrims.
6. **Von Restorff Effect (Isolation)** — Only **ONE** primary solid Hunt Green (`#04BB49`, white text) CTA button per viewport state; urgent alerts (low seats, expiring hold timer, "Skip food") use distinct hierarchy so users instantly notice them.
7. **Doherty Threshold (`< 400ms`)** — Immediate visual feedback on every tap (`scale: 0.97` spring + ripple), skeleton shimmer placeholders for simulated async states, optimistic UI updates for cart quantity and seat selection.
8. **Zeigarnik Effect** — Subtle step progress pill (`Seats → Food → Pay`) in checkout and clear completion badge on pending gifts/wallet recharges encourage smooth flow completion without nagging.
9. **Peak-End Rule** — Engineer two unforgettable emotional highs: **(1) Booking Confirmation (`C21`)** with crisp 3D ticket preview & coupon reward, and **(2) Entry Punch-Hole Reveal (`C27`)** turning a utilitarian gate check into a delightful physical souvenir moment.
10. **Aesthetic-Usability Effect** — Studio-lit 3D vectors, aligned baselines, balanced whitespace, and crisp typography increase perceived trust during payment and gifting flows.
11. **Tesler's Law & Postel's Law** — Absorb complexity in the UI (auto-formatting phone numbers, pasting 6-digit OTP cleanly, prefilling destination for Maps/Cab, hiding the Food step completely when a venue has no cafeteria).
12. **WCAG 2.2 AA+ Accessibility** — Minimum `4.5:1` contrast for body/inline text (`#0E141B`, `#4A5568`, `#037E32`), `3:1` for large text/icons, transparent advisory note when brand-locked `#FFFFFF` on `#04BB49` (`2.56:1`) is used on primary CTAs (mitigated via bold weight, generous padding, and subtle text-shadow + optional `#039E3E` gradient end), never encode seat/payment status by color alone (always pair color + shape/icon/pattern: e.g., sold seats show subtle diagonal hatch or `×`, selected seats show crisp check/fill), focus-visible rings for keyboard testing, `prefers-reduced-motion` support.

## 5. Mandatory Multi-State Design Coverage

No module is considered "done" if it only shows the happy path. Every interactive screen must support relevant states accessible through the Inspector Rail or in-flow controls:
- `Default` (populated realistic illustrative Indian sample data — clearly labeled `Sample`)
- `Loading` (shimmer skeletons matching real card geometry)
- `Empty` (3D vector empty state + single clear recovery CTA)
- `Error` / `Validation` (inline human-friendly explanation + retry/fix action)
- `Disabled` / `Sold Out` / `Expired` (clear non-clickable status without visual ambiguity)
- `Permission` (location fallback on `C03` City & `C33` Maps)
- `Reduced Motion` (accessible toggle verifying `C27` static punched state)

## 6. Behance & Pinterest Quality Gate (Self-Review Before Reporting)

Before ending any module turn, verify:
- [ ] Zero generic browser defaults, zero clipped text inside the `412 × 915` Android frame.
- [ ] Bottom safe-area pill clearance respected so sticky CTAs never collide with Android gesture bar.
- [ ] Real category differentiation: movie metadata (format/certification/duration) NEVER leaks onto concerts, sports, theatre, public events, or museums.
- [ ] Internal offer sponsor categories (producer/venue/gateway/advertiser) are NEVER exposed to customers.
- [ ] Zero unverified commercial claims (use illustrative placeholders for fees, commissions, recharge limits, cab partners).
- [ ] Original **HuntMyShow** identity throughout — zero BookMyShow copy-paste branding.
- [ ] Verified live in browser inside the Android device frame mockup!
