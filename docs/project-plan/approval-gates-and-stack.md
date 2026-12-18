# HuntMyShow — Approval Gates, Technical Stack & Accessibility Plan (V1.3)

## 1. Six-Gate Module Execution Protocol

No module begins until the user explicitly provides its **module name** (and mandatory blockers in Section 5 of the Master Plan are cleared or formally waived). Every module stops for explicit user approval at **every single gate**. Never auto-advance to the next gate or next module.

| Gate | Name | Deliverables Required | Exit Criteria |
| :-: | :--- | :--- | :--- |
| **Gate 1** | **Module Requirements & Scope** | Scope boundary check, V2.0 requirement pull, user goals/pain points, open questions (Phases A–B) | User confirms module scope & edge rules |
| **Gate 2** | **DFD, User Flows & Screen Inventory** | Module-specific DFD Level 2 (`.mmd` + `.svg`) balanced against Level 1, user flows, decision/state/error flows, screen & sheet list (Phases C–D) | User approves balanced DFD & flows |
| **Gate 3** | **UX Architecture & Wireframe Direction** | Layout hierarchy, content grouping, component mapping, responsive constraints, UX laws rationale (Phase E) | User approves structural direction |
| **Gate 4** | **High-Fidelity Design & SVG Graphics** | Design tokens applied (`#04BB49` / `#090A0F` dark theme), original module-only 3D SVG assets & Manifest entries (Phases F–G) | User approves visuals & SVG assets |
| **Gate 5** | **Interactive Prototype & Navigation** | React/Vite/TS/React Router DOM/Tailwind module screens, `src/routes/routeRegistry.ts` updates, `/screen-directory` (implemented only), `/prototype` mobile-first review shell, `/figma-export` static frozen artboards, `/home` minimal placeholder while M02 unbuilt, local mock JSON & CSS micro-interactions (Phases H–I) | User approves interactive flows, direct URLs & artboards |
| **Gate 6** | **UX Audit, Accessibility Testing & Completion Report** | Live browser QA, keyboard/focus/screen-reader/reduced-motion/contrast/responsive verification, Vercel build + `vercel.json` SPA deep-link/404/root-relative asset checks, Work Status Sheet update, Completion Report (Phases J–K) | User approves module completion |

---

## 2. Approved Working Technical Prototype Stack

| Layer | Choice | Notes / Constraints |
| :--- | :--- | :--- |
| Framework | **React** + **TypeScript** | Componentized UI, typed mock schemas & state machines |
| Routing | **React Router DOM (`BrowserRouter`)** | Unique lowercase kebab-case named URLs per screen, dynamic entity params, `?state=` review params, browser history/refresh parity, zero PII in URLs (see [screen-route-registry.md](screen-route-registry.md)) |
| Hosting / Preview | **Vercel (`vercel.json` SPA fallback)** | Rewrite `/(.*) → /index.html` for direct nested-route access & refresh (created at implementation gate, not yet) |
| Build Tool | **Vite** | Fast dev server & static bundle; zero server backend |
| Styling | **Tailwind CSS** + **CSS Variable Design Tokens** | Tokens centralized in `src/design-system/tokens.css` (mapped 1-to-1 to Design System Skill) |
| Functional Icons | **Lucide Icons** (`lucide-react`) | Renders inline `<svg>` with `strokeWidth={1.75}` — aligns with HTML-to-Design Pro Figma inline SVG rule; zero emoji icons |
| Illustrations | **Original Custom 3D-Style SVGs** | Separate reusable files in `public/assets/graphics/<module>/`; generated **only** for the approved module at Gate 4 |
| Data & Simulation | **Local Mock JSON Data** | Simulated OTP, location, seat availability, food menus, coupons, wallet ledger, payments, scan results & gift claims; clearly labeled mock |
| Motion | **CSS-Based Micro-Interactions** | Transitions, sheen, punch-hole cutout scale; guarded by `@media (prefers-reduced-motion: reduce)` |
| Dependencies | **Strict Minimalism** | Do **not** install unnecessary packages (e.g., no heavy animation/chart/state/backend SDKs without explicit approval) |

> **Figma Export Compatibility (`HTML-to-Design Pro`):** Keep `HMS-Cust/CXX-*` wrapper labels, 100% Flex/Grid structural layouts (`position: absolute` strictly for badges, backdrops, and `PunchHoleOverlay`), explicit `aspect-[2/3]` / `aspect-[16/9]` / `aspect-square`, inline SVGs, and `data-state` attributes.

---

## 3. Working Design System Direction (Dark Cinematic Theme — Customer App Only)

Active tokens and components apply strictly to **Customer App (`C01–C34`)**; Admin/Scanner components and unapproved `FUT-AI-01` (`AI Smart Pick`) are separated into Sections 5–6 of [huntmyshow_design_system_skill.md](../../huntmyshow_design_system_skill.md). Governance status distinguishes **User-Confirmed**, **Design Recommendation**, and **Pending Founder Approval** (`B3–B7`).

| Token | Value | Status | Usage | Contrast Verification (Calculated) |
| :--- | :--- | :--- | :--- | :--- |
| `--brand-primary` | `#04BB49` | User-Confirmed | Primary CTAs, active tabs, selected indicators | `7.73:1` on `#090A0F` · `7.18:1` on `#12141D` · `6.54:1` on `#1A1D2B` |
| `--brand-primary-ink` | `#090A0F` | Design Rec. (WCAG) | **Mandatory** text/icon color inside solid `#04BB49` buttons/pills | `7.73:1` on `#04BB49` (white `#FFFFFF` FAILS at `2.56:1` — **prohibited**) |
| `--bg-canvas` | `#090A0F` | Design Rec. (Pending) | Primary dark app canvas | — |
| `--bg-surface` | `#12141D` | Design Rec. (Pending) | Cards, bottom sheets, secondary surfaces | — |
| `--bg-elevated` | `#1A1D2B` | Design Rec. (Pending) | Modals, active pills, seat map container | — |
| `--text-primary` | `#F8FAFC` | Design Rec. (Pending) | Headings, titles, key values | `18.90:1` on canvas · `17.55:1` on surface · `16.00:1` on elevated |
| `--text-secondary` | `#94A3B8` | Design Rec. (Pending) | Metadata, venue addresses, timestamps | `7.71:1` on canvas · `7.16:1` on surface · `6.53:1` on elevated |
| `--border-subtle` | `rgba(255,255,255,0.08)` | Design Rec. (Pending) | Subtle dividers & card borders | Decorative hairline; focus/inputs use higher-contrast border |
| `--brand-amber` | `#FFB020` | Pending Founder | Fast-filling alerts, VIP/Prime badges, stars | `10.81:1` dark ink `#090A0F` on amber |
| `--brand-violet` | `#7C3AED` | Pending Founder | IMAX/3D tags, wallet promo badge (**no AI Smart Pick**) | `5.45:1` `#F8FAFC` text on violet; avoid tiny violet text on dark |
| `--semantic-success` | `#10B981` | Pending Founder (`B3`) | Available seats (outline), Valid/Confirmed badges + icon | **Collision flagged:** `1.01:1` vs `#04BB49`! Never rely on color alone; dark ink `#090A0F` inside solid fills (`7.80:1`) |
| `--semantic-danger` | `#EF4444` | Pending Founder | Sold out, Invalid/Cancelled, Expired hold | Dark ink `#090A0F` inside solid fills (`5.26:1`); `#EF4444` text on surface (`4.88:1`) |

**Visual Restraint Rule:** Avoid excessive gradients, pervasive glassmorphism, heavy neon glow effects, and decorative clutter. Hero ambient tint is restricted strictly to detail/hero headers with controlled opacity.

---

## 4. UI/UX Laws, Heuristics & Accessibility Testing Plan

> **Compliance Disclaimer:** Contrast values above are **design-phase calculations only**. **WCAG 2.2 AA compliance is NOT claimed** until the implemented prototype is tested interactively at Gate 6 of each module.

### 4.1 UX Laws Applied to Concrete Decisions
- **Jakob's Law:** Familiar 5-tab bar, BookMyShow-grade discovery-to-seat mental model, standard OTP flow & external Maps/Cab handoffs.
- **Fitts's Law:** `>= 48px` primary buttons and `>= 44–48px` mobile touch targets (WCAG 2.2 min `24px` CSS exception avoided for primary mobile controls); zoomable seat map enlarges `28×28px` seat nodes cleanly for thumb selection.
- **Hick's Law:** Deferred login, focused linear booking funnel (tabs hidden `C11–C20`), popular city chips, clear single primary CTA per viewport.
- **Miller's Law & Law of Proximity:** Scannable rails, grouped metadata chunks, itemized summary grouped into Tickets / Food / Taxes & Fees / Discounts.
- **Law of Similarity & Common Region:** Consistent card anatomy (`2:3` poster, `1:1` food), clear bordered containers for `VenueShowCard` and seat price zones.
- **Tesler's Law:** Absorb tax/fee/coupon math and seat-hold timers cleanly; hide internal sponsor taxonomy from customers.
- **Von Restorff Effect:** Single high-contrast `#04BB49` CTA (`#090A0F` ink) per decision step; high-visibility `Skip Food →` ghost pill so users never feel trapped.
- **Peak-End Rule:** Meaningful `C21` Booking Confirmation + `C25` reward + tactile `C27` Ticket Punch celebration (with static reduced-motion alternative).
- **Progressive Disclosure:** Reveal cast/rules in detail sheets, food variants in bottom sheets, coupon T&C on demand, internal error diagnostics only when relevant.
- **Nielsen's 10 Heuristics:** Prominent status visibility (`holdTimer`, payment pending, offline sync), clear recovery (`C20`, `C31`, `C03` manual fallback), error prevention (lock double-pay, confirm destructive cancel/gift), user control (`Skip Food →`, edit-in-place, guest browsing).

### 4.2 Gate 6 Accessibility Verification Checklist (Untested — Run Per Module)
- [ ] Accessible touch targets (`>= 44×48px` mobile controls; `>= 24px` strict minimum)
- [ ] Screen reader labels (`aria-label`, `aria-live` for timers/toasts, `aria-hidden` on decorative SVGs, informative alt text)
- [ ] Full keyboard navigation (Tab/Shift+Tab order, Arrow keys inside seat grid/tabs, Escape closes sheets/modals)
- [ ] Visible focus rings (`:focus-visible`, `>= 3:1` contrast against adjacent surfaces)
- [ ] Computed & rendered contrast validation on actual browser surfaces
- [ ] `prefers-reduced-motion` disables pulse, 3D tilt, and animated punch (renders static `TICKET USED`)
- [ ] Accessible seat selection (outline/solid+check/`×`/hatch + text legend + screen reader row/seat/price announcements)
- [ ] Error prevention, clear copy, and recovery actions on every failure/empty/offline state
- [ ] Progressive disclosure verified (no cramped walls of text at 360px width)
- [ ] Responsive viewport testing (`360px`, `390px`, `430px`, and tablet sanity check)
