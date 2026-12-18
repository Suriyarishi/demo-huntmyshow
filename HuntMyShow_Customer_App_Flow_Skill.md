# HuntMyShow | Customer App UX Flow

**V1.3 working copy · 18 December 2026 · Customer App M1–M7**

Use the 16 December 2026 company brief `HuntMyShow_Phase_1_UI_UX_Rishi_V2.docx` for requirements. Use the project plan and route registry in `docs/project-plan/` for the agreed workflow and named paths. This private reference was checked against the V2.0 brief and GitHub revision `21703f6`. It does not grant approval, mark a gate complete or authorize publication.

## 1. How to work on a module

Start with the designer's chosen module. Keep unselected modules as destinations only. At each gate, report what changed, outstanding decisions and evidence, then wait for the designer. If no module has been chosen, stop after planning.

| Gate | Deliverable | Review question |
| --- | --- | --- |
| 1 | Requirements and scope | Which customer problem, C IDs, constraints and success criteria are in scope? |
| 2 | IA, DFD, navigation, recovery, states and inventory | Can a guest finish the task and recover from each failure? |
| 3 | Wireframe direction and component map | What is the primary action and how does the customer go back? |
| 4 | High-fidelity design and original SVG assets | Are visual decisions, contrast, hierarchy and reduced motion addressed? |
| 5 | Approved module prototype, named URLs and Figma export | Can reviewers reopen the same screen and reproduce each state? |
| 6 | Browser QA, Figma handoff checks and report | Which cases passed, failed or remain untested? |

Use `huntmyshow_design_system_skill.md` and `HuntMyShow_3D_SVG_Graphics_Skill.md` from the project. Reuse current tokens and components. Treat approval of individual choices separately from final founder approval. Use the section 9 build template only at the approved implementation stage.

## 2. Product context

HuntMyShow is an India-focused, multi-category ticketing service. Customers can browse a city, compare shows or admission windows, choose tickets, optionally add venue food, pay, use or gift eligible tickets, manage a booking and reach the venue. Use original visuals and copy. BookMyShow is a functional benchmark.

## 3. Scope boundaries

- **Company scope, V2.0 pp. 1, 8–9.** Android and iOS customer apps and a responsive website with core feature parity are required. The brief also covers two admin roles and a venue entry scanner. Preserve these obligations in the wider plan.
- **Current pass.** Work only on the selected customer app module. Track website timing as B6. A desktop preview of the mobile app does not satisfy the responsive website requirement. Defer admin and scanner implementation. For the C27 storyboard, show the simulated venue response and matching customer result.
- **Prototype boundary.** Use illustrative data. Simulate OTP, location, inventory, payment, wallet, ticket validation and partner handoffs. Rishi’s deliverables are UX flows, Figma designs, prototypes, components and specifications.
- **Excluded.** Leave out group booking and bill splitting. Keep AI, reviews, advanced loyalty and standalone delivery outside Phase 1 unless separately approved. Keep Best View Auto-Pick, AI mood suggestions and automatic coupon matching out of active screens.

## 4. Decisions and open questions

| Source | Apply this rule |
| --- | --- |
| Company brief, pp. 2–3 | Guest access, optional onboarding, city fallback, contextual OTP, category-specific metadata, seats or admission passes, optional food and transparent pricing. |
| Company brief, pp. 4–6 | Prevent repeated payments. Distinguish confirmation, ticket availability and scan success. Include wallet, reward, gifting, refunds, support and third-party handoffs. |
| Designer workflow | One module at a time. Give each full screen a named URL. Keep review controls outside customer navigation. Use the same components in the prototype and Figma export. |
| Design recommendations | Keep Skip Food prominent. Use inline quantities for GA tiers. Prefer the dark cinematic theme with dark text on green primary buttons. Pair seat colors with labels, outlines and icons. |
| Open decisions | B2 tracker adoption, B3 semantic color, B4 light mode, B5 exact punch position and size, B6 website scheduling and B7 final brand, launch cities, partners and commercial rules. Use labeled mock data and retain pending statuses. |

## 5. Customer app module roadmap

The 34 C IDs are requirement groups. The 40 customer paths and five system or review entries in V1.3 describe planned navigation. They do not imply completed screens.

| Module | Coverage | Requirement groups | Customer paths |
| --- | --- | --- | ---: |
| M1 | Guest entry, optional login and city | C01–C03 | 7 |
| M2 | Discovery, search and profile | C04–C10 | 7 |
| M3 | Show, seat and pass selection | C11–C14 | 5 |
| M4 | Food and cafeteria | C15–C16 | 2 |
| M5 | Summary, checkout, confirmation, wallet and rewards | C17–C25 | 10 |
| M6 | Tickets, punch, bookings, gifts, refunds and help | C26–C32 | 7 |
| M7 | Directions and cab handoff | C33–C34 | 2 |

Use `docs/project-plan/screen-route-registry.md` for path patterns, fixture URLs and allowed states. Preserve `/`, `*`, `/screen-directory`, `/prototype` and `/figma-export`. Keep review pages out of production navigation. Keep sensitive data out of paths, query strings and browser history. Check direct access, reload, invalid IDs, Back and Forward when implementation is approved.

## 6. Module 01 · Guest Entry & City Setup

### Objective

Let a new customer enter HuntMyShow, understand the product quickly,
browse without an account and set a relevant city with minimal friction.

### Requirement mapping

-   **C01 Splash / entry** covers the brand splash, optional onboarding, guest
    browsing, entry to city selection or home.
-   **C02 Login / sign-up** covers mobile number, OTP, resend, validation,
    invalid or expired OTP and a login gate at checkout.
-   **C03 City selection** includes popular cities, city search, manual
    selection, change city and location-permission fallback.

### Proposed guest journey

```mermaid
flowchart TD
    Launch["Splash"] --> Saved{"Saved city available?"}
    Saved -->|Yes| Home["Home placeholder"]
    Saved -->|No| Entry["Guest entry after optional onboarding"]
    Entry --> Choice{"Choose city method"}
    Choice -->|Manual| Search["Search or choose a city"]
    Choice -->|Location| Detect{"Can detect city?"}
    Detect -->|Denied or unavailable| Search
    Detect -->|Yes| Suggest["Review suggested city"]
    Suggest -->|Change| Search
    Suggest -->|Confirm| Save["Save selected city"]
    Search -->|No results| Clear["Clear search or try again"]
    Clear --> Search
    Search -->|Select| Save
    Save --> Home
```

### Screen and state mapping

| Case | Named path or proposed review state | Expected outcome |
| --- | --- | --- |
| C01-A | `/splash` | Return to Home with the saved city, otherwise continue to optional onboarding or guest entry. |
| C01-B | `/onboarding` | Show only if useful. Skip from any slide. |
| C01-C | `/guest-entry` | Primary action “Explore as Guest”. Sign-in is optional. |
| C03-A | `/location-permission` | Offer “Use my location” and “Choose city manually” immediately. |
| C03-B | `/select-city` | Display sample popular cities and a searchable list. |
| C03-C | `/select-city?state=empty` | Show “No cities found” and “Clear search”. Test matching results as a separate case. |
| C03-D | `/select-city?state=selected` | Confirm or change the suggested city where needed. |
| C02-A | `/login` | Open by choice or when a protected action requests login. Use mock data. |
| C02-B | `/verify-otp` | Support invalid and expired codes, resend timer, rate limits and cancellation. |

Use `/home` only as a minimal transition placeholder while M2 is unapproved. For checkout, return to the saved draft on OTP cancellation. Recheck the remaining hold after successful verification and before continuing. Keep any return path local and validated.

### Module 01 interaction and state rules

-   Splash must not become a long blocking screen.
-   Onboarding can be skipped at any point.
-   Guest entry must remain visible and understandable.
-   Explain why location helps and let the customer skip it.
-   If permission is denied, show manual city selection immediately.
-   If GPS/location is unavailable, show manual city selection.
-   City search supports partial text and a clear empty/no-results
    state.
-   The selected city must be visible and changeable later from
    discovery.
-   Do not assume the launch city list. Use clearly labelled
    illustrative sample cities until the founder confirms launch cities.
-   Do not claim real geolocation in a static prototype. Simulate
    permission and city-detection states.
-   If the customer chooses Login, show mobile number and OTP screens as
    prototype interactions only. No real OTP integration.
-   Allow guests to browse and prompt for login at checkout.

### Module 01 acceptance checklist

-   [ ] User can enter as guest without signing in.
-   [ ] Onboarding is optional and skippable.
-   [ ] Location permission is contextual and optional.
-   [ ] Denied/unavailable location has a manual city fallback.
-   [ ] Popular cities and city search are represented.
-   [ ] No-results and selected-city states are designed.
-   [ ] City can be changed later.
-   [ ] Login/OTP is deferred until user choice or checkout gate.
-   [ ] Prototype uses mock interactions and does not claim live
    location/OTP integration.

## 7. Flow design rules for all remaining modules

### Discovery

-   Home should expose city, search, Movies, Events and category
    navigation.
-   Keep movie discovery and broader event discovery distinct but
    consistent.
-   Use category-specific metadata and card patterns.
-   Mark mock/sample content as illustrative.
-   Ads and promotional banners must be visually distinguishable from
    organic content.

### Booking, food and payment

- **C11–C14.** Seated shows use quantity followed by the seat map. For general admission, pick the slot and select the tier and quantity together using the same cap. Do not ask twice. Show unavailable, sold-out and expired-hold recovery.
- **C15–C16.** Bypass food if no venue menu exists. Otherwise offer a visible “Skip Food” action. Handle variants, quantity, subtotal, stock and changes to price.
- **C17–C19.** Itemize tickets, food, fees, taxes, discounts and payable total. Preserve selections across edits and OTP. Show the remaining hold, offer terms and eligibility. Avoid duplicate gateway offers.
- **C20.** Keep “Payment received, booking pending” distinct from confirmed. Disable duplicate payment during unresolved attempts. Retain an opaque mock reference across Back and refresh. Show “Check status”, “My Bookings” and “Get help”. Recheck status before retry. A confirmed failure with a valid hold can return to checkout. An expired hold after a confirmed failure returns to slot selection. Never reset the timer on refresh.
- **C21–C25.** Show the booking ID, receipt, food summary, digital ticket link and eligible actions on confirmation. Keep wallet cash, promotional benefits and earned coupons distinct. Show recharge history, pending and failed states, insufficient funds and recovery. Leave split tender, limits and discounts unconfirmed.

### Ticket, gifting and recovery

- **C26–C27.** Show the readable 3D ticket and QR after booking confirmation, before scanning. A confirmed valid scan consumes one admission. Keep the QR and essential details legible. Use a static used state for reduced motion. An invalid, expired, wrong-show, cancelled or already-used result must never trigger a fresh punch. Exact geometry remains B5.
- **C28.** Proposed addition to the registry and inventory — show a “Pending verification” card with its reference, latest status, Check status and Help. Keep this separate from valid tickets. Do not issue a QR while a booking remains unresolved. Provide an unavailable state and a guest sign-in prompt.
- **C29–C30.** Review eligible tickets and recipient details before sending. Handle pending, failed, accepted, declined and expired claims. On acceptance revoke sender access. Keep transfer timing and eligibility provisional.
- **C31–C32.** Show cancellation eligibility, itemized refund, confirmation and pending, completed, failed or unavailable states. Provide booking-linked support, lost ticket and gifting help, and policy access.
- **C33–C34.** Offer Google Maps directions with a copyable address and permission fallback. Explain the third-party cab handoff, prefill the destination and show unavailable-provider recovery. Keep providers illustrative.

## 8. UX quality checklist

- Show a clear primary action on each screen, with keyboard focus and comfortable touch targets.
- Explain irreversible actions. Preserve context on Back and during recovery.
- Use readable prices, explicit states and non-color cues. Respect reduced motion.
- Test a successful path and a realistic failure for each flow. Record skipped checks honestly.
- Keep case IDs stable. Label prototype fixtures and preserve long content in handoff frames.

## 9. Antigravity master prompt for each module

Use the following as a writing template. Replace every bracketed field
with the selected module’s actual details before sending the prompt.
When only planning is requested, deliver the prompt without starting a build.

```text
Only after explicit Gate 5 approval, prototype HuntMyShow Customer App, [module number and name],
covering [screen IDs]. Start from the existing project and reuse approved
components. Keep other modules and existing approved screens intact.

CUSTOMER AND DECISIONS
[Target user, situation, main problem, solution, success criterion]
[Requirements and source IDs, approved choices, provisional assumptions,
open PM decisions and exclusions]

STRUCTURE AND BEHAVIOUR
[IA tree with entry, hierarchy, navigation, back behaviour and exits]
[Main journey, alternatives and recovery paths]
[DFD with labelled data flows, actors, processes, mock services and stores]
[Screen inventory with ID, state, trigger, content hierarchy, exact copy,
validation, CTAs, next state and recovery]
[Shared component names, variants, tokens, fonts, icons, imagery, viewport,
spacing, accessibility rules and approved or provisional design choices]

BUILD TWO VIEWS FROM ONE IMPLEMENTATION
Use the same components, tokens, assets and sample data for both views.
Keep a list of cases with a stable ID, screen, state, data and any open
overlay. Supply a direct URL for each view. Use the planned review routes /prototype
and /figma-export. Keep review controls outside customer screens.

1. Prototype View
   Make the mobile-first journey clickable. Connect controls, back,
   dismiss, validation, retry and context restoration. Include a way to
   reset the demo and choose simulated outcomes. Respect reduced motion.
   Use local illustrative data only. Simulate device permissions, OTP,
   inventory, payment, maps and scanning where applicable. Never request
   real credentials or initiate a real transaction.

2. Figma Export View
   Render each required screen and state as a separate, stable HTML
   artboard. Group by journey and order by ID. Label the outside of each
   artboard with module / screen ID / state. Include each required popup,
   dialog, toast and bottom sheet open over its correct parent. Keep each
   overlay contained within its own artboard. Include loading, empty,
   error, disabled, success and permission states wherever applicable.
   Show all selected cases at once without clicks, hover or scrolling to
   trigger rendering. For a large module allow smaller groups by screen ID.
   Freeze timers and transitions. Wait for fonts and images. Remove debug
   chrome, browser mockups and unrelated controls. Preserve editable text
   and normal HTML layout. Avoid full-screen screenshots or canvas-only UI.
   Use the agreed mobile width at 1:1 scale. Show long content in full
   without clipping and include a separate viewport example when sticky
   controls affect the experience. Keep styles aligned with Prototype View.

CHECKS AND OUTPUT
[Scenario-specific tests, expected outcomes and accessibility checks]
Compare the list of cases with the rendered export artboards. Report missing
or duplicate IDs, broken actions, overflow and differences between views.
Return both view URLs, the state inventory, test results, simulated
behaviour, unresolved decisions and limitations. Do not claim Figma import
or verification unless it has actually happened.
```

### Worked example for Module 01 · City selection

**Goal** — A guest can reach local listings even when location access is
unavailable. A manual city choice must remain available.

**IA and navigation** — Guest entry → location explanation → detected city
or manual picker → search and selection → Home. Treat Home as the next
module’s entry point. Keep optional login separate from this journey.

**Data flow** — The following example uses local mock data. It describes
data movement separately from the navigation above.

```mermaid
flowchart TD
    Guest[Guest] -->|Location choice| Resolve[Resolve city]
    Device[Mock location service] -->|City or unavailable| Resolve
    Resolve -->|City suggestion or manual fallback| Guest
    Guest -->|Search text| Search[Filter cities]
    Cities[(Sample city list)] -->|City names| Search
    Search -->|Matches or empty result| Guest
    Guest -->|Chosen city| Select[Set active city]
    Select -->|City ID| Session[(Demo session)]
    Session -->|Active city ID| Home[Home entry]
```

**Example export cases** — These are illustrative state labels for C03.
Keep the complete module inventory from section 6 when building Module 01.

| Screen and state | Trigger | Expected result |
| --- | --- | --- |
| C03-A / Explain | Guest enters city setup | Offer “Use my location” and “Choose city manually”. |
| C03-B / Manual | Permission denied or GPS unavailable | Show search and popular cities immediately. No permission loop. |
| C03-C / Matches | Type “Mad” using sample data | Show “Madurai” as a selectable example. |
| C03-C / Empty | Enter an unmatched search | Show “No cities found” with “Clear search”. Clearing restores the list. |
| C03-D / Confirm | Confirmation needed after detection | Allow confirmation or a change. Pass the selected city to Home. |

**Test** — Deny location, search with a typo, clear the query, select
Madurai and continue as a guest. Verify the selected city reaches Home
without an OTP prompt. Compare each step with its export case. Madurai is
illustrative and does not imply launch availability.

## 10. html.to.design import and Figma handoff

Use the designer’s html.to.design workflow. First capture one representative
screen and one difficult state, such as a sheet over a long list. Check
the imported result before capturing the remaining artboards in batches.
Keep project data private and use only approved mock assets and content.

- [ ] Compare the imported frame list with the module’s screen and state
      IDs. Check for missing, duplicated, cut-off or overlapping screens.
- [ ] Compare text, font weight, line breaks, colors, icons, image crops,
      spacing, safe areas and overlay placement against Figma Export View.
- [ ] Check that text is editable, layers are named, nested Auto Layout
      resizes correctly and pinned actions stay reachable.
- [ ] Verify component instances, variants, styles and variable bindings.
      Reconnect shared components where needed. Check prototype links and
      transitions separately. Do not assume these survived HTML import.
- [ ] Test the main journey and one recovery path. Compare the result with
      the expected copy, navigation, retained selections and accessibility.
- [ ] For repeated issues, change the shared component or export layout,
      then recapture only the affected cases. Preserve reviewed Figma edits.

**Handoff for each module** — Deliver the problem and decision summary,
requirement mapping, IA, journey and DFD, screen and state inventory, copy,
component specifications, the completed Antigravity prompt, both view links
when built, import checks, developer notes and open decisions. Distinguish
planned, built, imported and verified work in the status report. Keep
untested items open. Do not mark a module complete from the prompt alone.
