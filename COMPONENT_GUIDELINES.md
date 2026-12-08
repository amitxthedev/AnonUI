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

## Registry-Driven Publishing (Required)

All component metadata must live in `studio/src/design-system/registry/componentRegistry.js` (single source of truth).
Category metadata lives in `studio/src/design-system/registry/categoryRegistry.js`. Static/global site links live in `studio/src/design-system/registry/siteLinks.js`. Derived views come from `studio/src/design-system/registry/selectors.js`.

### To add a new component (normal workflow)

1. **Create the implementation/demo page** in `studio/src/pages/YourComponent.jsx` (or the component implementation location used by the page).
2. **Add one registry entry** in `studio/src/design-system/registry/componentRegistry.js` with:
   - `name`, `slug`, `category`, `description`
   - `icon` (Lucide icon reference)
   - `page` (imported page/component reference)
   - `status` (`draft` | `experimental` | `approved` | `deprecated`)
   - `visibility` (`public` | `hidden`)
   - `order`, `keywords`
   - `docs` (`path`)
   - `install` metadata (`installable`, `package`, `registryId`, dependencies)
   - optional `preview` metadata (`featured`, `featuredOrder`, `previewKey`)
3. **Only if needed:** add a handcrafted landing preview slot in `studio/src/components/ComponentsPreview.jsx` keyed by `previewKey`/slug (preview visuals remain optional/custom).

No manual updates should be needed for routes, sidebar navigation, footer category links, search, category counts, or related-component lists.

### Visibility rules

- `approved` + `public`: visible in public navigation/search/footer/listings.
- `experimental`/`draft`/`deprecated` + `public`: discoverable in development environment, excluded from public listings by default.
- `hidden`: excluded unless explicitly handled.
- Installation commands must not be shown unless `install.installable` is true.
