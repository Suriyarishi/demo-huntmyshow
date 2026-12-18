# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 6: UX Audit, Accessibility Verification & Completion Report

> **Gate Status:** **Gate 6 — In Final Review** *(All automated audits, polish fixes, build, and DOM checks passed. Awaiting final **Module 01 Sign-Off** before selecting Module 02.)*  
> **Scope Confirmation:** **Customer App Module 01 (`C01–C03`) ONLY** + minimal `/home` transition placeholder + 3 internal review views (`/screen-directory`, `/prototype`, `/figma-export` outside customer navigation) + root redirect & custom 404. Zero Admin/Scanner screens, zero group booking/split-bill, zero AI features (`FUT-AI-01` excluded), zero real backend/SMS/OTP/GPS/payment integrations.

---

## 1. Module Summary & Completed Sub-Modules

- **Module Name:** `M1` — Guest Entry & City Setup (`C01–C03`)
- **Active Visual Direction (User-Confirmed, 18 Dec 2026):** **Always White Mode (`#FFFFFF`)** + **Android Mobile Frame** (centered punch-hole camera status bar `9:41`, bottom gesture pill, graphite desktop bezel `>= 520px`, full-bleed on phones `< 520px`) + `#04BB49` primary w/ `#090A0F` ink + `#027A30` accessible emerald text + **clean white-theme editorial vector SVGs**.
- **Completed Sub-Modules:**
  - `M1.1` Splash & Brand Entry (`C01`) — returning city check, seen-onboarding shortcut, first-launch route, offline fallback.
  - `M1.2` Optional Onboarding (`C01`) — **max 2 optional slides** with visible `Skip` on both.
  - `M1.3` Guest Browse Entry (`C01`) — guest-first CTA without forced login + optional Sign In.
  - `M1.4` City GPS & Fallback (`C03`) — location primer, simulated GPS outcome (`suggest-madurai` / `denied` / `unavailable`), `C03-D` confirm/change review.
  - `M1.5` Popular Cities & Search (`C03`) — 10 illustrative sample cities, trimmed case-insensitive search, clear `[×]`, empty/skeleton/error/offline states, **Cancel preserves previous city**.
  - `M1.6` Mobile OTP Auth Gate (`C02`) — illustrative `+91` 10-digit validation, checkout seat-hold timer running copy, 6-digit fluid OTP grid, **separate `Change Number` vs `Cancel`**, `no-challenge` direct-visit recovery, post-verify city routing.

---

## 2. Screen Inventory & Named URLs (`13` Active · `45` Total Registered)

- **Module 01 Customer Routes (7):** `/splash`, `/onboarding`, `/guest-entry`, `/location-permission`, `/select-city`, `/login`, `/verify-otp`.
- **Transition Placeholder (1):** `/home` (`HomePlaceholderScreen` — **Module 02 not started**).
- **System Routes (2):** `/` (redirect → `/splash`), `*` (`NotFoundScreen`).
- **Internal Review Views (3 — strictly outside customer nav):** `/screen-directory` (`45` routes, `13` active, `32` disabled), `/prototype` (Android bezel iframe w/ `360/390/430` presets & demo controls, OTP `123456`), `/figma-export` (`29` static white Android artboards, frozen timers).
- **Registry Source:** [routeRegistry.ts](../../../src/routes/routeRegistry.ts) (`40` customer + `3` sys + `2` review = `45` routes; `0` duplicates, `0` sensitive query params, `sanitizeReturnTo()` open-redirect allowlist).

---

## 3. DFD & User Flow Deliverables (Gates 2–3 Approved)

- [gate-1-requirements-and-scope.md](gate-1-requirements-and-scope.md) — Approved
- [gate-2-ia-dfd-flows-and-inventory.md](gate-2-ia-dfd-flows-and-inventory.md) — Approved (DFD L2 balanced, A–Z flows, decision & recovery flows)
- [gate-3-ux-architecture-and-wireframes.md](gate-3-ux-architecture-and-wireframes.md) — Approved (wireframes, microcopy, 4 flow refinements)
- [gate-4-high-fidelity-and-svg-spec.md](gate-4-high-fidelity-and-svg-spec.md) — Approved *(historical dark archive preserved at [artboards/index.html](artboards/index.html); live white Android artboards served at `/figma-export?module=M1`)*
- [gate-5-prototype-and-routing.md](gate-5-prototype-and-routing.md) — Approved (white mode + Android frame + redesigned white SVGs)
- **Editable Diagrams:** `15/15` `.mmd` + `.svg` pairs under `docs/dfd/` and `docs/user-flows/` (including `m01-information-architecture`, `dfd-level-2-m1-guest-entry`, `nav-m01-guest-entry`, `m01-otp-auth-decision-error`).

---

## 4. Components & Original SVG Assets Created

- **UI Primitives ([src/components/ui/index.tsx](../../../src/components/ui/index.tsx)):** `BtnPrimary`, `BtnSecondary`, `BtnGhost`, `InlineAlert` (`warning|danger|success|offline`), `HoldChip`, `AndroidStatusBar` (punch-hole camera + `9:41` + Wi-Fi/Signal/Battery), `AndroidNavPill`, `ScreenFrame` (dynamic `document.title`, standalone Android bezel vs embedded iframe/static artboard).
- **State & Tokens:** [AppStateContext.tsx](../../../src/state/AppStateContext.tsx), [tokens.css](../../../src/design-system/tokens.css), [cities.mock.json](../../../src/data/mock/cities.mock.json), [onboarding.mock.json](../../../src/data/mock/onboarding.mock.json).
- **Original White-Theme Vector SVG Library (`6/6`, `16.9 KB` total, `0` errors, `13/13` unique IDs):**
  - `hms-brand-mark.svg` (`1.6 KB`, `role="img"`, `<title>`)
  - `entertainment-discovery-3d.svg` (`2.9 KB`)
  - `movie-ticket-3d.svg` (`3.2 KB`)
  - `city-skyline-3d.svg` (`3.9 KB`)
  - `city-location-pin-3d.svg` (`2.3 KB`)
  - `otp-shield-3d.svg` (`2.8 KB`)
  - Manifest: [manifest.json](../../../public/assets/graphics/m01-guest-entry/manifest.json)

---

## 5. UX Laws & Principles Applied (With Rationale)

| Principle | Where Applied in Module 01 | Concrete UX Benefit |
| :--- | :--- | :--- |
| **Jakob's Law** | `+91` phone input, 6-box OTP, popular cities + search, Android status/gesture chrome | Matches Indian mobile booking expectations immediately with zero learning curve |
| **Fitts's Law** | Bottom-docked `48px` primary CTAs (`Explore as Guest`, `Confirm City`, `Verify & Continue`), **`>= 44px`** links/buttons | Comfortable one-thumb reach & low mis-tap rate *(Gate 6 raised `Change Number`, `Resend code`, and `/home` city pill to `44px`)* |
| **Hick's Law** | Max 2 onboarding slides w/ Skip; top 6 popular sample cities before full list; 2 clear actions on Guest Entry | Prevents first-launch fatigue and accelerates path to discovery |
| **Progressive Disclosure** | Location permission primer before GPS trigger; optional sign-in deferred until checkout (`C19`) | Explains *why* before asking and avoids premature login friction |
| **Error Prevention & Recovery (Nielsen #5, #9)** | Numeric `maxLength`, inline Indian-format error, `no-challenge` direct-visit recovery, `Cancel` preserves saved city, `Retry` + `Keep previous city` | Keeps users in control without losing city or checkout context |
| **Visibility of System Status (Nielsen #1)** | Live `HOLD 03:42` chip, `Resend in 00:24` cooldown, `1 / 2` onboarding indicator, `Saved: Madurai` header chip | Eliminates ambiguity around timers, attempts, and saved state |
| **Consistency & Standards (Nielsen #4)** | Single white-mode token set, unified `InlineAlert` icons + borders + labels, cohesive white-theme SVGs | Avoids jarring dark-block contrast and reinforces HuntMyShow identity |
| **Von Restorff Effect** | Single `#04BB49` primary CTA per screen with `#090A0F` dark ink | Draws immediate attention to the next step while secondary actions stay quiet |
| **Aesthetic-Usability Effect** | Clean `#FFFFFF` canvas, balanced spacing, Android punch-hole bezel, custom editorial vectors | Builds trust on first launch and during mobile verification |

---

## 6. Accessibility & Automated Audit Results (Gate 6 Run)

| Audit Category | Method | Result | Notes |
| :--- | :--- | :-: | :--- |
| **Contrast Ratios (`WCAG 2.2 AA`)** | Mathematical luminance script (`gate6_audit.py`) | **14/14 PASS** | `#090A0F`/`#FFFFFF` `19.78:1`, `#475569`/`#FFFFFF` `7.58:1`, `#64748B`/`#FFFFFF` `4.76:1`, `#090A0F`/`#04BB49` `7.73:1`, `#027A30`/`#FFFFFF` `5.48:1`, `#027A30`/`#E8F8EE` `4.99:1`, semantic tints `5.91–9.45:1`, focus ring `5.48:1` |
| **Dark-Mode & Token Hygiene** | Regex source audit (M01 + UI + placeholder + 404) | **0 Leaks** | `0` white-on-green CTAs, `0` raw `#04BB49` text, `0` dark surfaces |
| **Flex/Grid (`html.to.design`)** | Regex audit (`position: absolute`) | **0 Actual** | Only 1 comment reference in `ui/index.tsx:156` |
| **URL & Redirect Security** | Regex + `validate_routes.py` + `sanitizeReturnTo()` | **0 Hits** | Zero OTPs/phones/tokens in URLs; open redirects blocked |
| **Touch Target Size (`Fitts's Law`)** | Automated TSX check + manual review | **0 < 44px** | **Fixed in Gate 6:** `Change Number` (`36→44px`), `Resend code` (`40→44px`), `/home` city pill (`40→44px`), `Clear search` (`32→40px` inside `48px` bar) |
| **Page Titles (`WCAG 2.4.2`)** | Edge headless `--dump-dom` | **5/5 PASS** | **Added in Gate 6:** dynamic `document.title` inside `ScreenFrame` (`404 — HuntMyShow`, `VerifyOtp — HuntMyShow`, etc.) |
| **Forms, ARIA & Keyboard** | Static code audit (`15/15` rules) | **15/15 PASS** | `htmlFor`, `aria-invalid`, `aria-describedby`, `fieldset`/`legend.sr-only`, `ArrowLeft/Right/Backspace/Enter/Paste`, `prefers-reduced-motion`, `:focus-visible` |
| **HTTP Routes & Assets** | Live `vite preview` (`127.0.0.1:4173`) | **36/36 HTTP 200** | All M01 routes, query preview states, SPA fallback, 6 SVGs, `manifest.json` |
| **Live Rendered DOM** | Edge headless `--dump-dom` | **5/5 PASS** | Verified custom `404`, `no-challenge`, `Confirm City`, checkout seat-hold copy, `/home` placeholder |
| **Production Build** | `npm.cmd run build` (`tsc --noEmit && vite build`) | **PASS (1.99s)** | `index-Cbp4krqj.js` `372.48 kB` (`107.95 kB` gzip), `index-CLHYfp5N.css` `30.55 kB` (`6.92 kB` gzip) |
| **SVG Hygiene** | `validate_m01_svgs.py` | **0 Errors** | `6/6` XML-valid, `13/13` unique IDs, `0` rasters/scripts/external links |

### Defects Found & Resolved in Gate 6
1. **`Change Number` (`36px`) & `Resend code` (`40px`)** in [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) → raised to `min-h-[44px]`.
2. **`/home` city picker pill (`40px`)** in [HomePlaceholderScreen.tsx](../../../src/screens/placeholders/HomePlaceholderScreen.tsx) → raised to `min-h-[44px]`.
3. **`Clear search` `[×]` (`32px`)** in [SelectCityScreen.tsx](../../../src/screens/m01/SelectCityScreen.tsx) → raised to `40×40px` (fits inside `48px` search input; well above WCAG 2.2 AA `24px` SC 2.5.8).
4. **Static `<title>` across all routes** → added dynamic `document.title` sync inside [ScreenFrame](../../../src/components/ui/index.tsx) (skipped in `/figma-export` `staticMode`).

---

## 7. Edge Cases Covered

First-launch vs returning-city routing · onboarding seen shortcut · offline launch · offline Guest Entry · GPS granted (`suggest-madurai` → confirm or change) · GPS denied · GPS unavailable · city search empty (`Zzzqq`) · city skeleton & error retry · **cancel city change keeps previous city** · invalid Indian mobile · checkout seat-hold running copy · expired seat hold · invalid OTP · expired OTP · rate-limited OTP (3+ failed attempts) · **direct `/verify-otp` without active challenge (`no-challenge`)** · OTP `Change Number` vs `Cancel` separation · post-verify routing to `/location-permission` when no city saved · custom 404 fallback on unbuilt routes.

---

## 8. Honest Manual Checks Still Pending *(Not Claimed Automated)*

- **Real Assistive Technology & Device Testing:** TalkBack (Android), VoiceOver (iOS), NVDA, real software keyboard overlap on small Android screens, and physical `prefers-reduced-motion` OS toggle → **Manual QA required before production launch**.
- **Actual `html.to.design` Figma Plugin Import:** `/figma-export` static artboards verified in-browser; real Figma import test not yet executed.
- **Remote Vercel Deployment:** [vercel.json](../../../vercel.json) SPA fallback verified locally; remote deploy not executed.
- **Historical Gate 4 Static Archive:** [artboards/index.html](artboards/index.html) retains the original dark-mode Gate 4 archive for audit traceability; active white-mode Android artboards live at `/figma-export?module=M1`.
- **Open Founder Decisions:** **`B2–B3`, `B5–B7`** remain pending (`B1` resolved; `B4` updated to always-white mode per user request).
- **Remaining Modules:** **`M2–M7` remain `Not Started`** — waiting for explicit user module selection (next roadmap module: **Module 02 — Discovery & Search**).

---

**Module 01 Complete — Stop & Await Approval:**  
Reply with **`Approve Gate 6 — Module 01 Complete`** (and optionally name the next module to start, e.g. **`Start Module 02: Discovery & Search`**).
