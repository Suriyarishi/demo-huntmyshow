# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 5: Interactive Prototype, Routing & Review Views

> **Gate Status:** **Gate 5 — Approved (18 Dec 2026)** *(Continued to [Gate 6 UX Audit & Completion Report](gate-6-ux-audit-and-completion-report.md))*  
> **Scope Guard:** Module 01 (`C01–C03`) React + Vite + TypeScript + Tailwind v4 interactive prototype **only**, plus minimal `/home` transition placeholder (Module 02 **not started**), custom 404 fallback, root redirect, and 3 internal UX review views (`/screen-directory`, `/prototype`, `/figma-export` — **outside customer navigation**). Zero backend/SMS/OTP/GPS/payment integrations. **`B2–B3`, `B5–B7` remain pending** *(note: `B4` light-mode direction explicitly requested by user on 18 Dec 2026 as **always white mode** `#FFFFFF` + **Android mobile frame**)*.

### 1A. User-Directed Theme & Device Frame Update (18 Dec 2026)

- **Always White / Light Mode (`color-scheme: light`):** Enforced globally via `<meta name="color-scheme" content="light">`, `<meta name="theme-color" content="#FFFFFF">`, and [tokens.css](../../../src/design-system/tokens.css) (`#FFFFFF` canvas, `#F4F6F9` surface, `#090A0F` ink `19.78:1`, `#475569` secondary `7.58:1`, `#64748B` muted `4.76:1`, `#04BB49` button fill w/ `#090A0F` ink `7.73:1`, and **`#027A30` accessible green text `5.48:1` on white / `4.99:1` on `#E8F8EE` mint tint** — raw `#04BB49` text fails `2.56:1` on white).
- **Android Mobile Frame:** Added `AndroidStatusBar` (centered punch-hole front camera, `9:41`, Wi-Fi/Signal/Battery), `AndroidNavPill` (bottom gesture bar), and matte graphite desktop bezel with right-edge power/volume hardware keys on standalone desktop routes (`>= 520px`), `/prototype`, and slim bezel rings on `/figma-export` artboards. Real mobile viewports (`< 520px`) remain full-bleed `#FFFFFF` with zero outer plastic frame.
- **Vector Graphics Redesigned for White Theme (6/6):** Rebuilt all 6 SVGs in `public/assets/graphics/m01-guest-entry/` (`hms-brand-mark.svg`, `entertainment-discovery-3d.svg`, `movie-ticket-3d.svg`, `city-skyline-3d.svg`, `city-location-pin-3d.svg`, `otp-shield-3d.svg`) in a cohesive **clean white-theme editorial vector style** (white cards/phone/map surfaces, soft `#E8F8EE` mint halos, `#CBD5E1` hairlines, `#04BB49` emerald accents, soft lavender/amber highlights — removing dark navy blocks & heavy shadows). Validated `0` XML/hygiene errors, `13/13` unique IDs, `1.6–3.9 KB` each (`16.8 KB` total).

---

## 1. Live Local Preview Entry Points

*(Start locally via `npm.cmd run preview -- --host 127.0.0.1 --port 4173` after `npm.cmd run build`.)*

- **Interactive Prototype Bezel (Recommended Reviewer Entry):** `http://127.0.0.1:4173/prototype`
  - Viewport toggles (`360px` / `390px` / `430px`), same-origin iframe history controls, active path bar, `Copy URL`, `Open Standalone`, `Demo Reset`, `GPS Outcome` (`suggest-madurai` | `denied` | `unavailable`), `Offline` toggle, `Launch Checkout Gate` (Valid Hold / Expired Hold), and mock demo OTP readout (**`123456`** — kept strictly outside URLs).
- **Screen Directory (All 45 Planned Routes):** `http://127.0.0.1:4173/screen-directory`
  - Module filter pills (`M1`–`M7`, `M0`, `SYS`), search box, `Copy URL`, active `Open Screen` links ONLY for implemented Gate 5 routes (`13/45`); `M2–M7` routes (`32/45`) remain disabled (`Not Implemented`).
- **Figma Export Canvas (29 Static Artboards):** `http://127.0.0.1:4173/figma-export?module=M1`
  - Reuses the **exact same React screen components** with `forcedState` & `staticMode={true}` inside `data-export-mode="static"`, frozen timers (`03:42`, `00:24`), zero animations, `?screen=C01|C03|C02|M2|RESP` filter pills, and editable HTML + inline Lucide SVGs.

---

## 2. Implemented Routes (`13` Active · `45` Registered in [routeRegistry.ts](../../../src/routes/routeRegistry.ts))

| Route Path | Component | Req ID | Deterministic Review URLs / Notes |
| :--- | :--- | :-: | :--- |
| `/` | `Navigate -> /splash` | `SYS-ROOT` | Root redirect |
| `/splash` | [SplashScreen.tsx](../../../src/screens/m01/SplashScreen.tsx) | `C01` | `?state=loading|returning|offline`; auto-routes returning city → `/home`, seen onboarding → `/guest-entry`, first launch → `/onboarding` |
| `/onboarding` | [OnboardingScreen.tsx](../../../src/screens/m01/OnboardingScreen.tsx) | `C01` | `?state=step-1|step-2`; **max 2 optional slides** with visible `Skip` on both |
| `/guest-entry` | [GuestEntryScreen.tsx](../../../src/screens/m01/GuestEntryScreen.tsx) | `C01` | `?state=default|offline`; guest-first CTA + optional Sign In |
| `/location-permission` | [LocationPermissionScreen.tsx](../../../src/screens/m01/LocationPermissionScreen.tsx) | `C03` | `?state=default|loading|denied|unavailable|offline`; respects live `demoGpsOutcome` & `demoOffline` |
| `/select-city` | [SelectCityScreen.tsx](../../../src/screens/m01/SelectCityScreen.tsx) | `C03` | `?state=default|selected|empty|skeleton|error|offline|permission-denied`; `C03-D` suggested city confirm/change; **Cancel preserves previously saved city** |
| `/login` | [LoginScreen.tsx](../../../src/screens/m01/LoginScreen.tsx) | `C02` | `?context=optional|checkout`, `?state=default|checkout-gate|invalid|offline|disabled|error`; `+91` 10-digit illustrative validation; **exact corrected seat-hold timer copy** |
| `/verify-otp` | [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) | `C02` | `?state=default|invalid|expired|rate-limited|no-challenge|loading|success|offline`; 6-digit fluid grid; **separate `Change Number` vs `Cancel`**; `no-challenge` direct-visit recovery; post-verify routes to `/location-permission` if no valid city saved |
| `/home` | [HomePlaceholderScreen.tsx](../../../src/screens/placeholders/HomePlaceholderScreen.tsx) | `C04` | **Minimal transition placeholder only** (shows saved city, session badge, Change City, Sign In/Out) |
| `/screen-directory` | [ScreenDirectoryScreen.tsx](../../../src/screens/review/ScreenDirectoryScreen.tsx) | `UX-DIR` | Internal review view (outside customer nav) |
| `/prototype` | [PrototypeViewScreen.tsx](../../../src/screens/review/PrototypeViewScreen.tsx) | `UX-PROTO` | Internal desktop preview bezel (outside customer nav) |
| `/figma-export` | [FigmaExportViewScreen.tsx](../../../src/screens/review/FigmaExportViewScreen.tsx) | `UX-FIGMA` | Internal static artboard export view (outside customer nav) |
| `*` | [NotFoundScreen.tsx](../../../src/screens/system/NotFoundScreen.tsx) | `SYS-404` | Custom 404 fallback |

**URL Security & Redirect Guard:** Zero OTPs, phone numbers, emails, or tokens are written to path segments or query strings. `?returnTo=` passes through `sanitizeReturnTo()` allowlist in [routeRegistry.ts](../../../src/routes/routeRegistry.ts).

---

## 3. Production Build & Tech Stack Verification

- **Dependencies (Minimal — No Extra Packages):**
  - Runtime: `react` `^19.1.0`, `react-dom` `^19.1.0`, `react-router-dom` `^7.6.0`, `lucide-react` `^0.511.0`
  - Dev: `vite` `^6.3.5`, `@vitejs/plugin-react` `^4.4.1`, `typescript` `^5.8.3`, `tailwindcss` `^4.1.6`, `@tailwindcss/vite` `^4.1.6`, `@types/react`, `@types/react-dom`
- **Build Command:** `npm.cmd run build` (`tsc --noEmit && vite build`) — **exit 0** in `1.59s`
  - `dist/index.html` `0.90 kB` (`0.51 kB` gzip)
  - `dist/assets/index-DeOp_wQI.css` `29.77 kB` (`6.60 kB` gzip)
  - `dist/assets/index-B9uvzKKY.js` `369.21 kB` (`107.27 kB` gzip)
  - All 6 original 3D SVGs + `manifest.json` copied cleanly to `dist/assets/graphics/m01-guest-entry/`.
- **Mock Fixtures:** [cities.mock.json](../../../src/data/mock/cities.mock.json) (10 illustrative sample cities), [onboarding.mock.json](../../../src/data/mock/onboarding.mock.json) (max 2 slides), `AppStateContext.tsx` (`hms.session.v1`, `hms.city.v1` in `localStorage`; `hms.draft.v1` in `sessionStorage`; in-memory `otpChallenge` & `suggestedCity`; same-origin `postMessage` bridge for `/prototype` bezel controls).
- **Vercel Config:** [vercel.json](../../../vercel.json) configured with SPA rewrite (`/(.*) -> /index.html`). **Local SPA fallback verified (`200`), remote Vercel deployment NOT performed yet.**

---

## 4. Gate 5 Smoke-Test & Visual QA Log

- **HTTP Smoke Test (`vite preview` @ `127.0.0.1:4173`):** `28/28` checks returned HTTP **`200`** (`0` failures) across all active routes, query preview states, `/nonexistent-route-check` SPA fallback, all 6 root-relative SVG assets, and `manifest.json`.
- **Visual QA (Edge Headless Captures):**
  - Inspected `Screen Directory` (`1280×900`), `Interactive Prototype` (`1360×940` — confirmed live iframe auto-routed `/splash` → `/onboarding`), `Figma Export` `C01`, `C03` (all 9 artboards), `C02` (all 10 artboards), `M2` placeholder, and `RESP` (`360×800`, `430×932`).
  - **Defect Found & Fixed:** In `/figma-export?screen=RESP`, the 6th OTP digit box clipped inside the `360×800` artboard container because Tailwind `min-[380px]:` responded to the `1360px` desktop viewport instead of the `360px` artboard width; fixed by switching [VerifyOtpScreen.tsx](../../../src/screens/m01/VerifyOtpScreen.tsx) to a fluid `grid grid-cols-6 gap-2` layout and adding `whitespace-nowrap` to `+91 ••••• 43210`. Rebuilt and re-verified cleanly across `RESP`, `C02` (10/10), and `C03` (9/9).
  - **Minor Note on Direct Mobile CLI Captures:** Edge headless on Windows clamps inner window viewport width to `~500px`, so raw `390px` CLI captures appeared offset/cropped; exact `360px` / `390px` / `430px` containers were verified inside `/figma-export` and the `/prototype` iframe.
  - **Live Chrome DevTools Automation:** Not run (`DevToolsActivePort` absent in the unattached browser session).

---

## 5. Honest Limitations & Pending Items

- **Live WCAG 2.2 AA Compliance:** **NOT claimed yet** — full keyboard focus-order traversal, screen-reader announcement check, live reduced-motion test, and contrast audit are queued for **Gate 6**.
- **`html.to.design` Figma Import:** Artboards are prepared (`data-export-mode="static"`, editable HTML/SVG), **actual Figma import NOT tested yet** (queued for Gate 6).
- **Vercel Deployment:** [vercel.json](../../../vercel.json) is ready; **NOT deployed to Vercel yet**.
- **Module 02–07 & `B2–B7`:** Unchanged — `M2–M7` remain `Not Started` (`/home` is a transition placeholder only), and founder decisions `B2–B7` remain pending.

**Approved (18 Dec 2026):** Approved by user. Continued to **Gate 6 — UX Audit, Accessibility Verification & Completion Report ([gate-6-ux-audit-and-completion-report.md](gate-6-ux-audit-and-completion-report.md))**.
