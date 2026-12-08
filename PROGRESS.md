# ANONUI Progress

**Project:** AnonUI — Original UI Library & Design Intelligence System  
**Last updated:** 2026-12-08

## Current Phase

**Phase 2 — Typography Validation (immediate priority)**  
Direction 1 — Precision Grotesk selected as exploration direction (not final tokens). Long-term scope expanded and documented in `ROADMAP.md`; no component expansion work started now.

## Status Summary

| Workstream | Status | Notes |
|------------|--------|-------|
| Project environment inspection | Done | Workspace was empty; no app/framework setup found |
| OpenCode/browser tool inspection | Done | Browser tools available; Figma tools present; skills loaded/created |
| Initial architecture | Done (initial) | Root structure created (`research/`, `design-system/`, `components/`, `sections/`, `documentation/`, `.opencode/skills/`) |
| Core documentation | Done (initial scaffold) | DESIGN_PRINCIPLES.md, DESIGN_DECISIONS.md, COMPETITOR_ANALYSIS.md, COMPONENT_GUIDELINES.md, PROGRESS.md |
| Specialized skills | Done (initial) | 10 requested skills created under `.opencode/skills/` |
| Competitor landscape | Done (initial list) | Initial targets identified; additional references noted |
| Research methodology | Done (initial) | `research/RESEARCH_METHODOLOGY.md` |
| Initial research plan | Done (initial) | `research/RESEARCH_PLAN.md` |
| Track A target approval | Approved | Founder approved Track A (foundations-first) for shadcn/ui, Radix UI, M3, Linear |
| Track A detailed research | Done (first pass) | 4 competitor reports + comparison matrix + findings created |
| Screenshots/evidence capture | Partial | M3 screenshots saved in `research/screenshots/material-design-3/`; shadcn/Radix/Linear screenshot files not saved due browser screenshot visibility constraint; DOM/doc evidence recorded |
| Design direction lens | Proposed / in exploration | Founder approved Direction A as exploration lens (not final identity) |
| Typography research (targeted) | Done (first pass) | shadcn typeset/theming, Radix type scale, M3 type roles, Linear font/hierarchy observed |
| Typography proposals | Direction 1 selected | "Precision Grotesk" (IBM Plex Sans + IBM Plex Mono) selected as exploration direction; tokens not finalized |
| Typography validation specimen | Done (first pass) | `prototypes/typography/validation.html` + Edge headless screenshots at 1440/768/375; critique documented |
| Design system decisions | Not started | No colors/fonts/tokens finalized |
| Component implementation | Not started | No components built |
| Long-term roadmap | Updated | Expanded scope documented in `ROADMAP.md` (foundations, identity, core, advanced, templates) |

## Deliverables (this pass)

- `research/competitors/shadcn-ui.md`
- `research/competitors/radix-ui.md`
- `research/competitors/material-design-3.md`
- `research/competitors/linear.md`
- `research/comparisons/foundations-comparison.md`
- `research/findings/foundations-findings.md`
- Updated `COMPETITOR_ANALYSIS.md`

## Log

### 2026-12-08 (setup)
- Inspected environment: empty workspace at `C:\Users\amitr\OneDrive\Desktop\anonuilibrary`.
- Confirmed browser tools available.
- Created initial AnonUI structure, docs, and 10 skills.
- Prepared research methodology and plan.

### 2026-12-08 (Track A research)
- Founder approved Track A (foundations-first) and 4 targets.
- Inspected shadcn/ui via official theming/button/card docs and GitHub `globals.css` source.
- Inspected Radix UI Themes via official theme/component docs (overview/color/typography/spacing/radius/shadows/button/card).
- Inspected Material Design 3 via browser-opened docs pages and text extraction (color roles, typography, elevation, motion, buttons, cards); saved M3 screenshots.
- Inspected Linear homepage via browser DOM/CSS variable/text extraction (partial; no screenshot file saved).
- Created comparison matrix and consolidated findings with 3 proposed original AnonUI directions.
- No components/tokens finalized.

### 2026-12-08 (Typography exploration)
- Founder approved Direction A (Technical Editorial) as exploration lens (not final identity).
- Conducted targeted typography research: shadcn/ui theming + typeset docs, Radix Themes typography scale/config, M3 typography roles/scale, Linear homepage font/hierarchy (DOM-observed) + Linear Readme.
- Created 3 typography proposals (Precision Grotesk / Editorial Contrast / Readerly Technical) with scales, weights, line-heights, tracking, examples, strengths/weaknesses.
- Built comparison specimen: `prototypes/typography/index.html` (same sample content across all 3 directions; legitimate Google Fonts sources).
- Previewed specimen via browser preview tool; screenshot capture unavailable due environment visible-window limitation (local server used for browser open attempt).

### 2026-12-08 (Roadmap expansion)
- Expanded long-term scope into a complete original UI design system roadmap (foundations, identity, core, advanced, motion/interaction, responsive patterns, sections/templates).
- Documented governance/requirements in `ROADMAP.md`.
- Kept Typography Validation (Direction 1) as immediate priority; no components built.

### 2026-12-08 (Typography validation specimen)
- Built compact Direction 1 validation specimen: `prototypes/typography/validation.html` (React/Tailwind/Motion not used for this quick specimen; static HTML for fast validation).
- Included: display/H1-H6, body/supporting, labels/metadata/nav/buttons/numbers/mono, primary+secondary buttons, text input, nav bar, card, metric, 3 temporary badge variants, icon button.
- Performed actual browser rendering screenshots with Edge headless at 1440px/768px/375px: `research/screenshots/typography-validation/desktop-1440.png`, `tablet-768.png`, `mobile-375.png`.
- Documented critique and recommended (not final) type values in `research/findings/typography-proposals.md`.

## Next (awaiting founder approval)

- Review typography validation specimen and critique.
- Decide: keep Direction 1 as-is for next refinement, or request adjustments (H3 weight, label rules, metric role, button/label casing, etc.).
- If approved to continue: refine Direction 1 into a token proposal (still not final) and validate with a React + Tailwind (+ Motion where appropriate) component specimen.
- Do not finalize typography tokens/icons/badges or start another design-system phase without approval.

### 2026-12-08 (Registry-driven architecture)

- Implemented centralized design-system registry as single source of truth:
  - `studio/src/design-system/registry/componentRegistry.js` (component entries)
  - `studio/src/design-system/registry/categoryRegistry.js` (categories)
  - `studio/src/design-system/registry/siteLinks.js` (static/global links)
  - `studio/src/design-system/registry/selectors.js` (derived views + validation helpers)
- Refactored consumers to use registry/selectors (no hardcoded component lists):
  - `studio/src/App.jsx` (registry-backed routing/nav resolution, validation warning in dev)
  - `studio/src/components/SideNav.jsx` (generic renderer; shows category counts/status label for non-approved items)
  - `studio/src/components/Footer.jsx` (registry-backed category links + static project links)
  - `studio/src/components/WhatsInside.jsx` (registry-backed discovery; preserves layout and auto-appends new entries)
  - `studio/src/components/ComponentsPreview.jsx` (featured cards from registry; handcrafted previews preserved by slug/previewKey)
  - `studio/src/components/TopNav.jsx` (registry-backed search + internal links)
- Added reusable docs shell: `studio/src/design-system/docs/DesignSystemDoc.jsx` (status/category/count, install metadata block, related components).
- Added experimental test entry to demonstrate auto-wiring: `studio/src/pages/ComponentTestLab.jsx` + `test-lab` registry entry (`status: experimental`, `visibility: public`).
- Visibility rules implemented: approved+public shown in public listings; experimental/draft/deprecated discoverable in dev, excluded from public listings by default; hidden excluded.
- Installation metadata separated from install availability (`install.installable` gate; no command shown when not installable).

**Validation (this pass):**
- `npm run build` (studio) passed.
- Static registry check passed: 14 entries, unique slugs, no missing page files, docs paths match slugs.
- Production preview smoke test (`vite preview`): `/design-system/buttons` renders with registry metadata (APPROVED, category count, install block, related components) and page content; sidebar shows registry-driven groups/counts.
- Experimental `test-lab` not shown in prod nav/listings and `/design-system/test-lab` redirects to fallback in prod build (dev-discoverable by design).
- Unknown route (`/design-system/does-not-exist`) redirects to fallback.
- Landing footer/sections render registry-backed links; no `Test Lab` in public landing.

**Remaining limitations / next follow-up:**
- `ComponentsPreview` still keeps handcrafted preview JSX slots by key (intentional to preserve approved visuals); adding a featured preview card still needs a slot if a visual preview is desired.
- `WhatsInside` keeps a layout-position map for existing curated ordering, but auto-appends new registry entries.
- TopNav "Docs/Examples" links are still simple static placeholders (not component-registry concerns).
- No CLI installer implemented; install metadata is schema-only.
- Consider adding a dedicated registry-driven "All components" index page for `/design-system` (currently redirects to typography).

### 2026-12-08 (Component library architecture + first docs)

- Clarified product direction: AnonUI as a React component library site (discover, preview, inspect source, copy code).
- Added canonical library routes while preserving existing routes:
  - `/components` (canonical; redirects to first component in same docs shell)
  - `/components/:slug` (canonical component doc route)
  - `/design-system/*` preserved for backward compatibility
- Extended registry for library docs (`docsPath`, `sourceFiles`, `dependencies`, install metadata) in `componentRegistry.js`; kept selectors as shared source for nav/search/footer/related/routing.
- Created reusable library source directory: `studio/src/library/` (category-organized).
- Extracted first batch of actual reusable components:
  - `studio/src/library/cards/FrameCard.jsx`
  - `studio/src/library/layouts/ArchitecturalGrid.jsx`
  - `studio/src/library/buttons/Button.jsx` (Button + IconButton)
- Preserved existing pages by making old component files re-export from library and updating `pages/Buttons.jsx` to import from library.
- Built reusable component doc template (`studio/src/pages/components/ComponentDocPage.jsx`) with:
  - live preview
  - interactive controls/variants (for extracted components)
  - actual React+Tailwind source viewer (Vite `?raw` imports)
  - copy-code button
  - dependency info
  - manual install instructions (no fake CLI command when not installable)
  - responsive preview widths
  - related components
- Updated shell/layout to be consistent with design-system (sidebar + topbar) and responsive (mobile browse toggle).
- Added registry entries for `Frame Card` and `Architectural Grid` with real source files.

**Validation (this pass):**
- `npm run build` (studio) passed.
- Prod preview smoke test passed:
  - `/components` -> redirects to `/components/typography` (sidebar+topbar shell)
  - `/components/buttons` renders preview/controls/source/copy/dependency/manual install
  - `/components/frame-card` renders preview/controls/source/copy
  - `/components/architectural-grid` renders preview/source/copy/dependency
  - `/design-system/buttons` still works

**Remaining tasks / next**
- Extract remaining approved components into `studio/src/library/*` (currently only FrameCard/ArchitecturalGrid/Buttons have real source files).
- Add preview/variant configs for more components as they are extracted.
- Improve component docs content (prop tables, usage notes, code examples) without fake/manual drift from source.
- Consider making `/components` default to first component with published source (currently defaults to first routable entry).
- Add dedicated component index/listing UX only if approved (user requested direct sidebar+topbar flow).
- Add tests/automation for registry validation in CI later.

### 2026-12-08 (Component preview/source audit + fixes)

- Audited registry-driven component docs and fixed missing preview/source wiring.
- Extracted real reusable library components (React + Tailwind + Motion, JSX): Accordion, Controls (Checkbox/Radio/Switch), Dropdown, Tabs, Breadcrumbs, Card/NoteCard/FeatureCard/ActionCard/StatCard/MediaCard, Navigation (reusable TopNav + SideNav).
- Wired docs to real library source (`?raw`) + live previews + copy fallback. Added preview error boundary.
- Kept studio nav behavior intact (studio TopNav unchanged; studio SideNav now wraps library SideNav).
- Treated Typography/Icons/Grids as foundation documentation entries (no fake source/components); documented purpose/usage/publishable artifacts.
- Validation: `npm run build` passed. Browser automation navigated all 16 registered `/components/:slug` routes on local dev server; verified preview/source/copy presence and copy interaction (Copied state). Screenshot capture tool could not capture in this environment (visible-tab requirement).
- See `COMPONENT_AUDIT.md` for full table and root causes.


### 2026-12-09 (Phase 1 Browser/Visual QA + integration)

**Scope (approved Phase 1):** browser visual audit, TopNav drift fix, real browser smoke, independent integration, evidence updates.

| Area | Status | Evidence |
|---|---|---|
| Existing components | Implemented / Browser tested | 15 approved public routes load at 1440/768/375 (Playwright). No horizontal overflow detected. |
| Navigation | Implemented / Browser tested | Top/Side/Combined previews work; mobile preview collapses TopNav. Studio TopNav refactored to wrapper around library TopNav (`studio/src/components/TopNav.jsx`). |
| Cards | Implemented / Browser tested | Cards page uses extracted library cards; routes/previews/source/copy pass. |
| Typography | Foundation docs / Browser tested | No fake source; reference renders. |
| Colors | Not started | Tokens not finalized (Phase 2, approval-gated). |
| Icons | Foundation docs / Browser tested | No fake source; reference renders. |
| Layout | Implemented / Browser tested | ArchitecturalGrid passes route/preview/source/copy/overflow checks. |
| Forms | Partial | Inputs/Controls extracted; broader form set not started. |
| Feedback | Not started |  |
| Overlays | Not started |  |
| Data display | Partial | Badges/cards/stat patterns exist. |
| Charts | Not started |  |
| Documentation | Implemented | Registry-driven docs + usage/props/notes for approved reusable components. |
| Source viewer | Implemented / Browser tested | Real `?raw` source shown. |
| Copy functionality | Implemented / Browser tested | Copy switches to Copied (Playwright). |
| Distribution | Not started | No npm package/CLI. |
| Accessibility | Partial | Native labels/roles/aria in key components; no formal audit. |
| Browser testing | Implemented | `studio/scripts/browser-smoke.py` (Playwright) + `smoke-routes.mjs` + screenshots in `research/screenshots/phase1-qa/`. |
| Independent integration | Build-verified | `integration-test/` (clean Vite React+Tailwind app outside studio) imports/copies Buttons, Cards, Inputs, TopNav, SideNav, ArchitecturalGrid and `npm run build` passes. |

**Remaining blockers:** no formal a11y audit; no unit tests; no npm distribution; mobile preview is width-only except container-query TopNav; visual screenshots captured but not human-reviewed in this model; foundation tokens (type/color/spacing) require owner approval.
