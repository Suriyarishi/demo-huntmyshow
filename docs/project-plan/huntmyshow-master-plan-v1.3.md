# HuntMyShow — Customer App Master Project Plan (V1.3)

> **Status:** **Final Planning Verification Complete (`B1` Resolved) — Awaiting Module Selection.**  
> **Hard Gate Notice:** Zero application screens, zero `src/` code, zero `public/assets/` 3D SVG illustrations, zero `vercel.json`, and zero `node_modules` dependencies have been created. Implementation begins only after you explicitly select a single **module name** (starting at Gate 1). `B2–B7` remain open.

---

## 1. V1.2 → V1.3 Revision Summary

| # | V1.3 Review Item | Resolution Applied |
| :-: | :--- | :--- |
| 1 | **`HuntMyShow_Customer_App_Flow_Skill.md` (`B1`)** | **Verified & RESOLVED** (`312` lines, V1.3, 18 Dec 2026) — reconciled cleanly against `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx`, `huntmyshow_design_system_skill.md`, `HuntMyShow_3D_SVG_Graphics_Skill.md`, and this plan. **No conflicts blocking Gate 1.** |
| 2 | **Preserve 40 Customer + 3 System Routes** | Verified and preserved all **40** customer routes (`C01–C34`) + **3** existing system/internal routes (`/`, `/screen-directory`, `*`). |
| 3 | **Add `/prototype` & `/figma-export`** | Added both internal review routes (hidden from customer nav) → total **`45` routes**. Documented interactive mobile-first `/prototype` shell & static frozen `html.to.design`-ready `/figma-export` artboard gallery. |
| 4 | **Resolve GA Quantity Flow Mismatch** | Unified across IA, DFD L1 subtitle/edge, `nav-event-ga-flow`, `module-dependency-map`, `screen-inventory`, `screen-route-registry`, and RTM: **seated `C13` retains standalone `C12`**, while **GA `C14` embeds the `C12` qty-limit rule inline** (zero duplicate qty screen). |
| 5 | **Complete Payment Pending Recovery** | Eliminated dead end in `decision-checkout-auth-payment` and `nav-movie-booking-flow`: added idempotent submit lock, `Check Status` poll → `Confirmed` / `Failed` / `Still Unresolved + C28 ref + C32 Support`, exit/refresh persistence, and hold-valid retry unlock. |
| 6 | **Concrete Mock URLs for Every Dynamic Route** | Populated deterministic non-PII `Concrete Mock URL` values for **18/18** dynamic routes in [screen-route-registry.md](screen-route-registry.md). |
| 7 | **Route Protection & Recovery Rules** | Added §4 in [screen-route-registry.md](screen-route-registry.md) covering auth guard tiers, safe relative `?returnTo=`, direct URL seed hydration, `F5` refresh (`sessionStorage`/`localStorage` + epoch hold expiry), invalid-ID recovery vs `*` 404, and pending-pay context protection. |
| 8 | **Version Alignment (V1.3)** | Updated Master Plan, Route Registry, RTM, IA, Module Dependencies, Screen Inventory, Approval Gates, updated diagrams, and Work Status Sheet to **V1.3**. |
| 9 | **4-Bucket Governance Separation** | Separated **Company-Confirmed Requirements (V2.0)**, **User-Confirmed Decisions**, **Design Recommendations**, and **Pending Approvals** in [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) §1. |

---

## 2. Pending Approvals & Open Blockers

| ID | Item | Status | Notes |
| :-: | :--- | :---: | :--- |
| **`B1`** | **`HuntMyShow_Customer_App_Flow_Skill.md`** | **RESOLVED** | Verified & reconciled against V2.0 (18 Dec 2026) — all 34 `C` IDs, 45 routes, and 6 gates match |
| `B2` | Baseline 12-column Work Status Sheet | Open | Confirm adopting [work-status-sheet.md](../work-status/work-status-sheet.md) |
| `B3` | `#04BB49` vs `#10B981` (`1.01:1` collision) | Open | Keep icon/outline/label separation vs shift `--semantic-success` hue |
| `B4` | Light mode (`#F7F8FC`) | Open | Confirm dark-theme-only prototype (`#04BB49` fails `2.41:1` on `#F7F8FC`) |
| `B5` | `C27` punch-hole placement | Open | Confirm `44px` cutout centered above 68% perforation seam for QR legibility |
| `B6` | Responsive desktop web parity (`V2.0`) | Open | Confirm deferred while executing Customer App only *(note: a desktop preview of the mobile app does **not** satisfy website parity)* |
| `B7` | Commercial, legal & partner rules | Open | Logo, cities, wallet limits/benefits/split-pay, refund policy, gift rules, sponsor/commission, cab partners |
| `FUT-AI-01` | AI Smart Pick (`SeatNode` halo) | Excluded | Quarantined in [huntmyshow_design_system_skill.md](../../huntmyshow_design_system_skill.md) §6 |

---

## 3. Workspace Documentation Index (V1.3)

### 3.1 Core Planning & Requirements Docs
- [information-architecture.md](information-architecture.md) — Dual booking paradigms, unified GA qty rule, 5-layer IA, navigation, internal review views & `M1–M7` hierarchy
- [module-dependency-map.md](module-dependency-map.md) — Upstream/downstream matrix, aligned `C12/C13/C14` route guards, `D1–D7` data stores
- [screen-inventory.md](screen-inventory.md) — All `C01–C34` screen groups, `UX-DIR`/`UX-PROTO`/`UX-FIGMA`, Figma `HMS-Cust/` IDs & 10+ states
- [screen-route-registry.md](screen-route-registry.md) — **45-route registry (`40` customer + `3` system + `2` internal review), 18 concrete mock URLs, protection/refresh/recovery rules, `src/routes/routeRegistry.ts` schema & `vercel.json` SPA fallback**
- [approval-gates-and-stack.md](approval-gates-and-stack.md) — Gates 1–6 protocol, React/Vite/TS/React Router/Tailwind/Lucide stack, tokens, UX laws & Gate 6 accessibility checklist
- [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) — **4-bucket governance separation**, `V2.0`/Internal → `C01–C34` → Route → DFD → Flow → Planned SVG RTM
- [work-status-sheet.md](../work-status/work-status-sheet.md) — Baseline 12-column tracker (V1.3; zero screens completed/deployed)

### 3.2 DFDs (Strict Data Movement — 3 `.mmd` + 3 `.svg`, Balanced L0 ↔ L1 ↔ L2)
- Index & Balancing Matrix: [docs/dfd/README.md](../dfd/README.md)
- Level 0 Context: [`.mmd`](../dfd/sources/dfd-level-0-context.mmd) · [`.svg`](../dfd/exports/dfd-level-0-context.svg)
- Level 1 Modules (`1.0–7.0`, `D1–D7`): [`.mmd`](../dfd/sources/dfd-level-1-modules.mmd) · [`.svg`](../dfd/exports/dfd-level-1-modules.svg)
- Level 2 Preview (`1.0 Guest Entry`): [`.mmd`](../dfd/sources/dfd-level-2-m1-guest-entry.mmd) · [`.svg`](../dfd/exports/dfd-level-2-m1-guest-entry.svg)

### 3.3 Sitemap, Journeys, Navigation, Decision, State & Error Diagrams (10 `.mmd` + 10 `.svg`)
- Index & Journey Maps: [docs/user-flows/README.md](../user-flows/README.md)
- Application Sitemap: [`.mmd`](../user-flows/sources/application-sitemap.mmd) · [`.svg`](../user-flows/exports/application-sitemap.svg)
- Module Dependency Graph: [`.mmd`](../user-flows/sources/module-dependency-graph.mmd) · [`.svg`](../user-flows/exports/module-dependency-graph.svg)
- Module 01 Guest Entry (`C01–C03`): [`.mmd`](../user-flows/sources/nav-m01-guest-entry.mmd) · [`.svg`](../user-flows/exports/nav-m01-guest-entry.svg)
- Movie Seated Flow (End-to-End `C04–C27`, pending recovery): [`.mmd`](../user-flows/sources/nav-movie-booking-flow.mmd) · [`.svg`](../user-flows/exports/nav-movie-booking-flow.svg)
- Event / GA Flow (`C14` embeds `C12` qty rule): [`.mmd`](../user-flows/sources/nav-event-ga-flow.mmd) · [`.svg`](../user-flows/exports/nav-event-ga-flow.svg)
- Last-Mile Handoff (`C33–C34`): [`.mmd`](../user-flows/sources/nav-last-mile-handoff.mmd) · [`.svg`](../user-flows/exports/nav-last-mile-handoff.svg)
- Checkout Auth, Wallet & Payment Recovery (V1.3 complete): [`.mmd`](../user-flows/sources/decision-checkout-auth-payment.mmd) · [`.svg`](../user-flows/exports/decision-checkout-auth-payment.svg)
- Ticket Punch & Cancel States: [`.mmd`](../user-flows/sources/state-ticket-punch-lifecycle.mmd) · [`.svg`](../user-flows/exports/state-ticket-punch-lifecycle.svg)
- Gift Ownership States: [`.mmd`](../user-flows/sources/state-gift-ownership-lifecycle.mmd) · [`.svg`](../user-flows/exports/state-gift-ownership-lifecycle.svg)
- Error & Offline Recovery Flows: [`.mmd`](../user-flows/sources/error-recovery-flows.mmd) · [`.svg`](../user-flows/exports/error-recovery-flows.svg)

---

## 4. Source Files (Root Baseline — All 4 Verified Present)
- [HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx](../../HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx)
- [HuntMyShow_Customer_App_Flow_Skill.md](../../HuntMyShow_Customer_App_Flow_Skill.md) *(verified & reconciled — `B1` resolved)*
- [huntmyshow_design_system_skill.md](../../huntmyshow_design_system_skill.md) *(Customer App §1–§4 separated from Admin/Scanner §5 and unapproved `FUT-AI-01` §6)*
- [HuntMyShow_3D_SVG_Graphics_Skill.md](../../HuntMyShow_3D_SVG_Graphics_Skill.md)

---

## 5. Next Action
Planning verification is complete (`B1` resolved; `B2–B7` remain pending). Specify the **single module name** to begin at Gate 1 (recommended: **Guest Entry & City Setup**).
