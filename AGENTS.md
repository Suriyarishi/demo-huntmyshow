# HuntMyShow Project Rules (`AGENTS.md`)

Always follow these non-negotiable workspace rules for every turn in this repository:

1. **Source of Truth**: Follow the **HuntMyShow Core Product V2.0 Brief** (`docs/master-plan-and-dfd.md` + attached 9-page PDF requirements covering `C01–C34`, `V01–V07`, `S01–S10`).
2. **Scope Order — User Side First, Module by Module**:
   - **Never build multiple modules at once.** Build strictly **one approved module at a time** when the user explicitly instructs to start or proceed.
   - Complete Customer App (`M1–M8`, covering `C01–C34`) before moving to Website Responsive Parity, Venue Admin (`V01–V07`), or Super Admin (`S01–S10`).
3. **Mandatory Skills**: Always consult and apply both project skills before designing or coding any UI:
   - `.agents/skills/ui-ux-pro-max/SKILL.md`
   - `.agents/skills/3d-graphic-vector-element/SKILL.md`
4. **Original Light / White Theme Identity**:
   - Primary canvas `#FFFFFF`, elevated surface `#F7F8FA`, **Primary Brand Color `#04BB49` (Hunt Green)** with **white text (`#FFFFFF`)**, ink `#0E141B`, reserved coral `#E84A27`.
   - For small inline green text links / badges on white backgrounds, pair with accessible deep green `#037E32` (`5.21:1` AA) / `#026E2B` on `#E9FBF0` wash (`5.97:1` AA); on `#04BB49` primary buttons/headers with `#FFFFFF` text use crisp `SemiBold/Bold` typography (`≥ 15px`) and subtle depth shadow (`0 1px 1px rgba(1,77,30,0.24)`).
   - Use BookMyShow & District by Zomato only as **UX benchmarks**, never copy their visuals, colors, or layouts.
   - Use original assets. Always ground external UI reference decisions in **Behance & Pinterest only** senior-level mobile UI/UX patterns.
5. **Android Frame Mockup Preview Rule**:
   - Every completed module MUST be viewable inside the flagship **Android phone frame (`412 × 915`)** mockup in the browser with a collapsible **Senior Design Inspector Rail** (screen switcher, state variants, UI/UX laws applied, 8pt grid toggle, reduced-motion toggle).
   - Always run and verify the live rendered output in the browser after building a module.
6. **Non-Negotiable Domain Guardrails**:
   - Never force movie metadata onto sports, concerts, theatre, government/public events, or museums.
   - Food ordering is strictly venue-dependent, optional (clear **Skip** CTA), and hidden when a venue has no menu; no standalone food delivery.
   - Customer UI must NEVER reveal internal offer sponsor classification (gateway vs producer vs venue vs advertiser).
   - Payment unresolved state ("payment received, booking pending") must block duplicate payment attempts.
   - Signature 3D ticket (`C26–C27`): **visible punch-hole animation** ONLY on confirmed successful scan; never punch on failed scan; per-ticket consumed state for multi-admission; QR must remain 100% legible; static state for `prefers-reduced-motion`.
   - Transferred gift ticket (`C29–C30`) must transfer ownership cleanly — never usable by both sender and recipient.
   - Maps (`C33`) & Cab (`C34`) are **third-party handoffs** (Google Maps / Uber / Ola) — no HuntMyShow-operated taxi service.
   - All sample data, pricing, recharge limits, coupons (e.g., 20% off), partner names, and commissions must be marked as **illustrative placeholders**.
7. **Windows Shell Note**: PowerShell execution policy disables `npm.ps1` in this environment — always use `npm.cmd` and `npx.cmd`.
