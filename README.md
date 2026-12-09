<p align="center">
  <img src="./studio/src/assets/anonui-mask.svg" width="72" height="72" alt="AnonUI logo" />
</p>

<h1 align="center">AnonUI</h1>

<p align="center">
  A small React UI library with a calm, technical visual style.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@anonui-library/ui">npm</a> ·
  <a href="https://github.com/amitxthedev/AnonUI">Repository</a>
</p>

---

AnonUI is a component library built with React, Tailwind CSS, and Motion. The goal is simple: make components that feel considered, read well in real interfaces, and are easy to adapt without fighting a heavy abstraction.

This repository contains the AnonUI studio/docs app, the publishable package source, registry files, and validation tests.

## Package

The published package is:

```bash
npm install @anonui-library/ui
```

Package details and usage: [`packages/anonui/README.md`](./packages/anonui/README.md)

## What’s in this repo

```text
packages/anonui/        Publishable package source and build config
studio/                 Docs/site, component previews, registry, scripts
registry/               Generated static registry JSON
integration-test-tarball/  Clean consumer app used for tarball validation
.github/workflows/      Package validation CI
```

## Components

The current public set includes:

- Button / IconButton
- Badge
- Card, NoteCard, FeatureCard, ActionCard, StatCard, MediaCard, FrameCard
- Input, Textarea, Select, Field
- Checkbox, Radio, Switch
- Dropdown
- Accordion
- TopNav, SideNav
- Tabs
- Breadcrumbs
- ArchitecturalGrid

## Local development

### Studio (docs/previews)

```bash
cd studio
npm install
npm run dev
```

### Package build

```bash
cd packages/anonui
npm install
npm run build
```

### Validation

```bash
cd studio
npm run check
npm run test:distribution
```

## Notes

- Tailwind CSS v4 is expected in consumer apps. AnonUI components use utility classes and do not ship a compiled stylesheet.
- The library is early. APIs may change as components are refined.
- Copy-source/registry workflows are part of the project direction; the npm package is available for the current public component set.

## License

MIT © Amit Rajwar
