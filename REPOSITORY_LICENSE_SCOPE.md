# REPOSITORY_LICENSE_SCOPE.md

**Date:** 2026-12-09
**Status:** Owner-approved licensing scope (applied for repository documentation; not a legal opinion)

## Owner-approved decisions (recorded)

- Copyright holder: **Amit Rajwar**.
- License: **MIT**.
- Scope: **Original AnonUI-owned content across the repository**.
- Studio application: **Included under MIT**.
- Third-party materials: **Excluded from AnonUI's MIT license** and governed by their respective licenses/terms.
- Competitor screenshots: **Internal-only unless redistribution rights are verified**.
- npm publishing: **Not authorized**.
- Git commits/pushes: **Not authorized**.

## 1. What the MIT license covers

The root `LICENSE` (MIT, Copyright (c) 2026 Amit Rajwar) applies to **original AnonUI-owned material** in this repository, including:

- Original AnonUI library source code (e.g., `packages/anonui/src/**` and original package source/config/docs authored for AnonUI).
- Original AnonUI Studio application source (`studio/**`) and original AnonUI-owned studio assets/code.
- Original AnonUI documentation and original project-authored files.

This MIT grant applies **only** to material owned/licensable by the AnonUI owner. It does **not** transfer or relicense third-party rights.

## 2. What is excluded / not covered by AnonUI's MIT grant

The following are **not** granted under AnonUI's MIT license (they remain subject to their own licenses/terms, or require verification):

### Third-party dependencies
- npm/runtime/dev dependencies remain under their respective upstream licenses (e.g., MIT, ISC, 0BSD, Apache-2.0, BSD-3-Clause, MPL-2.0, CC-BY-4.0, BlueOak-1.0.0 as applicable by package).
- See `THIRD_PARTY_LICENSE_INVENTORY.md` and `THIRD_PARTY_NOTICES.md`.

### Fonts (third-party)
- **Instrument Sans** â€” SIL Open Font License 1.1 (upstream). Referenced via Google Fonts in `studio/index.html`; no font binaries bundled in repo.
- **JetBrains Mono** â€” SIL Open Font License 1.1 (upstream). Referenced via Google Fonts in `studio/index.html`; no font binaries bundled in repo.

### Third-party competitor/reference screenshots and captures (internal-only)
Excluded from AnonUI's MIT grant and **not approved for public redistribution** unless rights are verified:
- `research/screenshots/material-design-3/*` (third-party Material Design 3 reference captures)
- `research/screenshots/linear/` (third-party reference directory)
- `research/screenshots/radix-ui/` (third-party reference directory)
- `research/screenshots/shadcn-ui/` (third-party reference directory)
- Any other third-party website/product screenshots or captured materials.

### Unclear-provenance assets
- `studio/src/assets/anonui-mask.svg` â€” provenance/ownership confirmation pending. **Do not treat as cleared for redistribution beyond owner review** until provenance is confirmed. It is not represented here as third-party-licensed, but it is also not claimed as fully cleared by this document.
- Any other asset with unclear origin/provenance is **not approved for redistribution** until verified.

## 3. Package boundary (`@anonui-library/ui`)

- Package metadata declares MIT (`packages/anonui/package.json`).
- Package LICENSE updated to `Copyright (c) 2026 Amit Rajwar`.
- Verified package boundary (npm pack dry-run evidence from Phase 8.6): 57 files across 18 component exports (`LICENSE`, `README.md`, `package.json`, 18 `src/*.jsx`, 18 `dist/*.js`, 18 `dist/*.js.map`).
- Package tarball does not bundle third-party runtime dependency source code or research/studio screenshot assets.

## 4. Notes

- This document is a scope clarification, not a substitute for legal review.
- If third-party material is found inside files claimed as original AnonUI content, that material remains subject to its original rights/license and must be removed or separately cleared.