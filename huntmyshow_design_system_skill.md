# HuntMyShow — UI Design System & Figma Export Skill (`DESIGN_SYSTEM_SKILL.md`)

**Target Pipeline:** Google Antigravity → HTML-to-Design Pro → Figma Auto-Layout Components

**Aesthetic Direction:** Nocturnal Cinema & Electric Ambient Glow (Original HuntMyShow Brand Identity)

## 1. Brand Identity & Color Tokens

Do **not** use BookMyShow red/grey palettes. Use HuntMyShow's nocturnal cinema & warm electric palette:

| Token Name | Hex / Value | Usage | 
| ----- | ----- | ----- | 
| `--bg-canvas` | `#090A0F` | Primary dark app & dashboard canvas | 
| `--bg-surface` | `#12141D` | Cards, bottom sheets, admin tables | 
| `--bg-elevated` | `#1A1D2B` | Modals, active pills, seat map container | 
| `--bg-light-alt` | `#F7F8FC` | Optional high-contrast light mode surface | 
| `--brand-primary` | `#04BB49` | Primary CTAs (`Book Tickets`, `Pay Now`), active tabs (pair with `#090A0F` dark text for WCAG AA 7.73:1) | 
| `--brand-amber` | `#FFB020` | Fast-filling alerts, VIP/Prime badges, star highlights | 
| `--brand-violet` | `#7C3AED` | IMAX/3D tags, AI Smart Pick halo, Wallet promo badge | 
| `--semantic-success` | `#10B981` | Available seats, Valid QR scan, Confirmed booking | 
| `--semantic-danger` | `#EF4444` | Sold out, Invalid/Cancelled scan, Expired hold | 
| `--text-primary` | `#F8FAFC` | Headings, movie/event titles, key prices | 
| `--text-secondary` | `#94A3B8` | Metadata, venue addresses, timestamps | 
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Glass card borders & dividers | 

### Adaptive Ambient Glow Rule

* Hero posters and Movie/Event detail headers extract the artwork's dominant hue into a `radial-gradient` blur (`opacity: 0.28`, `blur(64px)`) behind the top card so every movie/concert feels immersive.

## 2. Typography & Scale

Use Google Fonts **`Plus Jakarta Sans`** (Headings/Display), **`Inter`** (UI/Body), and **`JetBrains Mono`** (Booking IDs, prices, countdown timers, seat codes).

* **Hero Display:** `28px / 34px` • Bold (`700`) • `-0.02em` tracking

* **Section Heading:** `20px / 26px` • SemiBold (`600`)

* **Card Title:** `16px / 22px` • SemiBold (`600`)

* **Body / Metadata:** `14px / 20px` • Regular (`400`)

* **Micro Badge / Pill:** `11px / 14px` • Medium (`500`) • Uppercase `+0.04em`

* **Tabular Price / Timer:** `JetBrains Mono` • `font-variant-numeric: tabular-nums`

## 3. Core Component Library (`/components/ui`)

Every component must include `default`, `hover/pressed`, `disabled`, and `loading (skeleton)` variants:

1. **Buttons:**

   * `BtnPrimary`: `#04BB49` primary fill with dark text `#090A0F` (7.73:1 WCAG AA; white text fails at 2.56:1), `14px` radius, min-height `48px` (thumb-friendly). *(Optional subtle gradient/hover stops pending approval.)*

   * `BtnSecondary`: Glass surface `#1A1D2B`, `1px` subtle border.

   * `BtnSkip`: High-visibility ghost pill (`Skip Food →`) with clear contrast.

2. **Cards:**

   * `EventPosterCard`: Locked `2:3` poster ratio, category badge, bottom gradient scrim, single-line metadata.

   * `VenueShowCard`: Venue name, distance, amenities icons, wrapping `ShowtimePill` grid (`time` + `₹price` + bottom availability indicator bar).

   * `FoodComboCard`: `1:1` food thumbnail, veg/non-veg dot, size selector chip, `- 1 +` stepper.

3. **Seat Map Primitives (`C13`):**

   * `SeatNode`: `28×28px` rounded-top chair silhouette (`Available`: outline, `Selected`: `#04BB49` fill + dark `#090A0F` check icon, `AI-Pick`: `#7C3AED` pulsing ring, `Blocked`: `#334155`, `Sold`: `#1E293B` with `×`).

4. **Signature 3D Ticket & Punch Hole (`C26–C27`):**

   * `Ticket3DCard`: `340px` width, `20px` corner radius, semicircular side notches at 68% height with dashed perforation line, metallic CSS sheen (`rotateX`/`rotateY` perspective).

   * `PunchHoleOverlay`: Centered `44px` circular cutout mask with inner drop-shadow (`inset 0 3px 8px rgba(0,0,0,0.85)`) that scales in (`0 → 1`) upon `V07` valid scan confirmation, revealing background canvas through the hole and stamping `TICKET USED`.

5. **Admin Data Primitives (`V01–V07`, `S01–S10`):**

   * `StatKPICard`: Label, tabular metric, delta badge, and subtitle (explicitly separating `Sold`, `Remaining`, `Gross Value`, and `Wallet Float`).

   * `StatusChip`: `Active`, `Paused`, `Draft`, `Settled`, `Pending`, `Valid`, `Already Used`, `Invalid`.

## 4. HTML-to-Design Pro (Figma) Conversion Rules

Follow these strict DOM rules in Antigravity so exported Figma frames convert cleanly into Auto-Layout without broken layers:

* **Frame Naming Convention:** Prefix top-level screen wrappers with module IDs: `HMS-Cust/C04-Home`, `HMS-Cust/C26-3DTicket`, `HMS-Venue/V02-Dashboard`, `HMS-Scan/V07-Scanner`, `HMS-Admin/S07-Offers`.

* **100% Flex/Grid Layout:** Use CSS Flexbox (`flex-row`, `flex-col`, `gap-*`) and CSS Grid for all structural containers—never use `position: absolute` for regular layout positioning (reserve `absolute` strictly for badges, modal backdrops, and the ticket punch-hole overlay).

* **Explicit Dimensions & Ratios:** Lock all images with explicit `aspect-[2/3]`, `aspect-[16/9]`, or `aspect-square` classes so Figma imports clean image frames.

* **Inline SVGs Only:** Render all icons as crisp `20px` or `24px` inline `<svg>` elements (`stroke-width: 1.75`) instead of icon fonts.

* **State Attributes:** Add `data-state="default|empty|error|used|sold-out"` attributes on interactive containers so Figma component variants map cleanly.