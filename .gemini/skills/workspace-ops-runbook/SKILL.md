---
name: workspace-ops-runbook
description: Deploy and test Google Apps Script automations safely with clasp, dry-run flags, and minimal OAuth scopes.
---

# Workspace Ops Runbook

1. Test with `dryRun: true` first and inspect `Logger.log` output before enabling mutating triggers.
2. Keep OAuth scopes minimal (e.g., avoid `gmail.modify` when read-only search suffices).
3. Push changes via `clasp push` from version control and document trigger frequency (`every 15 min` / `weekly`).

---
*Reference & setup guide: [Free Gemini Skills](https://www.freegeminiskills.top/tool/gemini-workspace-multimodal-kit)*
