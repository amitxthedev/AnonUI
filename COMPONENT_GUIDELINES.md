# ANONUI Component Guidelines

**Status:** Initial scaffold (no component standards approved yet)

## Purpose

Define how AnonUI components are researched, designed, built, documented, and approved.

## Component Lifecycle (Mandatory)

1. **Research** — inspect how professional products implement the component.
2. **Comparison** — compare approaches and variants.
3. **Analysis** — document strengths, weaknesses, opportunities.
4. **Design proposals** — propose original AnonUI directions (with tradeoffs).
5. **Approval** — founder selects direction. No silent finalization.
6. **Implementation** — build the selected direction.
7. **Visual review** — render and inspect screenshots when tools are available.
8. **Refinement** — apply founder feedback.
9. **Documentation** — record rules, variants, states, tokens.
10. **Library** — add to reusable library with examples.

## Required Deliverables Per Component

- Research notes (sources + observed patterns)
- Variant map (which variants exist and why)
- Size scale (where appropriate)
- State matrix (default, hover, focus, active, disabled, loading/error where relevant)
- Accessibility notes (semantics, keyboard, ARIA, contrast, focus)
- Responsive behavior notes
- Usage guidance (use / avoid)
- Implementation reference (file paths)
- Visual verification record (what was inspected; screenshots when available)

## Quality Criteria

- Clear visual hierarchy and purpose
- Consistent with approved AnonUI foundations/tokens
- Accessible and keyboard operable
- Responsive without overflow/breakage
- Interaction states are deliberate and visible
- No unnecessary visual noise
- No copied third-party source without license check

## Naming / Structure (Proposed)

- Keep components modular and reusable.
- Prefer composable primitives over page-specific one-offs.
- Co-locate component docs/examples with component implementation when the codebase exists.
- Document token usage (color/spacing/type/radius/motion) for every approved component.

## Current Component Status

No components approved or implemented yet.
