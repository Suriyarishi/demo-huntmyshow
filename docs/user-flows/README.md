# HuntMyShow — User Flows, Journey Maps & State Diagrams (V1.1)

These diagrams describe **screen navigation, decisions, states, and error recovery** — kept strictly separate from data-movement DFDs in [../dfd/](../dfd/README.md). Every diagram stays focused and readable rather than crowding all 34 screens into one oversized canvas.

## 1. Diagram Index (Editable Mermaid + Readable SVG)

| Category | Diagram | Editable `.mmd` | Readable `.svg` |
| :--- | :--- | :--- | :--- |
| Architecture | Application Sitemap | [application-sitemap.mmd](sources/application-sitemap.mmd) | [application-sitemap.svg](exports/application-sitemap.svg) |
| Architecture | Module Dependency Graph (`M1–M7`) | [module-dependency-graph.mmd](sources/module-dependency-graph.mmd) | [module-dependency-graph.svg](exports/module-dependency-graph.svg) |
| Screen Nav | **Module 01 Guest Entry & City Setup (`C01–C03`)** | [nav-m01-guest-entry.mmd](sources/nav-m01-guest-entry.mmd) | [nav-m01-guest-entry.svg](exports/nav-m01-guest-entry.svg) |
| Screen Nav | Movie Seated Booking — End-to-End (`C04–C27`) | [nav-movie-booking-flow.mmd](sources/nav-movie-booking-flow.mmd) | [nav-movie-booking-flow.svg](exports/nav-movie-booking-flow.svg) |
| Screen Nav | Event / General-Admission Booking (`C04–C27` ref) | [nav-event-ga-flow.mmd](sources/nav-event-ga-flow.mmd) | [nav-event-ga-flow.svg](exports/nav-event-ga-flow.svg) |
| Screen Nav | Last-Mile Companion Handoff (`C33–C34`) | [nav-last-mile-handoff.mmd](sources/nav-last-mile-handoff.mmd) | [nav-last-mile-handoff.svg](exports/nav-last-mile-handoff.svg) |
| Decision Flow | Checkout Auth Gate, Wallet & Payment | [decision-checkout-auth-payment.mmd](sources/decision-checkout-auth-payment.mmd) | [decision-checkout-auth-payment.svg](exports/decision-checkout-auth-payment.svg) |
| State Machine | Ticket Punch & Cancellation Lifecycle (`C26–C27`, `C31`) | [state-ticket-punch-lifecycle.mmd](sources/state-ticket-punch-lifecycle.mmd) | [state-ticket-punch-lifecycle.svg](exports/state-ticket-punch-lifecycle.svg) |
| State Machine | Gift Ownership Lifecycle (`C29–C30`) | [state-gift-ownership-lifecycle.mmd](sources/state-gift-ownership-lifecycle.mmd) | [state-gift-ownership-lifecycle.svg](exports/state-gift-ownership-lifecycle.svg) |
| Error Recovery | Core Error & Offline Recovery Flows | [error-recovery-flows.mmd](sources/error-recovery-flows.mmd) | [error-recovery-flows.svg](exports/error-recovery-flows.svg) |

## 2. Customer Journey Maps

### 2.1 Journey A — Movie Booking with Optional Food & Punch Confirmation

| Stage | Screens | User Goal | Key Pain Point Prevented | UX Principle / Guard |
| :--- | :--- | :--- | :--- | :--- |
| Entry | `C01`, `C03` | Browse local shows immediately | Forced login wall or dead GPS denial | Guest allowed; manual city fallback |
| Discover | `C04–C06` | Pick movie matching language/format | Ad clutter hiding titles | Sponsored tags; cinema-only metadata |
| Select | `C11–C13` | Pick clear seats & price | Tiny targets or color-only legend | Zoom map + outline/solid+check/`×`/hatch |
| Add-on | `C15–C16` | Add snacks OR skip quickly | Forced upsell trap | High-visibility `Skip Food →` |
| Review & Gate | `C17–C18`, `C02` | Confirm bill & sign in once | Lost cart after OTP or hidden fees | Cart preserved; itemized bill + hold timer |
| Pay | `C19–C20`, `C24` | Pay confidently once | Double-charge on slow network | Unresolved state locks retry button |
| Confirm | `C21`, `C25` | Trust booking succeeded | Dead-end receipt | Peak-End payoff + next actions + mock coupon |
| Attend | `C33–C34`, `C26–C27` | Navigate & enter venue | Punch hiding QR / failed multi-scan | Hole above 68% seam; per-ticket `usedFlag` |

### 2.2 Journey B — General-Admission Event (Standing Concert / Museum / Public)

`C01/C03` → `C04/C07` → `C08` *(organizer, window, entry rules)* → `C11` *(slot)* → `C14` *(General/VIP tiers — embeds `C12` qty-limit rule inline; no forced seat map or duplicate qty screen)* → `C15` *(auto-bypassed if no venue menu)* → `C17` → `C02` *(guest auth gate)* / `C19–C20` *(idempotent submit lock + pending recovery)* → `C21` *(confirmation)* → `C26–C27` *(per-ticket consumption)* → `C33–C34`.

### 2.3 Journey C — Secondary Lifecycle Flows
- **Wallet Recharge & Pay:** `C10 → C22 → C23 (mock limits) → C19/C24` (cash balance separated from promo benefit; insufficient shortcut preserves hold).
- **Ticket Gifting:** `C21/C28 → C29 (send) → C30 (accept/decline)` (single-owner exclusivity; sender QR revoked upon acceptance).
- **Cancellation & Refund:** `C28 → C31 (eligibility, itemized estimate, policy)` → `pending / completed / failed`.

> **Multi-Admission Note (`C27`):** For bookings with `qty > 1`, each admission renders as its own swipeable ticket card and transitions independently to `TICKET USED` — scanning one ticket never marks the entire booking consumed.
