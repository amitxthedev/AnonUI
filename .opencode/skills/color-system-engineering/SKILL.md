---
name: color-system-engineering
description: Research and define AnonUI color tokens, themes, and semantic color usage. Use for palette, surfaces, text, borders, and state colors.
---

# Color System Engineering

## When to Use
- Defining palette, semantic tokens, light/dark themes, or component color usage.

## Workflow
1. Research color systems from references (token structure, neutrals, accents, semantic roles).
2. Document observed patterns: palette depth, contrast strategy, surface layering, borders, state colors.
3. Propose AnonUI color directions (tone + token model) with accessibility implications.
4. Wait for founder approval.
5. Define tokens (primitives + semantic roles) and usage rules.
6. Verify contrast/readability and state clarity in rendered UI.
7. Record in `design-system/colors/` and `DESIGN_DECISIONS.md`.

## What to Define
- Primary/secondary/neutral palettes
- Background/surface/elevated surfaces
- Text/subtle text/inverse text
- Border/divider/focus colors
- Semantic colors (success/warning/error/info)
- Light/dark theme mapping (if approved)

## Quality Criteria
- Semantic roles are clear and reusable.
- Contrast is sufficient for text and interactive states.
- Avoid decorative color noise.
- Tokens support components consistently (buttons, forms, alerts, etc.).

## Output
- Token map, theme rules, contrast notes, and approved palette documentation.
