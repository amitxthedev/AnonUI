# THIRD_PARTY_NOTICES.md

**Date:** 2026-12-09
**Status:** Evidence-based notice draft/finalization candidate for owner review. Not legal advice.
**Scope:** Third-party dependencies/materials relevant to AnonUI repository and `@anonui-library/ui` package.

This document records verified third-party license/provenance evidence. It does **not** relicense third-party materials under AnonUI's MIT license.

## 1. AnonUI license (applies to original AnonUI-owned content only)

- Original AnonUI-owned content is licensed under MIT (Copyright (c) 2026 Amit Rajwar), per owner approval and repository/package LICENSE files.
- Third-party dependencies, fonts, screenshots, and third-party assets remain under their own licenses/terms.

## 2. `@anonui-library/ui` package dependencies (not bundled in package tarball)

Verified by `npm pack --dry-run --json` (Phase 8.6): package contains only `LICENSE`, `README.md`, `package.json`, `src/*`, `dist/*`. No third-party dependency source is bundled.

### Direct runtime dependencies (declared in `packages/anonui/package.json`)
| Package | Version (declared/installed) | License (package metadata) | Upstream source |
|---|---|---|---|
| `lucide-react` | ^0.511.0 / 0.511.0 | ISC | https://github.com/lucide-icons/lucide |
| `motion` | ^12.12.1 / 12.43.0 | MIT | https://github.com/motiondivision/motion |

### Transitive runtime dependencies (motion stack; installed by consumers)
| Package | Version (installed) | License (package metadata) | Notes |
|---|---:|---|---|
| `framer-motion` | 12.43.0 | MIT | transitive via `motion` |
| `motion-dom` | 12.43.0 | MIT | transitive |
| `motion-utils` | 12.39.0 | MIT | transitive |
| `tslib` | 2.9.1 | 0BSD | transitive |

### Peer dependencies (consumer-provided)
| Package | Version | License (metadata) |
|---|---|---|
| `react` | >=18 (peer) | MIT |
| `react-dom` | >=18 (peer) | MIT |

**Distribution note (technical):** Because these are not bundled in the `@anonui-library/ui` tarball, consumers obtain them through package managers under upstream licenses. If future releases bundle third-party code, notice obligations must be re-reviewed.

## 3. Fonts referenced by Studio (not bundled)

`studio/index.html` references Google Fonts (external). No font binaries are bundled in the repository.

| Font | Copyright / project | License | Evidence |
|---|---|---|---|
| Instrument Sans | Copyright 2022 The Instrument Sans Project Authors (https://github.com/Instrument/instrument-sans) | SIL Open Font License 1.1 (OFL) | Upstream OFL text fetched 2026-12-09 from https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentsans/OFL.txt |
| JetBrains Mono | Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono) | SIL Open Font License 1.1 (OFL) | Upstream OFL text fetched 2026-12-09 from https://raw.githubusercontent.com/JetBrains/JetBrainsMono/master/OFL.txt |

If fonts are self-hosted or bundled in the future, include required OFL copyright/license notices and follow Reserved Font Name rules for modified versions.

## 4. Third-party reference materials (excluded / internal-only)

The following are third-party/reference materials and are **excluded from AnonUI's MIT license grant**. They are **internal-only unless redistribution rights are verified**:

- `research/screenshots/material-design-3/*` â€” third-party Material Design 3 reference screenshots/captures (rights/terms not verified).
- `research/screenshots/linear/` â€” third-party reference directory (contents/rights not verified).
- `research/screenshots/radix-ui/` â€” third-party reference directory (contents/rights not verified).
- `research/screenshots/shadcn-ui/` â€” third-party reference directory (contents/rights not verified).

## 5. Workspace/dev-only dependencies (not bundled in `@anonui-library/ui`)

Workspace lockfiles contain dev/tooling dependencies that may carry additional obligations **if redistributed** (not bundled in `@anonui-library/ui` package): MPL-2.0 (`lightningcss*`), Apache-2.0 (`baseline-browser-mapping`, `detect-libc`), BSD-3-Clause (`source-map-js`), CC-BY-4.0 (`caniuse-lite`), BlueOak-1.0.0 (`graceful-fs`). See `THIRD_PARTY_LICENSE_INVENTORY.md` and `research/dependency-license-inventory.json`.

## 6. Unresolved items (do not guess)

- `studio/src/assets/anonui-mask.svg` provenance/ownership confirmation pending. No MIT ownership claim is finalized by this notice.
- Whether to include this notice file in the published npm package. **Current package `files` allowlist does not include it**; adding it would require an owner-approved `packages/anonui/package.json` metadata/files change (not applied).
- Full legal review of third-party redistribution obligations for any future bundled/distributed artifacts.