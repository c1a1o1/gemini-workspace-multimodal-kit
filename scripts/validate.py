#!/usr/bin/env python3
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def check_balanced_braces(rel):
    with open(os.path.join(ROOT, rel), "r", encoding="utf-8") as f:
        txt = f.read()
    assert "function " in txt, f"{rel} has no function declaration"
    depth = 0
    for ch in txt:
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            assert depth >= 0, f"{rel} unmatched closing brace"
    assert depth == 0, f"{rel} unclosed brace (depth={depth})"


def main():
    with open(os.path.join(ROOT, "gemini-extension.json"), "r", encoding="utf-8") as f:
        ext = json.load(f)
    for k in ("name", "version", "description", "contextFileName"):
        assert ext.get(k), f"Missing {k}"

    for gs in [
        "apps-script/gmail-vip-triage.gs",
        "apps-script/sheets-kpi-digest.gs",
        "apps-script/docs-meeting-action-extractor.gs",
    ]:
        check_balanced_braces(gs)

    for s in [
        ".gemini/skills/pdf-table-auditor/SKILL.md",
        ".gemini/skills/video-bug-repro-triage/SKILL.md",
        ".gemini/skills/workspace-ops-runbook/SKILL.md",
    ]:
        with open(os.path.join(ROOT, s), "r", encoding="utf-8") as f:
            txt = f.read()
        m = re.match(r"^---\n(.*?)\n---\n", txt, re.S)
        assert m and "name:" in m.group(1) and "description:" in m.group(1), f"Bad frontmatter: {s}"

    print("gemini-workspace-multimodal-kit: ALL CHECKS PASSED")


if __name__ == "__main__":
    main()
