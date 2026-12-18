---
name: huntmyshow-3d-svg-graphics
description: Create original, accessible, reusable SVG illustrations and premium 3D-style vector assets for the approved HuntMyShow customer app module.
---

# HuntMyShow — 3D SVG Graphics Skill

## 1. Activation and scope
Read the project flow and design system skill files before using this skill. Work only on the user-selected module. During planning, produce an asset inventory only; do not implement screens or assets until authorized. Use approved brand tokens; treat unapproved tokens as provisional. Never modify approved assets without permission.

## 2. Visual direction
Create original premium entertainment illustrations with consistent rounded geometry, subtle isometric or three-quarter perspective, restrained gradients, soft contact shadows, coherent lighting from upper left, and clear silhouettes. SVG is a 2D vector format: simulate depth rather than claiming true 3D geometry. Avoid excessive glassmorphism, neon effects, visual noise, emoji substitutes and competitor artwork. Match the approved theme, not an independently invented palette.

## 3. Asset categories
- Entry: city skyline, location pin, cinema ticket, entertainment discovery.
- Discovery: cinema, concerts, comedy, theatre, attractions and other approved categories.
- Selection: seats, stage, venue and passes. Keep seat maps functional and distinct from decorative illustrations.
- Food: popcorn, drinks and venue-specific menu illustrations.
- Checkout: wallet, coupons, payment and confirmation.
- Tickets: premium ticket, gift box and validated ticket punch states.
- Last mile: directions and partner handoff illustrations.
- System: empty, loading, error, offline and permission states where useful.
Only generate assets needed by the approved module. Do not infer new features from this catalogue.

## 4. SVG construction
Use native SVG paths, rectangles, ellipses, groups, linearGradient, radialGradient and restrained filters. Use a viewBox and responsive sizing. Suggested canvases: 24x24 functional icons, 96x96 category graphics, 256x256 illustrations, and 320x180 banners. These are defaults, not fixed requirements. Keep a safe margin and avoid clipped shadows. Use transparent backgrounds unless the placement requires a background. Build separate front, side and top faces for depth, then highlights and shadows. Keep perspective and lighting consistent across a set. Prefix gradient, mask and filter IDs per asset; ensure repeated inline instances have unique IDs. Avoid embedded raster images, remote references, scripts, event handlers, foreignObject and unnecessary metadata. Validate XML and test in the actual browser.

## 5. Colour and tokens
Read the existing design system. Map illustration base, highlight, shadow, accent and neutral colours to approved tokens. Use CSS custom properties with suitable fallbacks when SVG is inline; for external SVG files, resolve approved token values during generation or use an appropriate component wrapper. Verify light and dark surfaces where supported. Do not invent brand colours. Functional status must not rely on colour alone.

## 6. Accessibility and UX principles
Decorative assets: hide from assistive technology (aria-hidden for inline SVG or empty alt for img). Informative assets: supply meaningful accessible names or alternative text. Do not embed essential labels in artwork. Keep controls semantic, keyboard accessible and visibly focused. Target WCAG 2.2 AA: 4.5:1 normal text, 3:1 large text and relevant non-text UI contrast; minimum target size 24 CSS px subject to WCAG exceptions, prefer 44–48 px for mobile controls. Apply Gestalt similarity and proximity, Jakob's Law, Fitts's Law, Hick's Law and progressive disclosure where relevant. Graphics must support comprehension rather than compete with primary actions. Respect prefers-reduced-motion. Never convey booking success before the corresponding simulated state succeeds.

## 7. Asset production workflow
1. Identify screen purpose, user goal, placement, dimensions and semantic role.
2. Check existing assets and reuse when appropriate.
3. Propose silhouette, composition, token mapping and depth treatment.
4. Create original SVG markup in a separate file.
5. Integrate only into the approved screen; keep text and actions outside decorative artwork.
6. Inspect at actual display size and on supported surfaces.
7. Check accessibility, clipping, rendering, repeated IDs and performance.
8. Record asset name, purpose, location, dimensions and approval status.

## 8. File structure
Follow existing project conventions. If none exist, propose `public/assets/graphics/<module>/` and `public/assets/icons/`. Use kebab-case names such as `city-location-3d.svg`, `movie-ticket-3d.svg`, and `booking-confirmed-3d.svg`. Keep an asset manifest with filename, module, screen, viewBox, semantic role, token dependencies and status. Use reusable components where the existing stack supports them. Do not add dependencies without approval.

## 9. Performance and quality gates
Prefer compact paths and shared definitions; avoid expensive full-screen filters and unnecessary path complexity. Aim for small files (roughly under 10 KB for simple icons and 50 KB for typical illustrations, not hard limits). Check scaling, contrast, alignment, transparent backgrounds and visual consistency. Test reduced motion and small screens. Do not claim tests passed unless actually performed. Never use real QR credentials or imply live payment, location or validation integration. Report any limitations.

## 10. Completion output
Return an asset inventory, generated file paths, screen usage, visual rationale, token mapping, accessibility treatment, validation results and pending approvals. Stop after the selected module and wait for the user. During initial project planning, return only the proposed asset inventory and production plan.
