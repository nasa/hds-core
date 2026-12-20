<!-- Source: ./stories/overview/Installation.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/overview-installation--docs -->
# Installation

Technical setup for integrating HDS Core into your project. If you're evaluating whether HDS Core is the right fit for your site, start with [Getting Started](./overview-getting-started.md). For visual requirements, see [Design Standards](./overview-design-standards.md).

## Get the package

Get HDS Core one of two ways. Use npm if your project uses it; otherwise download the release zip. Both give you the same files.

### Option 1: Install via npm

```sh
npm install --save-exact @nasa-hds/core
```

That is all the pre-compiled path needs: the CSS is self-contained and the USWDS scripts ship inside the package (`dist/js/`). npm verifies package integrity for you. Pin the exact version while HDS is pre-v1.0: minor releases can rename custom properties and change component styling, so you want upgrades to happen when you choose.

`@uswds/uswds` is a peer dependency, which npm 7 and later installs for you automatically. The [Sass path](#sass-setup) compiles against it from source, so install it explicitly (`npm install --save-exact @nasa-hds/core @uswds/uswds`) when you want to pin its version yourself, or when your tooling does not auto-install peers (monorepos, `--legacy-peer-deps`, and some package managers).

### Option 2: Download the dist zip

Download from the [Releases page](https://github.com/nasa/hds-core/releases). The zip holds the same files as the npm package's `dist/` folder, with `css/`, `js/` and `assets/` at its top level. Because npm's integrity check does not apply, verify the download yourself before extracting:

```sh
sha256sum hds-core-*-dist.zip
```

On macOS, use `shasum -a 256`. Confirm the result matches the SHA-256 digest shown under the zip asset on the release (the release notes repeat it under "Verify your download"). If the two differ, the file was corrupted or tampered with in transit. Do not deploy it: re-download, and if it still fails, [open an issue](https://github.com/nasa/hds-core/issues).

### What's in the package

```
dist/
  css/
    hds.min.css         # Required: all USWDS components + HDS theme
    hds-uswds.min.css   # Optional: USWDS utility classes (.padding-*, .text-*)
    hds-dataviz.min.css # Optional: data visualization color palettes
  js/
    uswds-init.min.js   # Runs early in <head>; readies interactive components
    uswds.min.js        # Component behavior; loaded deferred (unmodified USWDS)
  assets/               # fonts and images referenced by the CSS
src/
  scss/                 # Sass source: tokens, mixins, theme config
```

## Choose your approach

|                   | Pre-compiled CSS                                 | Sass (recommended)                                   |
| ----------------- | ------------------------------------------------ | ---------------------------------------------------- |
| **Setup**         | One `<link>` tag                                 | Requires a Sass compiler and load path configuration |
| **Customization** | CSS custom properties only                       | HDS Sass variables, USWDS functions, and HDS mixins  |
| **Custom code**   | `var(--hds-color-*)`, `var(--hds-font-weight-*)` | `$hds-color-*`, `family()`, `size()`, `units()`      |
| **Upgrade path**  | May need to switch to Sass later                 | Easiest to evolve as HDS Core adds features          |

If you're evaluating HDS Core, working on a content site, or don't have a build pipeline, use [pre-compiled CSS](#pre-compiled-css). You can switch to [Sass](#sass-setup) later without changing your markup.

### Assets

For pre-compiled CSS, keep HDS Core's files together in a folder of their own, such as `/hds-core/`. Copy the release zip (or `node_modules/@nasa-hds/core/dist/`) there unchanged:

```
public/
└── hds-core/
    ├── css/
    │   └── hds.min.css
    ├── js/
    └── assets/
        ├── fonts/
        └── img/
```

The stylesheet loads fonts and icons from `../assets/`, so `assets/` must stay next to `css/`. A folder of its own also makes upgrades one step: replace the whole folder. Don't put your own files inside it; keep your site's images and icons in a folder your site owns.

If the stylesheet can't find `assets/`, nothing errors: fonts fall back to system fonts and icons disappear. After installing, check your browser's network panel for 404s.

With Sass, your build tool copies `assets/` instead (see [Copy the assets](#copy-the-assets)). Place it one directory up from your compiled CSS, or set [`$hds-asset-path`](./guides-sass-configuration.md#asset-paths) to wherever you serve it, such as `'/hds-core/assets'`.

## Pre-compiled CSS

Adopting HDS on an existing CMS, static HTML, or legacy site? The [No-Build Environments](./guides-no-build-environments.md) guide covers migrating existing markup and styles onto HDS incrementally.

### New HDS site

```html
<head>
  <script src="/hds-core/js/uswds-init.min.js"></script>
  <link rel="stylesheet" href="/hds-core/css/hds.min.css" />
</head>
<body>
  <!-- your content -->
  <script src="/hds-core/js/uswds.min.js" defer></script>
</body>
```

Two scripts, loaded differently. `uswds-init.min.js` runs early in `<head>`, before the page paints, so interactive components (accordions, modals, the mobile menu) do not flash in an un-initialized state. `uswds.min.js` carries the component behavior and loads `defer` at the end of `<body>`. Both are the unmodified USWDS scripts. If your site has no interactive USWDS components, you can omit them.

`hds.min.css` is self-contained. It includes all USWDS components (themed and unthemed), HDS overrides, and all foundation styles (typography, grid, layout). No other CSS file is required. Keep `assets/` next to `css/` (see [Assets](#assets)).

### Existing USWDS site

Add HDS Core in its own folder alongside your USWDS files (see [Assets](#assets)), then point your stylesheet link at it:

```html
<!-- Before -->
<link rel="stylesheet" href="/css/uswds.min.css" />
<script src="/js/uswds.min.js" defer></script>

<!-- After -->
<link rel="stylesheet" href="/hds-core/css/hds.min.css" />
<script src="/js/uswds.min.js" defer></script>
```

Your existing USWDS script setup, including `uswds-init.min.js`, stays as it is. Your site renders in the HDS visual identity with no markup changes. HDS's stylesheet doesn't use your old USWDS `fonts/` and `img/` folders; once nothing on your site references them, you can delete them. The [Existing USWDS Site guide](./guides-existing-uswds-site-guidance.md) covers that cleanup and what to review after switching.

If your site uses [USWDS utility classes](https://designsystem.digital.gov/utilities/) (`.padding-2`, `.margin-top-3`, `.text-primary`, etc.), also load the optional utilities bundle:

```html
<link rel="stylesheet" href="/hds-core/css/hds.min.css" />
<link rel="stylesheet" href="/hds-core/css/hds-uswds.min.css" />
<script src="/js/uswds.min.js" defer></script>
```

The order you link these stylesheets does not matter. HDS Core uses CSS cascade layers to manage specificity, so priority is determined by layer order, not link order. (This is about linking compiled CSS. On the Sass path, `@use` and `@forward` order does matter, because it governs configuration; see the [Sass Configuration guide](./guides-sass-configuration.md#uswds-settings).)

Not sure if your site uses utility classes? Search your templates for classes that are not prefixed with `usa-` or `hds-`. If you find classes like `.padding-2` or `.margin-top-3`, load the utilities bundle. See the [Existing USWDS Site guide](./guides-existing-uswds-site-guidance.md) for a full migration checklist.

### Data visualization

For sites rendering charts or graphs, an optional bundle provides CSS custom properties for HDS dataviz color scales:

```html
<link rel="stylesheet" href="/hds-core/css/hds-dataviz.min.css" />
```

This bundle can be loaded standalone without `hds.min.css`, making it suitable for embedded chart contexts (such as an iframe or a visualization-only page that inherits other styles from a CMS theme).

### Using HDS tokens in your CSS

Every `$hds-*` design token is mirrored as a CSS custom property on `:root`, so the pre-compiled path gets the full token set with no build step:

```css
.my-element {
  color: var(--hds-color-nasa-blue);
  font-weight: var(--hds-font-weight-bold);
}
```

See available tokens and their values on the [Design Tokens](./overview-design-tokens.md) page.

### Overriding HDS styles

HDS Core reserves a `site` cascade layer for your own CSS. Styles written inside it always win over HDS defaults, without needing `!important`:

```css
@layer site {
  .usa-button {
    border-radius: 0;
  }
}
```

Any CSS you write outside a named layer also beats `@layer site`, as unlayered rules outrank layered ones regardless of specificity. That is worth knowing before you debug a stubborn override; see the [Existing USWDS Site guide](./guides-existing-uswds-site-guidance.md#the-unlayered-css-trap) for more details.

### Which version am I running?

Every compiled bundle opens with a banner comment naming its own version and the USWDS version it was built against:

```css
/*! @nasa-hds/core v0.9.0 — hds.min.css | uswds v3.14.0 | CC0 1.0 | https://github.com/nasa/hds-core */
```

`hds.min.css` also exposes both as custom properties, so a deployed page can report them without anyone opening the file:

```js
getComputedStyle(document.documentElement).getPropertyValue('--hds-version').trim(); // 0.9.0
getComputedStyle(document.documentElement).getPropertyValue('--hds-uswds-version').trim(); // 3.14.0
```

Include both in any bug report. They are the fastest way to tell a styling problem from a version mismatch, particularly for copied-file deployments, where nothing else on the server records what was installed.

## Sass setup

### Load paths

Configure your Sass compiler with these load paths:

- `node_modules/@uswds/uswds/packages`
- `node_modules/@nasa-hds/core/src/scss`

Most build tools accept a `loadPaths` or `includePaths` array in their Sass configuration. These are resolution roots for the compiler, not the thing you import: you forward the package export `@nasa-hds/core/scss` (see below), and the load paths let it and USWDS resolve. Both load paths are required either way, as HDS Core resolves its own internals and USWDS through them.

### Entry point

```scss
// your-project.scss
@forward '@nasa-hds/core/scss';
@forward 'my-project-styles';
```

`@forward` order matters: forward HDS Core before your own Sass that touches USWDS, so HDS configures `uswds-core` first. See the [Sass Configuration guide](./guides-sass-configuration.md#uswds-settings) for why.

Bundlers (Vite, webpack via `sass-loader`, Parcel) resolve the bare `@nasa-hds/core/scss` specifier for you. **The Dart Sass CLI does not**; it has no package resolution of its own, so the import above fails with `Can't find stylesheet to import`. Use the `pkg:` URL scheme instead, and run `sass` with `--pkg-importer=node`:

```scss
@forward 'pkg:@nasa-hds/core/scss';
```

The `pkg:` form works in bundlers too, so it is the safer choice if you are unsure which resolution your toolchain uses.

To include USWDS utility classes:

```scss
@forward '@nasa-hds/core/scss/uswds';
@forward '@nasa-hds/core/scss';
@forward 'my-project-styles';
```

### Using HDS tokens in your own Sass

`@forward` re-exports HDS to files that load _your entry point_; it does not put HDS variables in scope for the files your entry point forwards. Each of your own partials needs its own `@use`:

```scss
// _my-project-styles.scss
@use '@nasa-hds/core/scss' as *;

.my-component {
  background-color: $hds-color-carbon-05;
  padding: units(3);
}
```

Without that `@use`, `$hds-color-carbon-05` raises `Error: Undefined variable`. See the [Sass Configuration guide](./guides-sass-configuration.md#what-you-can-use) for the full surface.

### Data visualization

```scss
@forward '@nasa-hds/core/scss/dataviz';
```

### Copy the assets

A Sass compiler does not copy fonts and icons, so your build tool must place the `assets/` directory beside your compiled CSS (see [Assets](#assets)). How you do that depends on your toolchain. For Vite, the [React guide](./guides-react-setup.md#sass-setup) shows a `vite-plugin-static-copy` configuration that applies to any Vite project; other bundlers have their own asset-copy step.

Once HDS Core is compiling, see the [Sass Configuration guide](./guides-sass-configuration.md) for what you can build with HDS tokens, functions, and mixins, and what the theme seals.

## Framework-specific guides

- [React](./guides-react-setup.md): integration with and without [react-uswds](https://github.com/trussworks/react-uswds)

## Using coding agents

These docs are also published as Markdown for LLMs and coding agents, indexed at [nasa.github.io/hds-core/llms.txt](https://nasa.github.io/hds-core/llms.txt). Each page includes the markup for every example, plus guidance on tokens and class prefixes. Point your agent at the index, or add it to your project's agent instructions (such as `AGENTS.md`), so it writes supported HDS markup instead of falling back to stock USWDS from memory.
