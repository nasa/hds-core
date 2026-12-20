# HDS Core Architecture

Technical decisions by maintainers and conventions for contributors.

Last updated: 2026-09-09

## Package Overview

| Key         | Value                                                                                   |
| ----------- | --------------------------------------------------------------------------------------- |
| Name        | `@nasa-hds/core`                                                                        |
| Foundation  | Sass theme layer on `@uswds/uswds ^3.14.0`                                              |
| Build tools | `sass`, `postcss` (`autoprefixer`, `postcss-discard-comments`, `cssnano`), `svg-sprite` |
| Storybook   | v10, Vite, HTML template literals                                                       |
| Testing     | Vitest 4.x, Playwright (Chromium), Chromatic                                            |

## Quick Start

```bash
npm install          # Install dependencies
npm run build        # Full production build
npm run dev          # Sass watch + Storybook (day-to-day development)
npm test             # Run all Vitest functional and a11y tests
```

| Script                | Purpose                                              |
| --------------------- | ---------------------------------------------------- |
| `npm run build`       | Full build: assets + Sass + autoprefix + minify      |
| `npm run dev`         | Sass watch + Storybook (day-to-day)                  |
| `npm run watch`       | Sass watch only (also runs inside `dev`)             |
| `npm run init`        | Copy assets + generate sprite without compiling Sass |
| `npm run storybook`   | Start Storybook only (no Sass watch)                 |
| `npm test`            | Run all tests once (CI mode)                         |
| `npm run test:watch`  | Watch mode (development)                             |
| `npm run test:visual` | Visual regression via Chromatic (on demand)          |
| `npm run check:uswds` | Verify USWDS packages haven't changed (runs in CI)   |

`dev` runs Sass watch + Storybook via `concurrently`. Edit `.scss` → Sass recompiles → Storybook hot-reloads.

## File Structure

<!-- prettier-ignore -->
```
hds-core/
├── tokens.json                          ← Source of truth for design tokens (DTCG format)
├── src/
│   ├── scss/
│   │   ├── hds.scss                    ← Primary entry point (all USWDS + HDS)
│   │   ├── hds-uswds.scss              ← Utilities add-on entry point
│   │   ├── hds-dataviz.scss            ← Dataviz entry point
│   │   ├── _hds-tokens.scss            ← Generated $hds-* variables from tokens.json (no uswds-core dependency)
│   │   ├── _hds-config.scss            ← Public configuration flags (dataviz emission, auto dark mode)
│   │   ├── _hds-mixins.scss            ← Shared mixins (zero CSS output)
│   │   ├── _hds-uswds-theme.scss       ← USWDS config (utilities suppressed)
│   │   ├── _hds-uswds-theme-utils.scss ← Theme variant for utilities add-on
│   │   ├── _hds-dataviz-palettes.scss  ← Dataviz color scales
│   │   ├── base/                       ← hds-base layer
│   │   └── components/                 ← hds-components layer
│   └── assets/
│       ├── fonts/{inter,dm-mono}/
│       └── img/
│           ├── hds-icons/              ← Themeable SVGs → hds-sprite.svg
│           └── nasa-branding/
├── stories/                            # Storybook documentation (not shipped)
├── scripts/
│   ├── check-uswds.sh                  ← USWDS package hash verification
│   ├── check-uswds-core.sh             ← Verify uswds-core emits no CSS
│   ├── check-tokens-drift.js           ← Verify generated token Sass matches tokens.json
│   └── uswds-package-hashes.txt        ← Baseline for @uswds/uswds 3.14.0
├── dist/                               # Build output (gitignored)
│   ├── css/                            ← See Build Output below
│   ├── js/
│   │   └── uswds*.min.js               ← uswds.min.js + uswds-init.min.js, copied from @uswds/uswds
│   └── assets/
│       ├── fonts/                      ← Inter, DM Mono, Public Sans (woff2 only)
│       └── img/
│           ├── hds-icons/
│           ├── hds-sprite.svg          ← Compiled sprite
│           ├── nasa-branding/
│           ├── usa-icons/              ← Copied from USWDS
│           ├── sprite.svg              ← USWDS icon sprite
│           └── us_flag*.{png,svg}      ← USWDS banner assets
├── vitest.config.js
└── .config/                            # Tool configs not required at the repo root
    ├── sd.config.js                    ← Style Dictionary config (generates token Sass)
    ├── svg-sprite.config.json
    ├── chromatic.config.json
    ├── postcss.config.mjs              ← PostCSS pipeline
    ├── postcss-hds-stamp.mjs           ← Stamps HDS/USWDS versions into compiled bundles
    └── ...                             ← ESLint, Prettier, remark, and stylelint configs
```

The browserslist targets live in `package.json` (`browserslist` key), not a `.browserslistrc` file.

## Build Output

| Bundle | Contents | Gzipped | Who loads it |
| --- | --- | --- | --- |
| `hds.min.css` | All USWDS components + HDS base + HDS components | 48 KB | Everyone |
| `hds-uswds.min.css` | USWDS utility classes (`.padding-*`, `.margin-*`, etc.) | 49 KB | Sites using USWDS utilities |
| `hds-dataviz.min.css` | Data visualization color palettes | 1.2 KB | Sites rendering charts; standalone-capable |

Vanilla USWDS reference: 73 KB (all components + utilities, no HDS theming).

Intermediate `.css` files are generated during the build and cleaned up automatically. Only `.min.css` and `.min.css.map` files ship. Source maps chain directly to original Sass source.

```html
<!-- All sites -->
<link rel="stylesheet" href="hds.min.css" />
<script src="uswds.min.js" defer></script>

<!-- Also add for sites using USWDS utility classes -->
<link rel="stylesheet" href="hds-uswds.min.css" />
```

Load order does not matter. All styles use CSS cascade layers.

## Sass Architecture

Authoring rules for component and token work (naming, token usage, palette custom properties, mask icons, asset paths) live in [COMPONENTS.md](COMPONENTS.md) and [DESIGN_TOKENS.md](DESIGN_TOKENS.md). The Sass value APIs they build on: HDS brand and Carbon colors are `$hds-color-*`; USWDS values come through USWDS functions (`color("error")`, `color("primary")` → NASA Red, `family("heading")`, `size("body", "xs")`, `units(3)`); CSS and JS consumers read `var(--hds-color-*)`.

### Entry points and layer structure

All CSS output is organized into named cascade layers declared in every entry point:

```css
@layer uswds, uswds-utils, hds-base, hds-components, hds-dataviz, site;
```

First declaration wins. Subsequent declarations in other bundles are ignored.

| Layer | Source | Contents | Empty if... |
| --- | --- | --- | --- |
| `uswds` | `hds.min.css` | All USWDS component defaults |  |
| `uswds-utils` | `hds-uswds.min.css` | USWDS utility classes | `hds-uswds.min.css` not loaded |
| `hds-base` | `hds.min.css` | Custom properties, element styles, palettes |  |
| `hds-components` | `hds.min.css` | HDS component overrides |  |
| `hds-dataviz` | `hds-dataviz.min.css` | Dataviz palettes | `hds-dataviz.min.css` not loaded |
| `site` | Adopter | Reserved for adopter overrides — always wins |  |

**`hds.scss`** build order:

```
1. _hds-uswds-theme.scss    ← Configure USWDS first (utilities suppressed via
                               $output-these-utilities: ())
2. uswds-core, hds-tokens,  ← Unlayered Sass API — zero CSS output, available
   hds-mixins                  to downstream Sass consumers via @use
3. @layer uswds             ← All USWDS packages via meta.load-css('uswds')
                               Single call = one module graph = fonts emit once
4. @layer hds-base          ← Custom properties, elements, focus, palettes, print
5. @layer hds-components    ← HDS component overrides and custom components
```

**`hds-uswds.scss`** build order:

```
1. _hds-uswds-theme-utils.scss  ← Same config as main theme, utilities unrestricted
2. @layer uswds-utils       ← meta.load-css('uswds-utilities') only
```

USWDS version is pinned and hash-verified. Run `npm run check:uswds` after any USWDS version bump. Run `npm run check:uswds-core` to verify `uswds-core` still emits zero CSS (a regression here would break the token flow above).

### Token flow

`_hds-tokens.scss` and `base/_custom-properties.scss` (plus `stories/helpers/design-tokens.json`, the data for the Storybook token tables) are generated from `tokens.json` by Style Dictionary (config in `.config/sd.config.js`). The authoring workflow (regenerate, wire in, drift gate) is in [DESIGN_TOKENS.md](DESIGN_TOKENS.md). The Sass module flow:

```
tokens.json
    ↓ npm run build:tokens (Style Dictionary)
_hds-tokens.scss (generated $hds-* variables)
    ↓ @use
_hds-uswds-theme.scss (feeds tokens into USWDS config)
    ↓ @use "uswds-core" with (...)
Everything else (receives configured USWDS)
```

Palette CSS, dataviz tokens, breakpoints, and typography composites are deliberately excluded from generation: palettes and dataviz values are hand-authored contracts, breakpoints cannot drive media or container queries from CSS custom properties, and typography composites are assembled in Sass from generated primitives.

### Motion and reduced motion

Components never write a duration or an easing curve literally. They read `var(--hds-motion-duration-*, #{$hds-motion-duration-*})`, usually through the `hds-motion-enter` / `hds-motion-exit` mixins in `_hds-mixins.scss` — enter (blink + snap) on the `:hover` / `:active` rule, exit (fast + default) on the base rule.

That indirection exists so `base/_reduced-motion.scss` can hold the entire `prefers-reduced-motion` story in one block: it sets the four duration properties to `0ms`, which neutralizes every HDS transition at once. It loads immediately after the generated custom properties in `base/_index.scss`, so it wins on source order without `!important` — leaving `@layer site` free to override. No component file may contain its own `prefers-reduced-motion` query. See the Storybook Foundations → Motion page (`stories/foundations/Motion.mdx`) for the design rationale.

Each component file can have its own `@use` statements for what it needs. Multiple `@use` of the same module doesn't re-emit CSS.

### Module singleton rule

`_hds-uswds-theme.scss` must be the first file to `@use "uswds-core" with (...)`. Sass module singletons ensure USWDS is configured once and shared everywhere.

Note that `_hds-tokens.scss` cannot `@use "uswds-core"`; it loads before the theme and would trigger an unconfigured load. It is generated from `tokens.json` as flat `$hds-*` scalars (no maps, no `@use`); configuration flags live in `_hds-config.scss`.

### Upgrading USWDS (maintainer)

When bumping the `@uswds/uswds` dependency in `package.json`, CI runs two blocking checks:

1. **`npm run check:uswds-core` (architectural gate):** the CSS layer cascade relies on `@use 'uswds-core'` emitting zero CSS selectors. If this fails, USWDS introduced CSS into their core package, breaking the layer specificity strategy. Do not merge the upgrade until the architecture is updated.
2. **`npm run check:uswds` (component tracker):** monitors the USWDS components that HDS themes. Fails if upstream Sass source for those components changed, as a reminder to check for visual regressions. To resolve: review the USWDS release notes, verify overrides in Storybook, and regenerate the baseline with `rm scripts/uswds-package-hashes.txt && npm run check:uswds`.

## Focus Ring Architecture

HDS focus rings target a 1px dashed Figma spec (`2,3` dasharray) while sidestepping USWDS structural quirks that cause layout shifts. All selectors use `:focus-visible` (keyboard only). A suppression rule in `base/_focus.scss` clears USWDS's `:focus` styles on mouse click so they don't bleed through.

### Three Focus Systems

1. **Hybrid Dashed Ring** — most interactive components (links, buttons, accordion, pagination, in-page nav, breadcrumb, checkbox, radio). Palette-aware via `--hds-palette-focus-*` tokens. Four adaptive treatments (`default`, `bold`, `subtle`, `minimal`) plus one fixed exemption. Treatment rationale is in `_hds-mixins.scss`; the bold-on-light 1.4.11 shortfall is documented in docs/508.md. In forced-colors mode every hybrid ring becomes a solid 2px outline the browser repaints in a system color, through the mixins or, for the checkbox and radio label row, in `components/_form.scss`.
2. **Solid Blue Element Highlight** — text inputs, textareas, selects. Border thickens to 2px in `--hds-palette-btn-secondary-bg`. Intentionally separate from the dashed system. In forced-colors mode, where the blue is repainted, the global focus outline paints as well. See `components/_form.scss` and Issue #20.
3. **Surface-inverse Ring** — table cells. Ring color is calculated as the inverse of the cell fill. **Not yet implemented** — currently inherits the global default ring. Tracked as Phase 2 work in the `_table.scss` FOCUS RING comment.

### Mixins

All defined in `_hds-mixins.scss` (public Sass surface).

| Mixin                   | Signature                                                                     |
| ----------------------- | ----------------------------------------------------------------------------- |
| `hds-focus-ring`        | `($color: 'default', $shape: 'rect', $pseudo: 'before', $circle-size-px: 24)` |
| `hds-focus-ring-size`   | `($circle-size-px, $pseudo: 'before')`                                        |
| `hds-focus-ring-inline` | `($color: 'default')`                                                         |
| `hds-motion-enter`      | `($properties...)`                                                            |
| `hds-motion-exit`       | `($properties...)`                                                            |

`hds-focus-ring` parameters:

- **`$color`** — `'default'`, `'bold'`, `'subtle'`, or `'minimal'`. Resolves to the matching `--hds-palette-focus-*` custom property with a light-scheme fallback for non-palette contexts.
- **`$shape`** — `'rect'` (inherits the host's `border-radius`) or `'circle'`.
- **`$pseudo`** — `'before'` (default) or `'after'`. Default is `'before'` because trailing icons (chevrons, active bars, arrows) conventionally live on `::after`; painting the focus ring on `::before` keeps the global focus rule in `base/_focus.scss` from clobbering those icons. Pass `'after'` only when a host already uses `::before` for something else.
- **`$circle-size-px`** — host size in pixels. Only used when `$shape: 'circle'`. The mask SVG is generated at compile time to match exactly, eliminating `calc()`, percentage, and transform-based rounding bugs.

`hds-focus-ring-size` overrides ring geometry on icon button size modifiers (`--xs`, `--lg`, etc.) without re-declaring the full mixin.

`hds-motion-enter` and `hds-motion-exit` write a `transition` for the properties you pass, on fixed token timings: enter is Blink on the Snap curve, for the `:hover` / `:active` rule; exit is Fast on the Default curve, for the base rule the element settles back to. Both read the durations through the custom properties, so the reduced-motion switch covers them (see [Motion and reduced motion](#motion-and-reduced-motion)).

### Application Methods (Dashed Ring)

The mixin you call depends on the host element's layout:

1. **Block elements via SVG mask** — `hds-focus-ring()` on the host. Sets `position: relative`, kills the native outline, paints the ring through an absolute `::before` (or `::after`) pseudo-element with a `mask-image` data-URI SVG. The `2,3` dash pattern is baked into the SVG because native CSS `dashed` produces a different rhythm at 1px. Used by `.usa-button`, icon button circles, accordion headings, pagination links, in-page nav links, primary arrow button.
2. **Inline text via repeating-linear-gradient** — `hds-focus-ring-inline()` on the host. Four `repeating-linear-gradient` layers paint the `2,3` dash spec on bottom, top, left, and right edges of the element's padding box. `background-image` on inline elements fragments naturally per line box — each wrapped line gets its own ring without `box-decoration-break`. The host must have always-on `padding: 0 4px` so left/right edges have space to render; `hds-link-appearance` provides this for links and unstyled buttons, breadcrumbs set it directly. Used by `.usa-link`, `.usa-button--unstyled`, `.usa-breadcrumb__link`.
3. **Form controls via sibling outline** — checkbox and radio labels apply `display: inline-flex`, lock the hidden input with `position: absolute`, then paint a native `outline: 1px dashed var(--hds-palette-focus-minimal)` on the adjacent `<label>`. Pattern lives directly in `components/_form.scss` (no shared mixin).

### Fixed Exemption

`.hds-btn-icon--interactive` uses `hds-focus-ring($shape: 'circle')` like all other icon button roles, but overrides `::before { background-color }` with a hardcoded `$hds-color-carbon-40`. These buttons live over images, video, and 3D content where palette containers don't apply; a fixed mid-contrast ring ensures consistent visibility on dynamic surfaces.

### Tokens and Global Fallback

Semantic tokens (`--hds-palette-focus`, `-bold`, `-subtle`, `-minimal`) are defined in `base/_palettes.scss`. That file also contains the midtone-and-blue palette swap logic that prevents contrast failures, documented in its inline comments.

`base/_focus.scss` applies `hds-focus-ring()` with default treatment and rect shape to all natively focusable elements (`button`, `input`, `select`, `textarea`, `[tabindex]`, `[contenteditable]`, `iframe`). Component selectors override this baseline. The baseline is what gives stock USWDS markup an HDS focus ring out of the box — see `stories/guides/USWDSDocumentation.stories.js` for the integration scenario this protects.

## Icon Architecture

**Themeable icons** (`hds-icons/`): Use `currentColor`, compiled into `hds-sprite.svg` via `svg-sprite` (config in `.config/svg-sprite.config.json`). Color controlled by CSS. 15 icons renamed in v0.6.0 for USWDS naming consistency — see release notes for the full mapping.

**Interactive icon buttons** use the same sprite glyphs as all other roles. CSS handles the color inversion on hover and `aria-expanded` — no standalone SVGs needed. See `components/_icon-button.scss`.

**Naming prefixes:** `arrow-*` (directional), `tag-*` (category markers), `logo-*` (third-party marks).

**Icon class:** sprite icons in markup use USWDS's `.usa-icon`: `1em` with `currentColor` on its own, and sized by the container inside HDS components (`.hds-btn-icon`, simplified pagination). HDS has no icon class of its own. `.hds-icon` and `.hds-glyph` are deprecated aliases that will be removed in the next major version.

**USWDS icons:** USWDS's icon sprite (`sprite.svg`) and individual icons (`usa-icons/`) are copied to `dist/assets/img/` for components that reference them. See the UswdsIconDemo story under Foundations/Icons.

**Coloring inline and sprite SVGs:** For icons drawn with a CSS mask, see [COMPONENTS.md → Icons](COMPONENTS.md#icons). For an SVG rendered inline (sprite `<use>` or embedded markup), set **both** `color` and `fill` on the container. `<path fill="currentColor">` inherits from the CSS `color` property, but some SVG structures inherit from `fill` instead, so setting both covers all paths.

```scss
.icon {
  color: var(--hds-palette-utility-icon);
  fill: var(--hds-palette-utility-icon);
}
```

## Component Files

Components are organized by category in `components/_index.scss`:

| Category | File | Notes |
| --- | --- | --- |
| **Text styles** | `_text-styles.scss` | `.hds-overline`, `.hds-metadata`, `.hds-caption` |
| **Foundational** | `_link.scss` | Loaded before button (unstyled button depends on link appearance) |
|  | `_button.scss` | CTA, secondary, outline, unstyled, blue palette override |
|  | `_icon-button.scss` | 6 roles, 8 sizes, `.usa-icon` sizing inside the button |
|  | `_primary-arrow-button.scss` | Text + red circle arrow, 6 sizes |
| **Form controls** | `_form.scss` | Text inputs, selects, checkbox, radio, labels, help text, errors, file input |
| **Content** | `_intro-text.scss` |  |
|  | `_list.scss` | Unordered (::marker), ordered (::before counter + flex), unstyled reset |
|  | `_table.scss` | Base, sorted columns, sort icons, borderless, dark palette, print |
|  | `_accordion.scss` | Circled chevron replaces USWDS +/−. Uses USWDS JS. |
|  | `_blockquote.scss` | `.hds-blockquote` - Quote icon, person vs. source attribution, palette token |
| **Navigation** | `_breadcrumb.scss` | Forward-slash separators replace USWDS chevrons |
|  | `_pagination.scss` | Numbered + HDS simplified variant. Legacy USWDS arrows auto-restyled. |
|  | `_in-page-nav.scss` | Scroll spy sidebar for long-form content. Uses USWDS JS. |
| **Notifications** | `_site-alert.scss` | Emergency (red) and info (blue) variants with scoped palette vars |
|  | `_alert.scss` | Minimal override. Pure USWDS, not in HDS Figma. |
| **Layout** | `_grid-utilities.scss` | Responsive reverse, horizontal lists, section spacing |

Each component file's header comments cover its palette behavior, states, USWDS override rationale, and design decisions. To add, update, or remove a component, follow [COMPONENTS.md](COMPONENTS.md).

### USWDS surface bridges

The government banner, header, footer, and identifier have no HDS theme (see [Issue #86](https://github.com/nasa/hds-core/issues/86)), so they are not palette containers. USWDS decides their surfaces — white for the banner, header, and footer sections, black for the identifier — but the text and links inside them resolve HDS colors from whatever palette wraps the page. Where the two disagree the result is unreadable: Carbon 90 identifier links on black in every light palette, and white header and footer links on white inside a dark one.

`base/_palettes.scss` closes that gap by pinning each of these components to the palette that matches the surface USWDS paints:

| Selector          | Palette pinned | Why                                              |
| ----------------- | -------------- | ------------------------------------------------ |
| `.usa-banner`     | White          | USWDS paints the banner `base-lightest`          |
| `.usa-header`     | White          | No background of its own; assumes a white body   |
| `.usa-footer`     | White          | Section backgrounds are white and `base-lighter` |
| `.usa-identifier` | Black          | USWDS paints the identifier `base-darkest`       |

The bridges set `background-color` as well as the palette custom properties, because USWDS gives `.usa-header` and `.usa-footer` no background of their own — they assume the body behind them is white, which stops being true inside a palette wrapper.

Selectors are wrapped in `:where()` so their specificity is zero. An adopter who wants a different surface adds a `.hds-palette-*` class to the same element and wins without `!important`. A palette wrapper on an _ancestor_ does not win: a declaration on the element always beats an inherited value, which is what keeps the bridge in force.

These are a stopgap. Remove them when the components get real HDS theming.

### USWDS dark context surfaces

USWDS paints three contexts dark on their own: the hero callout, `.usa-section--dark` (the surface the graphic list sits on in the landing page template), and the `.usa-dark-background` typography wrapper. The first two use `color("primary-darker")`, which the HDS theme maps to NASA Red, and color their headings `color("accent-cool")`, a family HDS never themes. `.usa-dark-background` uses `color("base-darker")` (`gray-90`), which is close enough to Carbon 90 to look correct, but it only reverses `<p>`, `<span>`, and `<a>`. A palette wrapper cannot reach any of it — the background is a `background-color` on the component, not a custom property.

`base/_palettes.scss` maps all three onto palette 4 (dark, Carbon 90):

| Selector | Palette applied | What it corrects |
| --- | --- | --- |
| `.usa-hero__callout` | Dark | Red callout box, cyan heading, red CTA on red |
| `.usa-section--dark` | Dark | Red section band, cyan headings, light-palette components inside |
| `.usa-dark-background` | Dark | Carbon Black headings and Carbon 90 links on a `#1b1b1b` surface (1.2:1 and 1.0:1 on light palettes) |
| `.usa-hero__heading--alt` | — | Takes `--hds-palette-muted` so the eyebrow stays distinct from the heading |

Applying the full dark scheme, not just a background, is what makes components inside the section correct: `.usa-link`, `.usa-button--outline`, and focus rings all read `--hds-palette-*` values, which previously resolved against whatever palette wrapped the page.

Selectors use `:where()`, so specificity stays at zero and `.hds-palette-*` on the same element still wins — the same contract as the surface bridges above. These rules override USWDS by cascade layer, not specificity: `hds-base` outranks `uswds` regardless of how the two selectors compare.

`base/_print.scss` lists all three selectors alongside the palette containers. Browsers drop background colors when printing, so a dark surface that keeps its white text prints as blank paper. The print reset also has to override USWDS's white `<p>`, `<span>`, and `<a>` inside `.usa-section--dark` and `.usa-dark-background` directly, because those are set on the children and only reached by inheritance otherwise.

Unlike the surface bridges, these are not a stopgap for missing theming. They stay in place unless the design direction for dark sections changes. The color decisions are documented in `base/_palettes.scss`, and are tracked for review in Issues #148 and #177.

### USWDS accordion-class guard

USWDS reuses the `.usa-accordion*` classes outside real accordions — for the banner's "Here's how you know" toggle and the primary nav's dropdown behavior. The HDS accordion restyle (circled chevron, heading treatment) leaked into both, misplacing the toggle icon. The overrides in `components/_accordion.scss` are therefore guarded with `:not(.usa-banner *):not(.usa-nav *)` so the HDS treatment applies only to genuine accordions and leaves the banner and nav toggles as bare USWDS. Remove the guard once those components get real HDS theming.

## Storybook

**Version:** Storybook 10 with Vite (ESM-only)

**Stories:** HTML template literals (not React/Twig). JSX used only for docs helpers (`Note.jsx`, `StatusBadge.jsx`, `TokenTable.jsx`).

**CSS loading:** Static `<link>` tags in `preview-head.html` load `hds.min.css` and `hds-uswds.min.css`. Load order does not matter (cascade layers handle specificity). Both are loaded so stories can demonstrate both component and utility class behavior.

**Addons:**

- `@storybook/addon-docs` — documentation pages + remark-gfm
- `@storybook/addon-a11y` — per-story accessibility checks in UI panel, axe-core checks in Vitest
- `storybook-addon-pseudo-states` — hover/focus/active simulation
- `@chromatic-com/storybook` — visual regression testing

**Server flags:** `--no-open` (devcontainer port forwarding handles the browser tab) and `--ci` (skips interactive prompts — auto-selects next port if 6006 is occupied, prevents the process from hanging in unattended environments).

**Codespaces:** Vite file watching requires polling mode. Configured in `main.js`. Sass watch also uses `--poll` for consistent recompilation in remote containers.

For story model, branding, viewport presets, sidebar sort, and all documentation conventions, see DOCUMENTATION.md.

## Testing

Test commands are in [Quick Start](#quick-start) above.

Vitest runs every exported story in headless Chromium via @storybook/addon-vitest/vitest-plugin (story discovery) and Playwright. Each story gets a render check and an axe-core accessibility check (WCAG 2.1 A + AA). Palette-aware components have hidden PaletteA11y stories that render all six palettes via paletteRender — Vitest axe-core checks contrast across all palettes in one pass. FocusTest stories include play-function assertions that validate tab order and :focus-visible activation; Vitest runs these against the default palette.

**Watch mode ignores non-component files** (`vitest.config.js`): Markdown docs, `package.json`, config files, and raw Sass source (`src/`) do not trigger reruns. Tests rerun when `dist/css/` changes (Sass output) or when story files change. This keeps the feedback loop fast during documentation and config edits.

**Test results are CLI-only.** The `@storybook/addon-vitest` Storybook UI addon is not used — it requires Vitest to run as a sidecar process connected to Storybook, which adds significant latency to the Storybook UI for all users. Test output lives in the terminal via `npm test` or `npm run test:watch`. The `@storybook/addon-a11y` panel in Storybook still provides per-story accessibility inspection in the browser.

### Visual Regression Testing

Uses Chromatic via @chromatic-com/storybook. Snapshots are disabled globally (disableSnapshot: true in preview.js) and enabled per-story via parameters. Two snapshot strategies:

1. **PaletteA11y stories:** stacked paletteRender (all 6 palettes in one image). Used for default-state and hover visual regression. One snapshot per story.

2. **FocusTest stories:** Chromatic modes (one palette per snapshot via real toolbar decorator). Used for :focus-visible ring regression. Play functions trigger real keyboard focus via userEvent.tab(). 6 snapshots per story. Modes defined in `.storybook/modes.js` and imported by the story files that use them.

3. **SpriteRegression story:** renders all icons from `hds-sprite.svg` in a flat grid. Catches any glyph changes after sprite tooling updates.

Chromatic accessibility tests are OFF; Vitest handles local a11y via axe-core. TurboSnap is OFF, because it can't trace the compiled CSS Storybook loads from `dist/`. Chromatic CLI 19 made it the default, so `"onlyChanged": false` in `.config/chromatic.config.json` turns it off explicitly. Every build is full: 177 snapshots, about 28 builds a month on the 5k free tier. Recount when adding snapshot stories or modes.

**When Chromatic runs.** Only when a PR changes something a snapshot can see: compiled CSS, built JS or assets, story sources, Storybook config, or the locked version of Storybook, a Storybook addon, or Vite. Edits to `.mdx` and `.md` docs pages never cost a build. Later pushes to the same PR (rebases, doc-only commits, re-runs) are free if nothing visual changed since the last clean build. After you accept changes in Chromatic, the next push pays for one more full build. Fork PRs run once a maintainer approves the workflow. The fingerprint is `scripts/visual-fingerprint.sh`, and the gating logic is in `.github/workflows/ci.yml`.

**Where to look on a PR.** The **Chromatic upload** check only reports that the build uploaded, and goes green even with visual changes pending. The review verdict is the **UI Tests** status, which Chromatic updates as you accept or deny changes. Don't run `npm run test:visual` against a PR commit: it spends a full build and posts a second set of statuses.

**Secret.** `CHROMATIC_PROJECT_TOKEN` is stored twice: as an Actions secret, and as a Dependabot secret (Settings → Secrets and variables → Dependabot), because Dependabot PRs can't read Actions secrets. Rotate both together.

### Dependency and Toolchain Changes

Any change to `package.json`, `package-lock.json`, `.github/workflows/` or `.github/actions/` runs every CI job and lint step, so Dependabot PRs get full CI. If a bump changes built output, Chromatic runs too. So does every Storybook, Storybook addon, or Vite bump, even with identical output. To keep that affordable, Dependabot groups those packages into one `storybook` PR (and one `storybook-security` PR for advisories) and skips their patch releases, which arrive rolled into the next minor's PR. Security updates still open at any version. A unit test fails if `scripts/visual-fingerprint.sh` hashes a package the groups or the patch-ignore rules miss.

## Codespaces

The devcontainer (`.devcontainer/devcontainer.json`) automates the full setup:

- **`postCreateCommand`**: Runs once when the Codespace is created or rebuilt. Installs npm dependencies, runs a full build, and installs Playwright's Chromium binary and OS dependencies.
- **Auto-start task** (`.vscode/tasks.json`): Runs `npm run dev` every time the Codespace opens, in a dedicated terminal tab labeled "HDS Core Dev." The first time a user opens the Codespace, VS Code will prompt "This workspace has tasks that run automatically. Allow?" — they need to click Allow once.

The intended Codespace experience: open → wait for build → Storybook auto-opens in browser → dedicated terminal shows Sass + Storybook output → default terminal is free for commands.

## Pending Work

Bugs and enhancements are tracked in [GitHub Issues](https://github.com/nasa/hds-core/issues). A few maintainer-facing items not yet filed:

- Framework-specific setup guides (Vite, Next.js, webpack) for Sass load paths
- Re-evaluate Chromatic a11y tests when an independent a11y/visual toggle ships
- Grid overlay toolbar toggle for verifying component alignment
- USWDS JS re-initialization: date picker, time picker, combo box, character count, and file input fall back to native elements in Storybook due to DOMContentLoaded timing. Works correctly in production. See `scripts/manual-tests/uswds-js.html`.
