<p align="center">
  <img src="https://raw.githubusercontent.com/amitxthedev/AnonUI/main/studio/src/assets/anonui-mask.svg" width="72" height="72" alt="AnonUI logo" />
</p>

<h1 align="center">@anonui-library/ui</h1>

<p align="center">
  Reusable React UI components built with Tailwind CSS and Motion.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@anonui-library/ui">npm</a> ·
  <a href="https://github.com/amitxthedev/AnonUI">GitHub</a>
</p>

---

AnonUI is a small set of React components with a calm, technical visual style. The components are meant to be readable, easy to copy into a real product, and simple to adjust when your design needs change.

This package contains the public component set for `@anonui-library/ui`.

## Install

```bash
npm install @anonui-library/ui
```

You will also need the peer packages in your app:

```bash
npm install react react-dom tailwindcss motion lucide-react
```

## Requirements

- React 18+ (`react` and `react-dom`)
- Tailwind CSS v4
- `motion` (used by animated components)
- `lucide-react` (used by icon-based components)

## Tailwind CSS setup

AnonUI ships React components styled with Tailwind utility classes. It does **not** ship a prebuilt CSS file, so your app's Tailwind build needs to scan the package files.

With Tailwind v4:

```css
@import "tailwindcss";
@source "../node_modules/@anonui-library/ui/dist";
```

If you prefer scanning source files instead of `dist`:

```css
@source "../node_modules/@anonui-library/ui/src";
```

## Basic usage

```jsx
import { Button } from '@anonui-library/ui/button'
import Badge from '@anonui-library/ui/badge'
import Card from '@anonui-library/ui/card'

export function Example() {
  return (
    <Card>
      <Badge>New</Badge>
      <h2>AnonUI</h2>
      <p>A small component library for calm product interfaces.</p>
      <Button>Get started</Button>
    </Card>
  )
}
```

## Available components

Import components from their subpath:

| Import | Exports |
|---|---|
| `@anonui-library/ui/button` | `Button`, `IconButton` |
| `@anonui-library/ui/badge` | `Badge` |
| `@anonui-library/ui/card` | `Card` |
| `@anonui-library/ui/note-card` | `NoteCard` |
| `@anonui-library/ui/feature-card` | `FeatureCard` |
| `@anonui-library/ui/action-card` | `ActionCard` |
| `@anonui-library/ui/stat-card` | `StatCard` |
| `@anonui-library/ui/media-card` | `MediaCard` |
| `@anonui-library/ui/frame-card` | `FrameCard` |
| `@anonui-library/ui/input` | `Field`, `Input`, `Textarea`, `Select` |
| `@anonui-library/ui/controls` | `Checkbox`, `Radio`, `Switch` |
| `@anonui-library/ui/dropdown` | `DropdownMenu`, `DropdownItem`, `DropdownSeparator` |
| `@anonui-library/ui/accordion` | `Accordion` |
| `@anonui-library/ui/navigation/top-nav` | `TopNav` |
| `@anonui-library/ui/navigation/side-nav` | `SideNav` |
| `@anonui-library/ui/tabs` | `Tabs` |
| `@anonui-library/ui/breadcrumbs` | `Breadcrumbs` |
| `@anonui-library/ui/architectural-grid` | `ArchitecturalGrid` |

## Example: tabs

```jsx
import { Tabs } from '@anonui-library/ui/tabs'

const tabs = [
  { value: 'overview', label: 'Overview', content: <p>Overview content</p> },
  { value: 'details', label: 'Details', content: <p>Details content</p> },
]

export function Example() {
  return <Tabs tabs={tabs} defaultValue="overview" />
}
```

## Accessibility and motion

The components include visible focus styles, keyboard-friendly controls where applicable, and reduced-motion handling for motion-heavy interactions. You can also add a small baseline in your app CSS:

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

## Notes

- This package is ESM (`"type": "module"`).
- Styles are provided through Tailwind utility classes, not a bundled stylesheet.
- The source is included in the package (`src/`) alongside built output (`dist/`).
- APIs may still evolve while the library is early.

## Development

This package lives inside the [AnonUI](https://github.com/amitxthedev/AnonUI) repository.

```bash
npm run build
npm pack --dry-run
```

## License

MIT © Amit Rajwar
