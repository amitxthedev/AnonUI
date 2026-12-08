# Foundations Findings (Track A)

**Date:** 2026-12-08  
**Status:** Research synthesis (no AnonUI design decisions finalized)  
**Inputs:** 
- `research/competitors/shadcn-ui.md`
- `research/competitors/radix-ui.md`
- `research/competitors/material-design-3.md`
- `research/competitors/linear.md`
- `research/comparisons/foundations-comparison.md`

## 1. Strongest Design Decisions (by reference)

### shadcn/ui
- **Semantic token pairing (`background`/`foreground`, etc.)** — simple mental model for surfaces and text. (Verified)
- **Code-owned component model** — teams can adapt without fighting a black-box library. (Verified)
- **Practical docs/DX** — install, usage, API, changelog, migration notes. (Verified)
- **Local component spacing token example (`--card-spacing`)** — shows a path for controlled density. (Verified)

### Radix UI (Themes)
- **Explicit scales** for typography/spacing/radius/shadows with tokens. (Verified)
- **Color scale semantics** (1-12 mapped to backgrounds/interactive/borders/text) — teaches usable color logic. (Verified)
- **Theme-level control** (`accentColor`, `grayColor`, `radius`, `scaling`, `panelBackground`) gives coherence. (Verified)
- **Component prop discipline** (size/variant/color/radius/highContrast) supports predictable APIs. (Verified)

### Material Design 3
- **Role-based color system** with strong "on/ container / variant / inverse / fixed" semantics. (Verified)
- **Accessibility-oriented pairing guidance** (explicit do/don't, contrast implications). (Verified)
- **System completeness** (foundations + component specs/guidelines/accessibility). (Verified)
- **Motion physics scheme model** (expressive/standard, spatial/effects tokens) is conceptually robust. (Verified)

### Linear
- **Restrained visual identity** (dark neutrals, crisp contrast, minimal ornament). (Verified by observed tokens)
- **Strong hierarchy and product realism** in UI presentation. (Verified)
- **Confidence through reduction** — few colors, clear type hierarchy, purposeful controls. (Interpretation supported by evidence)

## 2. Weaknesses / Limitations

### shadcn/ui
- Foundation guidance is light (typography/spacing/motion/elevation mostly left to Tailwind/user choices). (Verified)
- Neutral defaults can become generic when uncustomized. (Interpretation)
- Consistency depends on team discipline because code is copied/modified. (Interpretation)

### Radix UI (Themes)
- Systematic but can feel visually generic/"system-default" without strong brand layer. (Interpretation)
- Many knobs can encourage tinkering before identity is settled. (Interpretation)
- Motion foundation guidance was not evident in inspected foundation pages (gap/risk). (Verified by absence)

### Material Design 3
- Highly prescriptive and large; can be heavy for a small young library. (Interpretation)
- Strong Material identity can bias implementations toward "Google-like" patterns if copied too literally. (Interpretation)
- Some areas require deep spec reading to apply correctly (costly for small teams). (Interpretation)

### Linear
- Not a public reusable design system (hard to extract formal tokens/rules). (Verified)
- Dark, product-specific aesthetic is not directly transferable as a general UI library identity. (Interpretation)
- Evidence in this pass was limited to homepage DOM/text (no interaction/motion/state deep dive). (Verified limitation)

## 3. Common Patterns Across Competitors

- Semantic color roles/tokens are foundational (named purpose > raw hex usage).
- Components expose variants/sizes through predictable APIs.
- Radius and surface treatment are major identity levers.
- Composable component anatomy is preferred (Card parts, slots, asChild patterns).
- Accessibility is at least partially encoded in system structure (contrast roles, focus/semantic guidance).

## 4. Overused Design Conventions (Caution for AnonUI)

- "Default SaaS" look: neutral gray + rounded-xl cards + subtle ring/shadow + generic accent.
- Full-pill buttons everywhere (friendly, but often reduces seriousness/clarity).
- Soft-everything styling (radius + shadow + pastel) with weak hierarchy.
- Too many variants without decision rules.
- Motion as decoration (bouncy/flashy) instead of state communication.
- Dark-mode clones of popular dev tools (Linear-like) without original voice.

## 5. Opportunities for AnonUI (Original, not copied)

1. **Opinionated but explainable foundations**
   - Publish clear token scales (type/space/radius/elevation/motion) with usage rules and rationale.
   - Keep the system small at first: fewer tokens, better decisions.

2. **"Semantic rigor + distinctive personality"**
   - Use M3/Radix-style semantic discipline, but define an AnonUI visual character (not Material, not Linear, not default shadcn).

3. **State-first component design**
   - Specify hover/focus/active/disabled/loading/invalid states before adding visual variants.

4. **Evidence-backed component decisions**
   - Every component starts with research + comparison + approved direction (already in workflow).

5. **Motion with purpose**
   - Small token set (duration/easing) tied to interaction meaning; reduced-motion from day one.

## 6. Three Possible Original Design Directions for AnonUI (Proposed, not approved)

> These are research-informed directions only. No colors/fonts/tokens are final. Founder approval required.

### Direction A — "Technical Editorial" (Recommended for exploration)
**Core idea:** Precise, calm, information-first UI with editorial typography and disciplined surfaces.

- **Visual character:** sharp-but-not-harsh geometry, clear grid, strong text hierarchy, low ornament.
- **Typography feel:** expressive headings + highly readable body; numeric/data clarity matters.
- **Color feel:** restrained neutrals with one decisive accent; semantic colors muted but clear.
- **Surfaces/borders:** border-led structure, minimal shadows, subtle elevation.
- **Motion:** quick, functional, almost invisible; used for state clarity.
- **Best for:** dashboards, docs, design-system tooling, serious product interfaces.
- **Risks:** can feel too austere if spacing/type rhythm is not tuned.

### Direction B — "Warm Utility"
**Core idea:** Practical product UI with human warmth and approachable geometry.

- **Visual character:** slightly softer radii, warm neutrals, friendly but controlled contrast.
- **Typography feel:** modern sans with approachable tone; clear but less severe than A.
- **Color feel:** warm gray base + calm accent (non-neon), gentle semantic palette.
- **Surfaces/borders:** soft surfaces with light borders; shadows only for overlays.
- **Motion:** gentle easing for feedback and transitions; still restrained.
- **Best for:** general SaaS, onboarding-heavy products, mixed content + forms.
- **Risks:** can drift into generic "friendly SaaS" if not tightly governed.

### Direction C — "High-Contrast Instrument"
**Core idea:** Dense, high-signal interface language for power users.

- **Visual character:** compact spacing, stronger contrast, crisp edges, clear status encoding.
- **Typography feel:** utilitarian sans/mono accents for data; compact but legible scale.
- **Color feel:** dark/light themes with strong functional color signals.
- **Surfaces/borders:** solid panels, explicit separators, minimal blur/glow.
- **Motion:** snappy and minimal; prioritizes responsiveness.
- **Best for:** developer tools, ops dashboards, AI workflow products.
- **Risks:** can feel harsh or "Linear-clone-adjacent" if over-indexed on dark mode and density.

## 7. Suggested Next Step (Awaiting Founder Approval)

1. Choose one direction (A/B/C) as the **research lens** (not final identity).
2. Run a focused foundation pass for that direction:
   - typography candidates + scale proposal
   - color role model + palette proposal
   - radius/spacing/elevation/motion starter tokens
3. Present 2-3 concrete options per foundation area with evidence and tradeoffs.
4. Founder approves/rejects; then we prototype one component (recommended: Button) to validate the foundation. 

## Evidence Honesty Note

- Screenshots were captured for Material Design 3 pages (files saved in `research/screenshots/material-design-3/`), though some captures were limited by environment window visibility.
- Screenshot capture for shadcn/Radix/Linear pages failed due visible-window requirement; those reports rely on verified docs/DOM text evidence.
- No AnonUI components/tokens were designed or finalized in this phase.