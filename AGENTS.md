---
description: Repository rule — always auto-commit and push completed changes to demo-huntmyshow
---

# HuntMyShow Workspace Rules

## 1. Always Auto-Commit & Push

After completing any requested change in this repository (`Suriyarishi/demo-huntmyshow`), automatically commit and push to `demo-huntmyshow main`:

1. Verify applicable checks pass first (e.g., XML/doc/route audit during planning; build/lint checks once implementation starts).
2. Inspect `git status -s` and ensure **no** secrets, tokens, `.env` files, credentials, `node_modules/`, build caches, or unrelated temporary files are staged.
3. Stage changes cleanly (`git add -A`), commit with a concise descriptive message summarizing the change, and push to `demo-huntmyshow main` (`GIT_TERMINAL_PROMPT=0 git push demo-huntmyshow main`).
4. Verify the remote commit hash matches local `HEAD` and report the commit SHA in the response.

### Safety Exceptions
- **Never** force-push (`--force`, `--force-with-lease`) or rewrite pushed history.
- If the user explicitly says "do not push" / "local only" for a specific turn, honor that override for that turn only.
- If push fails (offline, auth, or remote diverged), stop and report the exact git error — never bypass checks or discard commits.
- Always respect project scope rules (single approved module at a time; never claim unimplemented work is complete).

## 2. Visual Design Reference & Active UI Standards

When designing or refining any HuntMyShow Customer App screen (`M1–M7`), apply these standing preferences:

1. **Visual Inspiration Benchmark (Layout & Craft Only):**
   - Pinterest reference search: `https://in.pinterest.com/search/pins/?q=movie%20ticket%20booking%20mobile%20app%20screens&rs=typed`
   - Use strictly for **layout rhythm, whitespace, card proportions, typography hierarchy, ticket-stub presentation, and mobile booking UX patterns** — **never** copy copyrighted images, external photos, competitor logos, or non-HuntMyShow color palettes (keep all assets original custom SVGs).
   - *Note:* If Pinterest blocks unauthenticated access or requires login/anti-bot verification, do **not** bypass it or claim to have viewed pins; ask the user for screenshots of preferred pins if direct visual inspection is needed.
2. **Locked Active Visual Direction (User-Confirmed, 18 Dec 2026):**
   - **Always White / Light Mode (`#FFFFFF` canvas, `color-scheme: light`)** — no dark-mode override.
   - **Android Mobile Frame** — centered punch-hole front camera status bar (`9:41`, Wi-Fi, Signal, Battery), bottom gesture pill, and graphite desktop bezel (`>= 520px`); full-bleed `#FFFFFF` on real phones (`< 520px`).
   - **Brand & Contrast Rules:** `#04BB49` primary CTA fill with **mandatory `#090A0F` dark ink** (`7.73:1`, never white text on green); `#027A30` accessible emerald text/links on `#FFFFFF` (`5.48:1`); light neutral `#F4F6F9` surfaces & `#E2E8F0` / `#CBD5E1` borders.
   - **Cohesive Light-Theme Vector SVGs:** Clean white/pastel mint/soft amber/soft lavender editorial vectors synced to `#FFFFFF` — avoid heavy dark navy/black illustration blocks on white backgrounds.
