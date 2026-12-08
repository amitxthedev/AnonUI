---
name: visual-quality-control
description: Perform real visual QA on AnonUI components and sections. Use after implementation or refinement to catch hierarchy, spacing, responsive, and interaction issues.
---

# Visual Quality Control

## When to Use
- After implementing or refining a component/section.
- Before marking work Verified.

## Workflow
1. Render the component/page in browser when available.
2. Capture screenshots at relevant widths (desktop/laptop/tablet/mobile as applicable).
3. Inspect layout, typography, spacing, alignment, contrast, and states.
4. Check interaction states: hover, focus, active, disabled, loading/error (where relevant).
5. Check responsive overflow/wrapping and content stress cases.
6. Report issues with concrete observations and file references.
7. Only claim checks that were actually performed.

## Checklist
- Visual hierarchy is clear
- Type scale/weight/line-height feel consistent
- Spacing rhythm is consistent
- Alignment is clean (edges/baselines/optical)
- Contrast/readability adequate
- Borders/shadows/radius consistent with rules
- Focus visible for keyboard users
- No clipping/overflow/regressions

## Quality Criteria
- Evidence-based QA (screenshots/observed behavior).
- No fabricated testing.
- Distinguish bugs from design suggestions.

## Output
- QA findings, screenshot evidence, and verification notes.
