# HuntMyShow — UI Design System & Figma Export Skill (`DESIGN_SYSTEM_SKILL.md`)

**Target Pipeline:** Google Antigravity → HTML-to-Design Pro → Figma Auto-Layout Components  
**Active Scope:** **Customer App Only (`C01–C34`)** — Future Admin (`S01–S10`, `V01–V06`) and Venue Scanner (`V07`) references are quarantined in **Section 5**. Unapproved enhancement ideas are quarantined in **Section 6**.  
**Aesthetic Direction:** **Always White / Light Mode + Android Mobile Frame** *(User-Confirmed Override, 18 Dec 2026 — supersedes provisional dark canvas for Customer App prototype & review views; `#04BB49` primary retained)*  
**Blocker Note (`B1` Resolved):** `HuntMyShow_Customer_App_Flow_Skill.md` (V1.3, 18 Dec 2026) has been verified and reconciled against `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`. See `docs/requirements/requirement-traceability-matrix.md` §1 for the 4-bucket governance legend (`Company-Confirmed V2.0`, `User-Confirmed`, `Design Recommendations`, `Pending Approvals`).

### Active Light-Mode Token Override (`src/design-system/tokens.css`, User-Confirmed 18 Dec 2026)

| Token Name | Hex / Value | Usage | Calculated Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FFFFFF` | Primary Customer App white canvas (`color-scheme: light`) | Base |
| `--bg-surface` | `#F4F6F9` | Cards, inputs, hero artwork panels | Subtle elevation |
| `--bg-elevated` | `#E9EEF5` | Active chips/surfaces | Subtle elevation |
| `--bg-desk` | `#EEF1F5` | Desktop studio backdrop behind Android bezel | Review stage |
| `--brand-primary` | `#04BB49` | Primary CTAs, active dots/borders (`#090A0F` dark ink mandatory!) | `7.73:1` w/ `#090A0F` |
| `--brand-primary-text` | `#027A30` | **Mandatory** accessible emerald text/link ink on white & `#E8F8EE` mint tint (raw `#04BB49` fails `2.56:1` on `#FFFFFF`) | `5.48:1` white / `4.99:1` mint |
| `--brand-primary-tint` | `#E8F8EE` | Suggested-city card, active pills, demo OTP readout | — |
| `--text-primary` | `#090A0F` | Headings, primary labels, CTA ink | `19.78:1` on `#FFFFFF` |
| `--text-secondary` | `#475569` | Body copy, subtitles | `7.58:1` white / `7.00:1` surface |
| `--text-muted` | `#64748B` | Captions, disclaimers, section eyebrows | `4.76:1` on `#FFFFFF` |
| `--border-subtle` / `--border-strong` | `#E2E8F0` / `#CBD5E1` | Hairlines & input/button borders | Light UI chrome |

**Android Mobile Frame Rules:** On desktop standalone views (`>= 520px`, outside iframe/`/figma-export`), wrap Customer App screens in a matte graphite Android bezel (`rounded-[46px]`, right-edge power & volume buttons, centered punch-hole front camera status bar `9:41` + Wi-Fi/Signal/Battery, and bottom gesture navigation pill). Inside `/prototype`, render one outer bezel around the iframe; on real phones (`< 520px`), render full-bleed `#FFFFFF` with status bar + gesture pill; inside `/figma-export`, frame each static artboard with a slim Android ring, punch-hole status bar, and gesture pill.

*(Historical provisional dark tokens retained below for traceability only.)*

---

## 1. Customer App Brand Identity & Color Tokens (Active Working Set)

Do **not** use BookMyShow red/grey palettes. Tokens are tagged by governance status (`User-Confirmed`, `Design Recommendation`, or `Pending Founder Approval`).

| Token Name | Hex / Value | Usage (Customer App Only) | Status |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#090A0F` | Primary dark Customer App canvas | Design Recommendation (Pending Approval) |
| `--bg-surface` | `#12141D` | Cards, bottom sheets, containers | Design Recommendation (Pending Approval) |
| `--bg-elevated` | `#1A1D2B` | Modals, active pills, seat map container | Design Recommendation (Pending Approval) |
| `--bg-light-alt` | `#F7F8FC` | Optional light-mode surface *(deferred from dark-only prototype; `#04BB49` fails `2.41:1` here)* | Pending Founder Approval (`B4`) |
| `--brand-primary` | `#04BB49` | Primary CTAs (`Book Tickets`, `Pay Now`), active tabs, selected states | User-Confirmed Working Primary |
| `--brand-primary-ink` | `#090A0F` | **Mandatory** text/icon ink inside solid `#04BB49` buttons/pills (`7.73:1` calc; white `#FFFFFF` prohibited at `2.56:1`) | Design Recommendation (WCAG Calc) |
| `--brand-amber` | `#FFB020` | Fast-filling alerts, VIP/Prime badges, star highlights (`#090A0F` ink on solid amber) | Pending Founder Approval |
| `--brand-violet` | `#7C3AED` | IMAX/3D tags, Wallet promo badge *(solid badge w/ `#F8FAFC` text)* | Pending Founder Approval |
| `--semantic-success` | `#10B981` | Available seats (outline only), Valid QR result, Confirmed booking *(pair w/ icon & text — `1.01:1` luminance delta vs `#04BB49`)* | Pending Founder Approval (`B3`) |
| `--semantic-danger` | `#EF4444` | Sold out, Invalid/Cancelled scan, Expired hold (`#090A0F` ink inside solid pills) | Pending Founder Approval |
| `--text-primary` | `#F8FAFC` | Headings, movie/event titles, key prices | Design Recommendation (Pending Approval) |
| `--text-secondary` | `#94A3B8` | Metadata, venue addresses, timestamps | Design Recommendation (Pending Approval) |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Subtle card borders & dividers (avoid excessive glassmorphism) | Design Recommendation (Pending Approval) |

### Visual Restraint & Adaptive Header Tint *(Design Recommendation)*

* Keep gradients, glows, and backdrop blur restrained — no decorative clutter or pervasive glassmorphism.
* Optional hero/detail headers (`C06`, `C08`) may use a single subtle `radial-gradient` dominant-hue tint (`opacity <= 0.28`, `blur(64px)`) strictly behind the top artwork card, respecting `prefers-reduced-motion`.
* Never convey status by color alone — pair every semantic state with an icon, text label, border weight, or pattern.

> **Accessibility Disclaimer:** Contrast figures above are **design-phase calculations only**. **WCAG 2.2 AA compliance is NOT claimed** until live testing passes on the implemented prototype at Gate 6.

## 2. Typography & Scale *(Pending Final Founder Brand Approval)*

Use Google Fonts **`Plus Jakarta Sans`** (Headings/Display), **`Inter`** (UI/Body), and **`JetBrains Mono`** (Booking IDs, prices, countdown timers, seat codes).

* **Hero Display:** `28px / 34px` • Bold (`700`) • `-0.02em` tracking
* **Section Heading:** `20px / 26px` • SemiBold (`600`)
* **Card Title:** `16px / 22px` • SemiBold (`600`)
* **Body / Metadata:** `14px / 20px` • Regular (`400`)
* **Micro Badge / Pill:** `11px / 14px` • Medium (`500`) • Uppercase `+0.04em`
* **Tabular Price / Timer:** `JetBrains Mono` • `font-variant-numeric: tabular-nums`

## 3. Customer App Core Component Library (`src/components/ui`)

Active scope covers **Customer App (`C01–C34`) components only**. Every component must support applicable states (`default`, `hover/pressed`, `disabled`, `loading (skeleton)`, `error`, `empty`, `selected`, `offline`).

1. **Buttons:**
   * `BtnPrimary`: `#04BB49` solid fill with **mandatory `#090A0F` dark text** (never white), `14px` radius, min-height `48px` (thumb-friendly). *(Optional hover/gradient stops pending approval.)*
   * `BtnSecondary`: Surface `#1A1D2B`, `1px` subtle border, `#F8FAFC` text.
   * `BtnSkip`: High-visibility ghost pill (`Skip Food →`) with clear border and text contrast.

2. **Cards:**
   * `EventPosterCard`: Locked `2:3` poster ratio, category badge, bottom gradient scrim, single-line metadata.
   * `VenueShowCard`: Venue name, distance, amenities icons, wrapping `ShowtimePill` grid (`time` + `₹price` + bottom availability indicator bar).
   * `FoodComboCard`: `1:1` food thumbnail, veg/non-veg indicator (shape + color), size selector chip, `- 1 +` stepper.

3. **Seat Map Primitives (`C13`):**
   * `SeatNode`: `28×28px` rounded-top chair silhouette inside zoomable/pannable grid (`Available`: `#10B981` outline only, `Selected`: `#04BB49` solid fill + dark `#090A0F` check icon, `Blocked`: `#334155` fill + `#64748B` border + diagonal hatch pattern, `Sold`: `#1E293B` fill + `#475569` border + visible `×` glyph). *(No AI-Pick state in active Phase 1 scope — see Section 6.)*

4. **Signature 3D Ticket & Punch Hole (`C26–C27`):**
   * `Ticket3DCard`: `340px` width, `20px` corner radius, semicircular side notches at 68% height with dashed perforation line, restrained CSS sheen (`rotateX`/`rotateY` perspective disabled under `prefers-reduced-motion`).
   * `PunchHoleOverlay`: Centered `44px` circular cutout mask with inner drop-shadow (`inset 0 3px 8px rgba(0,0,0,0.85)`) that scales in (`0 → 1`) **only** upon a confirmed valid scan event *(simulated inside the Customer App prototype; future Venue Scanner `V07` is out of current scope)*, revealing background canvas through the hole and stamping `TICKET USED`. **Design Recommendation (`B5`):** position cutout above the 68% perforation seam so the QR code remains fully legible. Provide a static `TICKET USED` fallback for `prefers-reduced-motion`.

## 4. Customer App HTML-to-Design Pro (Figma) Conversion Rules

Apply strictly to active Customer App screens (`C01–C34`):

* **Customer Frame Naming Convention:** Prefix top-level Customer App screen wrappers strictly with `HMS-Cust/`: e.g., `HMS-Cust/C01-Splash`, `HMS-Cust/C04-Home`, `HMS-Cust/C26-3DTicket`.
* **100% Flex/Grid Layout:** Use CSS Flexbox (`flex-row`, `flex-col`, `gap-*`) and CSS Grid for all structural containers — never use `position: absolute` for regular layout positioning (reserve `absolute` strictly for badges, modal backdrops, and `PunchHoleOverlay`).
* **Explicit Dimensions & Ratios:** Lock all media with explicit `aspect-[2/3]`, `aspect-[16/9]`, or `aspect-square` classes so Figma imports clean image frames.
* **Inline SVGs Only (Icons):** Render functional UI icons via **Lucide React** (`strokeWidth={1.75}`, `20px`/`24px` inline `<svg>`) or custom inline SVGs — never icon fonts or emoji icons.
* **State Attributes:** Add `data-state="default|loading|skeleton|empty|error|success|disabled|selected|offline|permission-denied|used|sold-out"` attributes on interactive containers so Figma component variants map cleanly.

---

## 5. Separate Future-Role Reference *(Out of Current Customer App Scope)*

> **Do NOT build these components or frames during Customer App execution (`C01–C34`).** Preserved separately for future Phase 1 Admin & Scanner workstreams defined in `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`.

* **Separate Component Library (Future — `src/components/admin/` or separate package):**
  * `StatKPICard` *(for future `V01–V06`, `S01–S10`)*: Label, tabular metric, delta badge, and subtitle (separating `Sold`, `Remaining`, `Gross Value`, and `Wallet Float`).
  * `StatusChip` *(for future `V01–V07`, `S01–S10`)*: `Active`, `Paused`, `Draft`, `Settled`, `Pending`, `Valid`, `Already Used`, `Invalid`.
  * Admin tables (`--bg-surface` data grids) remain separate from Customer App cards/sheets.
* **Separate Frame Prefixes (Future Only):**
  * Venue Admin: `HMS-Venue/V01-*` through `HMS-Venue/V06-*` (e.g., `HMS-Venue/V02-Dashboard`)
  * Venue Entry Scanner: `HMS-Scan/V07-*` (e.g., `HMS-Scan/V07-Scanner`)
  * Company Super Admin: `HMS-Admin/S01-*` through `HMS-Admin/S10-*` (e.g., `HMS-Admin/S07-Offers`)

---

## 6. Unapproved Future Concepts *(Excluded From Active Phase 1 Scope)*

> **Do NOT implement, design, or export any item below without explicit founder approval.** Per `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` p.09, AI features remain outside Phase 1 unless explicitly approved.

| Concept ID | Concept Name | Original Draft Reference | Reason Preserved Separately | Approval Status |
| :-: | :--- | :--- | :--- | :---: |
| `FUT-AI-01` | **AI Smart Pick Halo** (`--brand-violet` halo & `AI-Pick` pulsing ring on `SeatNode` in `C13`), plus **Best View Auto-Pick**, **AI mood suggestions**, and **automatic coupon matching** | Earlier draft of Design System §1 & §3; Flow Skill §3 | Removed from active Phase 1 Customer App tokens & `SeatNode` spec; conflicts with V2.0 p.09 scope boundary excluding AI features | **Unapproved — Excluded** |

---

## 7. Standing Visual Reference Benchmark *(User-Provided, 18 Dec 2026)*

* **Pinterest Reference Search:** https://in.pinterest.com/search/pins/?q=movie%20ticket%20booking%20mobile%20app%20screens&rs=typed
* **Usage Policy (Originality First):** Consult this reference strictly for **screen composition, whitespace, card density, poster-to-CTA hierarchy, booking summary clarity, seat-map ergonomics, and ticket-stub polish**.
  * **Always preserve** HuntMyShow's original visual identity (`#04BB49` primary w/ `#090A0F` ink, `#027A30` emerald text on white, **always white mode**, **Android mobile frame**, and clean white-theme custom vector SVGs).
  * **Never** embed external/Pinterest images, copy competitor branding, or adopt BookMyShow red/grey palettes.
  * **Access Honesty:** If Pinterest gates unauthenticated browsing behind login or anti-bot checks, do not bypass or pretend pins were inspected — request uploaded screenshots of specific pins the user wants mirrored structurally.
