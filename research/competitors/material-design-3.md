# Material Design 3 (M3)

- **URL:** https://m3.material.io/
- **Category:** Design system
- **Date inspected:** 2026-12-08
- **Access status:** Inspected (official docs pages via browser + text extraction; screenshots captured)
- **Primary sources inspected:**
  - https://m3.material.io/styles/color/roles
  - https://m3.material.io/styles/typography/overview
  - https://m3.material.io/styles/elevation/overview
  - https://m3.material.io/styles/motion/overview
  - https://m3.material.io/components/buttons/overview
  - https://m3.material.io/components/cards/overview

## Evidence Notes
- Screenshots saved under `research/screenshots/material-design-3/` (`color-roles.jpeg`, `typography-overview.jpeg`, `shape-scale-tokens.jpeg`, `elevation-overview.jpeg`, `motion-overview.jpeg`, `buttons-overview.jpeg`, `cards-overview.jpeg`).
- Some screenshot files are very small (likely limited capture due environment window visibility constraints), but pages were opened and text was extracted from live pages.
- M3 pages are JS-rendered; webfetch returned limited/no content for some URLs, so browser extraction was used.

## Verified Observations

### 1. Typography and font systems
- M3 type scale includes 15 baseline and 15 emphasized styles (30 total). (Verified: typography overview text)
- Five role groups: display, headline, title, body, label. (Verified)
- Emphasized styles added in M3 Expressive update (May 2025) for highlighted moments/hierarchy. (Verified)
- Uses typography tokens (font, line height, size, tracking, weight, etc.) and type roles describe size (small/medium/large) for adaptability. (Verified)
- Mentions variable fonts (Roboto Flex/Serif/Mono) and editorial treatments; Google Sans Flex referenced in article link. (Verified)
- Supports language-script height adaptation (Aug 2026 update noted on page). (Verified)

### 2. Color palettes and semantic color tokens
- 26 standard color roles organized into six groups: primary, secondary, tertiary, error, surface, outline. (Verified: color roles page)
- Core concepts: `Surface`, `Primary/Secondary/Tertiary`, `Container`, `On`, `Variant`. (Verified)
- Role mapping emphasizes accessible pairings and minimum contrast (page states "accessible minimum 3:1 contrast" for pairs). (Verified)
- Detailed role sets:
  - Primary: `primary`, `on-primary`, `primary-container`, `on-primary-container`
  - Secondary: `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container`
  - Tertiary: `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container`
  - Error: `error`, `on-error`, `error-container`, `on-error-container`
  - Surface: `surface`, `on-surface`, `on-surface-variant`, plus 5 container levels (`surface-container-lowest/low/default/high/highest`), inverse roles (`inverse-surface`, `inverse-on-surface`, `inverse-primary`)
  - Outline: `outline`, `outline-variant` (Verified)
- Add-on fixed accent roles exist (`primary/secondary/tertiary fixed`, `fixed-dim`, and corresponding on colors) for cases needing stable tone across light/dark. (Verified)
- Guidance includes explicit do/don't pairing rules and warnings about breaking contrast when remapping. (Verified)

### 3. Spacing systems
- **Not fully inspected in this pass.** M3 has layout/spacing guidance elsewhere, but specific spacing scale tokens were not captured in the inspected pages.
- Component specs often define padding/size metrics (buttons mention padding recommendations). (Partially verified)

### 4. Border radius and border treatments
- Shape is a core style dimension (shape page exists; shape scale tokens page opened). (Verified by navigation/page title)
- Button overview states M3 uses fully-rounded corner radius (vs M2 slightly rounded) and shape options (round/square) with shape morph on press/selected. (Verified)
- Outline roles define boundary/divider usage (`outline` for important boundaries, `outline-variant` for decorative dividers/less emphasized boundaries). (Verified)
- **Not inspected:** exact shape scale token values (page text extraction was incomplete for shape scale tokens).

### 5. Shadows and elevation
- Elevation measured in dp as distance on z-axis between surfaces. (Verified)
- Uses elevation levels/tokens; tokens codify z-distance for consistency. (Verified)
- M3 difference from M2: shadows not applied by default at all levels; use shadows only when required. Color/surface tone can depict elevation; compatible with dynamic color. (Verified)
- Components have default resting elevation; avoid changing defaults; elevation can change on interaction (e.g. hover). (Verified)

### 6. Button design and variants
- Button variants/configs documented as: elevated, filled, tonal, outlined, text (color/style options) plus two variants default and toggle. (Verified)
- Five size recommendations: extra small, small, medium, large, extra large. (Verified)
- Two shape options: round and square. Shape morphs when pressed and when selected. (Verified)
- Optional leading icon; labels concise and sentence case. (Verified)
- M3 Expressive update: wider shape/size variety, toggle functionality, shape morphing. (Verified)
- Differences from M2: updated color mappings/dynamic color compatibility, icons and labels share same color, neutral text button no longer recommended, icon size 20dp standard, fully-rounded corners, taller default (40dp). (Verified)

### 7. Card design
- Three variants: elevated, filled, outlined. (Verified)
- Cards contain related elements (images, headlines, supporting text, buttons, lists, other components). (Verified)
- Flexible layouts/dimensions based on contents. (Verified)
- Differences from M2: new color mappings/dynamic color compatibility, lower elevation/no shadow by default, three official variants. (Verified)

### 8. Navigation patterns
- Navigation components exist in M3 component system (site navigation includes Components; color roles page references navigation bar selection/icon states). (Verified partially)
- **Not inspected in detail:** navigation bar/rail/drawer specs in this pass.

### 9. Iconography
- Material icon usage implied across components (buttons can contain leading icon; icon guidance exists in ecosystem), but no dedicated icon design spec page was inspected in this pass. (Partially verified)
- **Not inspected:** icon grid/stroke/optical rules.

### 10. Form elements
- Text fields/components exist in system; color roles include text field outline mapping example. (Partially verified)
- **Not inspected:** detailed text field specs/states in this pass.

### 11. Component architecture
- Strong role-based system: foundations (color/type/shape/elevation/motion) feed component specs/guidelines/accessibility. (Verified from site structure and page types)
- Components have overview/specs/guidelines/accessibility sections (buttons/cards pages show this structure). (Verified)
- Tokenized approach across color/typography/elevation/motion. (Verified)

### 12. Hover, focus and active states
- Interaction states are a foundation concern (states page exists). Elevation page notes components can change elevation in response to hover. (Verified partially)
- **Not inspected:** full state layer specs/opacities.

### 13. Animation and transitions
- M3 Expressive motion physics system (May 2025) uses springs (stiffness, damping, initial velocity), replacing easing/duration-based system. (Verified)
- Two preset motion schemes: expressive (overshoots/bounce) and standard (minimal bounce). (Verified)
- Spring tokens for spatial and effects; speeds default/fast/slow. (Verified)
- Motion scheme applied at product level for easy swapping. (Verified)

### 14. Responsive behavior
- Typography and color guidance references adaptation across contexts/devices/window class sizes (e.g., surface color consistency across breakpoints, type roles adapt to device/context). (Verified partially)
- **Not inspected:** full responsive layout grid specs.

### 15. Accessibility
- Color system built around accessible pairings and role usage; guidance warns improper mappings break contrast/accessibility. (Verified)
- Components include accessibility sections in docs structure. (Verified)
- "On" roles explicitly for text/icons on paired colors. (Verified)

### 16. Documentation and developer experience
- Highly structured docs: overview/specs/guidelines/accessibility per component; foundations have overviews/tokens. (Verified)
- Includes availability/resources tables by design/implementation platform. (Verified)
- Clear do/don't guidance and rationale in foundations (especially color). (Verified)

## Design Interpretation
- M3 is a **comprehensive, prescriptive, token-semantic system** optimized for consistency, accessibility, and cross-platform implementation.
- It favors systematic role mapping (color/elevation/motion/type) over ad-hoc visual choices.

## Potential Opportunity for AnonUI
- Adopt M3's clarity around semantic roles and accessibility pairings, but with a lighter, less prescriptive visual identity.
- Borrow the discipline of "role + state + token" documentation.
- Avoid M3's potential heaviness/ubiquity by making AnonUI more visually distinctive and less platform-generic.
- Use motion intentionally; M3's spring-token model is strong but may be more system than AnonUI needs early on.

## Evidence Gaps / Not Inspected
- Exact shape scale token values (shape page extraction incomplete).
- Full spacing/layout system.
- Text field/navigation detailed specs.
- Iconography system details.
- State layer token specifics.
- Some screenshots are limited-capture due environment constraints.