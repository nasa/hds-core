# @nasa-hds/core

## 0.12.0

### Minor Changes

- edf9015: **Sass users can set where HDS fonts and images are served from** with `$hds-asset-path`. Use it when your compiled CSS isn't one directory above HDS Core's `assets/` folder. The default output is unchanged. See [Asset paths](https://nasa.github.io/hds-core/?path=/docs/guides-sass-configuration--docs#asset-paths).

### Patch Changes

- fbfd153: Paragraphs inside `.hds-global-styles` and `.usa-prose` now use the HDS body text style (line-height 1.62). Paragraphs with a `usa-` or `hds-` class keep their own styles.
- 1c4154f: Agent Skill: the Design Tokens, Color, Spacing and Grid references now list each token's value and usage guidance in a table, where they previously showed an unrendered Storybook tag. Token descriptions in `tokens.json` were reworded so each opens with a one-sentence summary; the wording changes appear in the Sass source comments and the skill, and compiled CSS is unchanged.

## 0.11.0

### Upgrade notes

- **USWDS [3.14.0](https://github.com/uswds/uswds/releases/tag/v3.14.0) is now the peer dependency** (`@uswds/uswds ^3.14.0`). If you compile HDS from Sass (`./scss`), you need Dart Sass 1.99.0 or newer. The compiled CSS (`./css`) is unaffected. USWDS dropped `.usa-breadcrumb--wrap`: wrapping is now the default, so you can delete the class.
- **Remove the extra `(external)` span from external links.** If you followed the earlier HDS Link guidance, delete `<span class="usa-sr-only"> (external)</span>` from your `.usa-link--external` links. USWDS already adds a hidden "External." label, so screen readers were saying it twice. Plain USWDS external-link markup needs no change. See [External link](https://nasa.github.io/hds-core/?path=/docs/components-link-guidance--docs#external-link).
- **`.usa-dark-background` now uses the HDS dark palette** (thanks [@suthat](https://github.com/suthat)!). Headings, links, buttons, and focus rings inside it now match the dark surface; before, they used the page's palette (a heading on the white palette was 1.22:1). No markup change is needed. To use a different surface, add a [palette class](https://nasa.github.io/hds-core/?path=/docs/foundations-color-palettes--docs#how-to-apply-a-palette) to the same element. See [USWDS dark contexts](https://nasa.github.io/hds-core/?path=/docs/guides-existing-uswds-site-guidance--docs#palettes-required-for-dark-and-alternate-contexts).
- **The `visually-hidden` mixin is removed** (deprecated in 0.10.0). Use [`hds-visually-hidden`](https://nasa.github.io/hds-core/?path=/docs/guides-sass-configuration--docs#screen-reader-only-text).

### Deprecated classes

These still work, but will be removed in v1.0.0.

| Deprecated                                  | Use instead                                                                                                                                                                                  |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.hds-btn--primary`                         | [`.hds-btn-primary-arrow`](https://nasa.github.io/hds-core/?path=/docs/components-button-guidance--docs#primary-arrow)                                                                       |
| `.hds-btn--primary--{xs,sm,lg,xl,2xl}`      | `.hds-btn-primary-arrow--{xs,sm,lg,xl,2xl}`                                                                                                                                                  |
| `.hds-btn--primary` + `.usa-link--external` | `.hds-btn-primary-arrow--external`                                                                                                                                                           |
| `.hds-link--internal`                       | [`.usa-link--internal`](https://nasa.github.io/hds-core/?path=/docs/components-link-guidance--docs#internal-link)                                                                            |
| `.hds-pagination__simplified-btn`           | [`.usa-pagination__simplified-btn`](https://nasa.github.io/hds-core/?path=/docs/components-pagination-guidance--docs)                                                                        |
| `.hds-pagination__simplified-text`          | `.usa-pagination__simplified-text`                                                                                                                                                           |
| `.hds-icon`, `.hds-glyph`                   | [`.usa-icon`](https://nasa.github.io/hds-core/?path=/docs/foundations-icons--docs#using-icons-in-code)                                                                                       |
| `.usa-list--horizontal`                     | [`.usa-list--unstyled`](https://nasa.github.io/hds-core/?path=/docs/components-list-guidance--docs#unstyled-list) with the `display-flex` and `flex-wrap` utilities                          |
| `.usa-list--top-level`                      | No replacement. It also hid nested lists from screen readers, so leave out of the markup any content you don't want shown.                                                                   |
| `.grid-reverse-{breakpoint}`                | Source order, plus `order-first` / `order-last` (for example, `tablet:order-last`). See [Using the grid](https://nasa.github.io/hds-core/?path=/docs/foundations-grid--docs#using-the-grid). |

- `.hds-btn-primary-arrow--external` adds its own hidden "External." label, so drop `.usa-link--external` when you switch.
- `.usa-icon` is `1em` on its own, where `.hds-icon` drew at 300×150. Inside icon buttons and simplified pagination, a find-and-replace changes nothing.

### Added

- **An [Agent Skill](https://github.com/nasa/hds-core/tree/v0.11.0/skills/hds-core) for HDS Core**, installed from the release tag. It helps coding agents write supported HDS markup instead of stock USWDS. A generated [class inventory](https://nasa.github.io/hds-core/llms/class-inventory.md) is also published alongside `llms.txt`. See [For coding agents](https://github.com/nasa/hds-core#for-coding-agents) to install it.
- **[23 social and platform icons](https://nasa.github.io/hds-core/?path=/docs/foundations-icons--docs#logos)** (`logo-*`) and a `mail` glyph in the sprite, for use with [`.hds-btn-icon--social`](https://nasa.github.io/hds-core/?path=/docs/components-icon-button-guidance--docs#social).
- **[Print utilities](https://nasa.github.io/hds-core/?path=/docs/guides-sass-configuration--docs#print):** `.hds-print-visible` now works on any element HDS hides in print, not just `.usa-site-alert`. The new `.hds-print-only` shows content only when printed.

### Changed

- **Inter webfonts are subset by Unicode range**, so a typical page downloads about 63% less font data. Existing font URLs still work. Cyrillic, polytonic Greek, and IPA characters are no longer bundled and fall back to the system font, the same as body text. See [Language coverage](https://nasa.github.io/hds-core/?path=/docs/foundations-typography--docs#language-coverage).
- **USWDS 3.14.0 changes:**
  - The [accordion](https://nasa.github.io/hds-core/?path=/docs/components-accordion-guidance--docs) icon stays on the trailing edge. The new `usa-accordion--icon-start` and `--icon-end` modifiers are not supported.
  - [Breadcrumbs](https://nasa.github.io/hds-core/?path=/docs/components-breadcrumb-guidance--docs) wrap by default, and [long current-page titles](https://nasa.github.io/hds-core/?path=/docs/components-breadcrumb-guidance--docs#long-page-titles) are cut off with an ellipsis. `usa-breadcrumb--truncate` is not recommended for new work.
  - Fixes from USWDS also reach HDS: file input errors now show a red border, the range slider has more contrast, and modal, character count, banner, and language selector behave better. See [Section 508 Conformance](https://nasa.github.io/hds-core/?path=/docs/about-section-508-conformance--docs).
- **Social icons are slightly larger**: glyphs in `.hds-btn-icon--social` now fill 70% of the button, up from 60%.
- `.usa-link--internal` now also removes USWDS's hidden "External." label. An internal link that opens in a new tab is announced as "Opens in a new tab."

### Fixed

- **Disabled radio buttons** that are selected keep their dot. Before, it was dropped, so they looked unselected.
- **Clicking a checkbox or radio button** no longer draws a dashed focus ring around the box. Keyboard focus is unchanged.

### Fixed: Windows High Contrast (forced colors)

Default rendering is unchanged. See [#229](https://github.com/nasa/hds-core/issues/229).

- **Focus rings** show again on text links and other inline targets (thanks [@ppcvote](https://github.com/ppcvote)!), and on buttons, accordion, icon buttons, pagination, and side navigation. Link underlines show again too. Checkbox and radio focus rings are now a solid outline, as on other components.
- **Icons and state indicators** stay visible: the accordion chevron, site alert and error message icons, checked checkboxes, focus outlines on form fields, and the current-page bar in side and in-page navigation (thanks [@suthat](https://github.com/suthat)!). The primary arrow button's arrow and the blockquote quote icon stay visible too.
- **Checked radio buttons** stay visibly selected (thanks [@Rayan-and-beyond](https://github.com/Rayan-and-beyond)!).
- **Disabled checkboxes and radio buttons** are dimmed, as native controls are.
- **The external-link arrow** stays visible, including in Chromium-based browsers (thanks [@nulluid](https://github.com/nulluid)!).
- **Sortable tables** show their icons and focus outlines again (thanks [@sylvesterkaczmarek](https://github.com/sylvesterkaczmarek)!).

### Docs

- [`.hds-p`](https://nasa.github.io/hds-core/?path=/docs/foundations-typography--docs#body-text), [`.hds-intro`](https://nasa.github.io/hds-core/?path=/docs/foundations-typography--docs#intro--lead-text), and [`--hds-palette-code`](https://nasa.github.io/hds-core/?path=/docs/foundations-color-palettes--docs#token-reference) are now documented.
- The Breadcrumb page shows how to [generate breadcrumbs from your site tree](https://nasa.github.io/hds-core/?path=/docs/components-breadcrumb-guidance--docs#generating-breadcrumbs).
- The [multi-step form](https://nasa.github.io/hds-core/?path=/docs/components-form-guidance--docs#multi-step-form) guide uses the USWDS 3.14.0 per-field hint pattern for memorable dates.

## 0.10.0

### Minor Changes

- 38bdac4: Consolidate the published package so that assets ship from `dist/` only, and add subpath patterns to the exports map

  **Action required if you copy assets out of `node_modules`.** The package no longer ships `src/assets/` as it only duplicated what `dist/assets/` already contained. `dist/assets/` is a strict superset (all HDS fonts and icons, plus the USWDS assets and the generated sprite), so update any copy step that pointed at the source tree. The [React guide](https://nasa.github.io/hds-core/?path=/docs/guides-react-guidance--docs#sass-setup) shows the updated configuration.

  **Exports map.** `./assets` (which mapped to a directory and could never resolve a file) is replaced by the `./assets/*` subpath pattern, so `@nasa-hds/core/assets/img/hds-sprite.svg` now resolves. Added `./js/uswds` and `./js/uswds-init` for the two USWDS scripts the install guide loads together, a root export and `./package.json` so the package can be resolved and version-detected by tooling the way other design systems allow, and a `style` field for bundlers that look for one.

  **Sass.** `hds.scss` now forwards `_hds-config.scss`, so `$hds-enable-auto-dark-mode` can be set through the package entry point as documented. It was listed as public API but was unreachable without importing an internal module. The dataviz entry point forwards the same flags instead of configuring the shared module internally, which fixes two defects: loading both Sass entry points in one stylesheet no longer fails to compile, and `$hds-enable-auto-dark-mode` can now be set through the dataviz entry point too.

  **New public mixin.** The `visually-hidden` mixin is renamed `hds-visually-hidden`, matching the rule that only `hds-*` symbols are public. The old internal name still works and is scheduled for removal in the next minor release.

- aec4977: Stamp the HDS and USWDS versions into the compiled CSS

  Every bundle now opens with a banner naming its version and the USWDS version it was built against, and `hds.min.css` exposes `--hds-version` and `--hds-uswds-version` for runtime reads. These are diagnostics for copied-`dist/` deployments that keep no other record of what is installed; both values belong in any bug report. See [Installation](https://nasa.github.io/hds-core/?path=/docs/overview-installation--docs) for how to read them.

- 54b05c7: USWDS hero callouts and dark sections now render on the HDS dark surface instead of a NASA-red block (thanks [@suthat](https://github.com/suthat)!)

  `.usa-hero__callout` and `.usa-section--dark` paint their own background in USWDS, using the primary color and cyan headings. Under the HDS theme that produced a dark red block with cyan headings, a red call-to-action sitting on the red hero box, and HDS components inside the section still using white-palette colors — white text was fine, but links and outline buttons came out near-black on red. A `.hds-palette-*` wrapper could not correct any of it, because the red is a background on the component itself.

  Both surfaces now use the HDS dark palette, so headings, text, links, buttons, and focus rings inside them match the surface they sit on. No markup changes are needed. To put one of these sections on a different surface, add a palette class to the same element (`class="usa-section usa-section--dark hds-palette-blue"`).

  If your site relied on the red hero callout or red dark section, this is a visible change — review those pages after upgrading.

### Patch Changes

- 9a186f8: Keep table links legible when a light table is displayed on the blue palette (thanks [@sean-camara](https://github.com/sean-camara)!)

## 0.9.0

### Minor Changes

- e4c5395: Wire Style Dictionary v5 generator; promote typography, spacing, layout, focus, and breakpoint tokens to first-class Sass variables and CSS custom properties

  **Font-size accessibility fix:**

  - Font sizes now use clean rem values (1rem, 1.25rem, 1.375rem) instead of USWDS-normalized values (0.87rem, 1.12rem, 1.37rem), respecting user browser font-size preferences. Visible change across the whole system.

  **New Sass variables:**

  - `$hds-font-size-4xl` (7.5rem) through `$hds-font-size-3xs` (0.75rem): 10 font-size primitives
  - `$hds-font-family-heading`, `$hds-font-family-body`, `$hds-font-family-code`
  - `$hds-font-weight-*` (bold, semibold, medium, normal, light) as top-level scalars
  - `$hds-letter-spacing-1` through `-3`, `$hds-letter-spacing-neg-1` through `-neg-5`, `$hds-letter-spacing-auto`
  - `$hds-spacing-0` through `$hds-spacing-30` (full USWDS-aligned scale)
  - `$hds-layout-gutter-sm/md/lg/xl`, `$hds-layout-margin-mobile/desktop`, `$hds-layout-max-width`
  - `$hds-focus-width`, `$hds-focus-offset`, `$hds-focus-style`
  - `$hds-breakpoint-mobile` through `$hds-breakpoint-widescreen` (8 breakpoints)

  **New CSS custom properties:**

  - `--hds-font-size-*` (10): available for custom compositions
  - `--hds-font-family-heading/body/code`
  - `--hds-spacing-*` (13): full scale exposed for CSS-only consumers
  - `--hds-layout-*` (7): gutters, margins, max-width
  - `--hds-focus-width/offset/style`

  **New utility classes:**

  - `.hds-intro` and `.hds-p` for direct typography access

  **Removed:**

  - `--hds-font-weight-heavy` and `--hds-font-weight-thin` custom properties (only emitted `false` before)
  - `$hds-letterspacing`, `$hds-line-heights`, `$hds-weights` Sass maps: replaced by scalar variables above. Consumers doing `map.get($hds-line-heights, 3)` should switch to `$hds-line-height-3`.
  - `$hds-letter-spacing-neg-6` / `--hds-letter-spacing-neg-6` and `$hds-letter-spacing-neg-7` / `--hds-letter-spacing-neg-7`: never referenced by any HDS composite; scale trimmed to what NASA design actually uses.

  **Corrected typography tokens (intentional visual shift, verified against Figma source):**

  - `.hds-display-2xl` letter-spacing: `-0.07em` → `-0.05em`
  - `.hds-h1` letter-spacing: `-0.04em` → `-0.03em`
  - `.hds-h2` letter-spacing: `-0.03em` → `-0.02em`

  Adopters using the `.hds-*` typography classes will see a very small visual shift on affected headings. Adopters composing from primitives are unaffected (primitive values unchanged).

  **For CSS-only consumers:**

  - Continue using `.hds-h1` through `.hds-h6`, `.hds-display-*`, `.hds-stat-*` classes
  - Or compose custom styles using `var(--hds-font-size-xl)`, `var(--hds-spacing-4)`, `var(--hds-layout-gutter-md)`, etc.

  **Internal improvements:**

  - Style Dictionary v5 with DTCG support wired into build (`tools/sd-example/` removed)
  - Typography ramp, spacing scale, layout tokens, and breakpoints all generated from `tokens.json` (single source of truth)
  - Docs updated with new Design Tokens reference page and embedded token references
  - Token drift check added to CI to keep generated files in sync
  - New `_hds-config.scss` partial houses HDS configuration flags (dataviz tokens, auto dark mode)

- 580a267: First npm publish and package rename: `@nasa/hds-core` → `@nasa-hds/core`

  HDS Core is now published to npm under the `@nasa-hds` organization. Install with `npm install @nasa-hds/core @uswds/uswds`.

  **Breaking for early adopters installing from GitHub:** the package name changed from `@nasa/hds-core` to `@nasa-hds/core`. Update your imports and Sass load paths accordingly:

  - CSS: `@nasa-hds/core/css`, `@nasa-hds/core/css/uswds`, `@nasa-hds/core/css/dataviz`
  - Sass: `@use '@nasa-hds/core/scss'` (plus `/scss/uswds`, `/scss/dataviz`)
  - Sass load path: `node_modules/@nasa-hds/core/src/scss`

  The `@nasa-hds` scope leaves room for sibling packages (e.g. dataviz, framework bindings) without renaming core again. Subpath exports and class names are unchanged.

- d278036: Remove the navigation and banner stubs; pin USWDS header, footer, banner, and identifier to a readable palette (thanks [@suthat](https://github.com/suthat)!)

  The partial header, footer, nav, and government-banner styling inherited from an earlier WordPress theme has been removed. It was never reviewed against Figma and rendered visibly broken on the USWDS templates, so it does not ship in v1.0. These components now render as stock USWDS, themed by the shared token settings every USWDS component receives. Real HDS versions arrive with the navigation work planned for the first post-v1.0 release.

  **Visual change for sites using the USWDS header, footer, or government banner.** Overrides dropped with the stubs: underline suppression on header and footer links, the border resets on `.usa-footer__nav` and `.usa-footer__primary-content`, mobile menu trigger chevrons, agency navbar spacing, and the banner's Carbon 05 background and reduced type size. Each of these reverts to the USWDS default. If your site depended on one, reapply it in `@layer site`.

  Alongside the removal, `.usa-banner`, `.usa-header`, and `.usa-footer` are now pinned to the White palette and `.usa-identifier` to Black. These four decide their own background but were not palette containers, so HDS text and link colors inside them resolved against whatever palette wrapped the page. That put Carbon 90 identifier links on the identifier's black bar at 1.17:1 in every light palette, and white header and footer links on white inside a dark one. Each is now pinned to the palette matching the surface USWDS paints, which leaves the default appearance unchanged and corrects only the mismatch.

  The pins use `:where()`, so a `.hds-palette-*` class on the component element still wins: `<footer class="usa-footer hds-palette-dark">`. A palette wrapper around the component does not.

### Patch Changes

- 429aac4: Preserve the error indicator border when hovering text inputs, textareas, and selects. (thanks [@sean-camara](https://github.com/sean-camara)!)
- 555a162: Stop the HDS accordion restyle from leaking into the USWDS banner and nav

  USWDS reuses the `.usa-accordion*` classes outside real accordions: the government banner's "Here's how you know" toggle and the primary nav's dropdown behavior (including the mobile drawer) are both built on them. The HDS accordion restyle (borderless container, flush headings, circled chevron) was reaching those toggles and misplacing their icons. The overrides in `components/_accordion.scss` are now guarded with `:not(.usa-banner *):not(.usa-nav *)`, so the HDS treatment applies only to genuine accordions and the banner and nav toggles render as stock USWDS.

  This is a stopgap until the nav and banner get real HDS theming (Issue #86).

## 0.8.0

### Migration: CSS Custom Property Renames

Upgrading from 0.7.x? Several HDS CSS custom properties were renamed or removed in this release. If you reference any `--hds-*` properties directly in your own stylesheets, the renames below fail silently (your `var()` resolves to nothing or a fallback), so it's worth a find-and-replace before upgrading. Sass consumers should also skim the Focus Ring and Typography sections; those break at compile time, which is loud and easy to fix.

#### Color

- `--hds-palette-error-border` → `--hds-palette-error-indicator`

#### Border width (component-first naming)

- `--hds-border-width-{accordion, button, card, input-tile, input-select, input-state, pagination, summary, table}` → `--hds-{component}-border-width`

#### Border width scale (removed)

- `--hds-border-size-1px` → `--hds-border-width-thin`
- `--hds-border-size-2px` → `--hds-border-width-thick`
- `--hds-border-size-{0, 05, 1, 105, 2}`: no replacement (inline a literal value)

#### Border radius (component-first naming)

- `--hds-border-radius-{button, card, checkbox, input-tile, modal, pagination, summary}` → `--hds-{component}-border-radius`

#### Border radius scale (removed)

- `--hds-border-radius-0` → `--hds-border-radius`
- `--hds-border-radius-sm` → `--hds-border-radius-control`
- `--hds-border-radius-{md, lg, xl}`: no replacement
- `--hds-border-radius-pill`: no replacement (use a literal value or define your own in `@layer site`)

#### Line height

- `--hds-line-height-{body, heading, …}` → `--hds-line-height-1` through `--hds-line-height-6` (USWDS scale numbering)

### Minor Changes

- 72384f3: Border width token refactor

  **New: `$hds-border-width-thin` (1px) and `$hds-border-width-thick` (2px).** Role-based Sass variables that feed USWDS theme settings directly and emit `--hds-border-width-thin` / `--hds-border-width-thick` CSS custom properties for consumers without a Sass pipeline. Added to `tokens.json` as `border.width.thin` / `border.width.thick`.

  **Breaking: `$hds-border-sizes` map and `--hds-border-size-*` CSS properties removed.** The value-named USWDS-style scale was never used by HDS components. Migrate: `--hds-border-size-1px` → `--hds-border-width-thin`; `--hds-border-size-2px` → `--hds-border-width-thick`; all other entries (`0`, `05`, `1`, `105`, `2`) have no replacement and were USWDS mirrors not present in the HDS spec. The corresponding `border.width.*` token keys in `tokens.json` are replaced by `border.width.thin` / `border.width.thick`.

  **Breaking: `$hds-width-settings` map removed.** The per-component map only existed to feed USWDS theme settings; `$hds-border-width-thin` / `$hds-border-width-thick` now do this directly.

  **Breaking: `--hds-border-width-{component}` renamed to `--hds-{component}-border-width`.** All nine component CSS custom properties now follow component-first naming:

  | Old                               | New                               |
  | --------------------------------- | --------------------------------- |
  | `--hds-border-width-accordion`    | `--hds-accordion-border-width`    |
  | `--hds-border-width-button`       | `--hds-button-border-width`       |
  | `--hds-border-width-card`         | `--hds-card-border-width`         |
  | `--hds-border-width-input-tile`   | `--hds-input-tile-border-width`   |
  | `--hds-border-width-input-select` | `--hds-input-select-border-width` |
  | `--hds-border-width-input-state`  | `--hds-input-state-border-width`  |
  | `--hds-border-width-pagination`   | `--hds-pagination-border-width`   |
  | `--hds-border-width-summary`      | `--hds-summary-border-width`      |
  | `--hds-border-width-table`        | `--hds-table-border-width`        |

- 9fd750b: Border radius token refactor

  **New: `$hds-border-radius` (0px) and `$hds-border-radius-control` (2px).** Role-based Sass variables establishing HDS's two border-radius values: sharp corners for most components, subtle rounding for small interactive controls. Feed USWDS theme settings directly and emit `--hds-border-radius` / `--hds-border-radius-control` as CSS custom properties for consumers without a Sass pipeline. Added to `tokens.json` as `border.radius.default` / `border.radius.control`.

  **Breaking: `$hds-border-radii` map and `--hds-border-radius-*` scale removed.** The value-named USWDS-style scale was never used by HDS components. Migrate: `--hds-border-radius-0` → `--hds-border-radius`; `--hds-border-radius-sm` (2px) → `--hds-border-radius-control`; `--hds-border-radius-md`, `-lg`, `-xl` have no replacement. The corresponding scale keys in `tokens.json` are replaced by `border.radius.default` / `border.radius.control`.

  **Breaking: `$hds-radius-settings` map removed.** The per-component map only existed to feed USWDS theme settings; `$hds-border-radius` / `$hds-border-radius-control` now do this directly.

  **Breaking: `--hds-border-radius-{component}` renamed to `--hds-{component}-border-radius`.** All seven component CSS custom properties now follow component-first naming:

  | Old                              | New                              |
  | -------------------------------- | -------------------------------- |
  | `--hds-border-radius-button`     | `--hds-button-border-radius`     |
  | `--hds-border-radius-card`       | `--hds-card-border-radius`       |
  | `--hds-border-radius-checkbox`   | `--hds-checkbox-border-radius`   |
  | `--hds-border-radius-input-tile` | `--hds-input-tile-border-radius` |
  | `--hds-border-radius-modal`      | `--hds-modal-border-radius`      |
  | `--hds-border-radius-pagination` | `--hds-pagination-border-radius` |
  | `--hds-border-radius-summary`    | `--hds-summary-border-radius`    |

- bd9dae6: Typography + content-styling subsystem

  Introduces a unified type ramp and a single-source content-styling engine, with a deliberately small public Sass surface ahead of v1.0.

  **Added:** New public file `_hds-typography.scss`:
  - **Public mixins**: `hds-type($style)` (17-entry ramp) and `hds-type-classes` (utility-class emitter). These are the _only_ public type symbols.
  - **New CSS classes**: `.hds-h1`–`.hds-h6`, `.hds-display-2xl`, `.hds-display-xl`, `.hds-stat-lg/md/sm/xs`, plus `.hds-prose-measure` (from `_prose.scss`).
  - **New custom properties**: `--hds-letter-spacing-*` (11 keys), `--hds-line-height-1` through `--hds-line-height-6` (USWDS line-height scale numbering; replaces the USWDS-derived `--hds-line-height-body/heading/…` names), and `--hds-palette-code` (NASA Blue Shade on light palettes, NASA Blue Tint on dark, White on the blue palette: a Figma-matched accent, with per-palette values chosen so code reads as text at AA 4.5:1 rather than the 3:1 decorative-stroke threshold).

  **Added:** New `.hds-global-styles` opt-in scope. Adopters can opt a subtree into HDS bare-element content styling via `class="hds-global-styles"`, with `class="hds-global-styles-reset"` carving out unstyled islands (CSS `@scope` + `all: revert-layer`). The same reset class is honored inside `.usa-prose`, so a single carve-out mechanism works across both opt-in scopes.

  **Added:** New Prose component (`components/_prose.scss`) that styles `.usa-prose` with the same content-styling engine.

  **Fixed:** Component line-heights updated throughout. List items, table headers/captions, breadcrumbs, and blockquote attributions now emit the raw HDS scale instead of USWDS's rounded `lh()`, tightening their line-height by ~0.05. Every content-layer line-height now traces to the raw `--hds-line-height-*` scale (no USWDS per-family `lh()`/`line-height()` normalization); bespoke fluid sizes use the internal `fluid-size()` helper (no hand-expanded `clamp()` literals); `figcaption` routes through `hds-type('caption')` so it matches `.hds-caption`.

  **Removed:** Intentional pre-v1.0 public-surface reductions. No adopter is expected to depend on these; content styling is delivered via `.hds-global-styles` / `.usa-prose` / the global content flag, not by calling mixins:
  - **Removed mixins**: `hds-overline-label`, `intro-text` (single consumers inlined to `hds-type()`); `hds-metadata-type` (demoted to internal `metadata-type`); `hds-content-rules` (moved to `base/_content-rules.scss` and demoted to internal `content-rules`).
  - **Removed variables**: `$hds-type-fluid-min-vw`, `$hds-type-fluid-max-vw` (now private `$_fluid-min-vw`/`$_fluid-max-vw`, set to the mobile→desktop-lg range 320→1200px); `$hds-line-height-scale` map (flattened to scalar `$hds-line-height-1` through `$hds-line-height-6`); `$hds-type-scale` (dead code).
  - **Deleted file**: `components/_text-styles.scss` (superseded by `hds-type-classes` + `_prose.scss`).

- 8354f2f: Focus ring system: breaking changes

  **Breaking: `hds-focus-ring` signature changed.** The `$width`, `$method`, and `$offset` parameters have been removed. New signature: `hds-focus-ring($color, $shape, $pseudo, $circle-size-px)`. Update any call sites that passed non-default parameters.

  **Breaking: `hds-focus-ring` and `hds-focus-ring-size` default `$pseudo` flipped from `'after'` to `'before'`.** If you were calling either mixin without an explicit `$pseudo` argument, the focus ring now renders on `::before`. Pass `$pseudo: 'after'` to restore the previous behavior.

  **Breaking: `$hds-focus-widths` Sass map removed.** The unified ring system bakes 1px directly into the SVG mask. Inline the value at any call sites that referenced this map.

  **Breaking: `hds-link-appearance` and `hds-link-hover` now render underlines via `repeating-linear-gradient` instead of `text-decoration`.** If you were overriding `text-decoration` on elements that receive these mixins, those overrides no longer apply. Use `background-image: none` to suppress the underline instead.

- ad744ad: Focus ring system: new mixins

  **Added: `hds-focus-ring-inline` mixin** for inline and multiline elements (links, unstyled buttons, breadcrumbs). Renders a four-sided dashed ring via `repeating-linear-gradient` matching the Figma `2,3` dash spec. Fragments correctly per line box on wrapped text.

  **Added: `hds-focus-ring-size($circle-size-px)` mixin** for overriding circle ring geometry on icon button size modifiers without re-declaring the full mixin.

- 6e07aea: form style updates

  **Added:** `.usa-legend--large` and `.usa-radio__label-description` selectors are now part of the HDS authored surface.

  **Renamed:** `--hds-palette-error-border` is now `--hds-palette-error-indicator`. If you were referencing this property directly, update to the new name.

  **Removed:** `--hds-border-radius-pill` custom property. Use a static value or define your own in `@layer site`.

  **Removed:** `.usa-file-input__target` selector (HDS override dropped).

- c6a6653: Removed dead and internal exports from public surface

  **Breaking: `$hds-enable-experimental-palettes` removed.** This flag was defined but never used in any `@if` conditional. It was a dead export. Remove it from any `@use 'hds-tokens' with ($hds-enable-experimental-palettes: ...)` block.

  **Breaking: `$hds-extended-palette` Sass map removed.** Made decision to not wire this up to `$global-color-palettes` via USWDS theme settings, as direct use of $hds-color-_ or --hds-color-_ is a better DX for consumers who may not import USWDS utilities.

  **Breaking: `$hds-color-table-{sorted-bg,sorted-stripe-bg,sorted-bg-dark,sorted-stripe-bg-dark,border-light,border-dark}` removed from public Sass surface.** These six table-specific color variables were only ever used internally by HDS components (`_table.scss`, `_elements.scss`). They are now internal implementation details. Remove any direct external references.

### Patch Changes

- ad744ad: Focus ring system: bug fixes

  **Fixed: SVG mask edges no longer clip on block focus rings.** `overflow="visible"` added to rect and circle SVGs.

  **Fixed: Breadcrumb focus ring no longer clips at list edges.** USWDS sets `overflow: hidden` on `.usa-breadcrumb__list` for truncation; HDS Core now overrides to `overflow: visible` while preserving truncation behavior.

  **Fixed: Stock `<button>` and `a.button` now match `.usa-button`** for hover, active, and focus states via a shared internal mixin. Previously diverged with a 2px solid outline and `filter: brightness()` hover.

  **Fixed: Focused links and unstyled buttons no longer show a text underline on `:focus-visible`.** The focus ring's bottom edge serves as the underline indicator.

- b7b2308: primary arrow button + external link fixes

  **Fixed:** `.hds-btn--primary.usa-link--external` rendered with a clipped red circle because `.usa-link--external::after`'s base `mask-image` was leaking through the shared pseudo-element slot. The external override now explicitly sets `mask-image: none`.

  **Fixed:** `.hds-btn--primary` size variants (`--lg`, `--xl`, `--2xl`) now scale the gap between text and circle (4px → 8px at lg+) to match the Figma reference instead of staying pinned at 4px.

  **Fixed:** External diagonal glyph appeared smaller than the internal right-facing glyph at matching sizes. Both inline SVGs now use the HDS filled-icon paths (`arrow-line-right`, `arrow-line-diagonal`) so their drawn extents match.

  **Fixed:** `.usa-link--external::after` reset `margin-top: 0.7ex` leaked from USWDS's `external-link()` mixin, shifting the arrow off the text baseline. The base rule now sets `margin: 0`.

  **Fixed:** `.hds-btn--primary` focus ring switched from `hds-focus-ring-inline` to `hds-focus-ring` with per-size `inset` overrides matching Figma spacing (4px top/bottom, 6px left/right on default/sm/xs; 6px all sides on lg/xl; 6px top/bottom, 8px left/right on 2xl).
