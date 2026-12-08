# ANONUI Roadmap

**Status:** Active planning document (long-term scope)  
**Last updated:** 2026-12-08  
**Creative Director:** Founder (final approval on all major design directions/tokens)

## Immediate Priority (Now)

**Typography Validation (Direction 1 — Precision Grotesk, exploration only)**
- Keep selected direction: IBM Plex Sans + IBM Plex Mono (not final tokens).
- Refine proposal: responsive scale, role usage rules, spacing/line-length guidance.
- Validate in a small component specimen (recommended: button + input + nav label + card heading).
- Do not finalize typography tokens without founder approval.

## Governance (Applies to All Work)

- AI may research, propose, implement specimens, test, and recommend improvements.
- AI must not independently finalize visual identity or design tokens.
- Every major design direction requires founder approval.
- Research existing professional implementations before design decisions.
- Do not copy shadcn/Material/Radix/Linear or any other system.
- Avoid generic AI-generated component designs.
- Every component must have a documented purpose and usage rules.
- Prefer React + JavaScript (not TypeScript), reusable components, accessibility, and responsive behavior.

## Long-Term Scope (Expanded)

AnonUI will become a complete, original UI design system (not just typography/buttons/cards).

### 1. Foundations
- Typography system (scale, roles, hierarchy, responsive rules, usage)
- Color system (brand/neutral/semantic roles, themes, contrast)
- Spacing/layout/grid/container system
- Radius/borders/elevation/surface treatments
- Iconography foundations (grid, stroke, optical rules)
- Motion/interaction foundations (tokens, principles, reduced motion)
- Accessibility foundations (focus, contrast, semantics, keyboard patterns)
- Design tokens and governance

### 2. Identity
- Original AnonUI visual identity (personality, principles, visual language)
- Original custom icon family (consistent construction system)
- Custom badge/indicator language
- Illustration/data-visual style rules (when needed)
- Voice/tone for UI copy patterns (labels, helper text, empty states)

### 3. Core Components
- Buttons and action controls (variants, sizes, states, icon buttons, groups)
- Form elements/input controls (input, textarea, select, checkbox, radio, switch, slider, validation)
- Cards/panels/containers (content structure, emphasis levels, interactive states)
- Navigation components (navbar, sidebar, tabs, breadcrumbs, menus)
- Feedback/notification components (alerts, toasts, badges, progress, empty states)
- Overlays/dialogs/popovers/tooltips (dialogs, drawers, popovers, tooltips, command/menu surfaces)

### 4. Advanced Components
- Tables and data display components (tables, lists, pagination, filters, sorting)
- Charts and data visualization (chart primitives, legends, tooltips, data states)
- Advanced interactive components (date pickers, combobox, command palette, draggable/sortable patterns where justified)
- Rich content/editorial components (blocks, callouts, media, code/preview patterns as needed)

### 5. Motion & Interaction Patterns
- Hover/focus/press/disabled/loading states
- Enter/exit transitions (overlays, menus, drawers)
- Micro-interactions (feedback, toggles, progress)
- Page/section transitions (only when purposeful)
- Gesture/drag interactions (advanced, when needed)

### 6. Responsive Layout Patterns
- App shell layouts
- Content/dashboard layouts
- Form layouts
- Marketing/content layouts
- Responsive navigation patterns

### 7. Reusable Website Sections & Templates
- Hero, feature, pricing, testimonials, FAQ, CTA, footer, etc.
- Page templates composed from approved components/tokens
- Section variants with clear purpose (no filler sections)

## Sequencing (Long-Term, Approval-Gated)

1. **Foundations / Identity (in progress):** typography validation -> color/spacing/radius/motion proposals
2. **Core primitives:** buttons, inputs, badges/indicators, icons (initial set), cards
3. **Navigation + feedback + overlays:** compose real product patterns
4. **Data display/advanced:** tables, charts, complex interactions
5. **Sections/templates:** only after component foundations are stable

## Non-Goals (Current Phase)

- Building all components now
- Generating full website pages/templates now
- Finalizing visual identity/tokens without approval
- Copying existing UI libraries
