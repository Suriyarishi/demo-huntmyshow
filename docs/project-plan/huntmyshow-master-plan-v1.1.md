# HuntMyShow — Customer App Master Project Plan (V1.1)

> **Status:** **Conditionally Approved — Revised to V1.1.**  
> **Hard Gate Notice:** Zero application screens, zero `src/` code, zero `public/assets/` 3D SVG illustrations, and zero `node_modules` dependencies have been created. Implementation cannot begin until mandatory blocker **`B1`** is resolved (or formally waived) and you explicitly supply a **module name** (starting at **Gate 1**).

---

## 1. V1.0 → V1.1 Correction Summary

| # | Review Item | Change Applied in V1.1 |
| :-: | :--- | :--- |
| 1 | **Mandatory Source Verification** | Re-checked workspace. Confirmed `HuntMyShow_Customer_App_Flow_Skill.md` (`B1`) and existing Work Status Sheet (`B2`) are **still missing**. Flagged as hard blockers before Gate 1 / implementation. |
| 2 | **Scope Confirmation** | Locked Customer App only (`M1–M7`, `C01–C34`). Explicitly excluded Admin (`S01–S10`, `V01–V06`), Scanner (`V07`), group booking, split-bill, standalone food delivery, AI features (`AI-Pick` excluded), real backend integrations, and unapproved commercial rules. |
| 3 | **Design System Refinement** | Updated working palette: `#04BB49` primary + **`#090A0F` mandatory primary button text** (white prohibited — fails `2.56:1`), `#090A0F` canvas, `#12141D` surface, `#1A1D2B` elevated, `#F8FAFC` text, `#94A3B8` secondary. Added non-color semantic rules & visual restraint. |
| 4 | **Technical Prototype Stack** | Locked working stack: **React, Vite, TypeScript, React Router DOM (`BrowserRouter`), Tailwind CSS, CSS variable tokens, Lucide icons (`strokeWidth={1.75}` inline `<svg>`), original custom SVG illustrations, local mock JSON, CSS micro-interactions**. Zero unnecessary dependencies; `vercel.json` SPA rewrite planned for Vercel preview deployment. |
| 5 | **Separate Documentation & SVG Exports** | Split planning into dedicated docs under `docs/` covering IA, sitemap, DFD L0/L1/L2 preview, journeys, nav/decision/state/error flows, dependencies, screen inventory, and RTM — **13 editable `.mmd` Mermaid sources + 13 readable, XML-validated, zero-overlap dark-mode `.svg` exports** (visually QA'd via Edge headless, including `nav-m01-guest-entry` and end-to-end `nav-movie-booking-flow`). |
| 6 | **DFD Balancing Validation** | Strict 9-entity match across L0 ↔ L1; zero EE→DS links; zero black-hole/miracle processes; internal `5.0 ↔ 1.0` auth gate balanced cleanly with L2 `1.4/1.5`. |
| 7 | **Accessibility Honesty Rule** | Removed any implied WCAG compliance claim. Contrast figures are labeled **design-phase calculations only**; compliance testing happens at **Gate 6** on the live implemented prototype. |
| 8 | **6-Gate Execution Model** | Replaced standalone phase list with formal **Gates 1–6** (`Requirements` → `DFD/Flows` → `UX/Wireframe` → `Hi-Fi/SVGs` → `Prototype` → `Audit/Report`), stopping for explicit approval at every gate. |
| 9 | **12-Column Work Status Sheet** | Created baseline [work-status-sheet.md](../work-status/work-status-sheet.md) containing all 12 required columns (`Module ID` through `Pending Issues`). Zero screens marked completed. |
| 10 | **Zero Premature Asset Creation** | Documentation diagram SVGs live strictly in `docs/*/exports/`. **Custom 3D app SVG illustrations** remain inventory-only until **Gate 4** of the selected module. |

---

## 2. Remaining Blockers & Open Decisions

| ID | Blocker / Decision | Status | Impact |
| :-: | :--- | :---: | :--- |
| **`B1`** | **Missing `HuntMyShow_Customer_App_Flow_Skill.md`** | **OPEN BLOCKER** | Must be provided or formally waived to treat `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` as authoritative before Gate 1 implementation |
| **`B2`** | **No existing Work Status Sheet** | **Confirm baseline** | Confirm adopting `docs/work-status/work-status-sheet.md` |
| `B3` | `#04BB49` primary vs `#10B981` `--semantic-success` (`1.01:1` collision) | Open | Confirm keeping `#10B981` (with strict icon/outline/label cues) vs shifting success hue |
| `B4` | Light mode (`#F7F8FC`) scope | Open | Confirm dark-only prototype (note `#04BB49` fails contrast on `#F7F8FC` at `2.41:1`) |
| `B5` | `C27` punch-hole placement | Open | Confirm `44px` cutout centered above the 68% perforation seam to keep QR legible |
| `B6` | Responsive website parity (`V2.0`) | Open | Confirm deferred while executing Customer App only |
| `B7` | Commercial placeholders | Open | Final logo, cities, wallet caps/benefits, split-pay, refund policy, gift expiry, sponsor/commission rules, cab partners |

---

## 3. Workspace Documentation Index

### 3.1 Core Planning & Requirements Docs
- [information-architecture.md](information-architecture.md) — Dual booking paradigms, 5-layer IA, navigation architecture, `M1–M7` hierarchy
- [module-dependency-map.md](module-dependency-map.md) — Upstream/downstream matrix, screen route guards, `D1–D7` data store ownership
- [screen-inventory.md](screen-inventory.md) — Complete `C01–C34` screen groups, Figma `HMS-Cust/` IDs, 10 mandatory + domain interaction states
- [screen-route-registry.md](screen-route-registry.md) — **Named Screen Routing Architecture (`BrowserRouter`), full `C01–C34` URL registry, planned `src/routes/routeRegistry.ts` schema, `/screen-directory` UX review console, preview states & `vercel.json` SPA fallback**
- [approval-gates-and-stack.md](approval-gates-and-stack.md) — Gates 1–6 protocol, React/Vite/TS/React Router/Tailwind/Lucide stack, refined tokens, UX laws & Gate 6 accessibility test plan
- [requirement-traceability-matrix.md](../requirements/requirement-traceability-matrix.md) — Full `V2.0` → Module → `C01–C34` → DFD → Flow → Planned SVG → Out-of-scope & Blocker log
- [work-status-sheet.md](../work-status/work-status-sheet.md) — Baseline 12-column tracker

### 3.2 DFDs (Strict Data Movement — Separate from Navigation)
- Index & Balancing Validation Matrix: [docs/dfd/README.md](../dfd/README.md)
- Level 0 Context: [`.mmd`](../dfd/sources/dfd-level-0-context.mmd) · [`.svg`](../dfd/exports/dfd-level-0-context.svg)
- Level 1 Modules (`1.0–7.0`, `D1–D7`): [`.mmd`](../dfd/sources/dfd-level-1-modules.mmd) · [`.svg`](../dfd/exports/dfd-level-1-modules.svg)
- Level 2 Preview (`1.0 Guest Entry`): [`.mmd`](../dfd/sources/dfd-level-2-m1-guest-entry.mmd) · [`.svg`](../dfd/exports/dfd-level-2-m1-guest-entry.svg)

### 3.3 Sitemap, Customer Journeys, Navigation, Decision, State & Error Diagrams
- Index & Journey Maps: [docs/user-flows/README.md](../user-flows/README.md)
- Application Sitemap: [`.mmd`](../user-flows/sources/application-sitemap.mmd) · [`.svg`](../user-flows/exports/application-sitemap.svg)
- Module Dependency Graph: [`.mmd`](../user-flows/sources/module-dependency-graph.mmd) · [`.svg`](../user-flows/exports/module-dependency-graph.svg)
- Module 01 Guest Entry Flow (`C01–C03`): [`.mmd`](../user-flows/sources/nav-m01-guest-entry.mmd) · [`.svg`](../user-flows/exports/nav-m01-guest-entry.svg)
- Movie Seated Flow (End-to-End `C04–C27`): [`.mmd`](../user-flows/sources/nav-movie-booking-flow.mmd) · [`.svg`](../user-flows/exports/nav-movie-booking-flow.svg)
- Event / GA Flow (`C04–C27` ref): [`.mmd`](../user-flows/sources/nav-event-ga-flow.mmd) · [`.svg`](../user-flows/exports/nav-event-ga-flow.svg)
- Last-Mile Handoff (`C33–C34`): [`.mmd`](../user-flows/sources/nav-last-mile-handoff.mmd) · [`.svg`](../user-flows/exports/nav-last-mile-handoff.svg)
- Checkout Auth Gate & Payment Decisions: [`.mmd`](../user-flows/sources/decision-checkout-auth-payment.mmd) · [`.svg`](../user-flows/exports/decision-checkout-auth-payment.svg)
- Ticket Punch & Cancel States: [`.mmd`](../user-flows/sources/state-ticket-punch-lifecycle.mmd) · [`.svg`](../user-flows/exports/state-ticket-punch-lifecycle.svg)
- Gift Ownership States: [`.mmd`](../user-flows/sources/state-gift-ownership-lifecycle.mmd) · [`.svg`](../user-flows/exports/state-gift-ownership-lifecycle.svg)
- Error & Offline Recovery Flows: [`.mmd`](../user-flows/sources/error-recovery-flows.mmd) · [`.svg`](../user-flows/exports/error-recovery-flows.svg)

---

## 4. Source Files (Unmodified Root Baseline)
- [HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx](../../HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx)
- [huntmyshow_design_system_skill.md](../../huntmyshow_design_system_skill.md) *(Customer App active set separated from future Admin/Scanner §5 and unapproved `FUT-AI-01` §6; `--brand-primary: #04BB49` + `#090A0F` dark ink)*
- [HuntMyShow_3D_SVG_Graphics_Skill.md](../../HuntMyShow_3D_SVG_Graphics_Skill.md)

---

## 5. Next Action
Resolve or waive blocker **`B1`** (`HuntMyShow_Customer_App_Flow_Skill.md`), confirm open choices **`B2–B6`**, and provide the **module name** to begin at **Gate 1** (recommended: **Guest Entry & City Setup**).
