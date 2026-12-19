# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 6: UX Audit, Accessibility Verification & Completion Report

> **Gate Status:** **Gate 6 — Approved (19 Dec 2026) · Module 01 Complete (All 6 Gates Approved)**  
> **Scope Guard:** Customer App **Module 01 (`C01–C03`) only** + minimal `/home` transition placeholder + 3 internal review views (`/screen-directory`, `/prototype`, `/figma-export`). **Module 02–07 are NOT started.** No Admin (`S01–S10`, `V01–V06`), Venue Scanner (`V07`), group booking, split-bill, AI features (`FUT-AI-01`), or real backend integrations. **`B2–B7` remain pending.**

---

## 1. Module Completion Summary

- **Module Name:** Module 01 — Guest Entry & City Setup (`C01–C03`)
- **Active Theme & Frame:** Nocturnal Cinema Dark Theme (`#090A0F` canvas, `#12141D` surface, `#1A1D2B` elevated, `#04BB49` primary fill with **mandatory `#090A0F` dark ink**) + **Android mobile frame** (matte graphite desktop bezel, right-edge power/volume keys, centered punch-hole status bar `9:41`, bottom gesture bar; full-bleed on `< 520px` real mobile viewports).
- **Completed Sub-Modules (`6/6`):**
  1. `M1.1` Splash & Brand Entry (`C01` — `/splash`)
  2. `M1.2` Optional Onboarding (`C01` — `/onboarding`, max 2 slides with visible `Skip` on both)
  3. `M1.3` Guest Browsing Entry (`C01` — `/guest-entry`, no forced login)
  4. `M1.4` Location Permission Primer & Fallback (`C03` — `/location-permission`)
  5. `M1.5` Popular Cities, Search & Confirmation (`C03` — `/select-city`, `C03-D` confirm/change, cancel preserves saved city)
  6. `M1.6` Mobile OTP Authentication Gate (`C02` — `/login`, `/verify-otp`, separate `Change Number` vs `Cancel`, `no-challenge` recovery, corrected seat-hold timer copy)

---

## 2. Screen Inventory (`13/45` Active Routes · `32/45` Unbuilt)

| Req ID | Screen | Route | Component | Supported States | Status |
| :-: | :--- | :--- | :--- | :--- | :-: |
| `SYS-ROOT` | Root Redirect | `/` | `Navigate -> /splash` | `default` | Implemented |
| `C01` | Splash / Entry | `/splash` | [SplashScreen.tsx](../../../src/screens/m01/SplashScreen.tsx) | `default`, `loading`, `returning`, `offline` | In Review (G6) |
| `C01` | Optional Onboarding | `/onboarding` | [OnboardingScreen.tsx](../../../src/screens/m01/OnboardingScreen.tsx) | `step-1`, `step-2`, `reduced-motion` | In Review (G6) |
| `C01` | Guest Browsing Entry | `/guest-entry` | [GuestEntryScreen.tsx](../../../src/screens/m01/GuestEntryScreen.tsx) | `default`, `offline` | In Review (G6) |
| `C03` | Location Permission Primer | `/location-permission` | [LocationPermissionScreen.tsx](../../../src/screens/m01/LocationPermissionScreen.tsx) | `default`, `loading`, `denied`, `unavailable`, `offline` | In Review (G6) |
| `C03` | Select / Search City | `/select-city` | [SelectCityScreen.tsx](../../../src/screens/m01/SelectCityScreen.tsx) | `default`, `selected`, `empty`, `skeleton`, `error`, `offline`, `permission-denied` | In Review (G6) |
| `C02` | Login (Mobile Number) | `/login` | [LoginScreen.tsx](../../../src/screens/m01/LoginScreen.tsx) | `default`, `checkout-gate`, `invalid`, `loading`, `error`, `disabled`, `offline` | In Review (G6) |
| `C02` | Verify OTP | `/verify-otp` | [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) | `default`, `invalid`, `expired`, `rate-limited`, `no-challenge`, `loading`, `success`, `offline` | In Review (G6) |
| `C04` | Home (Transition Placeholder) | `/home` | [HomePlaceholderScreen.tsx](../../../src/screens/placeholders/HomePlaceholderScreen.tsx) | `placeholder` *(M2 not started)* | Placeholder |
| `UX-DIR` | Internal Screen Directory | `/screen-directory` | [ScreenDirectoryScreen.tsx](../../../src/screens/review/ScreenDirectoryScreen.tsx) | `default` *(outside customer nav)* | Implemented |
| `UX-PROTO` | Internal Prototype Bezel | `/prototype` | [PrototypeViewScreen.tsx](../../../src/screens/review/PrototypeViewScreen.tsx) | `default` *(outside customer nav)* | Implemented |
| `UX-FIGMA` | Internal Figma Export | `/figma-export` | [FigmaExportViewScreen.tsx](../../../src/screens/review/FigmaExportViewScreen.tsx) | `static` *(29 artboards, outside customer nav)* | Implemented |
| `SYS-404` | Custom 404 | `*` | [NotFoundScreen.tsx](../../../src/screens/system/NotFoundScreen.tsx) | `not-found` | Implemented |

---

## 3. DFD, IA & User Flows Delivered

- **Gate 1 Scope:** [gate-1-requirements-and-scope.md](gate-1-requirements-and-scope.md)
- **Gate 2 IA, DFD L2 & Flows:** [gate-2-ia-dfd-flows-and-inventory.md](gate-2-ia-dfd-flows-and-inventory.md) (`dfd-level-2-m1-guest-entry`, `m01-information-architecture`, `m01-otp-auth-decision-error`, `nav-m01-guest-entry`)
- **Gate 3 Wireframes & Microcopy:** [gate-3-ux-architecture-and-wireframes.md](gate-3-ux-architecture-and-wireframes.md)
- **Gate 4 Hi-Fi Spec & SVG Library:** [gate-4-high-fidelity-and-svg-spec.md](gate-4-high-fidelity-and-svg-spec.md)
- **Gate 5 Prototype & Routing:** [gate-5-prototype-and-routing.md](gate-5-prototype-and-routing.md)

---

## 4. Components & Original 3D SVG Assets Created

- **UI Primitives (`src/components/ui/index.tsx`):** `BtnPrimary`, `BtnSecondary`, `BtnGhost`, `InlineAlert` (`warning` / `danger` / `success` / `offline`), `HoldChip`, `formatMmSs`, `AndroidStatusBar`, `AndroidNavPill`, `ScreenFrame`.
- **State & Route Core:** [AppStateContext.tsx](../../../src/state/AppStateContext.tsx), [routeRegistry.ts](../../../src/routes/routeRegistry.ts) (`45` routes, `sanitizeReturnTo()`), [tokens.css](../../../src/design-system/tokens.css), [cities.mock.json](../../../src/data/mock/cities.mock.json), [onboarding.mock.json](../../../src/data/mock/onboarding.mock.json).
- **3D SVG Assets (`public/assets/graphics/m01-guest-entry/` · `6/6` XML-valid, `0` errors, `37/37` unique `<defs>` IDs):**
  - `hms-brand-mark.svg` (`2,817 B`) · `entertainment-discovery-3d.svg` (`5,939 B`) · `movie-ticket-3d.svg` (`5,433 B`) · `city-skyline-3d.svg` (`5,141 B`) · `city-location-pin-3d.svg` (`3,498 B`) · `otp-shield-3d.svg` (`4,222 B`) · [manifest.json](../../../public/assets/graphics/m01-guest-entry/manifest.json).
  - Visually verified on `#090A0F` inside the Android frame across `/onboarding` (slides 1 & 2), `/guest-entry`, `/location-permission`, and `/login?context=checkout` (following commit `ca2bcac`).

---

## 5. UX Laws & Heuristics Applied

| Principle | Where & Why in Module 01 |
| :--- | :--- |
| **Jakob’s Law** | Standard `+91` mobile input, 6-box numeric OTP with auto-advance/paste, popular city grid + search bar. |
| **Fitts’s Law** | All primary/secondary CTAs pinned in bottom thumb zone (`48px` height); all interactive buttons elevated to `>= 44×44px` hit targets in Gate 6. |
| **Hick’s Law** | Max 2 onboarding slides (`Skip` visible); 2 choices on Guest Entry & Location Primer; 6 popular sample cities before full list. |
| **Miller’s Law** | Popular cities grouped 2×3; 6 OTP digits segmented into individual boxes. |
| **Progressive Disclosure** | Guest browsing avoids login upfront; OTP appears only after valid 10-digit input; Checkout hold warning shown only in `context=checkout`. |
| **Error Prevention & Recovery (Nielsen #5, #9)** | `Send OTP` disabled until 10 digits valid; separate `Change Number` vs `Cancel`; `no-challenge` direct-visit recovery; `Cancel` preserves previously saved city; `Retry` on city load error. |
| **Visibility of System Status (Nielsen #1)** | Live `HOLD MM:SS` countdown, `00:30` resend cooldown, polite `aria-live` search result counts, offline banner, and `Mobile verified` confirmation state. |
| **Consistency & Standards (Nielsen #4)** | Single design-token sheet, consistent `ChevronLeft` inline Lucide icon, consistent semantic icon+border+text alerts (never color alone). |

---

## 6. Accessibility Audit & Gate 6 Fixes

### Defects Found & Fixed in Gate 6
1. **`SelectCityScreen.tsx` — Clear search `[x]` button (`32×32px` → `44×44px`):** Expanded hit area to `h-11 w-11` wrapping a crisp `h-7 w-7` circular badge.
2. **`VerifyOtpScreen.tsx` — `Change Number` (`36px` → `44px`) & `Resend code` (`40px` → `44px`):** Raised both touch targets to meet `>= 44px` mobile comfort guideline.
3. **`HomePlaceholderScreen.tsx` — City selector pill (`40px` → `44px`):** Raised minimum height to `44px`.
4. **`SelectCityScreen.tsx` — Duplicate `role="alert"` removed:** Dropped redundant `role="alert"` from error card container wrapping `<InlineAlert tone="danger">` (prevents double announcement).
5. **`SelectCityScreen.tsx` — Polite search-count announcement:** Added `sr-only` `role="status" aria-live="polite"` reporting `"No sample cities match ..."` or `"{N} sample cities found."`.
6. **`VerifyOtpScreen.tsx` — Resend announcement:** Added `sr-only` `role="status" aria-live="polite"` confirming `"New demo verification code generated."`.
7. **`OnboardingScreen.tsx` — Progress dots semantics:** Marked decorative dots `aria-hidden="true"` and made the `1 / 2` counter read `"Slide 1 of 2"` via `sr-only` text + `aria-live="polite"`.

### Calculated Dark-Mode Contrast Ratios *(Design-Phase Math — Not Automated Screen-Reader Claim)*
- `#F8FAFC` / `#090A0F`: `18.90:1` · `#F8FAFC` / `#12141D`: `17.55:1` · `#F8FAFC` / `#1A1D2B`: `16.00:1`
- `#94A3B8` / `#090A0F`: `7.71:1` · `#94A3B8` / `#12141D`: `7.16:1` · `#94A3B8` / `#1A1D2B`: `6.53:1`
- **`#090A0F` / `#04BB49` (`BtnPrimary`):** **`7.73:1`** *(PASS; prohibited white on `#04BB49` = `2.56:1`)*
- `#6EE79B` / `#090A0F` (links): `12.78:1` · `#04BB49` / `#090A0F` (wordmark): `7.73:1`
- Semantic alerts: Amber `#FCD34D` / `#271E0F` (`11.39:1`), Danger `#FCA5A5` / `#241115` (`9.49:1`), Success `#6EE7B7` / `#0A231E` (`10.83:1`).
- Note (`B3` still open): `#04BB49` vs `#10B981` luminance delta is `1.01:1` — always paired with icons, borders, and labels.

### Static Hygiene, Responsive & Security Checks
- `validate_m01_svgs.py`: `6/6` OK, `0` errors, `0` forbidden tags, `37/37` unique IDs.
- `validate_routes.py`: `45` routes (`40` customer + `3` sys + `2` review), `0` duplicates, `0` missing `C01–C34`, `0` sensitive params.
- Static code scan (`10` Customer App files): `0` missing `alt`, `0` missing `<button type>`, `0` missing `<main>` / `<h1>`, `0` emoji primary icons, `0` sensitive `navigate()` URL params, `0` `position: absolute` in layout containers, `0` solid `#04BB49` + white text.
- Responsive checks: `360×800`, `390×844`, and `430×932` verified inside `/figma-export` & standalone Android frame (`844px` display fits cleanly with zero vertical clipping on entry/auth screens; fluid `grid-cols-6` OTP fits `360px`).

### Final Gate 6 Correction Pass (19 Dec 2026)
1. **Optional OTP success routing fixed:** [GuestEntryScreen.tsx](../../../src/screens/m01/GuestEntryScreen.tsx) now passes `returnTo=/home` for optional login; [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) guarantees `optionalSuccessTarget` routes users with a saved city to **`/home`** (never bouncing back to `/guest-entry`), and users without a saved city to `/location-permission`. [LoginScreen.tsx](../../../src/screens/m01/LoginScreen.tsx) Cancel preserves `/home` when a city is saved (otherwise `/guest-entry`).
2. **Pending timer cancellations added:** Added `useRef` + `clearTimeout` cleanup on manual city entry, Back, Cancel, re-trigger, and unmount in [LocationPermissionScreen.tsx](../../../src/screens/m01/LocationPermissionScreen.tsx) (`gpsTimerRef`), [LoginScreen.tsx](../../../src/screens/m01/LoginScreen.tsx) (`sendTimerRef`), and [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) (`navTimerRef`).
3. **Production build & regression suite:** `npm.cmd run build` passed (`1.89s`); `8/8` Node functional regression suites passed (`sanitizeReturnTo`, optional OTP target w/ & w/o saved city, timer cleanup guards, max 2 slides, city filter/empty, `+91` regex, `45` routes, `vercel.json` rewrite); `18/18` HTTP `200` direct-URL checks passed; `12/12` Edge headless `--dump-dom` checks passed (`0` failures); `360px` / `390px` / `430px` responsive layouts re-verified visually via `/figma-export`.
4. **Browser Back & refresh persistence design audit:** `SplashScreen`, `SelectCityScreen` confirm, and `VerifyOtpScreen` post-verify use `{ replace: true }` to avoid history loops; `hms.session.v1` and `hms.city.v1` persist in `localStorage`, `hms.draft.v1` persists in `sessionStorage`, and `otpChallenge` stays in-memory only (direct reload of `/verify-otp` shows `no-challenge` recovery).
5. **Vercel deployment verified live (`READY`):** Git-integrated deployment `dpl_BzVdD3MVdniiCSoXxJ2fdzm9m414` (`42883c4`, target `production` on `main`, `13.7s` build) is live at `https://demo-huntmyshow.vercel.app` (immutable URL: `https://demo-huntmyshow-1b1ebey8r-rishi-kesavans-projects.vercel.app`). All `18/18` live checks returned HTTP **`200`** across the 7 M01 routes, `/home`, `/prototype`, `/screen-directory`, `/figma-export?module=M1`, SPA fallback `/nonexistent-spa-check`, and all 6 root-relative 3D SVG assets.
6. **Auth-aware browser refresh & Sign Out behavior (19 Dec 2026):** Added `AuthRefreshGuard` in [App.tsx](../../../src/App.tsx) using `PerformanceNavigationTiming.type === 'reload'`. Logged-out refreshes on customer routes restart cleanly at `/splash` (and [SplashScreen.tsx](../../../src/screens/m01/SplashScreen.tsx) no longer skips logged-out users to `/home` just because `savedCity` exists); logged-in refreshes stay on the exact same page (`hms.session.v1` persisted); clicking `Sign Out` on [HomePlaceholderScreen.tsx](../../../src/screens/placeholders/HomePlaceholderScreen.tsx) clears auth and routes to `/splash`. Internal review views (`/screen-directory`, `/prototype`, `/figma-export`) and explicit `?state=` preview URLs remain exempt.

### Honest Unverified / Not-Yet-Executed Items *(Not Claimed Complete)*
- Live assistive-technology screen-reader pass (NVDA / TalkBack / VoiceOver) → **Not executed in this environment** (manual QA recommended before production launch).
- Physical Android hardware touch/keyboard (`inputMode="numeric"`, SMS autofill) test → **Not executed**.
- Actual `html.to.design` Figma plugin import test → **Not executed** (static artboards prepared at `/figma-export?module=M1`).
- Remote Vercel deployment → **Not executed** (`vercel.json` configured; local SPA fallback tested `200`).

---

## 7. Edge Cases Covered

- First launch → `/onboarding` (`1/2 → 2/2`, `Skip` on both) → `/guest-entry`.
- Seen onboarding (no city) → `/guest-entry`; returning user with saved city → `/home`.
- Offline mode across `/splash`, `/guest-entry`, `/location-permission`, `/select-city`, `/login`, `/verify-otp`.
- Location permission denied / GPS unavailable → manual city selection fallback (no nag loop).
- City search case-insensitive trimmed substring, empty query (`Zzzqq` → `Clear search`), skeleton & error retry, and **Cancel preserving previously saved city**.
- Optional login routing to `/location-permission` when no valid city is saved.
- Direct `/verify-otp` visit without active challenge → `no-challenge` recovery screen.
- Invalid OTP, expired OTP, rate-limited attempts, resend cooldown (`00:30`), and separate `Change Number` vs `Cancel`.
- Checkout auth gate: live `HOLD MM:SS` countdown with exact corrected copy (*"Your seat-hold timer continues during sign-in — complete verification before time runs out or seats may expire."*) + valid vs expired post-verify notice.
- Open-redirect & PII defense: `sanitizeReturnTo()` allowlist; zero OTPs/phones/tokens in URLs.

---

## 8. Pending Requirements & Work Status

- **`B2–B7` remain pending founder approval** (illustrative sample cities, `+91`/6-digit/`30s` OTP rules, `#04BB49` vs `#10B981` delta, logo finalization, light-mode option if revisited later, responsive website parity).
- **Module 02–07:** **`Not Started`** (`/home` is a transition placeholder only).
- **Approved (19 Dec 2026):** Module 01 (`M1.1–M1.6`, Gates 1–6) approved by user and live at `https://demo-huntmyshow.vercel.app`. **Stopped — awaiting explicit module selection before starting Module 02 (Discovery & Search).**
