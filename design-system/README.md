# Design System

A self-contained UI layer: design tokens, component styles, icon registry, tab behavior, fonts, and the design specification. The public contract is `spec/ui-contract.md`; the full team spec is `spec/design-spec.md`.

This folder is the single source of truth. Do not copy individual CSS files into an app; link this folder directly.

**External app:** read `spec/ui-contract.md` first. It defines the public subset; `spec/design-spec.md` is the full internal spec and includes our reference pages.

## Files

```text
design-system/
├── tokens.css               design tokens only
├── components.css           component styles only
├── icons.js                 icon registry, generated
├── pill-tab.js              tab thumb behavior
├── meter.js                 shared meter / 点阵 component script (Meter.render)
├── fonts/                   self-hosted woff2 + OFL licenses
├── assets/logo/logo-mark-48.png
├── tweaks/                  preview skin overrides (loaded only by ?tweak=)
├── spec/ui-contract.md      public contract for an external app
├── spec/design-spec.md      full internal spec and implementation notes
├── spec/material-spec.md    material tokens and usage
├── AI-GUIDE.md              guardrails for an external AI
└── README.md
```

## Load order

Always in this order:

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<script src="design-system/icons.js"></script>
<script src="design-system/meter.js"></script>
<script src="design-system/pill-tab.js"></script>
```

`tokens.css` must load before `components.css`. `components.css` contains the v2 title/casing rules and must stay after the base component geometry.

## Theme

`data-mode` swaps semantic token targets on the root element. The reference pages default to `day`; `night` is the secondary mode:

```html
<html data-mode="day">
<html data-mode="night">
```

`data-mode` only swaps semantic token targets; do not write a second set of component colors.

## Token rules

- **L1 primitive** colors are for tokens only. Do not use `--color-violet-400` directly in an app.
- **L2 semantic** colors are the public API: `--color-surface-*`, `--color-text-*`, `--color-border-subtle`, `--color-brand-*`, `--color-action-*`, `--color-feedback-*`, `--color-chrome-*`.
- Spacing, sizes, radii, materials, and motion are tokens in `tokens.css`.
- A new component must first map to an existing semantic role. Do not add a new hex, a second palette, or a second grid.

## Components

Public component families include:

- `.btn` / `.btn--primary` / `.btn--secondary` / `.btn--icon` / `.btn--sm`
- `.field`, `.choice`, `.toggle`
- `.pillbar` / `.pillbar__item` / `.pillbar__thumb` / `.pillbar__label`
- `.item-card` and `.card-*`
- `.tabbar`
- `.hint`, `.badge`, `.tag`, `.stat`

`components.css` also carries the House shell: `.status`, `.tools`, `.homebar`, `.toolbox`, `.palette-side`. Those are absolute-positioned for a 375 × 812 room and are **not** a generic web-app layout. Reuse them only if you are replicating that shell.

## Icons

`icons.js` exposes:

```js
uiIcon('arrow-down')   // returns an <svg> string
uiGlyph('arrow-down')  // returns <span class="glyph">…</span>
uiCheck()              // check mark
```

Only names in the registry are valid. Do not draw your own icon or mix another icon set.

## Tab behavior

`pill-tab.js` scans `.pillbar` on load and measures the selected item. Markup:

```html
<div class="pillbar" role="tablist">
  <div class="pillbar__scroll">
    <span class="pillbar__thumb" aria-hidden="true"></span>
    <button class="pillbar__item" role="tab" aria-selected="true">
      <span class="pillbar__label">One</span>
    </button>
    <button class="pillbar__item" role="tab" aria-selected="false">
      <span class="pillbar__label">Two</span>
    </button>
  </div>
</div>
```

## Fonts

Self-hosted only; no CDN. See `fonts/README.md` for which faces v2 uses, which are v1-compatible, and the OFL licenses. `tokens.css` declares the faces and the type roles.

## Source boundaries

- `tokens.css`: token values, `@font-face`, theme mode. No component selectors.
- `components.css`: component rules, title/casing, v2 overrides. No color definitions.
- `icons.js`: generated from `icons/pixelarticons` + `tools/build-icons.mjs`; do not hand-edit.
- `meter.js`: shared component script; pages only declare `data-n / data-on / data-rows`, never re-implement the grid. Dynamic update via `Meter.render(el)`.
- `spec/ui-contract.md`: public contract for an external APP. No project-page references.
- `spec/design-spec.md`: full internal spec and implementation notes; §8–§9 refer to our own reference pages.
- `spec/material-spec.md`: chrome material usage, keyed to the `--alpha-*` / `--blur-*` tokens.
- `spec/single-source-spec.md`: **which layer owns what** (tokens / components / shared JS / page usage). Pages declare `data-*`; they never re-implement a component's face or its DOM building. Guarded by `tools/check-single-source.mjs` (SS-1).

## For an external AI

Start with `AI-GUIDE.md`. It contains the exact load order, token rules, minimal component markup, forbidden patterns, and the acceptance checklist.
