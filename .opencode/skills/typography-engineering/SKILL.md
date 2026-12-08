---
name: typography-engineering
description: Research and define AnonUI typography foundations and text components. Use for font discovery, type scales, hierarchy, and readability decisions.
---

# Typography Engineering

## When to Use
- Defining fonts, type scale, heading/body styles, labels/captions, or typography tokens.

## Workflow
1. Research typography approaches in selected references (product sites + design systems).
2. Document observations: font families, scale, weights, line-height, tracking, hierarchy, responsive behavior.
3. Propose 2-3 AnonUI typography directions (tone, font pairing, scale logic) with tradeoffs.
4. Wait for founder approval before finalizing tokens.
5. Implement approved tokens/styles in code (when codebase exists).
6. Verify rendered output in browser (hierarchy, readability, spacing, responsive).
7. Record approved rules in `design-system/typography/` and `DESIGN_DECISIONS.md`.

## What to Define
- Font roles (display/heading/body/mono if needed)
- Type scale (names, sizes, line-heights, weights, tracking)
- Hierarchy rules (when to use display vs h1/h2/body/label/caption)
- Responsive type behavior
- Link/text emphasis rules

## Quality Criteria
- Readability first; style supports identity.
- Clear hierarchy with consistent rhythm.
- Avoid too many sizes/weights.
- Check real rendering (not just CSS values).

## Output
- Typography research notes, approved scale/tokens, and usage guidelines.
