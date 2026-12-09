# @anonui/ui (local package proof)

AnonUI React component source/build package proof. **Not published to npm.**

## Status

- Distribution status: local workspace / tarball proof only.
- Primary supported distribution today: **copy-source** via AnonUI registry/export helper.
- This package is prepared for validation (`npm pack` + clean consumer). It is not claimed as published or fully production-ready.

## Requirements

- React 19 (tested). Peer-compatible with React >=18.
- React DOM.
- Tailwind CSS v4 in the consuming app.
- Dependencies used by some components: `motion`, `lucide-react` (declared as package dependencies).

## Tailwind v4 setup (required)

AnonUI ships utility-class React components (no bundled CSS). The consumer's Tailwind build must scan package files:

```css
@import "tailwindcss";
@source "../node_modules/@anonui/ui/dist";
```

If you use source files instead of dist, scan `../node_modules/@anonui/ui/src`.

## Baseline CSS (recommended)

```css
:where(a, button, input, textarea, select, [role="button"], [role="tab"], [role="menuitem"]):focus-visible {
  outline: 2px solid #6f97aa;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Usage

```jsx
import { Button } from '@anonui/ui/button'
import { Tabs } from '@anonui/ui/tabs'
```

## Notes

- No CLI. No npm publish performed.
- Copy-source remains the primary supported distribution path.
- See repository reports for validation evidence and limitations.
