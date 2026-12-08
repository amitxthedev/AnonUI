# shadcn/ui

- **URL:** https://ui.shadcn.com
- **Category:** UI component library / design system pattern
- **Date inspected:** 2026-12-08
- **Access status:** Inspected (docs pages + GitHub raw source)
- **Primary sources inspected:**
  - https://ui.shadcn.com/docs/theming
  - https://ui.shadcn.com/docs/components/button
  - https://ui.shadcn.com/docs/components/card
  - https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/app/globals.css

## Evidence Notes
- Screenshot capture attempted via in-app browser; screenshot tool failed due to visible-window requirement in this environment. Evidence below is based on verified doc text and source file.
- No invented features; unobserved areas marked as not inspected.

## Verified Observations

### 1. Typography and font systems
- Theming docs focus on color/radius tokens and do not define a full type scale. (Verified: theming page content.)
- Source `globals.css` defines font token hooks: `--font-sans: var(--font-sans); --font-heading: var(--font-heading); --font-mono: var(--font-mono);` and maps them in `@theme inline`. (Verified: globals.css)
- Docs include a `Typeset` section in navigation and `@import "shadcn/tailwind.css"` in theme scaffold, suggesting typography is handled via styles/utilities but not prescribed as a single canonical font scale in the theming page. (Verified: nav + globals.css import)
- **Not inspected:** full Typeset docs details and exact default font families in runtime.

### 2. Color palettes and semantic color tokens
- Uses semantic CSS variable tokens with background/foreground pairing convention: `background/foreground`, `card/card-foreground`, `popover/popover-foreground`, `primary/primary-foreground`, `secondary/secondary-foreground`, `muted/muted-foreground`, `accent/accent-foreground`, `destructive`, `border`, `input`, `ring`, `chart-1..5`, sidebar tokens. (Verified: theming docs)
- Convention: “base token controls surface color and `-foreground` controls text/icon color on that surface”; background suffix omitted for surface token (e.g. `primary` + `primary-foreground`). (Verified)
- Default theme uses OKLCH values; neutral base shown (`--radius: 0.625rem`, `--background: oklch(1 0 0)`, `--foreground: oklch(0.145 0 0)`, dark mode inverted). (Verified: theming scaffold)
- Supports base color choices during init/preset (`Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe`). (Verified)
- Includes functional chart/sidebar/surface/code/selection tokens in actual app globals.css (more than minimal docs example). (Verified: globals.css)
- Dark mode implemented by overriding same tokens under `.dark`. (Verified)

### 3. Spacing systems
- No explicit spacing scale/token system documented on theming page; spacing is primarily expressed via Tailwind utility classes in components. (Verified by absence in theming docs; component examples use classes like `px-4`, `py-2`, `gap-2` in source patterns)
- Card component introduces a local spacing variable `--card-spacing` (`[--card-spacing:--spacing(4)]` default, `data-[size=sm]:[--card-spacing:--spacing(3)]`) and uses it for internal padding/gap. (Verified: card docs changelog/examples)
- **Not inspected:** global spacing scale beyond Tailwind defaults.

### 4. Border radius and border treatments
- Base radius token `--radius` (default `0.625rem` in docs scaffold). (Verified)
- Derived radius scale via `@theme inline`: `--radius-sm: calc(var(--radius) * 0.6)` through `--radius-4xl: calc(var(--radius) * 2.6)`. (Verified)
- Borders use semantic tokens (`--border`, `--input`) and utilities like `border-border`; dark mode uses alpha borders (`--border: oklch(1 0 0 / 10%)`, `--input: oklch(1 0 0 / 15%)`). (Verified)
- Components commonly use rounded corners (e.g. card `rounded-xl`, button examples include `rounded-full` option). (Verified: card/button docs)

### 5. Shadows and elevation
- Theming docs do not define shadow tokens. (Verified by absence)
- Card example/style uses `ring-1 ring-foreground/10` and background surfaces rather than explicit shadow tokens in the documented implementation; visual elevation appears minimal. (Verified: card docs snippet)
- **Not inspected:** full shadow usage across all components.

### 6. Button design and variants
- Variants: `default`, `outline`, `ghost`, `destructive`, `secondary`, `link`. (Verified: button docs API)
- Sizes: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`. (Verified)
- Supports icon buttons, icon+label (with `data-icon="inline-start|end"` spacing convention), rounded style (`rounded-full` class), loading spinner composition, button groups, as-link via `buttonVariants`. (Verified)
- Cursor behavior note: Tailwind v4 default cursor changed; docs suggest optional CSS to restore pointer for buttons. (Verified)
- Accessibility/semantics note: docs explicitly warn not to use `<Button render={<a />} nativeButton={false}>` for links because it applies `role="button"`; recommend `buttonVariants` with plain `<a>`. (Verified)

### 7. Card design
- Composition pattern: `Card` root + `CardHeader` (`CardTitle`, `CardDescription`, `CardAction`) + `CardContent` + `CardFooter`. (Verified)
- Props/features: `size` (`default|sm`), `--card-spacing` CSS variable for spacing control, image composition (image before header), optional edge-to-edge content using negative margins. (Verified)
- Visual treatment in docs: `rounded-xl`, `bg-card`, `text-card-foreground`, `ring-1 ring-foreground/10`, footer can use `border-t bg-muted/50`. (Verified)

### 8. Navigation patterns
- Docs site shows sidebar navigation and component categories; component library includes `Navigation Menu`, `Sidebar`, `Breadcrumb`, `Menubar`, `Pagination`, `Tabs`. (Verified: nav/component list)
- **Not inspected:** detailed behavior/visual specs of Navigation Menu/Sidebar components beyond presence.

### 9. Iconography
- Uses Lucide icons in examples (`ArrowUpIcon`, `CircleFadingArrowUpIcon`) and also shows Tabler in one example (`IconGitBranch`). (Verified: button docs)
- Theming/create flow mentions "preview colors, radius, fonts, and icons" (icon selection in create tooling implied). (Verified: theming page text)
- No dedicated icon design rules/system documented in inspected pages. (Verified by absence)

### 10. Form elements
- Component inventory includes Input, Textarea, Select, Native Select, Checkbox, Radio Group, Switch, Slider, Label, Field, Input Group, Input OTP, Combobox, Date Picker, Calendar. (Verified: component list)
- Theming tokens include `--input` and `--ring` for form/control treatment and focus rings. (Verified)
- **Not inspected:** detailed form validation/state patterns per component.

### 11. Component architecture
- Architecture is copy-in / code-owned component pattern (CLI adds components) with shared theming tokens. (Verified: install commands and theming model)
- Supports multiple style variants ("base-nova" seen in config; globals.css sources many style folders like `base-vega`, `radix-nova`, etc., indicating multi-style system). (Verified: components.json example + globals.css)
- Uses data-slot/class composition patterns (`data-slot="card-content"`, variant/size props). (Verified)
- Built to work with Tailwind CSS v4 and CSS variables; also supports non-css-variable mode (`--no-css-variables`). (Verified)

### 12. Hover, focus and active states
- Theming defines `ring` token for focus rings/outlines and maps it to Tailwind. (Verified)
- Base layer in globals.css includes `* { @apply border-border outline-ring/50; }` and link/button active opacity behavior (`a:active, button:active { @apply opacity-60 md:opacity-100; }`). (Verified)
- Component states mostly encoded in class utilities (not fully enumerated in inspected docs). (Verified partially)

### 13. Animation and transitions
- globals.css imports `tw-animate-css`. (Verified)
- No dedicated motion token system documented in theming page. (Verified by absence)
- **Not inspected:** per-component animation specs.

### 14. Responsive behavior
- Uses Tailwind responsive utilities/patterns (examples show `md:` classes; globals.css defines breakpoints `--breakpoint-3xl/4xl`). (Verified)
- Components use responsive/data-driven class patterns; docs mention RTL support and mobile considerations in places. (Verified partially)

### 15. Accessibility
- Semantic token pairing supports contrast-aware theming; dark mode supported. (Verified)
- Focus ring token exists (`ring`). (Verified)
- Button docs include semantic guidance for link usage (avoid incorrect role). (Verified)
- RTL guides referenced for components (Button/Card docs include RTL sections). (Verified)
- **Not inspected:** formal WCAG audit results / keyboard test per component.

### 16. Documentation and developer experience
- Docs are component-centric with install/usage/examples/API reference/changelog sections. (Verified: button/card pages)
- CLI-driven installation (`pnpm dlx shadcn@latest add ...`). (Verified)
- Theming docs provide copy-paste token scaffold and migration notes (card spacing changelog). (Verified)
- Strong DX orientation: pragmatic, code-first, easy to customize.

## Design Interpretation
- shadcn/ui prioritizes **developer-owned implementation** over a rigid runtime design system. The system is a token + recipe starter, not a locked visual language.
- Visual identity is intentionally neutral/minimal, making it adaptable but also easy for products to look similar if defaults are not customized.

## Potential Opportunity for AnonUI
- Offer a more opinionated, distinctive default identity while keeping token clarity.
- Define explicit typography/spacing/motion/elevation systems (shadcn leaves much to Tailwind/default choices).
- Provide stronger design rationale and visual QA standards per component, not just code recipes. 
- Keep the good part: semantic token naming and component composability. 

## Evidence Gaps / Not Inspected
- Full Typeset docs and actual default font selection behavior in create presets.
- Full source for button/card classes in current style variant.
- Runtime interaction states (hover/focus/active) via live visual inspection/screenshots.
- Navigation/form component detailed behavior pages.
