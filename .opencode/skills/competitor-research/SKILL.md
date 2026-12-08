---
name: competitor-research
description: Research professional UI libraries, design systems, and product websites for AnonUI. Use when inspecting references, capturing evidence, and producing competitor reports.
---

# Competitor Research

## When to Use
- Starting research on a reference product/library/design system.
- Collecting evidence for a component or foundation decision.

## Workflow
1. Confirm the research question (what are we learning?).
2. Gather primary sources: official site, docs, component pages, GitHub repo (if public).
3. Use browser tools to inspect real pages; capture screenshots when useful.
4. Record only observed facts. Mark unknown/blocked items clearly.
5. Write report to `research/competitors/<name>.md` using the template in `COMPETITOR_ANALYSIS.md`.
6. Save screenshots under `research/screenshots/<name>/` (or document path).
7. Update `COMPETITOR_ANALYSIS.md` status and date.

## What to Capture
- Visual identity, typography, color roles, spacing/layout
- Component architecture/variants/sizes/states
- Navigation, forms, icons, borders/shadows, motion
- Responsive behavior and accessibility signals
- Documentation quality / developer experience (for libraries)

## Quality Criteria
- Every claim has evidence (URL + observation; screenshot when possible).
- No invented features or guessed implementation details.
- Separate observation vs interpretation vs AnonUI idea.
- Include date inspected and access status.

## Output
- Per-reference report + screenshot evidence + index update.
