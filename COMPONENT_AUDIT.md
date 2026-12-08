# Component Audit Report (2026-12-08)

## Scope
- Audited registry entries in `studio/src/design-system/registry/componentRegistry.js`
- Audited canonical docs route `/components/:slug` (ComponentDocPage) and legacy `/design-system/:slug`
- Build verified: `npm run build` (studio) passes
- Browser verification (real): navigated all 16 registered routes on local Vite dev server (`http://localhost:4176`) using browser automation, checked DOM/content presence, and tested copy-button interaction on `/components/buttons` (button changed to `Copied` after click). Screenshot capture tool failed in this environment (`browser.screenshot` required visible desktop tab), so visual screenshots were not captured.

## Summary
- Total registered entries: **16**
- Public approved entries: **15**
- Experimental entries: **1** (`Test Lab`, public visibility but status experimental; excluded from public listings by selector rules)
- Foundation documentation entries (not single reusable components): **3** (`Typography`, `Icons`, `Grids`)
- Public reusable component entries with working preview + real source + copy: **12/12**
- Public foundation entries with accessible docs + real reference content + no fake source: **3/3**

## Audit Table

| Component | Route | Preview | Source | Copy | Status | Notes / Root Cause |
|---|---|---:|---:|---:|---|---|
| Typography | `/components/typography` | Yes (foundation reference + real page) | No fake source (intentional) | N/A | Foundation docs | Not a single reusable component. Docs explain purpose/usage and list publishable artifacts. |
| Icons | `/components/icons` | Yes (foundation reference + real page) | No fake source (intentional) | N/A | Foundation docs | Foundation/icon guidance entry; no single copyable component extracted. |
| Grids | `/components/grids` | Yes (foundation reference + real page) | No fake source (intentional) | N/A | Foundation docs | Layout reference page; reusable `ArchitecturalGrid` is extracted separately. |
| Buttons | `/components/buttons` | Yes | Yes (`library/buttons/Button.jsx`) | Yes | OK (extracted) | Real library source + preview + copy verified in browser. |
| Badges | `/components/badges` | Yes | Yes (`library/badges/Badge.jsx`) | Yes | OK (extracted) | Real library source + preview + copy. |
| Cards | `/components/cards` | Yes | Yes (6 files in `library/cards/`) | Yes | OK (extracted) | Extracted Card, NoteCard, FeatureCard, ActionCard, StatCard, MediaCard. Cards demo page now uses library components. |
| Inputs | `/components/inputs` | Yes | Yes (`library/inputs/Input.jsx`) | Yes | OK (extracted) | Real source includes Field/Input/Textarea/Select. |
| Controls | `/components/controls` | Yes | Yes (`library/controls/Controls.jsx`) | Yes | OK (extracted) | Real source includes Checkbox/Radio/Switch. |
| Dropdown | `/components/dropdown` | Yes | Yes (`library/dropdown/Dropdown.jsx`) | Yes | OK (extracted) | Real source includes DropdownMenu/Item/Separator. |
| Accordion | `/components/accordion` | Yes | Yes (`library/accordion/Accordion.jsx`) | Yes | OK (extracted) | Real source; motion dependency declared. |
| Navigation | `/components/navigation` | Yes | Yes (`library/navigation/TopNav.jsx`, `SideNav.jsx`) | Yes | OK (extracted, reusable) | Reusable library components extracted (no registry/router/asset/search coupling). Studio shell keeps existing TopNav behavior; studio SideNav wraps library SideNav. |
| Tabs | `/components/tabs` | Yes | Yes (`library/tabs/Tabs.jsx`) | Yes | OK (extracted) | Real source + preview. |
| Breadcrumbs | `/components/breadcrumbs` | Yes | Yes (`library/navigation/Breadcrumbs.jsx`) | Yes | OK (extracted) | Real source + preview. |
| Frame Card | `/components/frame-card` | Yes | Yes (`library/cards/FrameCard.jsx`) | Yes | OK (extracted) | Real source + interactive preview controls. |
| Architectural Grid | `/components/architectural-grid` | Yes | Yes (`library/layouts/ArchitecturalGrid.jsx`) | Yes | OK (extracted) | Real source + preview; includes NestedFrame in same file. |
| Test Lab | `/components/test-lab` | Yes (placeholder) | No source (intentional experimental) | No | Experimental | Experimental entry remains routable; excluded from public listings by selector rules. |

## Root Causes Found (and fixes)
1. **Components existed only as demo pages, not reusable library source** (`pages/*.jsx` held implementation). Fixed by extracting real components into `studio/src/library/*` and wiring previews to library components.
2. **Registry had no real source mappings** (`sourceFiles: []`) for many entries. Fixed by adding raw source imports (`?raw`) and per-entry `sourceFiles` metadata.
3. **Doc template had no preview mapping / no source panel behavior for most components**. Fixed by mapping previews to real library components and rendering real source files with copy.
4. **Navigation was studio-coupled** (React Router, registry search, siteLinks, local asset import). Fixed by creating reusable `library/navigation/TopNav.jsx` and `library/navigation/SideNav.jsx` with configurable props/renderLink/no registry coupling; kept studio TopNav intact and made studio SideNav a thin wrapper.
5. **Cards were monolithic showcase markup**. Fixed by extracting reusable `Card`, `NoteCard`, `FeatureCard`, `ActionCard`, `StatCard`, `MediaCard` and reusing them in the Cards page.
6. **Foundation pages risked fake component treatment**. Fixed by explicit foundation documentation state in docs (purpose/usage/publishable artifacts) and no fake source/copy.
7. **Preview failures could be silent**. Fixed with `PreviewErrorBoundary` in component docs.
8. **Copy button clipboard failure in restricted browser contexts**. Fixed with textarea fallback; verified click changes button to `Copied`.
9. **Runtime registry import bug during audit** (`topNavSource`/`sideNavSource` missing import) caused blank render. Fixed immediately and re-verified.

## Browser Verification Performed (actual)
- Started local dev server (`npx vite --port 4176 --strictPort`) and navigated all 16 routes via browser automation.
- Confirmed each route rendered expected H1/content and no "Preview failed to render" message.
- Confirmed source/copy presence for reusable components and foundation-doc state for foundation entries.
- Confirmed copy interaction on `/components/buttons`: clicking `Copy code` changed label to `Copied`.
- Console errors observed during audit: initial `ReferenceError: topNavSource is not defined` (fixed); no further preview-render errors after fix.

## Not Fully Verified (honest)
- No desktop/tablet/mobile screenshots captured (browser screenshot tool required visible desktop window and failed in this environment).
- No manual visual QA pass for every interaction state across all breakpoints.
- Test Lab remains an experimental placeholder entry (intentional).

## Remaining Blockers / Follow-up
- **Typography/Icons/Grids**: foundation docs only; real publishable artifacts (tokens/type primitives/icon wrapper/layout primitives) still require design decisions.
- **TopNav studio implementation** is still app-specific (by design, preserves site behavior). Reusable TopNav source exists in library; studio wrapper parity could be improved later if desired.
- **Cards**: extracted major patterns; any additional card variants should be added only when intentionally reusable.
- Add automated browser screenshot/interaction smoke script in CI/local tooling for future regressions.
