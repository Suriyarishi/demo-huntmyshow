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
