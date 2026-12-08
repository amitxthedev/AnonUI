---
name: interaction-and-motion-design
description: Design purposeful motion and interaction patterns for AnonUI. Use for hover/focus/transition/micro-interaction decisions and implementation.
---

# Interaction and Motion Design

## When to Use
- Defining hover/press/focus feedback, transitions, micro-interactions, overlays, or page/section motion.

## Workflow
1. Research motion patterns in references (timing, easing, choreography, purpose).
2. Identify where motion improves comprehension/feedback (not decoration).
3. Propose motion tokens/patterns (duration, easing, distance, properties).
4. Get founder approval before system-wide adoption.
5. Implement with CSS/JS only as needed; keep it simple.
6. Verify in browser: smoothness, timing, interruptibility, reduced-motion behavior.
7. Document in `design-system/motion/` and component docs.

## Motion Principles
- Purposeful: communicates state, hierarchy, or spatial change.
- Fast and clear: no sluggish UI.
- Consistent: similar actions use similar motion.
- Accessible: respect `prefers-reduced-motion`; provide non-motion clarity.

## Quality Criteria
- No animation-only meaning (state must also be visible without motion).
- Avoid layout-jank and excessive properties.
- Test hover, keyboard focus, open/close, loading, and transitions.
- Do not add motion just to look impressive.

## Output
- Motion tokens, interaction patterns, and verified component behaviors.
