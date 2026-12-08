---
name: component-engineering
description: Build and refine AnonUI components one at a time. Use for component research, variants, implementation, states, accessibility, and documentation.
---

# Component Engineering

## When to Use
- Designing or implementing any AnonUI component (button, card, nav, form, overlay, etc.).

## Mandatory Workflow
1. Research professional implementations.
2. Compare approaches.
3. Analyze strengths/weaknesses/opportunities.
4. Propose original AnonUI directions.
5. Get founder approval.
6. Implement selected direction.
7. Visual review in browser (when available).
8. Refine based on feedback.
9. Document rules.
10. Add to library.

## Implementation Rules
- Inspect project environment before technical assumptions.
- Prefer React + JavaScript (not TS), Tailwind CSS, Lucide React where appropriate, official shadcn/ui where appropriate.
- Build reusable components; avoid page-specific hacks.
- No unnecessary dependencies.
- Do not copy third-party source without license check.

## Required Component Spec
- Variants and sizes
- Anatomy/structure
- State matrix (default/hover/focus/active/disabled/loading/error as relevant)
- Accessibility (semantics, keyboard, ARIA, labels)
- Responsive behavior
- Usage (when to use / avoid)
- Token usage (type/color/space/radius/shadow/motion)

## Quality Criteria
- Matches approved direction.
- Clear hierarchy and proportions.
- Consistent with AnonUI foundations.
- Verified by rendered inspection when possible.

## Output
- Component code (when codebase exists), docs, examples, and decision record.
