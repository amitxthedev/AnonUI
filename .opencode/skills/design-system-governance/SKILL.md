---
name: design-system-governance
description: Govern AnonUI design decisions, documentation, and consistency. Use when recording approvals, managing scope of rules, and preventing design drift.
---

# Design System Governance

## When to Use
- Recording decisions, updating docs, checking consistency, or deciding whether feedback becomes a global rule.

## Workflow
1. Identify the decision and scope (component-only vs system-wide).
2. Check existing records (`DESIGN_DECISIONS.md`, `DESIGN_PRINCIPLES.md`, `COMPONENT_GUIDELINES.md`, `docs/design-system/*`).
3. If conflict exists, surface it and ask founder for direction.
4. Record status accurately (Researching/Proposed/Experimental/Awaiting approval/Approved/Implemented/Verified).
5. Only mark Approved when founder explicitly approves.
6. When feedback may affect approved components, report impact and ask before broad rollout.

## Governance Rules
- Founder is final decision-maker.
- No silent overwrites of approved decisions.
- Component-specific preference != global rule unless approved as global.
- Every reusable rule needs documentation (what, why, where used).

## Quality Criteria
- Docs match actual implementation.
- Decisions are traceable (date, scope, rationale).
- Proposals are clearly labeled as proposals.

## Output
- Updated decision logs, principles/guidelines, and consistent system docs.
