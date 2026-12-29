# Gemini Workspace & Multimodal Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Validator](https://img.shields.io/badge/self--test-python%20scripts%2Fvalidate.py-blue)](#verify)

A **compositional Gemini Workspace & Multimodal kit** pairing three real, runnable Google Apps Script automations (Gmail VIP labeler, Sheets WoW KPI digest, Docs action-item extractor) with three Gemini CLI multimodal `SKILL.md` playbooks.

> Curated alongside the [Free Gemini Skills Directory](https://www.freegeminiskills.top) — explore verified Gemini CLI skills, Workspace scripts, and multimodal workflows.

## What's Inside

| Component | Path | Problem Solved |
|---|---|---|
| Extension Manifest | [`gemini-extension.json`](gemini-extension.json) | Valid Gemini CLI extension manifest |
| Gmail VIP Triage (Apps Script) | [`apps-script/gmail-vip-triage.gs`](apps-script/gmail-vip-triage.gs) | Labels unread threads from VIP domains/senders (`VIP-Escalation`) |
| Sheets KPI Digest (Apps Script) | [`apps-script/sheets-kpi-digest.gs`](apps-script/sheets-kpi-digest.gs) | Computes week-over-week KPI deltas and writes a `Digest` tab |
| Docs Action Extractor (Apps Script) | [`apps-script/docs-meeting-action-extractor.gs`](apps-script/docs-meeting-action-extractor.gs) | Extracts `ACTION:` / `[ ]` tasks from a Google Doc into a summary table |
| PDF Table Auditor Skill | [`.gemini/skills/pdf-table-auditor/SKILL.md`](.gemini/skills/pdf-table-auditor/SKILL.md) | Multimodal invoice/table extraction with arithmetic reconciliation |
| Video Bug Repro Skill | [`.gemini/skills/video-bug-repro-triage/SKILL.md`](.gemini/skills/video-bug-repro-triage/SKILL.md) | Converts screen recordings into timestamped repro steps & hypotheses |
| Workspace Ops Runbook | [`.gemini/skills/workspace-ops-runbook/SKILL.md`](.gemini/skills/workspace-ops-runbook/SKILL.md) | Safe `clasp` deployment, least-privilege scopes, and trigger setup |

## Quick Install

```bash
gemini extensions install https://github.com/c1a1o1/gemini-workspace-multimodal-kit
```

Or validate locally:

```bash
git clone https://github.com/c1a1o1/gemini-workspace-multimodal-kit.git
cd gemini-workspace-multimodal-kit
python3 scripts/validate.py
```
