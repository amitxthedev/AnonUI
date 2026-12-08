# Radix UI (Radix Themes + Primitives context)

- **URL:** https://www.radix-ui.com
- **Category:** UI primitives / themed component system (Radix Themes)
- **Date inspected:** 2026-12-08
- **Access status:** Inspected (Themes docs pages via web fetch + browser page text)
- **Primary sources inspected:**
  - https://www.radix-ui.com/themes/docs/theme/overview
  - https://www.radix-ui.com/themes/docs/theme/color
  - https://www.radix-ui.com/themes/docs/theme/typography
  - https://www.radix-ui.com/themes/docs/theme/spacing
  - https://www.radix-ui.com/themes/docs/theme/radius
  - https://www.radix-ui.com/themes/docs/theme/shadows
  - https://www.radix-ui.com/themes/docs/components/button
  - https://www.radix-ui.com/themes/docs/components/card

## Evidence Notes
- Screenshot capture attempted in browser; failed due to visible-window requirement. Evidence is based on verified docs content and browser DOM/text extraction.
- "Radix UI" includes Primitives and Themes; this pass focused on Themes foundations/components because Track A is foundations-first.

## Verified Observations

### 1. Typography and font systems
- Uses `Text` and `Heading` as base typographic components with shared `size` and `weight` props. (Verified)
- 9-step type scale with exact values (size/letter-spacing/line-height) for steps 1–9 (12px to 60px). (Verified: typography table)
- Supported weights: Light 300, Regular 400, Medium 500, Bold 700; customizable via tokens. (Verified)
- Default font families:
  - Text: system-ui stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI (Custom)', Roboto, ...`)
  - Code: Menlo/Consolas/Bitstream Vera Sans Mono monospace stack
  - Emphasis/Quote: Times New Roman/Times/serif (Verified)
- Customization via CSS variables (`--default-font-family`, `--heading-font-family`, `--code-font-family`, etc.) and advanced tokens (heading size adjust, letter spacing, leading trim). (Verified)
- Provides next/font integration guidance. (Verified)

### 2. Color palettes and semantic color tokens
- Color system powered by Radix Colors; Theme supports `accentColor`, `grayColor`, `panelBackground`, `radius`, `scaling`. (Verified)
- 12-step color scales for accents and grays, each with solid + alpha variants. (Verified)
- Rich accent set (gray, gold, bronze, brown, yellow, amber, orange, tomato, red, ruby, crimson, pink, plum, purple, violet, iris, indigo, blue, cyan, teal, jade, green, grass, lime, mint, sky). (Verified)
- Gray options: gray, mauve, slate, sage, olive, sand. (Verified)
- Semantic scale usage guidance by steps: 1-2 backgrounds, 3-5 interactive components, 6-8 borders/separators, 9-10 solid colors, 11-12 accessible text. Also functional tokens (`--accent-surface`, `--accent-indicator`, `--accent-track`, `--accent-contrast`, gray equivalents). (Verified)
- Supports color overrides per component (`color` prop) and high-contrast mode. (Verified)
- Focus/selection colors auto-adjust to accent. (Verified)
- Background tokens include `--color-background`, panel solid/translucent, `--color-surface`, `--color-overlay`. (Verified)

### 3. Spacing systems
- Space scale is 9-step numeric scale (`1`-`9`) mapped to 4px..64px (4,8,12,16,24,32,40,48,64). (Verified)
- Exposed as CSS variables `--space-1`..`--space-9`. (Verified)
- Spacing/layout values scale with theme `scaling` factor. (Verified)

### 4. Border radius and border treatments
- Theme-level `radius` setting with values `none`, `small`, `medium`, `large`, `full`. (Verified)
- Radius is contextual by component (e.g. button becomes pill at full; checkbox won't become fully rounded). (Verified)
- Component-level `radius` prop available on some components (e.g. Button). Panels like Card/Dialog/Popover inherit theme radius (no radius prop). (Verified)
- 6-step radius scale tokens (`--radius-1`..`--radius-6`) plus `--radius-factor`, `--radius-full`, `--radius-thumb`. (Verified)

### 5. Shadows and elevation
- 6-step shadow scale tokens (`--shadow-1`..`--shadow-6`) with documented usage intent:
  - `--shadow-1` inset shadow
  - `--shadow-2/3` for variant="classic" panels like Card
  - `--shadow-4/5` smaller overlay panels (Hover Card/Popover)
  - `--shadow-6` larger overlay panels (Dialog) (Verified)
- Shadow values are implemented in source tokens (docs reference source file). (Verified)

### 6. Button design and variants
- Button based on native `button`; supports common margin props. (Verified)
- Props: `size` (`1-4`, responsive), `variant` (`classic|solid|soft|surface|outline|ghost` implied by examples; default `solid`), `color`, `highContrast`, `radius`, `loading`, `asChild`. (Verified)
- Variants shown: classic, solid, soft, surface, outline, ghost. Ghost uses negative margin for optical alignment ("behaves like text in layout"). (Verified)
- Sizes shown 1-3 examples (API allows 1-4). (Verified)
- Supports icons inside button with automatic gap; loading prop shows spinner and disables button; supports manual spinner+disabled pattern. (Verified)

### 7. Card design
- Card based on `div`; supports margin props. (Verified)
- Props: `asChild`, `size` (`1-5`, responsive, default `1`), `variant` (`surface|classic|ghost`, default `surface`). (Verified)
- Can render as link/button via `asChild` with interactive states. (Verified)
- Supports size scaling and Inset component for flush media/content. (Verified)

### 8. Navigation patterns
- Themes docs/components include navigation-relevant primitives/components in ecosystem (not fully inspected in this pass). (Verified partially by site structure)
- **Not inspected:** concrete nav component patterns in Radix Themes/Primitives for this pass.

### 9. Iconography
- Docs/examples use Radix Icons (`BookmarkIcon`, `ArrowRightIcon`, `InfoCircledIcon`). (Verified)
- No icon system specification in Themes foundation docs (icons are a separate package). (Verified by scope)

### 10. Form elements
- Themes includes form components (TextField, Checkbox, Switch, Select, Radio, etc.) visible in examples/docs ecosystem. (Verified partially)
- TextField example shows slot composition and button integration. (Verified)
- **Not inspected:** full form component specs/states.

### 11. Component architecture
- Theme component is global visual config entry point (`accentColor`, `grayColor`, `panelBackground`, `scaling`, `radius`). (Verified)
- Components share common prop patterns (size/variant/color/radius/highContrast/margin props/asChild in some). (Verified)
- Strong tokenized foundation (colors/typography/spacing/radius/shadows/cursors). (Verified)

### 12. Hover, focus and active states
- Focus/selection behavior is built into color system (auto-adjusted to accent). (Verified)
- `asChild` card/link examples mention interactive states like hover and focus. (Verified)
- **Not inspected:** exact state styling specs per component.

### 13. Animation and transitions
- No motion token/duration/easing system found in inspected foundation pages (color/typography/spacing/radius/shadows). (Verified by absence)
- **Not inspected:** any motion guidance elsewhere in docs.

### 14. Responsive behavior
- Props support responsive objects (e.g. `Responsive<...>` for size; layout examples use responsive direction). (Verified)
- Scaling prop allows global density scaling. (Verified)

### 15. Accessibility
- Color scale guidance explicitly maps steps to "Accessible text" (11-12) and backgrounds/interactive/borders. (Verified)
- High contrast option exists. (Verified)
- Radix Primitives (broader ecosystem) is known for accessibility focus, but only limited primitive-level evidence was inspected in this pass. (Partially verified / scope-limited)

### 16. Documentation and developer experience
- Docs are structured by theme foundations and component APIs with clear prop tables and examples. (Verified)
- Strong conceptual model (tokens + variants + theme config). (Verified)
- Provides playground, example layouts, and customization guidance. (Verified)

## Design Interpretation
- Radix Themes is a **systematic, token-first design system** with strong composability and tunable knobs (accent/gray/radius/scaling/panel background).
- It aims for coherent defaults that can be themed without losing structural consistency.

## Potential Opportunity for AnonUI
- Adopt Radix-like token rigor (explicit scales and usage semantics) but define a more distinctive AnonUI visual personality.
- Learn from 12-step color semantics and radius/spacing/shadow scales; avoid exposing too many knobs before AnonUI identity is approved.
- Improve on Radix by pairing token rigor with stronger motion and editorial/brand guidance (Radix foundation motion guidance not evident in inspected pages).

## Evidence Gaps / Not Inspected
- Radix Primitives accessibility implementation details per component (keyboard/focus behavior specifics).
- Full component state/motion specs.
- Live visual screenshots in this session (tool limitation).
- Form/navigation component detailed docs.