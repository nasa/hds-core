<!-- Source: ./stories/guides/SassConfiguration.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/guides-sass-configuration--docs -->
# Sass Configuration

The Sass path lets you build your own components in the HDS design language. You get HDS design tokens, USWDS functions, and HDS mixins as compile-time values, so custom styles you write match HDS exactly.

The entry point is a single forward:

```scss
@forward '@nasa-hds/core/scss';
```

`@nasa-hds/core/scss` is a package export that resolves to HDS Core's Sass entry. It is the one string to use; do not reach into internal paths like `@nasa-hds/core/src/scss/hds`. On the Dart Sass CLI, write it as `pkg:@nasa-hds/core/scss` and pass `--pkg-importer=node`. You also configure two Sass load paths so the compiler can find HDS and USWDS: see [Installation](./overview-installation.md#sass-setup) for the load-path setup and the full entry-point examples (utilities, dataviz).

You do not reconfigure the HDS theme from Sass. The NASA visual identity is sealed on purpose (see [USWDS settings](#uswds-settings)): the primitives are fixed, and the sanctioned variation happens at the semantic layer through the six [palettes](./foundations-color.md), not by resetting tokens. What you customize is your own code, using the surface below.

## What you can use

Each of your own Sass files needs its own `@use`; `@forward` in your entry point re-exports HDS to files that load _that_ file, but it does not put HDS variables in scope for the partials the entry point forwards:

```scss
// _my-component.scss
@use '@nasa-hds/core/scss' as *;

.my-component {
  background-color: $hds-color-carbon-05;
  color: $hds-color-carbon-90;
  font-family: family('heading');
  font-size: size('heading', 'md');
  padding: units(3);

  &:focus-visible {
    @include hds-focus-ring;
  }
}
```

- **HDS Sass variables** (`$hds-color-*`, `$hds-spacing-*`, `$hds-font-*`, and the rest) return exact HDS values.
- **USWDS functions** (`family()`, `size()`, `units()`, `color()`) work as documented in the [USWDS documentation](https://designsystem.digital.gov/design-tokens/).
- **HDS mixins** apply HDS patterns: `hds-focus-ring` (and `hds-focus-ring-inline`, `hds-focus-ring-size`), `hds-link-appearance`, `hds-link-hover`, `hds-visually-hidden`, and `hds-type` (applies a type-ramp step to any element).
- **HDS configuration flags** let you turn on optional behavior at import time. See [Configuration flags](#configuration-flags) below.

`color()` returns USWDS system token values, which are close approximations of HDS Carbon colors but not exact matches. For example, USWDS `gray-90` is `#1b1b1b`, while HDS Carbon 90 is `#17171B`. For exact HDS values, use `$hds-color-*` variables or `var(--hds-color-*)` custom properties.

Because your components are built on the shared HDS token surface rather than a private fork, they stay compatible with HDS and can be [contributed back](https://github.com/nasa/hds-core/blob/main/CONTRIBUTING.md) into HDS Core.

## Configuration flags

Two public flags, and the [asset paths](#asset-paths), are set when you load HDS Core, in the `with (...)` of your `@use`:

```scss
@use '@nasa-hds/core/scss' as * with (
  $hds-enable-auto-dark-mode: true
);
```

`$hds-enable-auto-dark-mode` (default `false`) applies the dark palette to the page automatically when the visitor's operating system is set to dark mode, via `@media (prefers-color-scheme: dark)`. It affects only the default surface; sections you place in an explicit palette (`.hds-palette-*`) keep that palette. Leave it `false` if you want the palette to change only where you set it in markup.

`$hds-enable-dataviz-tokens` (default `false`) controls whether the dataviz custom properties (`--hds-dataviz-color-*`) are emitted into `:root`. Set it to `true` if you compile from Sass and want those tokens in your main bundle:

```scss
@use '@nasa-hds/core/scss' as * with (
  $hds-enable-dataviz-tokens: true
);
```

If you instead load the dataviz entry point (`@nasa-hds/core/scss/dataviz`), it always emits the tokens (into the `hds-dataviz` cascade layer), so the flag is not involved. Both entry points can be loaded from one stylesheet, but pick one route for the tokens: enabling the flag while also loading the dataviz entry point emits the same custom properties twice.

### Asset paths

By default, the compiled CSS expects the `assets/` folder one directory up from the stylesheet (`url('../assets/...')`). If you serve assets from somewhere else, set `$hds-asset-path` instead of copying them next to your CSS:

```scss
@use '@nasa-hds/core/scss' as * with (
  $hds-asset-path: '/hds-core/assets'
);
```

| Setting           | Default                      | When to change                                                                     |
| ----------------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| `$hds-asset-path` | `'../assets'`                | Your compiled CSS is not one directory above the `assets/` folder.                 |
| `$hds-image-path` | `'#{$hds-asset-path}/img'`   | Images are served from somewhere other than `<asset path>/img`.                    |
| `$hds-font-path`  | `'#{$hds-asset-path}/fonts'` | Webfonts are served from somewhere other than `<asset path>/fonts`, such as a CDN. |

Setting `$hds-asset-path` moves every `url()` HDS emits: webfonts, USWDS images and HDS icons. HDS passes these values to USWDS for you. Sass writes the value into your CSS as is, so it must resolve relative to the final stylesheet, or be root-relative or absolute.

Don't set USWDS's `$theme-image-path` or `$theme-font-path` yourself. As with every `$theme-*` setting, HDS Core has already configured `uswds-core` before your stylesheet runs (see [USWDS settings](#uswds-settings)).

## HDS utility classes

HDS ships a few utility classes beyond USWDS:

| Class                      | Purpose                                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `.hds-print-visible`       | Keep an element in print that HDS hides when printing. See [Print](#print).                                       |
| `.hds-print-only`          | Show an element only in print, hidden on screen. See [Print](#print).                                             |
| `.hds-global-styles`       | Opt-in wrapper that styles bare HTML elements inside it. See [Content element styling](#content-element-styling). |
| `.hds-global-styles-reset` | Reset boundary inside a `.hds-global-styles` or `.usa-prose` scope, returning descendants to unstyled markup.     |

### Screen-reader-only text

Both of these hide text on screen and keep it available to screen readers. Pick one by where you're working:

- **In markup, use the USWDS class `.usa-sr-only`**, for example a "Close" label on an icon-only button.
- **In Sass, use the `hds-visually-hidden` mixin** when you can't add a class, such as when you're styling markup you don't control or hiding a label only at certain breakpoints. HDS itself uses it to hide the pagination "Previous" and "Next" labels.

```scss
@use '@nasa-hds/core/scss' as *;

.my-card__count-label {
  @include hds-visually-hidden;
}
```

The mixin clips the element to 1px where it sits, so a screen reader's focus highlight stays next to the visible content. `.usa-sr-only` and the USWDS `sr-only` mixin move the element off-screen instead. Both work with screen readers; the HDS mixin is the one to use in Sass.

To hide content from screen readers too, use `display: none` or the `hidden` attribute instead.

### Print

When printing, HDS hides the site banner, navigation, footer, site alerts, skip link, and icon buttons. Two utilities control print output, and both work on any element:

- **`.hds-print-visible`** keeps an element HDS would otherwise drop from print, for example a critical `.usa-site-alert`. The element keeps the `display` value it has on screen. It has no effect on screen.
- **`.hds-print-only`** shows content only on paper. The element is hidden everywhere except print, and prints with its natural `display` value.

```html
<section class="usa-site-alert usa-site-alert--emergency hds-print-visible">…</section>
<p class="hds-print-only">Printed from www.nasa.gov</p>
```

`.hds-print-only` content is `display: none` on screen, so screen readers skip it too. Keep it to things only a printed page needs, such as a source line or a URL.

All [USWDS utility classes](https://designsystem.digital.gov/utilities/) for layout, spacing, and typography work with HDS Core. USWDS color utilities (`.bg-*`, `.text-*`, `.border-*`) also work, but resolve to USWDS system token values, which approximate HDS colors rather than matching them exactly. For exact HDS colors, use `$hds-color-*` Sass variables or `var(--hds-color-*)` custom properties.

HDS also ships typography classes (`.hds-h1`–`.hds-h6`, `.hds-display-*`, `.hds-stat-*`, and more) and palette wrappers (`.hds-palette-*`). Those are documented where they are designed: see [Typography](./foundations-typography.md) and [Color](./foundations-color.md).

## Content element styling

By default, HDS Core does not style bare HTML elements (`<h1>`, `<p>`, `<a>`, `<table>`, etc.), so it never conflicts with existing styles in your project. Opt in where you want it by wrapping content in one of these scopes:

- `.hds-global-styles` is the HDS-native wrapper. Bare elements inside it (headings, paragraphs, links, lists, blockquotes, code, figures, and tables) take HDS styling.
- `.usa-prose` is the USWDS-standard equivalent and applies the same styling.

Inside either scope, add `.hds-global-styles-reset` to an element to return it and its descendants to unstyled markup, for a region you want to control yourself.

`.usa-link`, `.usa-button`, and `.usa-intro` style individual elements without a wrapper.

## USWDS settings

USWDS Sass settings (`$theme-*` variables) cannot be overridden from consumer stylesheets. HDS Core calls `@use 'uswds-core' with (...)` internally before your entry point runs, and in Sass's module system a module can only be configured the first time it loads. A second `@use 'uswds-core' with (...)` in your own Sass throws a compile error, so do not add `@use 'uswds-core'` to your project stylesheets.

The one USWDS setting HDS Core gives you a replacement for is the asset location. Instead of `$theme-image-path` and `$theme-font-path`, set [`$hds-asset-path`](#asset-paths).

This is why `@use` and `@forward` order matters on the Sass path: forward HDS Core before any of your own Sass that touches USWDS, so HDS configures `uswds-core` first. (Compiled-CSS link order is separate and does not matter; HDS manages that with cascade layers.)

This seals the NASA visual identity: colors, fonts, the type scale, the grid, focus treatment, and component shapes are all set by HDS and are not consumer knobs.

You may be tempted to copy HDS Core's theme file into your project and edit it there. It compiles, but you then own a fork of every HDS setting: each release that changes a token, adds a component, or bumps USWDS drifts away from your copy silently, and you are no longer on HDS Core. If you need HDS itself to be different, [raise it with the HDS team](./overview-getting-started.md): either it is a gap HDS should fill for everyone, or an intentional deviation that needs design sign-off.

For project-specific results, write your own CSS in the `site` cascade layer, which always wins over HDS defaults without `!important`, or use your own Sass variables.
