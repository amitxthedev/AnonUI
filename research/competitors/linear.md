# Linear

- **URL:** https://linear.app
- **Category:** Professional product website / product UI reference
- **Date inspected:** 2026-12-08
- **Access status:** Inspected (live homepage via browser; DOM/CSS variable extraction + page text snapshot)
- **Primary sources inspected:**
  - https://linear.app (homepage)

## Evidence Notes
- Screenshot capture attempted in browser but failed due visible-window requirement (`browser.screenshot` requires visible focused tab/window in this environment). No screenshot file saved.
- Evidence is based on verified browser DOM extraction (`document.body.innerText`, selected computed CSS variables, heading/button structure) and observed page copy.

## Verified Observations

### 1. Typography and font systems
- Computed CSS variables observed on homepage:
  - `--font-regular: "Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", ...`
  - `--font-mono` present as variable name in style system (value not captured in selected set). (Verified via DOM evaluate)
- Hero uses strong product statement typography: "The product development system for teams and agents" (large H1, repeated/animated structure in text extract). (Verified)
- Clear type hierarchy visible in structure: H1 hero, H2 section statements ("A new species of product tool...", "Intake and integrations", "Planning and monitoring", "AI and automations", "Build, review, and ship"), H3 sublabels. (Verified)
- Messaging style is concise, product/engineering-oriented, high-contrast headline + supporting sentence. (Verified)

### 2. Color palettes and semantic color tokens
- Computed CSS variables observed:
  - `--color-bg-primary: #08090a`
  - `--color-bg-secondary: #1c1c1f`
  - `--color-text-primary: #f7f8f8`
  - `--color-text-secondary: #d0d6e0`
  - `--color-border-primary: #23252a` (Verified)
- Palette is dark, near-black/graphite with high-contrast light text and muted secondary text. (Verified by token values)
- Visual identity relies on restrained neutrals rather than colorful surfaces (from observed tokens/copy structure). (Design interpretation supported by tokens)

### 3. Spacing systems
- **Not directly measured** (no spacing token dump captured). 
- Layout appears sectioned with generous vertical rhythm and dense but controlled UI mockups inside product visuals. (Interpretation from page structure/text blocks; not a measured spacing scale)

### 4. Border radius and border treatments
- Computed radius variables observed: `--radius-8: 8px`, `--radius-12: 12px`. (Verified)
- Border token observed: `--color-border-primary: #23252a`. (Verified)
- UI mockups and controls suggest rounded rectangles/pills in product visuals (class names indicate button/pill segments). (Partially verified by DOM class names)

### 5. Shadows and elevation
- **Not directly inspected** (no shadow tokens captured). 
- Dark interface appears to rely more on tonal surfaces/borders than heavy shadows. (Design interpretation; not fully verified)

### 6. Button design and variants
- DOM shows multiple button classes/roles: nav triggers, icon buttons, nav items, pill buttons, split segment buttons, label buttons. (Verified)
- Examples from extracted DOM: "Product/Resources" triggers, workspace/search/new issue buttons, nav items (Pulse/Inbox/My issues/Reviews...), pill/split segment controls, label buttons ("Performance", "iOS"). (Verified)
- Indicates a system of button-like controls across marketing nav and embedded product UI demo. (Verified)
- **Not inspected:** exact hover/focus/active visual styles.

### 7. Card design
- Homepage contains product UI panels (issue list/cards/kanban-like columns, issue detail panel) as marketing visuals. (Verified by extracted content)
- Panels show structured metadata (status, priority, assignee, labels, cycle, release). (Verified)
- **Not inspected:** reusable card component spec/source.

### 8. Navigation patterns
- Top navigation includes Product/Resources triggers and mobile menu trigger. (Verified)
- Embedded app mockup shows sidebar-style workspace navigation (Inbox, My issues, Reviews, Workspace, Initiatives, Projects, Favorites etc.). (Verified)
- Also shows tab/section navigation in feature blocks (Features lists like "Linear Agent +", "Projects +", etc.). (Verified)

### 9. Iconography
- Many icon-only buttons present (empty text buttons in DOM). (Verified)
- **Not inspected:** icon library/style details (stroke width, corner style) from source.

### 10. Form elements
- Embedded UI mock shows "Reply…" input area and search/new issue controls in product demo. (Verified via text/DOM)
- **Not inspected:** actual form component specs/styles.

### 11. Component architecture
- Marketing page embeds realistic product interface mockups (issue tracker, roadmap/timeline, triage/review boards, code diff). (Verified)
- Class naming appears generated/hashed (e.g. `Mmx1Wq_navItem`, `KFZpfa_titleText`), suggesting production app/component system rather than static marketing-only markup. (Verified observation)
- **Not inspected:** source code/design system docs (not public in this pass).

### 12. Hover, focus and active states
- **Not inspected.** No interaction-state capture/screenshot/video evidence.

### 13. Animation and transitions
- Page content/structure implies dynamic/interactive product storytelling, but no animation timing/easing values were captured. (Unverified beyond implication)
- **Not inspected:** transition durations/easing.

### 14. Responsive behavior
- Mobile menu trigger present in DOM (`TZTsQG_mobileMenuTrigger`). (Verified)
- **Not inspected:** actual breakpoint behavior/screenshots.

### 15. Accessibility
- Semantic headings/buttons present in DOM extract (H1/H2/H3, buttons). (Verified)
- **Not inspected:** keyboard flow, focus-visible styling, contrast measurements, ARIA patterns.

### 16. Documentation and developer experience
- Linear is a product, not a public UI library/design-system documentation site in the same way as M3/Radix/shadcn. (Verified by nature of site)
- Publicly observable value is in product craft and UI execution, not reusable component docs. (Design interpretation)

## Design Interpretation
- Linear's visual strength comes from **restraint, density control, and product realism**: dark neutral palette, crisp typography, and UI that looks like a real tool.
- The brand communicates speed/precision through tight hierarchy and minimal ornament.

## Potential Opportunity for AnonUI
- Learn from Linear's restraint: strong typography, limited palette, purposeful borders/surfaces.
- Avoid copying Linear's dark "AI/dev tool" aesthetic; AnonUI can be original by choosing a different tonal personality and material language.
- Use "real product" examples in docs (like Linear does visually) but keep AnonUI's own identity.

## Evidence Gaps / Not Inspected
- No screenshot file captured (environment limitation).
- No hover/focus/motion/ responsive breakpoint inspection.
- No public design token docs/source.
- Only homepage inspected; deeper pages (features/pricing/blog) not inspected.