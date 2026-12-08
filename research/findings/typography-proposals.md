# Typography Proposals (Direction A Exploration)

**Date:** 2026-12-08  
**Status:** Direction 1 selected by founder (2026-12-08). Detailed typography tokens still proposed/not finalized.  
**Direction lens:** A — Technical Editorial (exploration only, not final identity)  
**No typography tokens finalized.**

## Targeted Research Summary

### shadcn/ui (verified)
- Typography is handled pragmatically: theme font hooks (`--font-sans`, `--font-heading`, `--font-mono`) in globals; components/examples use Tailwind utilities.
- shadcn/typeset docs (inspected) define a rhythm system with 3 controls: `--typeset-size` (base), `--typeset-leading` (line-height), `--typeset-flow` (block spacing). Also supports font-body/heading/mono variables and presets.
- Takeaway: simple rhythm controls + font-role variables are practical; full type scale is still a product decision.

### Radix Themes (verified)
- 9-step type scale with exact values (size/line-height/letter-spacing) from 12px/16px to 60px/60px.
- Weights: light 300, regular 400, medium 500, bold 700.
- Default font stack is system UI; strong token customization (`--default-font-family`, heading/code/em/quote).
- Text/Heading components share `size` and `weight`.
- Takeaway: explicit scale + tokenized font roles + tight tracking on larger sizes.

### Material Design 3 (verified)
- 5 role groups: display, headline, title, body, label.
- 15 baseline + 15 emphasized styles (30 total), tokenized.
- Emphasized styles support expressive hierarchy; variable fonts and language-script adaptation considered.
- Takeaway: role naming is clear; too many styles can be heavy for early AnonUI.

### Linear (verified, partial)
- Homepage DOM showed `--font-regular: "Inter Variable", "SF Pro Display", -apple-system...` and strong heading hierarchy.
- Visual character: precise, compact, product/technical, high contrast.
- Takeaway: strong clarity and restraint; but Inter-led dark-tool aesthetic is common and not a distinctive AnonUI identity by itself.

### Additional references (context, not full competitor audits)
- IBM Plex family: technical/engineered tone, strong sans+mono pairing.
- Instrument Serif/Sans: contemporary editorial contrast with usable UI sans.
- Source Serif 4 / Source Sans 3 / Source Code Pro: robust open-source editorial/technical family with broad readability.

## Proposal 1 — Precision Grotesk

**Font families**
- Heading/UI/Body: IBM Plex Sans (400, 500, 600, 700)
- Mono/metadata: IBM Plex Mono (400, 500)

**Pairing logic**
- One sans family does most work; mono adds technical/measurement voice for metadata, IDs, versions.

**Heading scale (desktop proposal)**
- Display: 56 / 0.98 / -0.035em / 600
- H1: 40 / 1.05 / -0.03em / 600
- H2: 30 / 1.15 / -0.02em / 600
- H3: 22 / 1.25 / -0.01em / 500
- H4: 16 / 1.4 / -0.005em / 600

**Body scale**
- Body: 16 / 1.75 / 0 / 400
- Small: 13 / 1.7 / 0 / 400
- Label/UI: 12 / 1.4 / +0.04em / 500 (uppercase when used as label)

**Strengths**
- Technical, credible, coherent.
- Good for UI + docs + data.
- Mono pairing supports "design system/tooling" personality.

**Weaknesses**
- Less "editorial" than serif-led directions.
- Can feel familiar/corporate if not tuned.

**Why it fits AnonUI (Direction A)**
- Strong clarity and information hierarchy with a toolmaking character.

## Proposal 2 — Editorial Contrast

**Font families**
- Display/H1/H2: Instrument Serif (400, italic optional later)
- UI/Body/H3/H4: Instrument Sans (400, 500, 600, 700)
- Mono/metadata: IBM Plex Mono (400, 500)

**Pairing logic**
- Serif provides editorial voice for major statements; sans keeps UI controls/body practical.

**Heading scale (desktop proposal)**
- Display: 64 / 0.95 / -0.03em / 400
- H1: 44 / 1.02 / -0.025em / 400
- H2: 32 / 1.12 / -0.015em / 400
- H3: 20 / 1.3 / -0.01em / 600 (sans)
- H4: 15 / 1.45 / 0 / 600 (sans)

**Body scale**
- Body: 16 / 1.8 / 0 / 400
- Small: 13 / 1.75 / +0.005em / 400
- Label/UI: 12 / 1.4 / +0.06em / 600 (uppercase)

**Strengths**
- Most distinctive visual voice.
- Strong editorial personality while still usable.
- Clear separation between statement and interface.

**Weaknesses**
- Serif display can become "magazine-like" if overused.
- Requires discipline in where serif appears.

**Why it fits AnonUI (Direction A)**
- Balances editorial character with technical restraint when serif is limited to key moments.

## Proposal 3 — Readerly Technical

**Font families**
- Display/H1: Source Serif 4 (400, 500, 600, 700)
- Body/UI/H2-H4: Source Sans 3 (400, 500, 600, 700)
- Mono/metadata: Source Code Pro (400, 500)

**Pairing logic**
- Serif gives trustworthy editorial/readability tone; Source Sans keeps interface neutral and robust.

**Heading scale (desktop proposal)**
- Display: 58 / 1.0 / -0.025em / 600
- H1: 42 / 1.08 / -0.02em / 600
- H2: 30 / 1.2 / -0.015em / 600 (sans)
- H3: 22 / 1.3 / -0.01em / 600 (sans)
- H4: 16 / 1.45 / 0 / 600 (sans)

**Body scale**
- Body: 17 / 1.75 / 0 / 400
- Small: 14 / 1.7 / 0 / 400
- Label/UI: 12 / 1.4 / +0.05em / 600 (uppercase)

**Strengths**
- Very readable and stable.
- Broad language/script support family (practical).
- Calm, credible, documentation-friendly.

**Weaknesses**
- Less striking than Direction 2.
- Risks feeling conventional.

**Why it fits AnonUI (Direction A)**
- Strong readability and structure; can feel technical-editorial with careful spacing and restrained color.

## Specimen

- Comparison page: `prototypes/typography/index.html`
- Same sample content used across all 3 directions (nav, display, H1-H4, paragraph, small text, label, buttons, numbers/metadata).
- Preview shown via browser preview tool; screenshot capture unavailable due environment window-visibility limitation. Local server was used for browser open attempt (`python -m http.server 4173`).

## Decision Needed

Founder selects one direction (or asks for a hybrid revision). No tokens finalized until approval.

---

## Validation Specimen (Direction 1) — 2026-12-08

**Specimen:** `prototypes/typography/validation.html`  
**Screenshots (actual browser rendering, Edge headless):**
- `research/screenshots/typography-validation/desktop-1440.png` (1440px)
- `research/screenshots/typography-validation/tablet-768.png` (768px)
- `research/screenshots/typography-validation/mobile-375.png` (375px)

**Scope tested:** nav, display/H1-H6, body/supporting text, label, primary/secondary buttons, icon button, text input, card, metric, 3 temporary badge variants, monospace metadata.  
**Not finalized:** typography tokens, icons, badges, colors, spacing system.

### Proposed Responsive Scale (validation draft)

| Role | Desktop | Tablet (<=768) | Mobile (<=420) | Weight | Line height | Tracking | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Display | 56px | 44px | 38px | 600 | 0.98-1.0 | -0.035em | Rare hero use |
| H1 | 40px | 34px | 30px | 600 | 1.05-1.08 | -0.03em | Page title |
| H2 | 30px | 26px | 24px | 600 | 1.15-1.18 | -0.02em | Section heading |
| H3 | 22px | 20px | 19px | 500 | 1.25-1.28 | -0.01em | Subsection/card title |
| H4 | 18px | 17px | 17px | 600 | 1.35 | -0.005em | Small heading |
| H5 | 15px | 15px | 15px | 600 | 1.45 | 0 | Dense UI heading |
| H6 | 13px | 13px | 13px | 600 | 1.45 | +0.04em | Uppercase marker |
| Body | 16px | 16px | 15px | 400 | 1.75 | 0 | Default reading text |
| Supporting | 14px | 14px | 13px | 400 | 1.7 | 0 | Secondary text/help |
| Label/UI | 12-14px | 12-14px | 12-14px | 500-600 | 1.4 | 0 to +0.06em | Labels/nav/buttons |
| Mono/meta | 12-13px | 12-13px | 12-13px | 400-500 | 1.6-1.7 | 0 | IDs, versions, metrics metadata |

### Visual Test Notes (actual rendered)

- **1440px desktop:** Layout holds cleanly; hierarchy is readable; nav/card/input/button grouping is clear.
- **768px tablet:** Specimen stacks into one column (intended). Type scale reduces appropriately for Display/H1-H2-H3; body remains readable.
- **375px mobile:** No horizontal overflow observed in layout structure; buttons remain tappable; card/input fit width; Display/H1 still strong but close to dense. H6 uppercase marker is small but legible.

### Critique

**What works**
- IBM Plex Sans gives a clear, technical, neutral voice; good fit for Direction A.
- Display/H1/H2 hierarchy is strong and controlled.
- Mono metadata (version, metric delta, token-like note) reinforces "tool/system" character without overpowering.
- Body/supporting sizes are readable with comfortable line height (1.7-1.75).
- Uppercase label treatment works for system markers when used sparingly.

**What looks generic**
- The black primary button + outlined secondary button is functional but familiar (common starter pattern).
- Neutral gray borders/surfaces are safe but not yet a distinctive AnonUI identity.
- Badge shapes/treatments are generic placeholders (expected; temporary).

**What feels inconsistent / weak**
- H3 (500 weight) feels slightly underpowered next to H2/H4 (600); may need 600 or tighter size/spacing rule.
- H5/H6 are useful for dense UI but risk feeling "admin UI" unless usage rules are strict.
- Metric value (36px) sits between H1 and H2 semantically; needs a dedicated "data display" role decision later.
- Button radius (4px) and badge radius (3px) were temporary choices; radius system not defined.
- Color is placeholder; contrast/identity cannot be judged as final.

**What should change next (typography-focused)**
- Test H3 at 600 weight (or keep 500 but increase size contrast) for clearer hierarchy.
- Define explicit roles for "metric number" and "overline/label" so they don't overlap with heading tokens.
- Set a max line length rule (body ~60-75ch, supporting ~55-70ch).
- Define button/label casing rule (sentence case for buttons, uppercase only for small system labels).
- Validate with real UI states (focus, error, disabled) in next specimen pass.

### Recommended Typography Values (Direction 1, still proposed)

- **Font families:** IBM Plex Sans (UI/body/headings), IBM Plex Mono (metadata/code/numeric system cues).
- **Core weights:** 400 (body), 500 (UI labels/nav), 600 (headings/buttons/metric).
- **Default body:** 16/1.75 desktop-tablet, 15/1.75 mobile.
- **Supporting:** 14/1.7 desktop-tablet, 13/1.7 mobile.
- **Heading rhythm:** keep tight negative tracking on large headings only; near-zero/positive tracking for small uppercase labels.
- **Label rule:** 12px uppercase labels use +0.04em to +0.06em tracking and 500-600 weight; avoid overuse.
- **Mono rule:** reserve for metadata/IDs/versions/technical values, not general UI copy.

**Status after validation:** Direction 1 remains promising for Technical Editorial exploration. No typography tokens finalized.