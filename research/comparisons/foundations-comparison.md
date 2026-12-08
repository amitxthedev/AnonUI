# Foundations Comparison Matrix (Track A)

**Date:** 2026-12-08  
**Scope:** shadcn/ui, Radix UI (Themes), Material Design 3, Linear  
**Basis:** verified doc/browser evidence recorded in `research/competitors/*.md`

## 1. High-level Positioning

| Dimension | shadcn/ui | Radix UI (Themes) | Material Design 3 | Linear |
|---|---|---|---|---|
| Type | Component library / code recipe | Themed component system + primitives ecosystem | Full design system | Product website/app reference |
| Primary strength | Developer ownership + customization | Token/system rigor + composability | Semantic completeness + accessibility guidance | Product craft + visual restraint |
| Visual identity | Neutral, adaptable | Neutral-systematic, tunable | Platform/systematic | Distinct dark, precise, premium |
| Customization model | Copy code, edit tokens/classes | Theme props + token overrides | Token roles + system rules | Not a public system |

## 2. Foundations Matrix

| Area | shadcn/ui (Verified) | Radix UI Themes (Verified) | Material Design 3 (Verified) | Linear (Verified/Partial) | AnonUI Opportunity |
|---|---|---|---|---|---|
| Typography | Font hooks in globals (`--font-sans/heading/mono`); no full scale in theming docs; Tailwind/typeset oriented | 9-step type scale with exact size/line-height/tracking; Text/Heading components; weight tokens (300/400/500/700); system font defaults | 5 role groups (display/headline/title/body/label), 15 baseline + 15 emphasized styles; tokenized; variable font/editorial guidance | Inter Variable + system stack via `--font-regular`; strong hero/section hierarchy observed | Define a clear AnonUI type scale + semantic roles (not too minimal, not as heavy as M3). |
| Color system | Semantic bg/fg token pairs (background/card/popover/primary/secondary/muted/accent/destructive/border/input/ring/chart/sidebar); OKLCH; dark mode by token override | 12-step accent/gray scales with alpha variants; step semantics (bg/interactive/borders/solid/accessible text); color/gray/radius/scaling/panelBackground theme props | 26 color roles across primary/secondary/tertiary/error/surface/outline + inverse/fixed add-ons; strong pairing/contrast guidance | Dark neutral tokens observed (`#08090a` bg, `#f7f8f8` text, `#23252a` border); restrained palette | Use semantic roles + contrast pairing rules (M3-like clarity) with a distinctive AnonUI palette. |
| Spacing | No global spacing token doc in theming; Tailwind utilities; card uses local `--card-spacing` | 9-step space scale (4-64px) + `--space-*` tokens; scales with `scaling` | Spacing system not fully inspected in this pass (gap) | Not measured (gap) | Create explicit spacing scale and component density rules early. |
| Radius/borders | `--radius` base (0.625rem) + derived scale; border/input tokens; subtle alpha borders in dark mode | Theme radius (`none..full`) + 6-step radius tokens; contextual by component | Fully-rounded M3 component direction (buttons), shape options (round/square) and morphing; outline roles for boundaries | Radius tokens observed (`8px`, `12px`), border token observed | Choose a clear radius philosophy (not default-rounded everything); document when/why. |
| Shadows/elevation | No shadow token system in inspected docs; ring/surface treatment visible | 6-step shadow scale with usage mapping (inset/cards/overlays/dialogs) | Elevation levels in dp; shadows optional (not default for all levels); tonal elevation; interaction elevation changes | Not measured; appears tone/border-led (interpretation) | Use elevation sparingly with explicit levels and purpose. |
| Motion | `tw-animate-css` imported; no motion token spec in theming docs | No motion foundation spec found in inspected pages | Motion physics system (springs), expressive/standard schemes, spatial/effects tokens, fast/default/slow | Not measured (gap) | Define a small motion token set (durations/easing/spring rules) with reduced-motion policy. |
| States/interaction | Focus ring token; base outline/ring style; active opacity for links/buttons; some semantic guidance (button-as-link) | Focus/selection auto-adjust by accent; high-contrast support; interactive states implied | Strong role-based state/color logic; hover elevation example; dedicated states foundation exists (not fully inspected) | Not inspected | Make state design a first-class spec (hover/focus/active/disabled/loading). |
| Component architecture | Copy-in components, variants/sizes, data-slot patterns, multi-style system | Theme wrapper + shared props (`size/variant/color/radius/highContrast/asChild` patterns) | Foundations -> component specs/guidelines/accessibility; strict role mapping | Product mockups show real-system complexity; not public library architecture | Build composable primitives with token-backed variants and documented anatomy. |
| Docs/DX | Excellent practical DX (install, usage, API, changelog, code examples) | Strong conceptual docs (tokens, props, examples, playground) | Very comprehensive system docs (overview/specs/guidelines/accessibility) | No public design-system docs; craft shown through product | Combine shadcn DX clarity + Radix token clarity + M3 decision rigor. |

## 3. Component Pattern Matrix (Observed)

| Component | shadcn/ui | Radix Themes | Material Design 3 | Linear (observed in product UI) |
|---|---|---|---|---|
| Button | Variants: default/outline/ghost/destructive/secondary/link; sizes xs-default-lg + icon sizes; spinner/icon patterns | Variants: classic/solid/soft/surface/outline/ghost; sizes 1-4; radius/color/highContrast/loading | Elevated/filled/tonal/outlined/text; default+toggle; 5 sizes; round/square; shape morph | Multiple button/control types (nav items, icon buttons, pill/split/label buttons) |
| Card | Composable parts (Header/Title/Description/Action/Content/Footer); size sm/default; `--card-spacing` | Simple Card with size 1-5 and variants surface/classic/ghost; asChild + Inset | 3 variants (elevated/filled/outlined); flexible content; lower elevation/no shadow by default | Dense panels/cards in app mockups (issue lists/details/boards) |
| Navigation | Has Sidebar/Navigation Menu/Breadcrumb/Tabs components (details not deeply inspected) | Ecosystem includes nav patterns; not deeply inspected in this pass | Navigation components exist; not deeply inspected | Sidebar + top nav + product workspace nav clearly visible |
| Forms | Broad component inventory (input/textarea/select/checkbox/radio/switch/slider etc.) | Form components exist; TextField composition shown | Text fields and other inputs exist; states/roles referenced | Inputs/search/reply patterns visible in mockup |
| Icons | Lucide in examples (Tabler also appears) | Radix Icons in examples | Material icons implied; not deeply inspected | Icon-only controls present; style not inspected |

## 4. Cross-Reference Patterns (Common)

- **Semantic tokens beat hard-coded colors** (all systems/products indicate this in different ways).
- **Variant-driven components** (size/variant/style props) are standard.
- **Rounded corners and soft surfaces** are common defaults (risk of generic look).
- **Composability** is key for scalable UI libraries.
- **Documentation quality strongly affects adoption** (shadcn/M3 excel in different ways).

## 5. Overused / Risky Conventions (to avoid by default)

- Default neutral + rounded + soft-shadow SaaS look with no identity.
- Overusing pills/full-radius buttons for every action.
- Treating shadows as decoration instead of functional elevation.
- Too many visual variants without clear usage rules.
- Motion used as flourish rather than feedback.
- "Copy-paste" component aesthetics that make every product look like the same starter kit.

## 6. What to Carry Forward into AnonUI (No copying)

- **From shadcn:** pragmatic DX, code ownership, clear token naming, easy customization.
- **From Radix:** explicit scales (type/space/radius/shadow), theme-level consistency, prop discipline.
- **From M3:** semantic role mapping, accessibility-minded pairing, documentation rigor (overview/spec/guidelines/accessibility mindset).
- **From Linear:** restraint, strong hierarchy, product-realism, confidence through less noise. 

## Evidence Gaps

- Linear: no screenshot file (environment limitation), no motion/state measurements.
- M3: spacing/shape token values and state layers not fully extracted.
- shadcn/Radix: live interaction-state visuals not screenshot-captured in this session.