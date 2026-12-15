# @nasa-hds/core

## 0.11.0

### Minor Changes

- a4d5751: **Start moving off six deprecated class names.** They still work, but will be removed in v1.0.0.

  | Deprecated                                  | Use instead                                 |
  | ------------------------------------------- | ------------------------------------------- |
  | `.hds-btn--primary`                         | `.hds-btn-primary-arrow`                    |
  | `.hds-btn--primary--{xs,sm,lg,xl,2xl}`      | `.hds-btn-primary-arrow--{xs,sm,lg,xl,2xl}` |
  | `.hds-btn--primary` + `.usa-link--external` | `.hds-btn-primary-arrow--external`          |
  | `.hds-link--internal`                       | `.usa-link--internal`                       |
  | `.hds-pagination__simplified-btn`           | `.usa-pagination__simplified-btn`           |
  | `.hds-pagination__simplified-text`          | `.usa-pagination__simplified-text`          |

  `.hds-btn-primary-arrow--external` swaps the arrow and adds the hidden "External." label itself ("External, opens in a new tab." with `target="_blank"`), so drop `.usa-link--external` when you switch. Unlike the old combination, the label is still read while the button has focus.

- dd0e6dc: Ship the HDS Core documentation as an Agent Skill, installed from the release tag.

  **Added:** `skills/hds-core/` — a hand-written `SKILL.md` plus a `references/` directory carrying every documentation page, generated from the llms.txt export by `npm run docs:skill` and held to it in CI by `npm run check:skill`. A coding agent that supports the [Agent Skills](https://agentskills.io/) format loads it on its own when a project uses HDS, so it writes supported HDS markup instead of stock USWDS from memory. It uses only standard `SKILL.md` frontmatter and a `references/` directory, so it is not specific to any one agent.

  **Added:** the class inventory is now published alongside `llms.txt` at `llms/class-inventory.md`, a generated table of every class HDS Core ships. Agents working from the published URL can check whether a class exists instead of inventing one.

  Nothing changes in the published npm package: `files[]` is untouched, so `dist/` and the compiled CSS are byte-for-byte identical. See the README for the install command, which pins the skill to the release whose CSS you build against.

- 6e55613: **Start moving icons to `.usa-icon`.** HDS's own icon classes still work, but will be removed in v1.0.0.

  | Deprecated   | Use instead |
  | ------------ | ----------- |
  | `.hds-icon`  | `.usa-icon` |
  | `.hds-glyph` | `.usa-icon` |

  Icon buttons and simplified pagination size `.usa-icon` the same way, so a find-and-replace leaves them unchanged. On its own, `.usa-icon` is `1em`, where `.hds-icon` had no size and drew at 300×150.

- 3959de6: `.usa-dark-background` now renders on the HDS dark surface, closing the USWDS dark-context family.

  `.usa-hero__callout` and `.usa-section--dark` were bridged onto the HDS dark palette in the previous release. `.usa-dark-background` is the third and last USWDS context that paints its own dark background, and it was still left to the manual `.hds-palette-dark` path. Its surface already looked correct — USWDS uses `base-darker`, which HDS themes to a near-Carbon-90 gray — but USWDS only reverses `<p>`, `<span>`, and `<a>` inside it. Headings and HDS components kept resolving against whatever palette wrapped the page, so on the default white palette a heading came out Carbon Black at 1.22:1 and a `.usa-link` at 1.04:1 against their own background.

  The wrapper now carries the full dark palette, so headings, links, buttons, and focus rings inside it match the surface they sit on. No markup changes are needed. To put one of these blocks on a different surface, add a palette class to the same element (`class="usa-dark-background hds-palette-blue"`).

  Background utility classes (`.bg-base-darker` and friends) and your own dark wrappers are unchanged — those still need an explicit `.hds-palette-dark`.

- 75a01f5: **Print utilities: `.hds-print-visible` now works on any element, and new `.hds-print-only`.**

  - `.hds-print-visible` used to affect only `.usa-site-alert`. It now keeps any element HDS hides when printing (`.usa-banner`, `.usa-nav`, `.usa-footer`, `.usa-site-alert`, `.usa-skipnav`, `.hds-btn-icon`), with its on-screen `display` value. Existing `.usa-site-alert.hds-print-visible` markup prints as before.
  - `.hds-print-only` (new) shows content only in print: hidden on screen, printed with its natural `display` value.

  See the Print section of the Sass Configuration guide.

- e6a966c: **`visually-hidden` mixin removed; use `hds-visually-hidden`.** The unprefixed alias was deprecated in v0.10.0. Compiled CSS is unchanged.
- fe2c859: Add 23 social and platform marks to the HDS sprite, plus a `mail` glyph.

  **Added:** `logo-*` marks for the platforms where NASA has official accounts, the share targets used on nasa.gov and NASA+, and the platforms NASA publishes apps, podcasts, and code on. Use them with `.hds-btn-icon--social`. Sources and licenses are listed in `docs/CREDITS.md`.

  **Fixed:** glyphs in `.hds-btn-icon--social` now render at 70% of the button instead of 60%, matching the Figma social spec. Existing social buttons get slightly larger icons; no markup change is needed.

- 30425d3: Upgrade to USWDS 3.14.0 and update breadcrumb guidance.

  The peer dependency moves to `@uswds/uswds ^3.14.0`. No HDS-authored symbol is added or removed. One upstream selector leaves the public API snapshot without a prior deprecation cycle: USWDS 3.14.0 dropped `.usa-breadcrumb--wrap` (wrapping is now the default, so existing markup that uses the class still wraps and the class can be removed). The compiled surface and adopter-facing behavior also change in ways worth calling out:

  - **Accordion icon position.** USWDS 3.14.0 flipped its default expand/collapse icon to the leading (left) edge. HDS pins `$theme-accordion-icon-position: 'end'` in both theme files to keep the circled chevron on the trailing edge, matching the Figma spec. The new USWDS `usa-accordion--icon-start` / `usa-accordion--icon-end` modifier classes are not supported by HDS Core at this time.
  - **Breadcrumb variant model.** USWDS made wrapping the default and moved single-line truncation to a new `usa-breadcrumb--truncate` class (`usa-breadcrumb--wrap` is now inert). The new wrapping default no longer clips the list, so HDS drops its old overflow override, and the `--truncate` variant now clips only horizontally so the HDS focus ring stays visible. `--truncate` is documented as unsupported for new work.
  - **Breadcrumb long titles.** The current-page label is capped with an ellipsis (`max-width: min(40ch, 100%)`) as a safety net for long titles. Only the non-link current page is ever clipped; ancestor links are always shown in full.
  - **Breadcrumb guidance reframed.** The docs no longer recommend hand-authoring each trail. A new "Generating breadcrumbs" section shows producing the HDS pattern from the site tree (Hugo example), plus long-title guidance and a structured-data (RDFa) example.
  - **Memorable date markup.** The multi-step form guide adopts the USWDS 3.14.0 per-field hint pattern (group hint `aria-hidden`, per-field `usa-hint usa-sr-only` referenced by each field's `aria-describedby`).
  - **Accessibility fixes reaching adopters through the bundle.** The file input error border changes from blue to red under the HDS theme, the range slider border gains contrast, and modal, character count, banner, and language selector behaviors improve. See `docs/508.md` for the full updated conformance record.

  **Sass consumption path floor.** USWDS 3.14.0 requires Dart Sass >= 1.99.0. Adopters who consume HDS via the `./scss` entry points must be on Dart Sass 1.99.0 or newer; the compiled-CSS path (`./css`) is unaffected.

- d6ff3c3: **Deprecate three undocumented utilities, and document two.** The deprecated classes still work, but will be removed in v1.0.0.

  | Deprecated                   | Use instead                                                                                                                              |
  | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
  | `.usa-list--horizontal`      | `.usa-list--unstyled` with the USWDS `display-flex` and `flex-wrap` utilities                                                            |
  | `.usa-list--top-level`       | No replacement. It hid nested lists from screen readers too; leave content you don't want shown out of the markup.                       |
  | `.grid-reverse-{breakpoint}` | Source order, plus the USWDS `order-first` and `order-last` utilities (`tablet:order-last`) where a wider layout needs a different order |

  `.hds-p` and `.hds-intro` are now documented on the Typography page, and `--hds-palette-code` in the Color Palettes token table. The Form guide no longer lists a Switch field, which USWDS does not provide.

  The API snapshot can now record a class deprecated with no replacement: `# deprecated; note`.

### Patch Changes

- 7d6da02: **If you followed the earlier HDS Link guidance, remove the `<span class="usa-sr-only"> (external)</span>` from your `.usa-link--external` links.** USWDS already gives them a hidden "External." label, which HDS keeps, so the span made screen readers say "External" twice. Plain USWDS external link markup needs no change.

  `.usa-link--internal` now drops that label as well as the arrow. An internal link that opens a new tab is announced "Opens in a new tab."

- 597a18b: Block-level focus rings (buttons, accordion, icon buttons, pagination, side navigation) and link underlines now stay visible in forced-colors mode (Windows High Contrast). Both were drawn with effects the browser drops there; they now fall back to a solid outline and a real `text-decoration` underline. Default rendering is unchanged. Extends the inline-ring fix; refs #176.
- d3e98e8: More fixes for forced-colors mode (Windows High Contrast), plus two for disabled and clicked form controls in every mode.

  - **Disabled checkboxes and radio buttons** are dimmed with `GrayText`, label and box, as native controls are. Before, they looked the same as enabled ones.
  - **Disabled, selected radio buttons** keep their dot. Before, the dot was dropped in every mode, so a disabled selected radio looked unselected. It now uses the dimmed colors the disabled checked checkbox uses.
  - **Clicking a checkbox or radio button** no longer draws USWDS's dashed focus ring around the box. Keyboard focus is unchanged. In forced colors, the box keeps its edge on click.
  - **Checkbox and radio focus ring:** the dashed ring around the label becomes a solid 2px outline in forced colors, as on other components.
  - **Primary arrow button:** the arrow stays visible on light contrast themes. The circle is drawn in the link color with the arrow cut out of it.
  - **External link arrow:** stays visible in Chromium-based browsers, where a backplate drawn behind text could cover it.
  - **Blockquote:** the quote icon stays visible, in `.hds-blockquote` and in prose.

  Refs #229.

- d33386c: Icons and state indicators now stay visible in forced-colors mode (Windows High Contrast). Forced colors repaints any background color that is not a system color in the page color, which erased icons and fills drawn that way. They now use system colors, which the browser keeps:

  - **Accordion:** the chevron is drawn in `ButtonText`. It replaces the USWDS plus/minus icon in this mode, which shared its pseudo-element with the focus ring and vanished whenever the button had focus.
  - **Site alert:** the emergency and info icons are drawn in `CanvasText`.
  - **Error message:** the icon on `.usa-error-message` (checkbox, radio, text input, and select errors) is drawn in `CanvasText`.
  - **Checkbox:** a checked box is filled with `Highlight` with the check cut out of it, so it shows on light and dark themes; before, it looked unchecked on light themes. Disabled and checked uses `GrayText`. The box outline, which draws the box edge in this mode, no longer disappears on focus or when checked, and the focus fix applies to radio buttons too.
  - **Text input, textarea, and select:** focus now draws a solid outline, as buttons and pagination do, instead of relying on a border that only gets thicker.
  - **Side navigation and in-page navigation:** the current-page bar is drawn in `Highlight`, so it reads as a marker instead of a gap in the line.

  Default rendering is unchanged. Refs #229.

- 7ca210f: Keep checked radio buttons visibly selected in forced-colors mode by repainting the selected state with the system `Highlight` color, the same color checked checkboxes and the current-page marker use.
- 94649ee: Text links and other inline focus targets now show a focus ring in forced-colors mode (Windows High Contrast).

  `hds-focus-ring-inline` draws its dashed ring with four `repeating-linear-gradient` layers and sets `outline: none` first. Forced-colors mode does not paint background images, so all four layers drop out, and because the native outline was already removed there was nothing left to see. Keyboard users on a high-contrast theme had no way to tell which link was focused.

  The mixin now restores an outline inside a `@media (forced-colors: active)` block, using the same `$border-high-contrast` value USWDS uses elsewhere, so the browser repaints it in a system color. Everything that takes the inline ring benefits: links, breadcrumb links, blockquote attribution links, unstyled buttons, and bare links in prose.

  Nothing changes outside forced-colors mode. The gradient ring is untouched, so default rendering is identical.

- eb1fa01: The external-link arrow now stays visible in forced-colors mode (Windows High Contrast), painted in the system `CanvasText` color.
- 2a9e333: Restore sortable-table icons and keyboard focus outlines in forced-colors mode using the existing USWDS SVG fallback. Normal palette rendering and sorting behavior are unchanged.
- e0a32f6: The Agent Skill no longer bundles a copy of the changelog, which was always one release behind. Read `CHANGELOG.md` in the repository instead. The skill's copy of the contributing guide is also brought up to date.
- 51a92cb: Inter now ships subset by Unicode range, cutting the webfont a typical page downloads by about 63%.

  Each Inter weight is now two files. The base file keeps its original name (existing URLs still resolve) and covers Latin-1, punctuation, the scientific and technical set (math operators, arrows, sub/superscripts, units, modern Greek), and common symbols (✓ ✗ ★ ⚠, circled numbers). A new `.extended` file covers Latin Extended, Vietnamese, combining diacritics, and currency signs, and is fetched automatically through `unicode-range` only when a page uses those characters.

  Cyrillic, polytonic Greek, and IPA are no longer bundled. Public Sans (body) never covered them, so headings fall back to the same system font as body text.

  Base is about 41 KB per weight (was 110 KB); extended about 31 KB.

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
