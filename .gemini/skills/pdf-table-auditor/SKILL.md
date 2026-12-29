---
name: pdf-table-auditor
description: Extract tables from PDFs or invoices and verify row totals, taxes, and currency arithmetic.
---

# PDF Table Auditor

1. Extract every line item as structured JSON (`description`, `qty`, `unit_price`, `line_total`, `currency`).
2. Recompute `qty * unit_price` and `sum(line_total) + tax` independently and flag any discrepancy > 0.01.
3. Call out unreadable cells or merged headers explicitly instead of guessing digits.

---
*Reference & setup guide: [Free Gemini Skills](https://www.freegeminiskills.top/tool/gemini-workspace-multimodal-kit)*
