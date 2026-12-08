# ANONUI Initial Research Plan

**Status:** Proposed (awaiting founder approval)  
**Date:** 2026-12-08

## Objective

Start with a focused research pass that informs AnonUI's first design decisions (foundations + one core component), instead of shallowly scanning everything.

## Proposed First Research Targets (pick 1 track)

### Track A — Foundations-first (recommended if we start with design language)
Inspect how top systems define tokens and visual language:
1. **shadcn/ui** (component patterns + pragmatic token approach)
2. **Radix Themes / Radix Primitives docs** (accessibility, primitives, composability)
3. **Vercel / Geist** (modern product visual restraint, typography/spacing feel)
4. **Material Design 3** (token/system rigor, states, accessibility)

**Why:** gives strong signal for typography/color/spacing/radius/shadow/motion decisions before components.

### Track B — Component-first: Buttons (recommended if we want an early component win)
Inspect button systems across:
1. **shadcn/ui** (variants/sizes/states)
2. **Radix Themes** (button API/variants)
3. **Material Design 3** (state layers/accessibility)
4. **Linear** (product polish/interaction feel, observed visually)

**Why:** buttons expose typography, spacing, radius, color, focus, motion, and hierarchy quickly.

### Track C — Product identity / visual direction
Inspect product sites for visual identity and layout discipline:
1. **Linear**
2. **Stripe**
3. **Vercel**
4. **Raycast**

**Why:** useful for AnonUI personality, but less concrete for component tokens than A/B.

## Suggested Sequence (after founder picks track)

1. Confirm target list (3-5 references max for first pass).
2. Inspect each reference with browser screenshots + notes.
3. Create per-reference reports in `research/competitors/`.
4. Create one comparison matrix in `research/comparisons/`.
5. Synthesize AnonUI opportunities (not copies) in `research/findings/`.
6. Present 2-3 original AnonUI directions for the chosen area.
7. Wait for founder decision.

## First Pass Deliverable (proposed)

- 3-5 competitor/reference reports
- 1 comparison matrix
- 1 findings summary with "adopt / avoid / explore" ideas
- 2-3 AnonUI design directions for founder approval

## Questions for Founder (to decide next step)

1. Which track do you want first: **A (foundations)**, **B (buttons)**, or **C (visual direction)**?
2. Should the first pass prioritize **component libraries/design systems** or **product websites**?
3. Any references you want included or excluded?
4. Is there a specific AnonUI personality you already want (e.g. technical, editorial, calm, bold, utilitarian)?
