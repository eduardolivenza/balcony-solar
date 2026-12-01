---
name: session-log
description: Record what was done in this session in docs/PROGRESS.md and any decisions in docs/DECISIONS.md. Use at the end of a work session, when the user says "log this", "update progress", "wrap up", or before switching to a different task.
---

# Session log

1. **Collect facts from this session only:** files changed, commands run and their results (check and build output), what was verified vs. left unverified. Don't log anything you didn't do or check.
2. **`docs/PROGRESS.md`:**
   - Add a new entry at the top of **Sessions**: `### YYYY-MM-DD: short title`, followed by bullets.
   - Update the **Status at a glance** table (✅ / 🟡 in progress / ❌).
   - Re-order or tick off **Next steps**.
3. **`docs/DECISIONS.md`:** append an entry for any choice that future sessions shouldn't silently reverse (tech, niche, legal, pricing assumptions), using date · decision · why · alternatives. Mark unverified external facts with "— unverified, from training".
4. If structure, commands or rules changed, update `CLAUDE.md` too.
5. Show the user a short summary of what was logged.
