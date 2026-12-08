# ANONUI Competitor & Reference Analysis

**Status:** Researching (Track A first pass completed for 4 references)  
**Last updated:** 2026-12-08

## Scope

This document tracks research on professional UI libraries, design systems, and product websites to inform AnonUI's original design language.

**Rule:** No competitor feature or design trait is recorded as observed unless it was actually inspected. Uninspected items remain "Not inspected".

## Track A — Foundations-first (Approved by founder, 2026-12-08)

### Inspected References (this pass)

| Reference | URL | Type | Inspection status | Evidence |
|-----------|-----|------|-------------------|----------|
| shadcn/ui | https://ui.shadcn.com | Component library / patterns | Inspected (docs + source) | `research/competitors/shadcn-ui.md`; sources: theming/button/card docs, GitHub globals.css |
| Radix UI (Themes) | https://www.radix-ui.com | Primitives + themed system | Inspected (Themes docs) | `research/competitors/radix-ui.md`; sources: theme overview/color/typography/spacing/radius/shadows/button/card docs |
| Material Design 3 | https://m3.material.io/ | Design system | Inspected (docs pages via browser) | `research/competitors/material-design-3.md`; screenshots in `research/screenshots/material-design-3/`; browser text extracts |
| Linear | https://linear.app | Product website/app reference | Inspected (homepage, partial) | `research/competitors/linear.md`; browser DOM/CSS var extraction + page text (no screenshot file saved) |

### Not Inspected Yet (initial landscape)

#### A. UI Component Libraries
| Reference | URL | Status |
|-----------|-----|--------|
| Aceternity UI | https://ui.aceternity.com | Not inspected |
| Magic UI | https://magicui.design | Not inspected |
| Preline | https://preline.co | Not inspected |
| Flowbite | https://flowbite.com | Not inspected |
| DaisyUI | https://daisyui.com | Not inspected |
| Headless UI | https://headlessui.com | Not inspected |

#### B. Design Systems
| Reference | URL | Status |
|-----------|-----|--------|
| Apple HIG | https://developer.apple.com/design/human-interface-guidelines/ | Not inspected |
| Atlassian Design System | https://atlassian.design | Not inspected |
| Shopify Polaris | https://polaris.shopify.com | Not inspected |
| Adobe Spectrum | https://spectrum.adobe.com | Not inspected |
| IBM Carbon | https://carbondesignsystem.com | Not inspected |
| GitHub Primer | https://primer.style | Not inspected |

#### C. Professional Website / Product References
| Reference | URL | Status |
|-----------|-----|--------|
| Stripe | https://stripe.com | Not inspected |
| Vercel | https://vercel.com | Not inspected |
| Framer | https://www.framer.com | Not inspected |
| Raycast | https://www.raycast.com | Not inspected |
| Webflow | https://webflow.com | Not inspected |
| Resend | https://resend.com | Not inspected |
| Notion | https://www.notion.com | Not inspected |
| Figma | https://www.figma.com | Not inspected |
| Ramp | https://ramp.com | Not inspected |

## Outputs from This Pass

- Competitor reports:
  - `research/competitors/shadcn-ui.md`
  - `research/competitors/radix-ui.md`
  - `research/competitors/material-design-3.md`
  - `research/competitors/linear.md`
- Comparison matrix:
  - `research/comparisons/foundations-comparison.md`
- Consolidated findings + 3 proposed AnonUI directions:
  - `research/findings/foundations-findings.md`
- Screenshots/evidence:
  - `research/screenshots/material-design-3/` (M3 page captures saved)

## Evidence / Honesty Notes

- Browser access check and page inspection were actually performed.
- Some screenshot captures were limited by environment constraints (`browser.screenshot` requires visible focused window; some M3 captures are small files). No screenshot files were saved for shadcn/Radix/Linear in this pass.
- Linear research is homepage-level (partial) and based on DOM/CSS variable/text extraction.
- M3 is JS-rendered; some pages were inspected via browser text extraction rather than webfetch.
- No competitor traits were invented; gaps are marked as not inspected.

## Per-Reference Report Template

For each inspected reference, create `research/competitors/<name>.md` using:

```md
# <Reference Name>

- URL:
- Category:
- Date inspected:
- Inspector: agent + founder review
- Access status: inspected / partial / blocked

## Sources
- 

## Screenshots
- (paths in research/screenshots/)

## Observed Patterns
- Visual identity:
- Typography:
- Color palette:
- Component architecture:
- Buttons:
- Cards:
- Navigation:
- Iconography:
- Spacing/layout:
- Borders/shadows:
- Motion/interaction:
- Responsive behavior:
- Accessibility:
- Documentation quality:
- Developer experience:

## Strengths
- 

## Weaknesses / Risks
- 

## Ideas Worth Exploring for AnonUI (Original, not copied)
- 

## Questions / Follow-up
- 
```
