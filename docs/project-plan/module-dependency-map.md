# HuntMyShow — Module Dependency Mapping (V1.1)

**Diagram Exports:** [module-dependency-graph.mmd](../user-flows/sources/module-dependency-graph.mmd) · [module-dependency-graph.svg](../user-flows/exports/module-dependency-graph.svg)

---

## 1. Cross-Module Dependency Matrix

| Module | Depends On (Upstream) | Provides To (Downstream) | Shared Data Stores | Route / Invocation Guard |
| :-: | :--- | :--- | :--- | :--- |
| **M1** Guest Entry & City Setup (`C01`, `C02`, `C03`) | Local app storage, Device Location API (mock), OTP Service (mock) | Active `cityId` → `M2`; Reusable `AuthGate (C02)` → `M2`, `M5`, `M6` | `D1` (R/W), `D2` Cities slice (R) | None — root entry. Guest browsing preserved |
| **M2** Discovery & Search (`C04–C10`) | `M1` (`cityId`, session); `M6`/`M5` summary badges in `C10` | `entityId + bookingType (seated\|ga)` → `M3`; Directions preview trigger → `M7` | `D1` (R), `D2` (R), `D4`/`D5`/`D6` summary counts (R) | `C10` works for Guests with sign-in prompt for personal sub-items |
| **M3** Show, Seat & Pass Selection (`C11–C14`) | `M2` (`entityId`, `bookingType`) | `draftSelection + holdExpiry + venue.hasCafeteria` → `M4` or `M5` | `D2` (R), `D3` (R/W) | Branches strictly by `seatingType`; no forced seats on GA events |
| **M4** Food & Cafeteria (`C15–C16`) | `M3` (`draftSelection`, `venueId`, `hasCafeteria`) | `foodCart + foodSubtotal \| skippedFood=true` → `M5` | `D2` Menus slice (R), `D3` (R/W) | Conditional bypass directly to `C17` when `hasCafeteria === false` |
| **M5** Summary, Offers, Wallet & Checkout (`C17–C25`) | `M3`/`M4` (`D3` draft); `M1` (`C02` Auth Gate); Payment/Wallet mock | Confirmed `bookingRecord + ticketItems + earnedCoupon` → `M6`; `C33/C34` CTAs → `M7` | `D1` (R), `D3` (R/Clear), `D4` (R/W), `D5` (R/W), `D6` (W) | **`C02` hard gate before `C19`/`C22–C24`**; `C21`/`C25` require confirmed txn |
| **M6** 3D Ticket, Punch & Gifting (`C26–C32`) | `M5` (`D6` confirmed booking); `M1` (`C02` Auth Gate) | Venue coords/booking ref → `M7`; Wallet refund credit → `D5` | `D5` (credit write), `D6` (R/W), `D7` (R/W) | `C27` punch runs **only** on simulated `valid` result; `C30` revokes sender QR |
| **M7** Last-mile Companion (`C33–C34`) | `M2` (`C06/C08`), `M5` (`C21`), or `M6` (`C26/C28`) venue coords | External Maps/Cab deep-link intent (simulated) | `D2` (R), `D6` (R) | If location denied or app/partner missing → graceful fallback |

---

## 2. Screen-to-Screen Prerequisite & Fallback Rules

| Consumer | Prerequisite | Hard / Soft | Fallback When Missing or Invalid |
| :--- | :--- | :---: | :--- |
| `C04–C09` | `C03` (`cityId`) | Soft | Default mock city banner + prompt to switch |
| `C11` | `C06` or `C08` (`entityId`, `type`) | Hard | Route back to `C04` Home with friendly error toast |
| `C13` | `C11` (`showId`), `C12` (`qty`) — seated path | Hard | Return to `C11` if show becomes `sold-out` |
| `C14` | `C11` (`slotId`) — **embeds `C12` qty-limit rule inline** (no duplicate screen) | Hard | Return to `C11` if slot becomes `sold-out` |
| `C15` / `C16` | `C13` or `C14` + `venue.hasCafeteria` | Conditional | Auto-skip silently to `C17` |
| `C17` | Valid `D3` draft & live `holdTimer` | Hard | Expired hold → modal + redirect back to `C11` preserving entity |
| `C19` / `C24` | `C17` + `C02` authenticated session | Hard Auth Gate | Dismissing `C02` returns user to `C17` with draft intact |
| `C21` / `C25` | `C20` (`status === confirmed`) | Hard | Never render success/reward for `pending`, `failed`, or `unresolved` |
| `C22–C23`, `C28–C31` | `C02` authenticated session | Hard Auth Gate | Render sign-in empty state (no blank screens) |
| `C27` | `C26` (`ticketId`, valid status) | Event Gate | Invalid/expired/cancelled never triggers punch animation |
| `C30` | Gift claim token from `C29` | Token Gate | Already-claimed/expired token shows clear explanation + recovery |
| `C33` / `C34` | Venue address/coords; partner status | Soft | Copy-address fallback & unavailable partner notice |

---

## 3. Data Store Ownership Summary

| Store ID | Store Name | Primary Writer(s) | Reader(s) | Mock Persistence Scope |
| :-: | :--- | :--- | :--- | :--- |
| `D1` | Session, City & User Profile | `1.0` | `2.0`, `5.0`, `6.0` | `localStorage` mock (prototype) |
| `D2` | Catalog, Venues, Menus & Ads | Seeded mock JSON (read-only in Customer App) | `1.0` (cities), `2.0`, `3.0`, `4.0`, `7.0` | Static local JSON |
| `D3` | Booking Draft & Seat Hold | `3.0`, `4.0` (cleared by `5.0` on confirm/expire) | `4.0`, `5.0` | Client React state / sessionStorage |
| `D4` | Offers & Coupon Eligibility | `5.0` (seed read + applied/earned mark) | `2.0` (badges), `5.0` | Local JSON + state |
| `D5` | Wallet Balance & Ledger | `5.0` (recharge/debit), `6.0` (refund credit) | `2.0` (summary), `5.0` | Client state (clearly marked simulated) |
| `D6` | Confirmed Bookings, Tickets & Gifts | `5.0` (create), `6.0` (punch/gift/cancel updates) | `2.0` (counts), `6.0`, `7.0` | Client state + localStorage |
| `D7` | Support Tickets & Policy Content | `6.0` (mock inquiry log; policies read-only) | `6.0` | Static JSON + state |
