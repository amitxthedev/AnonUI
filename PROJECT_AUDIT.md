# PROJECT_AUDIT.md

**Project:** AnonUI  
**Date:** 2026-12-09  
**Scope:** Audit of existing AnonUI studio/library implementation (post-`5e30bb7`)

## 1. Current Architecture

- **App:** Vite + React 19 + JSX (no TypeScript), Tailwind CSS v4, Motion, Lucide React, React Router.
- **Studio app:** `studio/` (single Vite app). No monorepo package split yet.
- **Routes:** `/` landing, `/components` (redirect to first routable component), `/components/:slug` (canonical docs), `/design-system` and `/design-system/:slug` (legacy/parallel docs routes preserved).
- **Docs UI:** shared docs shell (`App.jsx`) with studio `TopNav` + `SideNav` (registry-driven), responsive mobile "Browse components" toggle.
- **Registry (source of truth):** `studio/src/design-system/registry/componentRegistry.js` + `categoryRegistry.js` + `selectors.js` + `siteLinks.js`.
- **Component docs template:** `studio/src/pages/components/ComponentDocPage.jsx` renders preview, source (`?raw`), copy, deps/install notes, usage/props (where provided), related components.
- **Library source:** `studio/src/library/` (category folders). Demo pages in `studio/src/pages/` consume library components where extracted.
- **QA guardrail:** `studio/scripts/validate-registry.mjs` + npm scripts `validate:registry`, `check`.

## 2. Existing Routes / Surface

| Route | Status | Notes |
|---|---|---|
| `/` | Working | Landing page (preserve unless approved). |
| `/components` | Working | Redirects to first routable entry. |
| `/components/:slug` | Working | Canonical component docs (preview/source/copy). |
| `/design-system/:slug` | Working | Legacy docs route preserved. |
| Unknown routes | Working | Redirect to `/`. |

## 3. Component Inventory (Registry)

Total registered entries: **16**. Approved public: **15**. Experimental: **1**.

| Component | Category | Status | Reusable library source | Preview | Source in docs | Copy | Notes |
|---|---|---|---:|---:|---:|---:|---|
| Typography | foundations | approved | No (foundation docs) | Yes (reference) | No fake source | N/A | Needs design decision before publishable artifact. |
| Icons | foundations | approved | No (foundation docs) | Yes (reference) | No fake source | N/A | Needs icon system decision. |
| Grids | foundations | approved | No (foundation docs) | Yes (reference) | No fake source | N/A | ArchitecturalGrid exists as separate component. |
| Buttons | components | approved | Yes | Yes | Yes | Yes | Motion dep declared. |
| Badges | components | approved | Yes | Yes | Yes | Yes | No extra deps. |
| Cards | components | approved | Yes (6 files) | Yes | Yes | Yes | Motion dep declared (ActionCard). |
| Inputs | components | approved | Yes | Yes | Yes | Yes | A11y hardened (label/error/hint wiring). |
| Controls | components | approved | Yes | Yes | Yes | Yes | Checkbox/Radio/Switch. |
| Dropdown | components | approved | Yes | Yes | Yes | Yes | Motion dep declared. |
| Accordion | components | approved | Yes | Yes | Yes | Yes | Motion dep declared (fixed). |
| Navigation | navigation | approved | Yes (TopNav+SideNav) | Yes (3 demos) | Yes | Yes | Container-responsive preview; reusable API. |
| Tabs | navigation | approved | Yes | Yes | Yes | Yes | Motion dep declared. |
| Breadcrumbs | navigation | approved | Yes | Yes | Yes | Yes | Simple, no extra deps. |
| Frame Card | components | approved | Yes | Yes | Yes | Yes | Interactive controls in docs. |
| Architectural Grid | layouts | approved | Yes | Yes | Yes | Yes | Motion dep declared. |
| Test Lab | components | experimental | No | Placeholder | No | No | Dev/routable experimental entry. |

## 4. Design Foundations Status

| Foundation | Status | Evidence / Gap |
|---|---|---|
| Typography | Exploration only | Direction 1 (IBM Plex Sans/Mono) explored; tokens not final. Foundation docs exist, no publishable token/component artifact. |
| Color | Not finalized | Dark/light classes used in components; no approved semantic token system. |
| Spacing | Not formalized | Tailwind utilities used consistently in places; no documented spacing token contract. |
| Radius/border/elevation | Implicit | Present in components, not centralized/documented as approved tokens. |
| Motion | Partial | Motion used (Accordion/Dropdown/Tabs/Buttons/ActionCard/TopNav/SideNav); principles not formally documented. |
| Icons | Partial | Lucide used; no AnonUI icon system decision. |
| Grids/layout | Partial | ArchitecturalGrid exists; general layout primitives not published. |

## 5. Developer Experience Status

- **Registry-driven listings/nav/search/routes/related:** Yes.
- **Live previews:** Yes for all approved reusable components; Navigation has Top/Side/Combined demos.
- **Source viewer:** Yes (real `?raw` source files).
- **Copy:** Yes (clipboard + fallback). 
- **Props/usage docs:** Added for Navigation/Cards/Inputs; others still minimal.
- **Install docs:** Accurate "not installable yet / copy source" (no fake CLI).
- **Responsive preview:** Desktop/Mobile width toggle; TopNav preview is container-responsive. Other previews are width-constrained but not container-query simulated.
- **Search:** registry-backed.
- **No fake source/previews:** enforced by convention + validator.

## 6. Distribution Status

- No npm package.
- No CLI.
- No registry JSON endpoint for external install.
- Components are copy-source friendly but not yet packaged/versioned.
- Independent external-project install test: **not run**.

## 7. Testing Status

| Check | Status |
|---|---|
| `npm run build` | Pass |
| `npm run validate:registry` | Pass |
| Browser route smoke (Playwright) | Pass (`studio/scripts/browser-smoke.py`) — routes, preview/source/copy, interactions, no page errors/failed requests. Screenshots: `research/screenshots/phase1-qa/`. |
| Copy interaction | Pass (Buttons/Navigation previously checked) |
| Visual screenshot QA (desktop/tablet/mobile artifacts) | Not captured in this environment |
| Automated route smoke script | Not implemented (only static validator) |
| Unit/component tests | Not implemented |
| Independent clean React+Tailwind integration | Build-verified (`integration-test/` outside studio, imports Buttons/Cards/Inputs/Navigation/ArchitecturalGrid, `npm run build` passes). |
| Accessibility audit (formal) | Not run |

## 8. Known Defects / Technical Debt

1. **Studio TopNav drift resolved (Phase 1):** `studio/src/components/TopNav.jsx` is now a thin wrapper around `studio/src/library/navigation/TopNav.jsx` (router/search/theme wired via props).
2. **Preview "Mobile" toggle is width-only**; only Navigation/TopNav uses container queries. Other components may not visually switch to mobile layout inside preview.
3. **Docs coverage uneven:** only Navigation/Cards/Inputs have props/usage blocks; other components need same treatment.
4. **No automated browser route smoke test** (validator is static only).
5. **No component tests / no external integration test project.**
6. **Foundation artifacts missing:** typography tokens, icon system, layout primitives not publishable.
7. **Distribution not started:** no package/exports/versioning/changelog.
8. **Large bundle warning** from Vite build (not blocking).
9. **Selector validation is light** (duplicate source path/name checks added in script, but not deep schema validation).
10. **Test Lab is experimental placeholder** (intentional, but should remain clearly non-production).

## 9. Recommended Execution Order

### Phase 1 — Repair existing component library (highest priority, mostly in progress)
1. Finish hardening docs/edge-cases for remaining approved reusable components (Buttons, Badges, Controls, Dropdown, Accordion, Tabs, Breadcrumbs, Frame Card, Architectural Grid).
2. Add browser route smoke script (start dev/preview, visit every public route, assert preview/source/copy/no console errors).
3. Run real visual QA on desktop/tablet/mobile widths and fix only confirmed issues.
4. Resolve TopNav studio/library drift (make studio wrapper use library TopNav or document intentional split).
5. Confirm no fake source/preview and keep registry as single source.

### Phase 2 — Foundations (requires owner approval before finalization)
1. Typography specimen in real React+Tailwind (Direction 1 refinement, not final).
2. Semantic color tokens proposal (light/dark, contrast-checked).
3. Spacing/radius/border/focus/motion tokens proposal.
4. Document decisions in `DESIGN_DECISIONS.md` after approval.

### Phase 3 — Expand components (after Phase 1 stable)
- Start with core gaps: Button variants/groups, form field patterns, Alert/Toast/Skeleton/Empty/Error states, Dialog/Sheet/Tooltip/Popover.
- Add only components with real use cases + full docs/tests.

### Phase 4 — DX / Distribution
- Improve playground controls where meaningful.
- Package/exports strategy; test in clean external React+Tailwind app.
- Optional registry JSON/install flow after source stability.

## 10. Immediate Next Actions (proposed)

1. Add props/usage/notes + edge-case checks for remaining 9 approved reusable components.
2. Add `scripts/smoke-routes.mjs` (Playwright or lightweight browser automation) and wire into `check`.
3. Run QA pass and update `COMPONENT_AUDIT.md`/`PROGRESS.md` with evidence.
4. Then present foundation decisions for approval (typography/color/spacing).
