# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 1: Requirements & Scope

> **Gate Status:** **Gate 1 — Approved (18 Dec 2026)** · Refinements locked: **max 2 optional onboarding slides** with visible `Skip`, guest browsing without mandatory login, all OTP parameters & sample cities strictly **illustrative**, 7 named URLs preserved, **`B2–B7` remain pending**. Proceeded to **Gate 2**.  
> **Scope Guard:** Documentation only. Zero application code, zero screens, zero `src/` files, zero `public/assets/` 3D SVG illustrations, and zero dependencies installed. Unselected modules (`M2–M7`) remain destinations only (`/home` renders solely as a minimal transition placeholder pending `M2`).  
> **Sources Reconciled:** `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` (p.02), `HuntMyShow_Customer_App_Flow_Skill.md` (§6), `huntmyshow_design_system_skill.md`, `HuntMyShow_3D_SVG_Graphics_Skill.md`, `docs/project-plan/screen-route-registry.md`, and `docs/requirements/requirement-traceability-matrix.md`.

---

## 1. Module Objective

Enable a first-time or returning HuntMyShow customer to enter the app quickly, understand the product without friction, **browse freely without signing in**, and **set or change a relevant city** (via simulated location detection with review/confirm/change, or immediate manual search/selection) — while establishing the reusable **contextual mobile OTP login flow (`C02`)** invoked optionally by the user or at checkout/protected-action gates.

---

## 2. In-Scope vs. Out-of-Scope Boundaries

### 2.1 In Scope (Module 01 Only)
- **Requirement Groups:** **`C01`** (Splash / Entry), **`C02`** (Login / Sign-Up OTP), **`C03`** (City Selection & Location Fallback).
- **7 Planned Customer Routes:**
  1. `/splash` (`C01-A`) — Brand splash & saved-city routing check
  2. `/onboarding` (`C01-B`) — Optional, skippable from any slide
  3. `/guest-entry` (`C01-C`) — Clear `Explore as Guest` entry + optional `Sign In`
  4. `/login` (`C02-A`) — Mobile number entry & validation (optional or checkout-triggered)
  5. `/verify-otp` (`C02-B`) — OTP entry, resend timer, invalid/expired/rate-limit/cancel states
  6. `/location-permission` (`C03-A`) — Contextual primer with `Use my location` & `Choose city manually`
  7. `/select-city` (`C03-B/C/D`) — Popular sample cities, partial-text search, no-results empty state, review suggested city (`confirm` / `change`)
- **Transition Destination Only:** `/home` — minimal placeholder displaying active city, Guest/Auth indicator, and return link to M01 / internal review directory *(NOT Module 02 Home implementation)*.

### 2.2 Explicitly Out of Scope for Module 01
- Full `M2` Home feed, Movies, Events, Search, Profile (`C04–C10`), and `M3–M7` booking, seat maps, food, payment, wallet, 3D ticket, gifting, cancellation, support, directions, or cab handoffs.
- Admin dashboards (`S01–S10`, `V01–V06`), Venue Scanner app (`V07`), group booking, split-bill, AI features (`FUT-AI-01`), reviews, advanced loyalty, standalone food delivery.
- Real geolocation, real SMS/OTP provider integration, or real auth tokens/sessions.
- Confirmed launch city list or live venue coverage claims.
- Responsive website implementation (tracked separately as **`B6`**; a desktop mobile-app preview does not satisfy website parity).

---

## 3. Target Users, Goals & Pain Points

| User Scenario | Goal | Primary Pain Point Prevented | M01 Success Path |
| :--- | :--- | :--- | :--- |
| **First-time guest** | Discover what HuntMyShow offers and reach local listings fast | Forced sign-up wall or long blocking splash/onboarding | Fast splash → skippable onboarding → `Explore as Guest` → set city → `/home` placeholder |
| **Returning user (saved city)** | Jump straight back into discovery | Repeating onboarding or city setup every launch | `/splash` detects saved city → routes directly to `/home` placeholder |
| **Privacy-conscious / denied-GPS user** | Pick a city without granting location access | Permission loops, dead ends, or guilt-tripping prompts | `Choose city manually` visible immediately; denial/unavailable shows search + popular cities right away |
| **Location-detected user** | Verify the auto-detected city before browsing | Wrong city silently saved (e.g., highway/VPN/cell-tower mismatch) | `C03-D` suggested city review lets user **Confirm** or **Change** |
| **Checkout-gated guest (`C02` caller)** | Sign in cleanly without losing seats/food/timer | Lost booking draft or unclear hold status after OTP | Cancel OTP returns to saved draft; verified OTP rechecks remaining hold before continuing *(zero phone/OTP in URLs)* |
| **Typo / unsupported city searcher** | Recover quickly from zero search hits | Blank list or confusing error | `No cities found` + `Clear search` restores illustrative popular cities immediately |

---

## 4. Requirement Mapping & 4-Bucket Governance Split

### 4.1 Company-Confirmed Requirements *(Source: `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` p.02)*
- **`C01` Splash / entry:** Brand splash; optional onboarding; guest browsing; entry to city selection or home.
- **`C02` Login / sign-up:** Mobile number, OTP, resend, validation, invalid/expired OTP; login gate at checkout.
- **`C03` City selection:** Popular cities, city search, manual selection, change city, and location permission fallback.
- **No real backend/live OTP/geolocation** — UI/UX design & mock prototype only.

### 4.2 User-Confirmed Decisions
- Execute **`Module 01 — Guest Entry & City Setup (C01–C03)`** only, Gate 1 first.
- Working primary color: **`#04BB49`** (no white text on primary green button).
- Planned stack (Gate 5): React, Vite, TypeScript, React Router DOM (`BrowserRouter`), Tailwind CSS, CSS variables, Lucide icons (`strokeWidth={1.75}`), custom 3D SVGs (Gate 4), local mock JSON, CSS micro-interactions.
- 7 named M1 paths (`/splash`, `/onboarding`, `/guest-entry`, `/login`, `/verify-otp`, `/location-permission`, `/select-city`) + `/home` placeholder; internal review routes (`/screen-directory`, `/prototype`, `/figma-export`) kept outside customer navigation; zero sensitive data in URLs.
- Keep **`B2–B7` pending** for now using clearly labeled mock placeholders.

### 4.3 Design Recommendations *(Proposed — Subject to Gate 1–3 Sign-Off)*
- Short, non-blocking splash (or instant review trigger in `/prototype`; frozen in `/figma-export`).
- **2–3 concise, skippable onboarding slides** with `Skip` visible on every slide *(exact slide count & copy to confirm at Gate 3)*.
- Primary CTA copy: **`Explore as Guest`** (`C01-C`), **`Use my location`** & **`Choose city manually`** (`C03-A`), **`No cities found`** + **`Clear search`** (`C03-C`) — aligned with `HuntMyShow_Customer_App_Flow_Skill.md` §6.
- Dark cinematic theme (`#090A0F` canvas, `#12141D` surface, `#1A1D2B` elevated, `#F8FAFC` / `#94A3B8` text) with **`#090A0F` dark text on `#04BB49` buttons** (`7.73:1` design-phase calc; compliance tested at Gate 6).
- **Simulated OTP parameters (mock only, labeled illustrative):** 10-digit Indian mobile validation (`+91` display prefix), 6-digit OTP mock code (e.g., `123456` documented only in review controls, never in URLs), `30s` resend cooldown timer, simulated invalid/expired/rate-limited outcomes.
- **Illustrative Sample Cities (mock only, clearly badged):** e.g., Chennai, Bengaluru, Mumbai, Hyderabad, Delhi NCR, Kochi, **Madurai** *(per Flow Skill worked example — does NOT imply confirmed launch availability)*.

### 4.4 Pending Decisions Kept Open (`B2–B7` — Not Resolved in Gate 1)
- **`B2`:** Formal adoption of baseline 12-column Work Status Sheet.
- **`B3`:** `--semantic-success` (`#10B981`) vs. `#04BB49` luminance collision (`1.01:1`).
- **`B4`:** Dark-theme-only vs. light mode (`#F7F8FC`) scope (`#04BB49` fails `2.41:1` on `#F7F8FC`).
- **`B5`:** `C27` punch-hole cutout placement *(applies to M6)*.
- **`B6`:** Responsive website parity scheduling *(wider V2.0 brief obligation; desktop mobile preview ≠ website parity)*.
- **`B7`:** Final HuntMyShow logo, typography, secondary colors, **confirmed launch cities**, OTP provider / resend / expiry / lockout policy, and commercial rules.

---

## 5. Module 01 Acceptance Criteria & Measurable Success Checks

Aligned 1-to-1 with `HuntMyShow_Customer_App_Flow_Skill.md` §6:

1. Guest can enter and reach `/home` placeholder **without signing in**.
2. Returning user with saved city bypasses onboarding & city picker straight to `/home`.
3. Optional onboarding is skippable from **any** slide; splash does not trap or block the user.
4. Location permission explains *why* location helps and exposes **`Choose city manually`** immediately.
5. Denied or unavailable simulated GPS routes **immediately** to manual city search & popular cities (zero permission loops).
6. Detected simulated city displays a **Review / Suggest state (`C03-D`)** allowing **`Confirm`** or **`Change`**.
7. Popular cities (clearly labeled illustrative) and partial-text search (e.g., `"Mad"` → `"Madurai"`) work cleanly, including **`No cities found` + `Clear search`**.
8. Selected city is visible on `/home` placeholder and **changeable later** via `/select-city`.
9. Optional/checkout-triggered `C02` OTP validates input, handles invalid/expired/rate-limited/resend/cancel states, returns to saved draft on cancel, **rechecks remaining hold** after verification (for checkout context), and exposes **zero phone/OTP/tokens in URLs**.
10. All simulated behaviors (GPS, OTP) are labeled clearly as mock prototype interactions.

---

## 6. Gate 4 Asset Preview Note *(Not Built Yet)*

Planned reusable 3D SVG assets for Module 01 (to be generated **strictly at Gate 4** per `HuntMyShow_3D_SVG_Graphics_Skill.md`):
- `hms-brand-mark.svg` (`96x96`, informative brand mark — provisional until final logo `B7`)
- `city-skyline-3d.svg` (`320x180`, decorative)
- `city-location-pin-3d.svg` (`256x256`, decorative)
- `otp-shield-3d.svg` (`256x256`, decorative)

---

## 7. Gate 1 Review Questions (For Approval Before Gate 2)

1. Are the **Module 01 scope boundaries** (`C01–C03`, 7 paths, `/home` minimal placeholder, zero M2+ work) approved?
2. Is the **mock OTP placeholder** (10-digit `+91` format, 6-digit demo code, `30s` resend cooldown — purely simulated) acceptable until real `B7` policy is decided?
3. Is **2–3 skippable slides** acceptable for optional onboarding (`/onboarding`), with exact copy finalized at Gate 3?
4. Confirm **`illustrative sample cities`** (incl. Madurai, Chennai, Bengaluru, Mumbai, Hyderabad, Delhi NCR, Kochi) labeled clearly as mock data until `B7` confirms launch cities.
5. Approve **Gate 1** to proceed to **Gate 2** (verified M01 DFD Level 2, A–Z user/decision/error flows, detailed screen/parameter/state inventory)?
