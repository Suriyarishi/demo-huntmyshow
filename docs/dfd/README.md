# HuntMyShow — DFD Index & Balancing Validation Matrix (V1.1)

DFDs represent **processes, external entities, data stores, and data packets** — strictly separate from screen navigation flowcharts (located in [../user-flows/](../user-flows/README.md)).

## 1. Diagram Files

| Level | Scope | Editable Mermaid Source | Readable SVG Export |
| :-: | :--- | :--- | :--- |
| Level 0 | Context Diagram (`0.0 HuntMyShow Customer App`) | [dfd-level-0-context.mmd](sources/dfd-level-0-context.mmd) | [dfd-level-0-context.svg](exports/dfd-level-0-context.svg) |
| Level 1 | Module-Level Data Flow (`1.0–7.0`, `D1–D7`) | [dfd-level-1-modules.mmd](sources/dfd-level-1-modules.mmd) | [dfd-level-1-modules.svg](exports/dfd-level-1-modules.svg) |
| Level 2 *(Preview)* | `1.0 Guest Entry, City & Auth Gate` (`1.1–1.5`) | [dfd-level-2-m1-guest-entry.mmd](sources/dfd-level-2-m1-guest-entry.mmd) | [dfd-level-2-m1-guest-entry.svg](exports/dfd-level-2-m1-guest-entry.svg) |

*(Level 2 DFDs for `2.0–7.0` will be authored strictly at Gate 2 when each respective module is authorized.)*

## 2. Structural DFD Rule Checks

- **Zero External-Entity-to-Data-Store direct flows:** Every data store write/read passes through a numbered process (`1.0–7.0` / `1.1–1.5`).
- **Zero External-Entity-to-External-Entity direct flows:** All inter-entity coordination moves through HuntMyShow processes.
- **Zero Black-Hole / Miracle Processes:** Every process has at least one input and one output data flow.

## 3. Level 0 ↔ Level 1 Balancing Validation Matrix

| External Entity | Direction | Level 0 Aggregated Flow | Level 1 Process & Boundary Flow(s) | Balanced? |
| :--- | :-: | :--- | :--- | :---: |
| `Customer (Guest / Auth)` | IN | City/onboarding, OTP, search, seats/passes, food, coupon, pay, gift, cancel, help, last-mile | `1.0` Onboarding/city/GPS/mobile+OTP · `2.0` Filters/search · `3.0` Date/slot/qty/seats/GA · `4.0` Food/Skip · `5.0` Coupon/pay/recharge · `6.0` Ticket/gift/cancel/help · `7.0` Directions/cab | **PASS** |
| `Customer (Guest / Auth)` | OUT | City/auth status, listings, seats, menu, summary, pay status, 3D ticket, gift/refund, handoff | `1.0` City/auth · `2.0` Listings/ads · `3.0` Seat map/GA/hold · `4.0` Menu/subtotal · `5.0` Summary/pay/confirm/reward · `6.0` 3D ticket/punch/gift/refund/help · `7.0` Preview/fallback | **PASS** |
| `Device Location API (Mock)` | IN/OUT | Location perm & query ↔ coords / denied | `1.0` (`C03` city detect) & `7.0` (`C33` optional origin) | **PASS** |
| `OTP / Auth Service (Mock)` | IN/OUT | Mobile/OTP req ↔ auth token / OTP status | `1.0` (`C02` OTP flow) | **PASS** |
| `Catalog & Venue Feed (Mock)` | IN/OUT | City/catalog/hold req ↔ listings, menus, ads, seats, tiers | `2.0` (discovery query & feed/ads) & `3.0` (slot/hold req & layouts/tiers) | **PASS** |
| `Payment Gateway & Offers (Mock)` | IN/OUT | Payable/mode/coupon ↔ status/offer/txn ref | `5.0` (`C18–C20`) | **PASS** |
| `Wallet Ledger Service (Mock)` | IN/OUT | Recharge/debit/refund ↔ balance/promo/ledger/refund | `5.0` (recharge/debit) & `6.0` (refund credit) | **PASS** |
| `Ticket Validation Signal (Mock)` | IN/OUT | QR payload/state ↔ scan result | `6.0` (`C27` simulated scan) | **PASS** |
| `Gift Recipient` | IN/OUT | Gift invite/claim ↔ accept/decline | `6.0` (`C29–C30`) | **PASS** |
| `Maps & Cab Partner Apps` | IN/OUT | Dest/referral intent ↔ launch ack / fallback | `7.0` (`C33–C34`) | **PASS** |

## 4. Level 1 (`1.0`) ↔ Level 2 (`1.1–1.5`) Balancing Validation Matrix

| Boundary Partner | Direction | Level 1 (`1.0`) Flow | Level 2 (`1.1–1.5`) Decomposed Flow(s) | Balanced? |
| :--- | :-: | :--- | :--- | :---: |
| `Customer (Guest / Auth)` | IN | Onboarding skip, city/GPS, mobile+OTP | `1.1` Skip/guest · `1.2` City/GPS/search · `1.4` Mobile/resend · `1.5` OTP digits | **PASS** |
| `Customer (Guest / Auth)` | OUT | City confirm & auth status | `1.1` Setup prompt · `1.3` City confirmation · `1.4` Timer/masked phone · `1.5` Auth result/error | **PASS** |
| `Device Location API (Mock)` | IN/OUT | Location req ↔ coords/denied | `1.2` Detect or Search City | **PASS** |
| `OTP / Auth Service (Mock)` | IN/OUT | Mobile+OTP ↔ token/error | `1.4` Dispatch OTP / ack & `1.5` Verify OTP / token or error | **PASS** |
| `D1 Session, City & Profile` | IN/OUT | Read/write session, cityId, guestFlag | `1.1` Read/init · `1.3` Write city · `1.5` Write userId/token | **PASS** |
| `D2 Catalog (Cities Slice)` | IN | Cities master list | `1.2` Read cities master list | **PASS** |
| `5.0 Checkout (Auth Gate)` | IN/OUT | Auth gate trigger / token return | `1.4` Trigger from `5.0` & `1.5` Return token to `5.0` | **PASS** |
