# HuntMyShow Architecture Index (`v2.0`)

Repo-level quick reference mirroring the approved Master Plan & DFD artifact.

## Platforms & Roles
1. **Customer App (`C01–C34`)** — Android (`412 × 915`) & iOS (**Phase 1 — Built First, M1–M8**)
2. **Customer Website (`C01–C34`)** — Desktop & mobile responsive parity (**Phase 2**)
3. **Venue Admin (`V01–V06`) + Entry Scanner (`V07`)** — Partner-scoped portal (**Phase 3**)
4. **Company Super Admin (`S01–S10`)** — Cross-partner oversight, 4-source offers & ads (**Phase 4**)

## Core DFD Processes (`1.0–8.0`) & Data Stores (`D1–D9`)
- `1.0 Auth & City Profile` ↔ `D1 Users & Auth OTP`
- `2.0 Multi-Category Discovery` ↔ `D2 Cities, Venues & Catalog`, `D8 Offers, Coupons & Ads`
- `3.0 Seat / GA & Inventory Hold` ↔ `D3 Show Slots & Seat Locks`
- `4.0 Optional Venue Cafeteria` ↔ `D4 Venue Food Menus & Orders`
- `5.0 Offers, Wallet & Checkout` ↔ `D5 Bookings & Payments`, `D6 Wallet Ledger`, `D8 Offers`
- `6.0 3D Ticket, Punch & Gifting` ↔ `D7 Digital Tickets & Gift Transfers`
- `7.0 Cancellation, Support & Handoffs` ↔ `D5 Bookings`, `D7 Tickets`, Google Maps & Cab Partners
- `8.0 Admin Oversight, Ads & Revenue` ↔ `D2`, `D3`, `D4`, `D8`, `D9 Revenue & Settlements`

## Core Booking Prototypes
- **Movie:** Home → Movie → Venue/Show → Seats → Food (optional / skip) → Summary → Payment → 3D Ticket
- **Event:** Home → Event → Slot/Tier or Seats → Food (hidden if venue has no menu) → Summary → Payment → 3D Ticket

## Non-Negotiable Constraints
- Separate metadata schemas for Movies vs Concerts / Comedy / Theatre / Sports / Government Events / Museums.
- Zero internal offer source exposure on customer screens.
- Unresolved payment status (`payment_received_pending`) blocks repeat payment prompts.
- Punch-hole animation (`C27`) fires ONLY on confirmed valid scan, per ticket for group bookings, leaving QR quiet zone clear, with static reduced-motion fallback.
- Gift acceptance transfers ownership atomically so sender loses active entry access.
- Wallet recharge is NOT counted automatically as earned revenue.
