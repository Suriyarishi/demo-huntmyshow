# Module 01 — Guest Entry & City Setup (`C01–C03`) · Gate 2: IA, DFD, Flows & Inventory

> **Gate Status:** **Gate 2 — Approved (18 Dec 2026)** · Synchronized with Gate 3 refinements: OTP `Cancel` vs `Change Number` separated, optional login routes to city setup if no valid city saved, direct `/verify-otp` without active challenge shows recovery, and cancelling city change preserves previous city. Proceeded to **Gate 3**.  
> **Gate 1 Locked Refinements:** Max **2** optional onboarding slides with visible `Skip` on both · Guest browsing without mandatory login · All OTP parameters & sample cities clearly marked **illustrative** · All **7** named M1 URLs preserved · `/home` minimal transition placeholder pending `M2` · **`B2–B7` remain pending**.  
> **Scope Guard:** Documentation and diagram exports only. Zero wireframes (Gate 3), zero 3D UI graphics (Gate 4), zero application code/dependencies/screens (Gate 5).

---

## 1. Module-Specific Information Architecture (`C01–C03`)

**Diagrams:** [m01-information-architecture.mmd](diagrams/sources/m01-information-architecture.mmd) · [m01-information-architecture.svg](diagrams/exports/m01-information-architecture.svg)

### 1.1 Hierarchy & Route Structure
- **No bottom tab bar** inside Module 01 (focused onboarding/entry/auth experience).
- **Internal review routes** (`/screen-directory`, `/prototype`, `/figma-export`) stay strictly outside customer navigation.
- **Hierarchy:**
  - `/` → redirects to `/splash` (`C01-A`)
  - `/splash` → *(saved city present)* → `/home` placeholder (`M2` transition destination)
  - `/splash` → *(first launch)* → `/onboarding` (`C01-B`: max 2 slides, visible `Skip` on both) → `/guest-entry` (`C01-C`: `Explore as Guest` + optional `Sign In`)
  - `/guest-entry` → `/location-permission` (`C03-A`: `Use my location` | `Choose city manually`) → `/select-city` (`C03-B` popular + search, `C03-C` empty + clear, `C03-D` review suggested city confirm/change) → `/home` placeholder
  - `/guest-entry` or `/home` *(optional)* or `/booking/checkout` *(protected gate)* → `/login` (`C02-A`) → `/verify-otp` (`C02-B`) → caller draft (recheck hold if checkout) or validated local `?returnTo=` / `/home` placeholder.

### 1.2 Back, Cancel & Persistence Rules
- **Back on `/onboarding`:** Slide 2 → Slide 1; Slide 1 → `/guest-entry` (never loops back into splash).
- **Back / Cancel on `/login` & `/verify-otp`:**
  - **`Cancel`** returns to caller context intact (e.g., `/guest-entry`, `/home`, or saved `hms.draft.v1` in checkout gate) without clearing draft or selected city.
  - **`Change Number`** (on `/verify-otp` only) navigates specifically back to `/login` preserving `?context=` and `?returnTo=` so the user can edit their mobile number.
- **No Active Challenge on `/verify-otp`:** Direct access to `/verify-otp` without an active mock challenge (and without a deterministic `?state=` review override) displays a recovery card (`No active verification code`) with **`Go to Login`** → `/login`.
- **Optional Login City Guard:** After verified optional login (`context=optional`), check `hms.city.v1` — if **no valid city is saved**, route to `/location-permission` (or `/select-city`) instead of landing on `/home` without a city.
- **Change City Cancel Rule:** `/home` placeholder active city chip links to `/select-city?returnTo=/home`. Cancelling or pressing `Back` preserves the **previously saved city** in `hms.city.v1` without overwriting it.
- **Browser Refresh (`F5`):** Hydrates from `hms.session.v1`, `hms.city.v1` (`localStorage`), and `hms.draft.v1` (`sessionStorage`); never resets resend cooldown or checkout hold timer on refresh.

---

## 2. DFD Level 2 — `1.0 Guest Entry, City & Auth Gate`

**Diagrams:** [dfd-level-2-m1-guest-entry.mmd](../../dfd/sources/dfd-level-2-m1-guest-entry.mmd) · [dfd-level-2-m1-guest-entry.svg](../../dfd/exports/dfd-level-2-m1-guest-entry.svg)  
*(Promoted from planning preview to Gate 2 verified Level 2 DFD — strictly data movement, separate from navigation flowcharts.)*

### 2.1 Sub-Processes
| ID | Process | Input Data | Output Data | Store Access |
| :-: | :--- | :--- | :--- | :--- |
| `1.1` | Initialize App & Check Session | Max-2 skip / guest entry, stored session | Saved-city route or setup prompt | `D1` R/W |
| `1.2` | Detect, Review or Search City | Location/manual choice, search text, mock GPS result, confirm/select | Suggested city, matches, empty result, confirmed city record | `D2` (Cities slice) R |
| `1.3` | Persist Confirmed City & Guest Context | Confirmed city record | Active city confirmation → `/home` | `D1` W |
| `1.4` | Validate Mobile & Send OTP *(Mock)* | Gate + safe `returnTo`, `+91` mobile / resend / cancel, dispatch ack | Dispatch request, `30s` mock timer / masked phone | — *(mock OTP ext)* |
| `1.5` | Verify OTP & Upgrade Session | 6-digit OTP / cancel, verify result | Verify request, auth status, token or cancel + hold-recheck signal | `D1` W |

### 2.2 Balancing Verification (`L1 Process 1.0` ↔ `L2 1.1–1.5`)
- **External Entities:** `Customer (Guest / Auth)`, `Device Location API (Mock)`, `OTP / Auth Service (Mock)` — **exact match** with L1 `1.0`.
- **Internal Cross-Process:** `5.0 Checkout (Auth Gate Caller)` triggers `1.4` and receives token/cancel + hold-recheck from `1.5` — **balanced** with L1 `P5 <--> P1`.
- **Data Stores:** `D1 Session, City & Profile` (R/W) and `D2 Catalog (Cities Slice)` (R) — **zero** EE→DS direct links, **zero** black-hole or miracle processes.

---

## 3. Complete A–Z User Flows

**Diagrams:** [nav-m01-guest-entry.mmd](../../user-flows/sources/nav-m01-guest-entry.mmd) · [nav-m01-guest-entry.svg](../../user-flows/exports/nav-m01-guest-entry.svg) · [m01-otp-auth-decision-error.mmd](diagrams/sources/m01-otp-auth-decision-error.mmd) · [m01-otp-auth-decision-error.svg](diagrams/exports/m01-otp-auth-decision-error.svg)

| ID | Flow Scenario | Step-by-Step Path | Outcome |
| :-: | :--- | :--- | :--- |
| **A** | First-time guest · Manual city | `/` → `/splash` → `/onboarding` *(optional, max 2 slides)* → `/guest-entry` (`Explore as Guest`) → `/location-permission` (`Choose city manually`) → `/select-city` → pick illustrative city → `/home` placeholder | City saved, Guest active, zero login prompt |
| **B** | First-time guest · GPS confirmed | `/splash` → `/guest-entry` → `/location-permission` (`Use my location`) → simulated detect → `/select-city?state=selected` (`C03-D`: review suggested city) → **`Confirm`** → `/home` placeholder | City saved after explicit user review |
| **C** | First-time guest · GPS changed | Same as Flow B through `C03-D` → **`Change`** → `/select-city` (search / popular) → select another city → `/home` placeholder | User overrides wrong suggestion cleanly |
| **D** | GPS denied / unavailable | `/location-permission` (`state=denied` or `unavailable`) → **immediate** handoff to `/select-city` (zero permission retry loop) → select city → `/home` placeholder | Manual fallback rescues 100% of users |
| **E** | Returning user (saved city) | `/` → `/splash` reads `hms.city.v1` → **direct to `/home` placeholder** | Zero repeated onboarding/city friction |
| **F** | Onboarding skip (Slide 1 or 2) | `/onboarding?state=step-1` or `step-2` → tap visible **`Skip`** → `/guest-entry` (`onboardingSeen=true`) | Never traps user in carousel |
| **G** | Voluntary optional Sign In | `/guest-entry` or `/home` (`Sign In`) → `/login` → enter illustrative `+91` 10-digit mobile → `/verify-otp` → enter mock 6-digit OTP → **if valid city saved:** `?returnTo=` or `/home`; **if no valid city saved:** `/location-permission` | Guest upgraded cleanly; city required before `/home` |
| **H** | Checkout-triggered `C02` gate | `M5` `/booking/checkout` (Guest) → `/login?context=checkout&returnTo=/booking/checkout` → `/verify-otp` → *(Cancel)* returns to saved draft intact **OR** *(Verified)* rechecks `holdExpiresAt` → `/booking/checkout` if valid, else expired-hold recovery | Zero lost cart; zero phone/OTP in URL |
| **I** | City search partial match & empty | `/select-city` → type `"Mad"` → matches illustrative `"Madurai"` → type `"zzz"` → **`No cities found`** + **`Clear search`** → full popular list restored | Instant typo recovery |
| **J** | Change city later *(incl. cancel)* | `/home` placeholder active city chip → `/select-city?returnTo=/home` → select new city → `/home` updated (**Cancel / Back preserves previous saved city**) | Seamless, reversible city switching |
| **K** | Offline cold start / offline OTP | `/splash?state=offline` shows cached city or offline banner + retry; `/login?state=offline` disables `Send OTP` with clear notice; `/select-city?state=offline` shows cached/illustrative list + offline tag | Honest status, zero silent failures |
| **L** | Refresh (`F5`) / Direct `/verify-otp` | Refresh on `/login` or `/select-city` reloads cleanly via `vercel.json` SPA spec. Direct `/verify-otp` **without active mock challenge** (and no `?state=` override) shows `No active verification code` recovery → `/login`. | Deterministic reload; zero broken empty OTP screen |

---

## 4. Decision & Error Recovery Matrix

| Error / Edge Trigger | Detection Point | User Feedback Direction | Preserved State | Recovery Action / Target |
| :--- | :--- | :--- | :--- | :--- |
| Location permission denied | `/location-permission?state=denied` | Clear note: location skipped; choose manually below | Guest session | Immediate `/select-city` (no loop) |
| GPS unavailable / lookup failed | `/location-permission?state=unavailable` | Could not detect city automatically | Guest session | Immediate `/select-city` |
| No city search match | `/select-city?state=empty` | `"No cities found"` + hint to check spelling | Query input (editable) | `Clear search` restores popular cities |
| City list load error | `/select-city?state=error` | Friendly retry message | Active city (if any) | `Retry` button + offline fallback notice |
| Invalid `+91` mobile | `/login?state=invalid` | Inline error: enter 10 valid digits *(mock)* | Typed text (for edit) | Submit disabled or focus returned to field |
| Invalid mock OTP | `/verify-otp?state=invalid` | Inline error: code does not match *(mock)* | Remaining timer | Clear boxes + retry (no phone/OTP in URL) |
| Expired mock OTP | `/verify-otp?state=expired` | Notice: code expired | Masked display number (state only) | `Resend OTP` (mock) |
| Rate-limited resend | `/verify-otp?state=rate-limited` | Cooldown banner with live tabular countdown | Cooldown epoch in memory/storage | Wait until timer reaches `00:00` |
| Checkout OTP cancelled | `/login` or `/verify-otp` Cancel | None (respects user choice) | Full `hms.draft.v1` + city | Back to saved draft |
| Checkout hold expired during OTP | `/verify-otp` post-verify check | Clear expired-hold alert | Verified session + city | Route to slot picker (`C11`) / `/movies` |
| Direct `/verify-otp` w/o challenge | `/verify-otp` cold entry (no active mock challenge, no `?state=`) | `"No active verification code"` — explains code must be requested first | Existing session/city | **`Go to Login`** → `/login` (preserves safe `?context=`/`?returnTo=`) |
| City change cancelled | `/select-city?returnTo=/home` Back/Cancel | Silent return (no confirmation nag) | **Previous saved city preserved** | Return to `/home` placeholder |
| Unsafe `?returnTo=` (e.g. external URL) | Route guard parser | Silent sanitize | Session | Fallback to `/home` (strict local allowlist) |
| Offline mode | Any `?state=offline` | Non-blocking banner + disabled live-sim action | Cached city/session | `Retry` when back online |

---

## 5. Screen-Wise Parameter Inventory (`7` M1 Routes + `/home` Placeholder)

> **Security Rule:** Zero mobile numbers, OTPs, emails, or auth tokens may appear in path segments, query strings, or browser history.

| Case ID | Screen & Route | Allowed Query Params | Local / Session Keys | Mock Data Fixture | Primary & Secondary CTAs | Back / Exit Behavior |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| `C01-A` | Splash · `/splash` | `?state=default\|loading\|returning\|offline` | Reads `hms.city.v1`, `hms.session.v1` | `session.mock` | Auto-route (no blocking wait) + `Retry` on offline | Exits to `/home` or `/onboarding` / `/guest-entry` |
| `C01-B` | Onboarding *(max 2 slides)* · `/onboarding` | `?state=default\|step-1\|step-2\|reduced-motion` | Writes `onboardingSeen` in `hms.session.v1` | `onboarding.mock.json` | `Next` / `Get Started` · visible **`Skip`** on both slides | Slide 2 → Slide 1; Slide 1/`Skip` → `/guest-entry` |
| `C01-C` | Guest Entry · `/guest-entry` | `?state=default\|loading\|offline` | Writes `guestFlag=true` in `hms.session.v1` | `session.mock` | **`Explore as Guest`** · `Sign In` (optional) | → `/location-permission` or `/login` |
| `C02-A` | Login · `/login` | `?context=optional\|checkout`, `?returnTo=`, `?state=default\|invalid\|loading\|error\|disabled\|offline` | Temp in-memory `maskedPhone` (never URL) | `auth.mock` | `Send OTP` *(mock)* · `Cancel` / `Continue as Guest` | Cancel → caller draft / `/guest-entry` |
| `C02-B` | Verify OTP · `/verify-otp` | `?context=optional\|checkout`, `?returnTo=`, `?state=default\|invalid\|expired\|rate-limited\|no-challenge\|loading\|success\|error\|offline` | Updates `hms.session.v1`; checks `hms.city.v1` (optional) or `hms.draft.v1` `holdExpiresAt` (checkout) | `auth.mock` | `Verify & Continue` · `Resend OTP` · **`Change Number`** (→ `/login`) · **`Cancel`** (→ caller) | Separate actions: `Change Number` → `/login`; `Cancel` → caller draft |
| `C03-A` | Location Permission · `/location-permission` | `?returnTo=`, `?state=default\|loading\|granted\|denied\|unavailable\|offline` | Reads/writes temp detect state | `location.mock` | **`Use my location`** · **`Choose city manually`** | Back → `/guest-entry` (or `?returnTo=`) |
| `C03-B/C/D` | Select / Search City · `/select-city` | `?q=`, `?returnTo=`, `?state=default\|loading\|skeleton\|empty\|selected\|error\|offline\|permission-denied` | Writes `cityId`, `cityName`, `updatedAt` to `hms.city.v1` | `cities.mock.json`, `location.mock` | `Confirm City` / `Change` (`C03-D`) · `Clear search` (`C03-C`) | Save → validated `?returnTo=` or `/home` |
| `M2-PH` | Home Placeholder · `/home` | — | Reads `hms.city.v1`, `hms.session.v1` | — *(placeholder only)* | `Change City` → `/select-city?returnTo=/home` · `Sign In` → `/login` | Returns clearly marked M2 placeholder (no M2 build) |

---

## 6. Interaction States & Validation Rules

### 6.1 Mandatory & Domain States Covered
- **Standard 10:** `default` · `loading` · `skeleton` (`/select-city`) · `empty` (`No cities found`) · `error` · `success` (`OTP verified`, `city saved`) · `disabled` (`Send OTP`, `Resend` during cooldown) · `selected` (`C03-D` suggested city / active city chip) · `offline` · `permission-denied` (`C03-A` / `C03-B`).
- **M01 Domain States:** `returning` (saved city bypass), `step-1` / `step-2` (max 2 onboarding slides), `granted` / `unavailable` (simulated GPS), `invalid` / `expired` / `rate-limited` (OTP), `reduced-motion` (disables slide/transition animations).

### 6.2 Validation Rules *(All OTP & City Data Strictly Illustrative Pending `B7`)*
| Field / Rule | Validation Specification | Notes |
| :--- | :--- | :--- |
| Onboarding slide index | Integer `1` or `2` (`maxSlides = 2`). Clamp invalid values to `1`. | `Skip` always visible on both slides. |
| Mobile number *(mock)* | Trim spaces/dashes; must match `^[6-9]\d{9}$` (10-digit Indian format, `+91` display prefix). | Illustrative only; real format rules pending `B7`. |
| OTP code *(mock)* | Exactly 6 ASCII digits (`^\d{6}$`); auto-advance focus + paste support; mock valid demo code documented in `/prototype` bezel only. | Never logged in URL or console PII. |
| Resend cooldown *(mock)* | `30s` countdown stored as epoch `resendAvailableAt`; survives refresh without resetting. | Illustrative placeholder pending `B7`. |
| Rate-limit trigger *(mock)* | Deterministic review trigger (`?state=rate-limited` or >3 mock attempts in session) locks resend with clear wait timer. | Mock UX simulation only. |
| City search query | Case-insensitive, trimmed substring match on `cityName` & `state` (e.g., `"Mad"` → `"Madurai"`). Empty query shows all illustrative popular cities. | Sample cities badged illustrative pending `B7`. |
| `?returnTo=` redirect | Must start with `/` (single slash, NOT `//`), match an approved internal route prefix, and exclude external schemes. | Prevents open redirects. |
| Checkout hold check | Compare `Date.now()` vs. `hms.draft.v1.holdExpiresAt` after OTP verification (never reset timer). | Protects `M5` handoff integrity. |

---

## 7. Editable Mermaid Sources & Verified SVG Exports (Gate 2)

| Deliverable | Editable Mermaid (`.mmd`) | Readable Dark-Mode SVG (`.svg`) | QA Result |
| :--- | :--- | :--- | :--- |
| M01 Information Architecture | [m01-information-architecture.mmd](diagrams/sources/m01-information-architecture.mmd) | [m01-information-architecture.svg](diagrams/exports/m01-information-architecture.svg) | XML valid · 0 overlaps · visually inspected |
| DFD Level 2 (`1.0` Verified) | [dfd-level-2-m1-guest-entry.mmd](../../dfd/sources/dfd-level-2-m1-guest-entry.mmd) | [dfd-level-2-m1-guest-entry.svg](../../dfd/exports/dfd-level-2-m1-guest-entry.svg) | Balanced w/ L1 `1.0` · XML valid · visually inspected |
| Complete M01 Guest & City Flow | [nav-m01-guest-entry.mmd](../../user-flows/sources/nav-m01-guest-entry.mmd) | [nav-m01-guest-entry.svg](../../user-flows/exports/nav-m01-guest-entry.svg) | Max 2 slides + `C03-D` confirm/change · visually inspected |
| `C02` OTP Auth & Error Recovery | [m01-otp-auth-decision-error.mmd](diagrams/sources/m01-otp-auth-decision-error.mmd) | [m01-otp-auth-decision-error.svg](diagrams/exports/m01-otp-auth-decision-error.svg) | XML valid · 0 overlaps · visually inspected |

---

## 8. Gate 2 Exit Checklist (Awaiting Approval Before Gate 3)

- [x] Module-specific IA documented (no bottom tabs; `/home` placeholder; internal views excluded).
- [x] DFD Level 2 promoted from preview and balanced against L1 `1.0` (`1.1–1.5`, `D1–D2`, `5.0`).
- [x] Complete A–Z user flows (Flows A–L) including returning user, max-2 onboarding, GPS confirm/change, denied fallback, search/empty, change city, voluntary & checkout OTP, offline & refresh.
- [x] Decision & error recovery matrix covers all 12 failure/edge triggers.
- [x] Screen-wise parameter inventory covers all 7 named URLs + `/home` placeholder (zero PII in URLs).
- [x] Interaction states (10 mandatory + domain) and validation rules documented.
- [x] All 4 M01 Gate 2 diagrams exported as editable `.mmd` + visually verified `.svg`.
- [x] `B2–B7` kept pending; zero Gate 3 wireframes, zero Gate 4 3D SVGs, zero Gate 5 app code created.

**Approve Gate 2** to proceed to **Gate 3 (UX Architecture & Wireframe Direction)** for Module 01 only.
