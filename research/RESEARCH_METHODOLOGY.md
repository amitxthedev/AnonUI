# ANONUI Research Methodology

**Status:** Proposed (awaiting founder approval)

## Goal

Build design intelligence from real professional references so AnonUI can develop an original, high-quality design language.

## Rules

- Inspect real sources (live sites/docs/repos) before recording observations.
- Do not claim inspection if access failed.
- Do not invent competitor features or design traits.
- Record evidence: URL, date, screenshots (when available), notes, sources.
- Separate **observation** (what is) from **interpretation** (why it works) from **AnonUI idea** (what we might explore).
- Copying is prohibited. Learning is the goal.

## Evidence Standard

For every inspected reference capture:
- Reference name + URL + category
- Date inspected
- Access status (inspected / partial / blocked)
- Screenshot paths (if captured) in `research/screenshots/`
- Source links (docs, repo, guidelines) used
- Confidence note when observation is limited (e.g. landing page only, docs only)

## Inspection Workflow (per reference)

1. **Identify scope** — what question are we answering? (e.g. button system, nav patterns, typography)
2. **Collect sources** — official site, docs, component pages, GitHub repo if public.
3. **Visual inspection** — use browser to view real pages/components; capture screenshots.
4. **Structural inspection** — note layout, spacing rhythm, type scale, color roles, component variants/states.
5. **Interaction inspection** — hover/focus/active/disabled/loading/motion where visible.
6. **Responsive inspection** — desktop/tablet/mobile widths when relevant.
7. **Accessibility spot-check** — focus visibility, contrast cues, semantics/docs claims (verify, don't assume).
8. **Record** — write report in `research/competitors/<name>.md` using template.
9. **Compare** — add cross-reference matrix in `research/comparisons/`.
10. **Synthesize** — extract reusable insights and anti-patterns into `research/findings/`.

## Evaluation Criteria (Design Intelligence)

Score/assess qualitatively (not fake precision):

- Visual hierarchy
- Typography quality
- Spacing consistency
- Contrast/readability
- Composition/layout
- Interaction quality
- Accessibility
- Responsiveness
- Consistency/system coherence
- Distinctiveness
- Usability
- Documentation/developer experience (for libraries/systems)

## Output Artifacts

- `research/competitors/<name>.md` — per-reference report
- `research/comparisons/<topic>.md` — side-by-side comparison
- `research/findings/<topic>.md` — synthesized insights / opportunities
- `research/screenshots/` — evidence images
- `COMPETITOR_ANALYSIS.md` — index/status

## Quality Gate

A research claim is usable only when it includes evidence (URL + observation, screenshot when possible). Unsourced claims are marked as assumptions.
