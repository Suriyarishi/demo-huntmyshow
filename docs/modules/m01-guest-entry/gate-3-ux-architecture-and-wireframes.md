# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 3: UX Architecture & Wireframe Direction

> **Gate Status:** **Gate 3 — Approved (18 Dec 2026)** · Proceeded to **Gate 4**. Seat-hold microcopy corrected to communicate that the timer continues during sign-in and seats may expire.  
> **Scope Guard:** Low-fidelity structural wireframes & UX specs **only**. Zero high-fidelity styled UI, zero 3D SVG graphics (`public/assets/`), zero application code/dependencies, and zero Module 02 build.  
> **Provisional Tokens & Pending Items:** Working brand tokens (`#04BB49` / `#090A0F` dark theme) and **`B2–B7`** remain pending. All OTP parameters and sample cities are **illustrative**. All **45** planned routes preserved.

---

## 1. Mobile-First Grid, Safe Areas & Viewport Adaptation

| Viewport | Role | Outer Margin | Content Width | Grid & Rhythm | Bottom Safe Area & Thumb Zone |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **`390 × 844`** | **Primary Reference** | `20px` | `350px` | 4-col, `12px` gutter · `4px`/`8px` spacing base | Top `env(safe-area-inset-top)` (~`44–47px` notch), Bottom `env(safe-area-inset-bottom)` (~`24–34px` home bar); primary CTAs pinned in bottom thumb zone (`y ≈ 640–810px`) |
| **`360 × 800`** | Compact Android | `16px` | `328px` | 4-col, `10px` gutter · City chips 2-per-row wrapping | Scrollable body above pinned CTA footer; OTP cells shrink gracefully from `48px` → `44px` wide with `6px` gap (zero horizontal scroll) |
| **`430 × 932`** | Large Phone | `20px` | `390px` | 4-col, `12px` gutter · Max content width capped cleanly (`430px` mobile container on desktop `/prototype` preview) | Extra vertical breathing room distributed above illustration/hero zone — CTAs stay comfortably anchored in lower thumb zone |

---

## 2. Low-Fidelity Mobile Wireframes (All 7 Named M01 Screens + `/home` Placeholder)

*(Structural layout only — `[]` = placeholder slot for future Gate 4 SVG/icon; `[===]` = `BtnPrimary`; `[---]` = `BtnSecondary`; `(txt)` = ghost/`BtnSkip` link. Reference frame: `390 × 844`.)*

### 2.1 `C01-A` · Splash / Entry (`/splash`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│                                    │
│                                    │
│            [ BRAND MARK ]          │  <- 88×88 slot (Gate 4 SVG)
│             HuntMyShow             │  <- Hero Display (28/34 Bold)
│       Shows · Events · Live        │  <- Secondary tagline (14/20)
│                                    │
│       ( ) Checking saved city...   │  <- Non-blocking subtle spinner
│       [ Offline banner if off ]    │  <- Conditional: ?state=offline
│                                    │
│     [=== Retry Connection ===]     │  <- Shown ONLY on offline/error
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```
- **Hierarchy:** Centered brand identity → subtle status check → instant non-blocking route (`saved city` → `/home`; `first launch` → `/onboarding`). **No** long blocking animation; **no** login wall.

### 2.2 `C01-B` · Optional Onboarding (`/onboarding` — Max 2 Slides)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [● ○]  1 of 2          ( Skip )   │  <- Skip ALWAYS visible (top-right, >=44px)
│                                    │
│  ┌──────────────────────────────┐  │
│  │  [ 3D Illustration Slot ]    │  │  <- 256×256 centered (aspect-square)
│  │   Slide 1: Discover local    │  │
│  │   Slide 2: Tickets & more    │  │
│  └──────────────────────────────┘  │
│                                    │
│  Heading (24–28px Bold, max 2 ln)  │
│  Short 1–2 line supporting value.  │
│                                    │
│  [● ○]  Progress dots (max 2)      │
│  ────────────────────────────────  │
│  [=== Next ===]   (S2: Get Started)│  <- Bottom thumb zone (48px min-h)
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```
- **Hierarchy:** Progress + always-visible **`Skip`** → balanced visual slot → concise headline/body → single pinned primary CTA. Slide 2 `Back` returns to Slide 1; Slide 1 `Back` or `Skip` → `/guest-entry`.

### 2.3 `C01-C` · Guest Entry (`/guest-entry`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [ BRAND MARK 40px ] HuntMyShow    │
│                                    │
│  ┌──────────────────────────────┐  │
│  │ [ City Skyline Slot 320×180 ]│  │  <- Decorative (aria-hidden)
│  └──────────────────────────────┘  │
│                                    │
│  Movies, concerts & experiences    │  <- Hero Display (28/34 Bold)
│  Browse everything freely. Sign    │  <- Body (14/20 secondary)
│  in only when you're ready to pay. │
│                                    │
│  [ Offline banner if ?state=off ]  │
│  ────────────────────────────────  │
│  [=== Explore as Guest ===]        │  <- Primary CTA (48px, #04BB49 / #090A0F)
│  [--- Sign In (Optional) ---]      │  <- Secondary CTA -> /login?context=optional
│  Demo preview · Mock data only     │  <- Honest 11–12px note
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```
- **Hierarchy:** Product promise & visual → zero-friction **`Explore as Guest`** primary CTA → clearly secondary optional **`Sign In`**.

### 2.4 `C02-A` · Login — Mobile Number (`/login`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [ < Back ]                        │  <- >=44×44 touch target (returns to caller)
│                                    │
│  Sign in with mobile               │  <- Hero Display (28/34)
│  [ Checkout note if gate context ] │  <- "Your seats stay saved during sign-in"
│                                    │
│  Mobile number                     │  <- Visible label (not placeholder-only)
│  ┌──────┬───────────────────────┐  │
│  │ +91  │ 98765 43210           │  │  <- numeric keypad, 48–52px height
│  └──────┴───────────────────────┘  │
│  [(!) Inline error if invalid]     │  <- Icon + clear text (aria-live)
│  Mock OTP demo · No SMS sent       │  <- Honest prototype notice
│                                    │
│  [ Offline banner if offline ]     │
│  ────────────────────────────────  │
│  [=== Send OTP ===]                │  <- Pinned above keyboard when open
│  ( Cancel & return )               │  <- Explicit Cancel (keeps caller draft)
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```

### 2.5 `C02-B` · Verify OTP (`/verify-otp`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [ < Change Number ]    ( Cancel ) │  <- SEPARATE actions! Change # -> /login
│                                    │     Cancel -> caller draft / context
│  Verify mobile number              │  <- Hero Display (28/34)
│  Code sent to +91 ••••• 43210      │  <- Masked state only (NEVER in URL)
│  ( Mock demo · No SMS sent )       │
│                                    │
│  [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ] [ 6 ]  <- 6 segmented numeric boxes (44–48px)
│  [(!) Invalid / Expired / RateErr] │  <- Icon + specific recovery copy
│                                    │
│  Resend code in 00:30   (tabular)  │  <- Disabled until 00:00, then "Resend OTP"
│                                    │
│  [--- Alternative: No-Challenge ---]  <- Direct visit w/o active challenge
│  │ No active verification code     │     replaces form with recovery card +
│  │ [=== Go to Login ===]           │     CTA -> /login
│  ────────────────────────────────  │
│  [=== Verify & Continue ===]       │  <- 48px primary (rechecks hold if checkout)
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```

### 2.6 `C03-A` · Location Permission Primer (`/location-permission`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [ < Back ]                        │
│                                    │
│  ┌──────────────────────────────┐  │
│  │ [ Location Pin Slot 200×200 ]│  │  <- Decorative (aria-hidden)
│  └──────────────────────────────┘  │
│                                    │
│  Find shows near you               │  <- Hero Display (28/34)
│  Use location to suggest your city │  <- Short benefit explanation
│  faster. You can pick or change    │
│  it manually anytime.              │
│                                    │
│  [ Denied / Unavailable banner ]   │  <- Immediate link to manual city list
│  ────────────────────────────────  │
│  [=== Use my location ===]         │  <- Primary CTA (triggers simulated GPS)
│  [--- Choose city manually ---]    │  <- Secondary CTA (ALWAYS visible!)
│  Simulated location · Mock only    │
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```

### 2.7 `C03-B/C/D` · Select / Search City (`/select-city`)
```text
┌────────────────────────────────────┐
│  [safe-area-top]                   │
│  [ < Back ]   Select your city     │  <- Back/Cancel preserves PREVIOUS saved city
│                                    │
│  ┌──────────────────────────────┐  │
│  │ [Q] Search city or state  [x]│  │  <- 48px search field + clear icon
│  └──────────────────────────────┘  │
│  [ Banner: GPS denied / offline ]  │  <- Conditional (no retry loop)
│                                    │
│  ┌─ Suggested City (C03-D) ─────┐  │  <- Shown ONLY on ?state=selected / GPS hit
│  │ [pin] Madurai (illustrative) │  │
│  │ [=== Confirm City ===] (Chg) │  │  <- Explicit Confirm OR Change!
│  └──────────────────────────────┘  │
│                                    │
│  POPULAR CITIES  (Sample · Mock)   │  <- Micro badge (11/14 uppercase)
│  ┌──────────────┐ ┌──────────────┐ │
│  │ Chennai      │ │ Bengaluru    │ │  <- 44–48px tall chips, 2-col grid
│  ├──────────────┤ ├──────────────┤ │     (active = check icon + border + label)
│  │ Mumbai       │ │ Hyderabad    │ │
│  ├──────────────┤ ├──────────────┤ │
│  │ Delhi NCR    │ │ Kochi        │ │
│  └──────────────┘ └──────────────┘ │
│  ALL SAMPLE CITIES (Scrollable)    │
│  > Madurai · Tamil Nadu            │  <- >=48px rows w/ radio/check indicator
│  [ Empty (C03-C): No cities found  │
│    + [--- Clear search ---] ]      │
│  [safe-area-bottom]                │
└────────────────────────────────────┘
```

### 2.8 `M2-PH` · Minimal `/home` Transition Placeholder *(Not Module 02)*
```text
┌────────────────────────────────────┐
│  [pin] Madurai [v]   ( Sign In )   │  <- City chip -> /select-city?returnTo=/home
│  ────────────────────────────────  │     (Cancel preserves previous city)
│  Home (Module 02 Coming Next)      │  <- Explicit placeholder card
│  Status: Guest / Signed In         │
│  Active city: Madurai (Sample)     │
│  [--- Change City ---]             │
│  ( Module 02 is not built yet )    │
└────────────────────────────────────┘
```

---

## 3. Component Mapping (`huntmyshow_design_system_skill.md`)

*(Customer App components only — zero Admin/Scanner primitives, zero `FUT-AI-01`.)*

| Screen(s) | Design System Component / Pattern | Variant / Notes (Provisional Tokens) |
| :--- | :--- | :--- |
| All CTA zones | `BtnPrimary` (`48px` min-h, `14px` radius, `#04BB49` / `#090A0F` dark ink) | `default`, `hover/pressed`, `disabled`, `loading` spinner |
| Secondary actions | `BtnSecondary` (`#1A1D2B`, `1px` subtle border, `#F8FAFC`) | `Sign In`, `Choose city manually`, `Clear search`, `Change City` |
| Skip / Cancel / Links | `BtnSkip` / Ghost button (`>= 44×44px` hit target) | `Skip`, `Cancel`, `Change Number`, `Change` |
| Icons | Lucide React (`20px`/`24px`, `strokeWidth={1.75}` inline `<svg>`) | `MapPin`, `Search`, `X`, `ChevronLeft`, `Check`, `AlertCircle`, `WifiOff`, `ShieldCheck` |
| Inputs (`C02`, `C03`) | Text & Search Input (`48–52px` h, `>= 3:1` focus border) + 6-cell OTP Input | Visible `<label>`, `aria-invalid`, `aria-describedby` |
| City Chips & Rows (`C03`) | Selectable Surface Card / Pill (`#12141D` → `#1A1D2B`, check icon + border) | Never color alone for selected state (`B3`) |
| Feedback & Alerts | Inline Alert Banner (icon + concise copy + optional action) | `info`, `warning`, `danger`, `offline`, `success` |
| Loading Placeholders | Skeleton Card / Row shimmer (`prefers-reduced-motion` static pulse-off) | Used on `/select-city?state=skeleton` |
| Future Gate 4 Art Slots | Reserved `aspect-square` / `aspect-[16/9]` containers | `hms-brand-mark`, `city-skyline-3d`, `city-location-pin-3d`, `otp-shield-3d` *(NOT generated yet)* |

---

## 4. Exact UX Microcopy Deck (All Screens & States)

| Screen / State | Headline / Title | Supporting Copy | Primary / Secondary Copy |
| :--- | :--- | :--- | :--- |
| `/splash` default | `HuntMyShow` | `Shows, events & live experiences` | `Checking saved city…` |
| `/splash` offline | `You're offline` | `Check your connection to refresh listings.` | `Retry` / `Continue with saved city` |
| `/onboarding` Slide 1 | `Discover what's on around you` | `Movies, concerts, stand-up, theatre & more in one place.` | `Next` · `Skip` |
| `/onboarding` Slide 2 | `Book seats, add snacks, breeze in` | `Browse freely as a guest. Sign in only when you pay.` | `Get Started` · `Skip` |
| `/guest-entry` | `Movies, concerts & experiences` | `Browse everything freely. Sign in only when you're ready to pay.` | `Explore as Guest` · `Sign In` |
| `/login` default | `Sign in with mobile` | `Demo preview — no real SMS or OTP is sent.` | `Send OTP` · `Cancel` |
| `/login` checkout gate | `Sign in to finish booking` | `Your seat-hold timer continues during sign-in — complete verification before time runs out or seats may expire.` | `Send OTP` · `Cancel` |
| `/login` invalid | *(inline error)* | `Enter a valid 10-digit Indian mobile number (starts with 6–9).` | `Send OTP` (disabled) |
| `/login` offline | `You're offline` | `Connect to the internet to request a demo OTP.` | `Send OTP` (disabled) |
| `/verify-otp` default | `Verify mobile number` | `Enter the 6-digit demo code for +91 ••••• 43210.` | `Verify & Continue` · `Change Number` · `Cancel` |
| `/verify-otp` invalid | *(inline error)* | `That code doesn't match the demo OTP. Try again.` | `Verify & Continue` |
| `/verify-otp` expired | `Code expired` | `This demo code has expired. Request a new one.` | `Resend OTP` |
| `/verify-otp` rate-limited | `Too many attempts` | `Please wait {mm:ss} before requesting another code.` | `Resend OTP` (disabled) |
| `/verify-otp` no-challenge | `No active verification code` | `Enter your mobile number first to receive a demo code.` | `Go to Login` |
| `/location-permission` | `Find shows near you` | `Location helps suggest your city faster. You can change it anytime.` | `Use my location` · `Choose city manually` |
| `/location-permission` denied | `Location access skipped` | `No problem — pick your city manually below.` | `Choose city manually` |
| `/location-permission` unavail. | `Couldn't detect your city` | `Location is unavailable right now. Pick from the list instead.` | `Choose city manually` |
| `/select-city` default | `Select your city` | `Sample cities (illustrative — launch cities to be confirmed)` | Search: `Search city or state` |
| `/select-city` `C03-D` | `Suggested city` | `We detected {City} (simulated). Use this city or change it.` | `Confirm City` · `Change` |
| `/select-city` empty | `No cities found` | `We couldn't match "{query}". Check spelling or pick a popular city.` | `Clear search` |
| `/select-city` error | `Couldn't load cities` | `Please retry or continue offline with saved city.` | `Retry` |
| `/select-city` offline | `Offline mode` | `Showing illustrative saved cities while you're offline.` | — |

---

## 5. Bottom Sheets, Keyboard Behavior & Error Recovery

- **Sheet vs. Full Screen:** All **7** M01 screens render as **full-page named routes** (`BrowserRouter`). When `C03` (`Change City`) is invoked later from Discovery (`M2`), it may reuse the same `SelectCity` body inside a **bottom sheet** (swipe-down or `Escape` dismisses & **preserves previous saved city**).
- **Soft Keyboard Rules:**
  - `/login`: `type="tel"`, `inputMode="numeric"`, `autoComplete="tel-national"`, `maxLength={10}`. Sticky `Send OTP` lifts cleanly above soft keyboard (`visualViewport` / `dvh` sizing). `Enter` submits when valid.
  - `/verify-otp`: `inputMode="numeric"`, `autoComplete="one-time-code"`, paste 6 digits fills all cells, `Backspace` steps backward, `ArrowLeft`/`ArrowRight` moves focus between cells, `Enter` verifies when 6 digits present.
  - `/select-city`: `type="search"`, `enterKeyHint="search"`, `[x]` clear button (`>= 44×44px`), `Escape` clears query or cancels sheet.
- **Focus & Recovery:** Error states move `aria-describedby` cleanly to the inline alert and keep user-entered text editable (except invalid OTP clearing digits with focus returned to cell 1). Direct `/verify-otp` without challenge offers single obvious recovery **`Go to Login`**.

---

## 6. UX Laws & Principles Applied Per Screen

| Screen | Laws / Heuristics Applied | Concrete Wireframe Rationale |
| :--- | :--- | :--- |
| `/splash` | **Doherty Threshold / Nielsen #1** | Non-blocking instant check; clear status text; skips splash delay for returning users. |
| `/onboarding` | **Hick's Law / Nielsen #3 (User Control)** | Capped at **2 slides** max with always-visible `Skip` — prevents carousel fatigue and respects returning/impatient users. |
| `/guest-entry` | **Von Restorff / Hick's Law / Jakob's Law** | One high-contrast `#04BB49` CTA (`Explore as Guest`); `Sign In` clearly secondary — eliminates forced-login bounce. |
| `/login` | **Fitts's Law / Nielsen #5 (Error Prevention)** | `48–52px` numeric input + sticky thumb-zone `Send OTP`; inline validation + honest mock disclaimer prevents confusion. |
| `/verify-otp` | **Nielsen #3 & #9 (Control & Recovery)** | Explicit separation of **`Change Number`** (edit typo) vs. **`Cancel`** (abort back to draft); `no-challenge` card prevents dead-end forms; tabular `00:30` countdown sets clear wait expectation. |
| `/location-permission` | **Jakob's Law / Nielsen #3** | Explains *why* before asking; offers **`Choose city manually`** at equal reach so denying GPS never feels punitive or loops. |
| `/select-city` | **Miller's Law / Proximity / Common Region / Progressive Disclosure** | Popular cities chunked in a 2-column grid (6 chips) separated from searchable list; `C03-D` review box isolates **Confirm vs. Change**; `Cancel` preserves previous saved city. |

---

## 7. Accessibility, Safe Areas & Touch Target Specs *(Target — Verified at Gate 6)*

> **Compliance Disclaimer:** All specs below are **design targets**. **WCAG 2.2 AA compliance is NOT claimed** until live browser testing at Gate 6.

- **Touch Targets:** Minimum **`44 × 44px`** hit area on every interactive control (`Skip`, `Back`, `Cancel`, `Change Number`, clear `[x]`, city chips/rows); **`48px` min-height** on `BtnPrimary` / `BtnSecondary`.
- **Thumb Zone:** Primary CTAs pinned in the lower third (`env(safe-area-inset-bottom)` padded); top-bar Back/Skip never crowd screen edges.
- **Screen Reader & Live Regions:** `aria-label` on icon-only controls (`Back`, `Clear search`); `role="alert"` / `aria-live="polite"` for OTP errors, resend countdown milestones, `"No cities found"`, and offline banners; `aria-hidden="true"` on decorative illustration slots; `role="radiogroup"` / `aria-checked` on city choices.
- **Non-Color Indicators:** Selected city = `#04BB49` border + check icon + label (not fill alone); errors = alert icon + red accent + specific text.
- **Keyboard & Focus:** Logical DOM tab order matching visual hierarchy; high-contrast `:focus-visible` ring (`>= 3:1` target against adjacent dark surface).
- **Motion:** `@media (prefers-reduced-motion: reduce)` disables slide transitions, spinner motion (static indicator + text), and skeleton shimmer.
- **Contrast Baseline:** `#F8FAFC` on `#090A0F` (`18.90:1` calc), `#94A3B8` on `#12141D` (`7.16:1` calc), **`#090A0F` dark text on `#04BB49` (`7.73:1` calc — white prohibited at `2.56:1`)**.

---

## 8. Gate 3 Exit Checklist (Awaiting Approval Before Gate 4)

- [x] 4 minor Gate 2 flow refinements synchronized (`Cancel` vs `Change #`, optional login → city setup if missing, direct `/verify-otp` `no-challenge` guard, city-change cancel preserves previous city).
- [x] Low-fidelity wireframes completed for all **7** named M01 screens + `/home` placeholder.
- [x] Layout hierarchy, CTAs, Design System mapping, exact microcopy deck, keyboard/sheet rules, UX laws, `390×844` / `360px` / `430px` adaptations, and accessibility/thumb-zone specs documented.
- [x] `45` planned routes preserved; `B2–B7` kept pending; zero hi-fi UI, zero 3D graphics, zero app code, zero M02 build created.

**Approve Gate 3** to proceed to **Gate 4 (High-Fidelity Design Spec & Original 3D SVG Assets — Module 01 Only)**.
