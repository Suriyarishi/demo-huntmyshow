# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 4: High-Fidelity Design & Original 3D SVG Assets

> **Gate Status:** **Gate 4 — Approved (18 Dec 2026)** *(Proceeded to [Gate 5 Interactive Prototype](gate-5-prototype-and-routing.md))*  
> **Scope Guard:** Static high-fidelity HTML/CSS artboards + **6** original 3D-style SVG assets **only**. Zero React application code (`src/`), zero dependencies (`package.json`, `node_modules/`), zero Module 02 build, zero Vercel deployment (`vercel.json`). All **45** planned routes preserved; `/home` remains a minimal transition placeholder. **`B2–B7` remain pending** — provisional tokens & illustrative mock data are not treated as final founder approvals.

---

## 1. Visual Review Entry Points

- **High-Fidelity Static Artboards (29 Artboards):** [artboards/index.html](artboards/index.html) *(open directly in Chrome/Edge — 1:1 `390×844` mobile frames + `360×800` & `430×932` adaptations, zero React/JS runtime, editable HTML text & inline vector icons, `html.to.design`-ready Flex/Grid layout).*
- **3D SVG Asset Folder & Manifest:** `public/assets/graphics/m01-guest-entry/` · [manifest.json](../../../public/assets/graphics/m01-guest-entry/manifest.json)

---

## 2. Design Token Mapping *(Working Set — `B2–B7` Pending)*

| Token | Value | M01 Application | Governance Status |
| :--- | :--- | :--- | :--- |
| `--brand-primary` | `#04BB49` | `BtnPrimary` fill, active onboarding dot, focus borders, selected city check/border, brand emblem body | User-Confirmed Working Primary |
| `--brand-primary-ink` | `#090A0F` | **Mandatory** text/icon ink inside solid `#04BB49` CTAs (`7.73:1` calc; white prohibited at `2.56:1`) | Design Rec. (WCAG Calc) |
| `--bg-canvas` | `#090A0F` | Full-screen dark mobile canvas (`390×844` / `360` / `430`) | Design Rec. (Pending) |
| `--bg-surface` | `#12141D` | Inputs, city chips/rows, alert/placeholder cards | Design Rec. (Pending) |
| `--bg-elevated` | `#1A1D2B` | `BtnSecondary`, `+91` prefix, empty-state icon container, offline alert | Design Rec. (Pending) |
| `--brand-amber` | `#FFB020` | `HOLD 03:42` chip, GPS denied / code expired alerts, M2 placeholder pill, SVG highlights | Pending Founder |
| `--brand-violet` | `#7C3AED` | Subtle onboarding slide-1 radial header tint & SVG music/SMS card accents *(zero AI Smart Pick)* | Pending Founder |
| `--semantic-success` | `#10B981` | `Mobile verified` (`C02-B success`) check badge & border *(paired with icon & label — `B3` open)* | Pending Founder (`B3`) |
| `--semantic-danger` | `#EF4444` | Invalid mobile/OTP, expired/rate-limit, GPS unavailable, city load error borders/icons | Pending Founder |
| `--text-primary` | `#F8FAFC` | Headings, button secondary text, inputs, city names | Design Rec. (Pending) |
| `--text-secondary` | `#94A3B8` | Supporting copy, metadata, demo notes, inactive links | Design Rec. (Pending) |
| `--border-subtle` | `rgba(255,255,255,0.08)` | Hairline dividers & card borders (restrained — no excessive glassmorphism) | Design Rec. (Pending) |

**Typography:** `Plus Jakarta Sans` (Display/Headings/Buttons), `Inter` (Body/Labels/Chips), `JetBrains Mono` (`tabular-nums` timers, OTP cells, phone input, route labels) — system fallbacks included.

---

## 3. Original 3D SVG Asset Library & Manifest (`6/6`)

All assets use **native SVG paths, shapes, gradients, and restrained filters** — **zero embedded rasters, zero remote URLs, zero scripts, zero `foreignObject`, zero duplicate IDs across all 37 `<defs>` IDs**. Consistent **upper-left lighting** and **3/4 isometric rounded geometry**.

| Filename | Target Screen(s) | `viewBox` | File Size | Semantic Role / A11y | ID Prefix | XML / QA | Status |
| :--- | :--- | :---: | :---: | :--- | :--- | :---: | :---: |
| [hms-brand-mark.svg](../../../public/assets/graphics/m01-guest-entry/hms-brand-mark.svg) | `C01-A /splash`, `C01-C /guest-entry` | `96×96` | `2,817 B` | Informative (`role="img"`, `<title>`) | `hms-m01-mark-` | Valid · Visually QA'd | Review *(provisional logo `B7`)* |
| [entertainment-discovery-3d.svg](../../../public/assets/graphics/m01-guest-entry/entertainment-discovery-3d.svg) | `C01-B /onboarding` (step-1) | `256×256` | `5,939 B` | Decorative (`aria-hidden` / `alt=""`) | `hms-m01-disc-` | Valid · Visually QA'd | Review |
| [movie-ticket-3d.svg](../../../public/assets/graphics/m01-guest-entry/movie-ticket-3d.svg) | `C01-B /onboarding` (step-2) | `256×256` | `5,433 B` | Decorative (`alt=""`) | `hms-m01-tkt-` | Valid · Visually QA'd | Review |
| [city-skyline-3d.svg](../../../public/assets/graphics/m01-guest-entry/city-skyline-3d.svg) | `C01-C /guest-entry` | `320×180` | `5,141 B` | Decorative (`alt=""`) | `hms-m01-sky-` | Valid · Halo edge polished | Review |
| [city-location-pin-3d.svg](../../../public/assets/graphics/m01-guest-entry/city-location-pin-3d.svg) | `C03-A /location-permission` | `256×256` | `3,498 B` | Decorative (`alt=""`) | `hms-m01-pin-` | Valid · Visually QA'd | Review |
| [otp-shield-3d.svg](../../../public/assets/graphics/m01-guest-entry/otp-shield-3d.svg) | `C02-A /login` | `256×256` | `4,222 B` | Decorative (`alt=""`) | `hms-m01-otp-` | Valid · Visually QA'd | Review |

*(All 6 assets well below the 50 KB target — combined total `27.0 KB`. Visual contact sheet captured and inspected in Edge headless on `#090A0F` and `#12141D` surfaces.)*

---

## 4. Component & Interaction Specifications (Customer App Only)

| Component | Key Specs | Variants / `data-state` | `html.to.design` Compliance |
| :--- | :--- | :--- | :--- |
| `BtnPrimary` | `min-height: 48px`, `border-radius: 14px`, `#04BB49` fill, **`#090A0F` ink** | `default`, `disabled` (`#1A3A28`), `loading` (Gate 5) | Flex centered, editable text |
| `BtnSecondary` | `min-height: 48px`, `14px` radius, `#1A1D2B` surface, `1px` strong border | `default`, `offline/dimmed` | Flex centered |
| `BtnSkip` / Ghost | `min-height: 44px`, transparent fill, clear contrast | `Skip`, `Cancel`, `Change Number`, `Keep previous city` | Flex row, inline SVG chevron |
| `PhoneInput` (`C02-A`) | `52px` h, `+91` prefix + `JetBrains Mono` digits, `14px` radius | `focus` (`#04BB49`), `error` (`#EF4444`), `offline` | Flex row, visible `<label>` |
| `OtpPinGroup` (`C02-B`) | 6 cells (`50×54px` @390, `46×50px` @360), `tabular-nums`, `12px` radius | `empty`, `filled`, `active`, `error`, `disabled` | Flex row, editable digits |
| `SearchBox` (`C03`) | `48px` h, `#12141D`, inline Lucide search + clear `[x]` | `placeholder`, `focused` + clear | Flex row |
| `SuggestedCityCard` (`C03-D`) | `#04BB49` tint + `1.5px` border, `Confirm City` + `Change` | `selected` | Flex column + action row |
| `CityChip` / `CityRow` | `46–48px` min-h, 2-col grid (popular) + list rows; check icon + border | `default`, `selected` | CSS Grid `repeat(2,1fr)` / Flex col |
| `InlineAlert` | `14px` radius, inline SVG icon + bold title + detail copy | `warning`, `danger`, `offline`, `success` | Flex row (`svg` `flex-shrink: 0`) |
| `HoldChip` (`C02-A`) | Amber pill (`HOLD 03:42`, `tabular-nums`) | Frozen in static export | Flex inline pill |
| `SkeletonBlock` | `#1F2436` / `#181B29` rounded rectangles, static shimmer-off | `skeleton` | Flex/Grid matching real layout |

**Corrected Seat-Hold Microcopy (`C02-A /login?context=checkout`):**
> **Title:** `Hold timer keeps running`  
> **Body:** `Your seat-hold timer continues during sign-in — complete verification before time runs out or seats may expire.`  
*(Also back-synced into [gate-3-ux-architecture-and-wireframes.md](gate-3-ux-architecture-and-wireframes.md).)*

---

## 5. Complete Screen-State Inventory (29 Artboards Rendered)

| Section | Screen Frame ID | States / Viewports Rendered | Count |
| :--- | :--- | :--- | :-: |
| 1. Entry (`C01`) | `HMS-Cust/C01-Splash` | `default`, `offline` | 2 |
| 1. Entry (`C01`) | `HMS-Cust/C01-Onboarding` | `step-1` (`1/2`), `step-2` (`2/2`) — max 2, `Skip` visible on both | 2 |
| 1. Entry (`C01`) | `HMS-Cust/C01-GuestEntry` | `default`, `offline` | 2 |
| 2. City (`C03`) | `HMS-Cust/C03-LocationPermission` | `default`, `permission-denied`, `unavailable` | 3 |
| 2. City (`C03`) | `HMS-Cust/C03-SelectCity` | `default`, `selected` (`C03-D` confirm/change), `empty` (`Zzzqq`), `skeleton`, `error`, `offline` | 6 |
| 3. Auth (`C02`) | `HMS-Cust/C02-Login` | `default`, `checkout-gate` *(corrected timer copy)*, `invalid`, `offline` | 4 |
| 3. Auth (`C02`) | `HMS-Cust/C02-VerifyOtp` | `default` *(Change # ≠ Cancel)*, `invalid`, `expired`, `rate-limited`, `no-challenge`, `success` | 6 |
| 3. Transition | `HMS-Cust/M2-HomePlaceholder` | `placeholder` (`/home` — Madurai sample, Guest Mode, Change City) | 1 |
| 4. Responsive | `360×800` & `430×932` | `/guest-entry (360)`, `/verify-otp (360)`, `/select-city?state=selected (430)` | 3 |
| **Total** | | **All 7 M01 routes + `/home` placeholder + responsive proofs** | **29** |

---

## 6. Accessibility & Responsive Checklist *(Design-Phase — Gate 6 Runs Live Tests)*

> **Compliance Disclaimer:** Live WCAG 2.2 AA compliance is **NOT claimed** until Gate 5/6 interactive browser testing (keyboard, focus order, screen reader, real `prefers-reduced-motion`).

- [x] `BtnPrimary` uses dark `#090A0F` ink on `#04BB49` (`7.73:1` calc; white prohibited).
- [x] All interactive controls designed `>= 44px` (`BtnPrimary`/`BtnSecondary` `48px`, `PhoneInput` `52px`, `CityChip` `46px`, `CityRow` `48px`).
- [x] Selected/error/offline/warning states use **icons + borders + text** (never color alone).
- [x] `360×800`, `390×844`, and `430×932` rendered cleanly with **zero horizontal overflow** and compact OTP sizing (`46px` @360px, `50px` @390px).
- [x] Decorative SVGs use `alt=""` / `aria-hidden="true"`; informative `hms-brand-mark.svg` includes `<title>` & `role="img"`.
- [x] Static frozen timers & zero animations (`data-export-mode="static"`) for clean `html.to.design` Figma capture.
- [ ] Keyboard navigation, `:focus-visible`, `aria-live` announcements, and live screen-reader test → **Queued for Gate 6**.
- [ ] Actual `html.to.design` Figma import test → **Queued for Gate 6** (not claimed imported yet!).

---

## 7. Gate 4 Verification Report

- **SVG Hygiene (`validate_m01_svgs.py`):** `6/6` XML-valid · `37/37` globally unique IDs · `0` forbidden tags (`<image>`, `<script>`, `<foreignObject>`, inline handlers, external `href`) · `0` files > 50 KB (`2.8–5.9 KB`).
- **Visual QA (Edge Headless):**
  - Inspected `m01_svg_sheet.png` (all 6 standalone 3D SVGs on `#090A0F` / `#12141D`) → polished `city-skyline-3d.svg` radial halo margin so it fades inside `viewBox="0 0 320 180"`.
  - Inspected **29/29 artboards** across 5 Edge headless captures (`ab_r1.png`, `ab_r2.png`, `ab_r3.png`, `ab_r4.png`, `ab_extra.png`) → replaced Unicode `‹` on 5 artboards with consistent inline `18px`/`20px` chevron `<svg stroke-width="1.75">`; corrected artboard header count from `25` → `29`.
- **Scope & Hygiene Check:** `src/` absent · `package.json` absent · `node_modules/` absent · `vercel.json` absent · Module 02 not started · all `45` routes preserved · `B2–B7` remain pending.

**Approved (18 Dec 2026):** Visual review approved by user. Continued to **Gate 5 — Interactive Prototype & Named URL Routing ([gate-5-prototype-and-routing.md](gate-5-prototype-and-routing.md))**.
