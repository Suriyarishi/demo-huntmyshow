---
name: 3d-graphic-vector-element
description: >-
  Creates crisp, tactile, premium 3D graphic vector elements for light/white-theme
  mobile apps (especially HuntMyShow). Covers layered SVG isometric geometry,
  ceramic/matte light-mode shading, realistic specular rim lighting, soft ambient
  occlusion shadows, tactile 3D digital tickets with perforations and punch-hole
  physics, 3D cinema/event icons, food illustrations, and hardware-accelerated
  Framer Motion tilt/depth interactions with reduced-motion fallbacks.
---

# 3D Graphic Vector Element Skill (`HuntMyShow Light Edition`)

Use this skill whenever creating **any** illustration, hero graphic, category icon, food item visual, empty-state art, badge, coin, seat object, or the signature **3D Digital Ticket** inside HuntMyShow.

## 1. Visual Direction: "Porcelain Matte × Studio Clay × Specular Glass"

On a **crisp white theme (`#FFFFFF` / `#F7F8FA`)**, heavy dark shadows or neon glow immediately look cheap and dated. Every 3D vector element must look like a **tactile studio-lit physical miniature** photographed on matte porcelain paper:

- **Single global light source**: Top-left (`-35°` elevation, `x: -0.5, y: -0.8`). Every gradient, highlight, bevel, and drop shadow must obey this exact light vector.
- **3-stop surface ramp** (never flat fills):
  1. **Rim Highlight** (`+18%` to `+26%` luminance, cool-white tint `rgba(255,255,255,0.85)`).
  2. **Midtone Body** (vibrant Hunt Green `#04BB49` or warm alabaster neutral).
  3. **Core Shadow** (`-18%` to `-28%` luminance, rich forest `#028534` / `#014D1E` — never pure muddy `#000000`).
- **Dual Ambient Occlusion Shadow Stack**:
  - Contact shadow (tight, darker): `0 4px 10px -2px rgba(14, 20, 27, 0.14)`
  - Bounce shadow (wide, softer, optionally tinted with element hue): `0 18px 34px -10px rgba(4, 187, 73, 0.22)`
- **Subtle Inner Bevel Edge**: `1px solid rgba(255, 255, 255, 0.65)` on top/left; `1px solid rgba(14, 20, 27, 0.08)` on bottom/right.

## 2. Construction Techniques (Priority Order)

1. **Layered Inline SVG (Preferred for Icons, Category Badges, Food Vectors, Empty States)**
   - Crisp at every DPI (`viewBox` integer grid, e.g., `0 0 120 120` or `0 0 160 120`).
   - Build in 5 semantic layers (`<g>`):
     1. `ground-ao`: soft elliptical `<radialGradient>` contact shadow beneath the object.
     2. `extrusion-back`: offset dark-midtone extruded side/thickness path (gives real 3D slab depth).
     3. `body-primary`: main face with directional `<linearGradient>` + subtle inner curve.
     4. `detail-layers`: layered shapes (popcorn kernels, ticket perforation teeth, ribbon stripes, lens rings) each with its own `<linearGradient>` and tiny contact shadow.
     5. `specular-rim`: crisp hairline highlight strokes (`stroke="rgba(255,255,255,0.75)"`, `stroke-width="1.2"`, `fill="none"`) and soft oval gloss sheen.
   - Always use **unique `<defs>` IDs** (prefix with React `useId()` or component slug) so multiple icons on the same screen never collide on gradient/filter IDs.
2. **CSS 3D Transform Composition (`perspective` + `preserve-3d`) — Preferred for Signature 3D Ticket & Interactive Cards**
   - Outer stage: `perspective: 1100px`.
   - Ticket slab: `transform-style: preserve-3d`, smooth spring tilt driven by pointer/drag/device gyro clamped to `±10°` (`rotateX`, `rotateY`) so typography & QR remain effortlessly readable.
   - Physical thickness illusion: stacked rear edge layers (`translateZ(-2px)` to `translateZ(-6px)`) in deeper stone/emerald tones.
   - Dynamic holographic sheen overlay: radial-gradient light glare following cursor coordinates (`mix-blend-mode: soft-light`, `opacity: 0.45`).
   - **Perforation detail**: true SVG `mask` cutouts (semicircular side notches + dashed micro-tear line) rather than fake white circles painted over a background — so real studio shadows and backgrounds show *through* the cut!
3. **Interactive Punch-Hole Physics (`C27` Signature Micro-Interaction)**
   - Only trigger on **confirmed successful scan** — NEVER on invalid, already-used, cancelled, or expired scans.
   - Choreograph in 4 timed beats:
     1. **Beat 0 (0–180ms)**: Scanner beam sweeps & locks with emerald pulse.
     2. **Beat 1 (180–340ms)**: Metallic ticket puncher silhouette slides down to center perforation zone; ticket dips backward slightly (`scale: 0.96, translateZ: -12px, rotateX: 5deg`).
     3. **Beat 2 (340–520ms)**: Punch snaps through — a circular SVG `mask` cutout opens in the ticket center, exposing a crisp bevel ring (inner dark shadow rim + white torn-paper halo), while a small punched confetti disc drops downward with gravity + spin + fade.
     4. **Beat 3 (520–850ms)**: Ticket springs back upright; subtle **"TICKET USED · PUNCHED"** ink stamp fades onto a non-QR band. **QR code and essential seat/event details MUST remain 100% unobstructed and legible.**
   - **Multi-ticket rule**: Each admission ticket maintains its own independent `consumed` punch state.
   - **Reduced motion (`prefers-reduced-motion: reduce`)**: Skip motion/disc physics and immediately render the static punched-hole + beveled rim + "TICKET USED" stamp state.

## 3. HuntMyShow 3D Vector Asset Catalog

Build reusable components inside `src/components/vectors3d/` with uniform `size`, `className`, and `animated` props:

| Component | Module | Metaphor |
|---|---|---|
| `HuntTicketEmblem3D` | M0 / M1 | Angled double-stub emerald & porcelain ticket with subtle shine |
| `CityPin3D` | M1 (`C03`) | Matte ceramic map pin with emerald gem core |
| `CatMovies3D` | M2 (`C04–C05`) | 3D slate clapperboard with crisp bevel |
| `CatConcerts3D` | M2 (`C04, C07`) | Studio microphone / vinyl stage disc |
| `CatComedy3D` | M2 (`C07`) | Spotlight mic on warm brass pedestal |
| `CatTheatre3D` | M2 (`C07`) | Minimal ivory & emerald twin stage masks |
| `CatSports3D` | M2 (`C07`) | Sculpted stadium ball / trophy silhouette |
| `CatMuseum3D` | M2 (`C07`) | Classical white fluted arch/pillar facade |
| `CatPublicEvent3D` | M2 (`C07`) | Ribboned civic pavilion badge |
| `FoodPopcorn3D` | M4 (`C15–C16`) | Striped ceramic tub overflowing with warm matte kernels |
| `FoodDrink3D` | M4 (`C15–C16`) | Frosted condensation cup with emerald straw |
| `FoodCombo3D` | M4 (`C15–C16`) | Paired tub + drink tray with crisp studio AO |
| `FoodWater3D` | M4 (`C15–C16`) | Translucent mineral bottle with icy rim |
| `FoodSnacks3D` | M4 (`C15–C16`) | Nachos bowl with terracotta dip cup |
| `WalletVault3D` | M6 (`C22–C24`) | Layered porcelain & emerald card wallet with peeking pass |
| `CouponRibbon3D` | M5 (`C18, C25`) | Curved perforated emerald/amber percentage ribbon |
| `GiftBoxTicket3D` | M7 (`C29–C30`) | Open matte white gift box revealing glowing emerald ticket |
| `MapRoutePin3D` | M8 (`C33`) | Folded 3D city tile with route path & pin |
| `CabHandoff3D` | M8 (`C34`) | Clean isometric city sedan silhouette (brand-neutral!) |
| `EmptyStateTicket3D` | All | Hollow dashed ticket floating over soft shadow |

## 4. Strict Anti-Patterns (Never Do)

- ❌ Never copy BookMyShow red flat glyphs or generic stock emoji (`🍿`, `🎬`, `🎤`) as hero visuals.
- ❌ Never use heavy black outlines (`stroke="#000"`) or muddy gray drop shadows (`rgba(0,0,0,0.45)`).
- ❌ Never overlap a 3D badge or punch hole on top of a QR code quiet zone.
- ❌ Never use duplicate static gradient IDs across multiple inline SVGs.
- ❌ Never animate non-GPU properties (`top`, `left`, `width`, `height`, `box-shadow` continuously). Animate only `transform`, `opacity`, and `clip-path`/SVG mask radius.
- ❌ Never omit `prefers-reduced-motion` static fallback on 3D tilt, float, or ticket punch animations.
