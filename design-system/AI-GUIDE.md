# AI Integration Guide

Read this before writing any UI code that consumes `design-system/`.

The public contract is `spec/ui-contract.md`. Read it first; this file is the AI guardrail layer. You are not free-styling a visual language. You are implementing the existing one.

## 1. Required load order

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<script src="design-system/icons.js"></script>
<script src="design-system/pill-tab.js"></script>
```

- `tokens.css` must come first.
- `components.css` must come second.
- Do not copy the CSS into the app and do not create local token files.
- `components.css` has a global `body` font rule; if the app has its own base/reset, load the design system after it.
- Do not change the order. `components.css` contains the v2 title/casing rules after the base geometry.

## 2. Theme contract

Default mode is night.

```html
<html data-mode="night">
<html data-mode="day">
```

Only `data-mode` on the root switches themes. Do not duplicate components with day/night variants, and do not write separate day/night hex values in app CSS.

## 3. Token rules

Use **L2 semantic roles** only:

```css
color: var(--color-text-primary);
background: var(--color-surface-overlay);
border-color: var(--color-border-subtle);
outline-color: var(--color-action-primary);
```

Never use L1 primitives in app/component code:

```css
/* forbidden */
color: var(--color-violet-400);
background: var(--color-neutral-950);
border-color: var(--color-sand-200);
```

L1 is the palette source for token definitions. L2 is the public interface. The full list and contrast rules are in `spec/design-spec.md` §3.

Spacing, sizes, cuts, material, and motion also come from `tokens.css`:

```css
gap: var(--space-8);
padding: var(--space-16);
height: var(--size-32);
clip-path: var(--cut-corner);
border-radius: var(--radius-island);
transition: transform var(--motion-state);
```

If a needed value has no token, stop and report the gap. Do not insert an arbitrary px, rem, rgba, or hex value.

## 4. Typography

Use the roles, not raw font stacks:

```css
font-family: var(--font-display);   /* Doto, display */
font-family: var(--font-mono);      /* DM Mono, labels and controls */
font-family: var(--font-text);      /* body copy */
font-size: var(--type-ui);
line-height: var(--type-body-leading);
```

- Do not use Silkscreen or any pixel font for body copy; pixel type is for the art layer, not the app chrome.
- Do not invent a new size scale.
- Headings follow the casing rules in `components.css`: `h1` / `.type-display-xl` uppercase; `h2`–`h4` / `.type-title` lowercase.
- Keep tokens, hex values, code, and proper nouns in their original case.

## 5. Component API

Use the existing classes. Do not rename them, do not recreate them, and do not add a parallel component with a new class.

### Button

```html
<button class="btn btn--primary" type="button">Continue</button>
<button class="btn btn--secondary" type="button">Cancel</button>
<button class="btn btn--icon btn--sm" type="button" aria-label="Add">
  <span class="glyph" data-icon="plus" aria-hidden="true"></span>
</button>
```

### Field

```html
<label class="field-stack">
  <input class="field" type="text" placeholder="Name">
  <span class="field-note">Helper text</span>
</label>
```

### Pill tab

```html
<div class="pillbar" role="tablist" aria-label="View">
  <div class="pillbar__scroll">
    <span class="pillbar__thumb" aria-hidden="true"></span>
    <button class="pillbar__item" type="button" role="tab" aria-selected="true">
      <span class="pillbar__label">One</span>
    </button>
    <button class="pillbar__item" type="button" role="tab" aria-selected="false">
      <span class="pillbar__label">Two</span>
    </button>
  </div>
</div>
```

`pill-tab.js` measures the selected item after load. Keep one `.pillbar__thumb` inside `.pillbar__scroll`, and set exactly one item to `aria-selected="true"`.

### Item card

```html
<article class="item-card">
  <div class="card-head"><h3>Title</h3><span>State</span></div>
  <p class="card-text">Body copy.</p>
</article>
```

Available component families: `.btn`, `.field`, `.choice`, `.toggle`, `.pillbar`, `.item-card`, `.tabbar`, `.hint`, `.badge`, `.tag`, `.stat`.

## 6. Icons

Use the registry only:

```js
element.innerHTML = uiGlyph('arrow-down');
```

Valid API: `uiIcon(name)`, `uiGlyph(name)`, `uiCheck()`.

- Do not add an unknown icon name.
- Do not draw a custom SVG path.
- Do not mix in another icon set.
- If the registry lacks the icon, omit the control or ask for a registry addition.

## 7. Responsive behavior

The package provides tokens and components, not a page grid. Do not introduce a new breakpoint system. UI motion and material details live in `spec/material-spec.md` and `spec/ui-contract.md`.

For a typical app surface:

- Use `--size-stage-width` only if you are reproducing the fixed room stage.
- For a normal responsive app, use regular CSS layout with token spacing and semantic colors.
- The 375 × 812 House shell is an absolute-positioned reference, not a responsive template.

## 8. House-only classes: do not copy into a normal app

These are tied to the 375 × 812 room shell and will position themselves absolutely:

```text
.status
.tools
.homebar
.toolbox
.palette-side
.scene
.stage
```

Do not import these as a page layout. Use only the component families listed in §5 unless the task explicitly asks to reproduce the room shell.

## 9. Forbidden patterns

- Raw `#hex`, `rgb()`, `rgba()`, `hsl()`, or `color-mix()` with new colors.
- A second palette, second icon set, second type scale, or second grid.
- `!important` to win a cascade.
- Editing `icons.js` by hand.
- Editing `tokens.css` to add a one-off value for a single screen.
- Reimplementing `.btn` / `.field` / `.pillbar` / `.item-card` with new class names.
- Using L1 primitive colors directly in app code.
- Loading only `components.css` and skipping `tokens.css`.
- Loading only `tokens.css` and skipping `components.css`.
- Using the House absolute shell as a general app layout.

## 10. Definition of done

Before handing work back, verify:

- [ ] Both CSS files are linked, in the correct order.
- [ ] `data-mode` is set on the root; both themes render.
- [ ] No raw color values in new CSS.
- [ ] Every color reads an L2 semantic token.
- [ ] Every icon comes from `icons.js`.
- [ ] A `.pillbar` has one thumb and one selected item.
- [ ] 375 px width has no horizontal overflow.
- [ ] Focus states are visible and not removed.
- [ ] The House-only classes are not used as a normal page layout.
- [ ] The written rules in `spec/design-spec.md` are followed; no second source was created.
