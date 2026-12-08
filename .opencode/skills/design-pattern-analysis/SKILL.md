---
name: design-pattern-analysis
description: Compare UI patterns across references and identify strengths, weaknesses, and original opportunities for AnonUI.
---

# Design Pattern Analysis

## When to Use
- After competitor research, when comparing how multiple products solve the same UI problem.

## Workflow
1. Define the pattern scope (e.g. primary button, pricing card, navbar, form validation).
2. Collect 3-5 reference implementations from `research/competitors/`.
3. Build a comparison matrix in `research/comparisons/<topic>.md`.
4. Evaluate each approach using design-intelligence criteria: hierarchy, typography, spacing, contrast, composition, readability, interaction, accessibility, responsiveness, consistency, distinctiveness, usability.
5. Identify repeated/overused patterns and real tradeoffs.
6. Propose original AnonUI directions (not copies) with pros/cons.
7. Mark proposals as **Proposed** and wait for founder approval.

## Comparison Matrix Columns (suggested)
- Reference
- Variant/structure
- Visual traits (type/spacing/radius/color/shadow)
- States/interaction
- Accessibility/responsive notes
- Strengths
- Weaknesses/risks
- AnonUI takeaway

## Quality Criteria
- Compare like-for-like patterns.
- Avoid "different = good" bias; prefer clarity and usability.
- Call out overused patterns explicitly.
- Recommendations must be evidence-based and labeled as proposals.

## Output
- Comparison report + synthesized findings in `research/findings/<topic>.md`.
