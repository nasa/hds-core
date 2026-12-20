<!-- Source: ./stories/guides/USWDS.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/guides-existing-uswds-site-guidance--docs -->
# Existing USWDS Site

HDS Core adopts onto an existing USWDS 3.x site. Your markup works unchanged: no class renames, no DOM restructuring. To render correctly in HDS's visual identity, you add some markup and review your custom CSS.

Expect three layers of work, in order:

1. **Install.** Add HDS Core in its own folder and swap the stylesheet reference. Your site still renders and nothing crashes.
2. **Visual alignment.** Add HDS palette classes where your site uses USWDS dark or light context markup, and check your custom CSS against HDS's cascade layers.
3. **Brand compliance.** Review button intent, component variants, and any USWDS patterns HDS renders differently.

## Install

Add HDS Core in its own folder next to your USWDS files (see [Where the files go](#where-the-files-go)), then swap the stylesheet reference. USWDS JavaScript is unmodified.

```html
<!-- Before -->
<link rel="stylesheet" href="/css/uswds.min.css" />
<script src="/js/uswds.min.js" defer></script>

<!-- After -->
<link rel="stylesheet" href="/hds-core/css/hds.min.css" />
<script src="/js/uswds.min.js" defer></script>
```

`hds.min.css` is self-contained. It includes all USWDS components (themed and unthemed), HDS overrides, and all foundation styles. No other CSS file is required.

**If your site uses USWDS utility classes** (`.padding-2`, `.margin-top-3`, `.text-primary`, etc.), you must also load the utilities bundle:

```html
<link rel="stylesheet" href="/hds-core/css/hds.min.css" />
<link rel="stylesheet" href="/hds-core/css/hds-uswds.min.css" />
<script src="/js/uswds.min.js" defer></script>
```

The order you link these stylesheets does not matter. HDS Core uses CSS cascade layers, so priority is determined by layer order, not link order. Not sure if your site uses utility classes? Search your templates for classes not prefixed with `usa-` or `hds-`. Classes like `.padding-2` or `.margin-top-3` are utilities.

### Where the files go

Copy the whole HDS Core release (the zip, or `node_modules/@nasa-hds/core/dist/`) into one new folder, such as `/hds-core/`. Leave your USWDS files where they are for now:

```
public/
├── css/          ← your USWDS files, untouched
├── fonts/
├── img/
├── js/
└── hds-core/     ← new
    ├── css/
    │   └── hds.min.css
    ├── js/
    └── assets/
```

HDS's stylesheet loads its fonts and icons from `hds-core/assets/`, not from your `fonts/` and `img/` folders, which don't include Inter, DM Mono or the HDS icons. Keep `assets/` next to `css/` inside the HDS folder.

**If the stylesheet can't find its assets, nothing warns you.** The page still loads, but fonts fall back to system fonts, HDS icons disappear (including the error-message icon and the table sort arrow, which carry meaning), and the select loses its arrow. After switching, check your browser's network panel for 404s.

To upgrade later, replace the whole `/hds-core/` folder. Keep your own files out of it.

### Clean up old USWDS files (later)

Once your site works on HDS, you can remove the USWDS copies:

1. **Repoint references to the old folders.** Search your templates and CSS for paths like `/img/sprite.svg` in `<use href>`, banner images such as `/img/us_flag_small.png`, favicons, and `url(../fonts/...)` in your own CSS. Point each one at the same file under `/hds-core/assets/`, which has the USWDS 3.14 images under the same names.
2. **Find files your site added.** Compare your old `fonts/` and `img/` folders with a stock USWDS release. Anything that isn't in stock USWDS was added by your site. Move it to a folder your site owns, outside `/hds-core/`. Custom fonts also need a brand review, since HDS sets the typefaces.
3. **Delete the old USWDS CSS, fonts and images** once nothing references them.

For full setup options (Sass integration, load paths, tokens), see [Installation](./overview-installation.md).

## Visual alignment

After installing, review the following to bring your site into HDS's intended visual state.

### Palettes: required for dark and alternate contexts

HDS Core uses a palette system activated through `.hds-palette-*` wrapper classes. When no palette class is set, HDS applies its default white palette.

**The three USWDS dark contexts are handled for you.** A hero callout (`.usa-hero__callout`), a section marked `.usa-section--dark`, and a `.usa-dark-background` wrapper all render on the HDS dark surface, and the headings, text, links, and buttons inside them follow. Your markup does not change. In vanilla USWDS the first two paint themselves with the primary color, which under HDS would put them in NASA red; `.usa-dark-background` gets its surface right but leaves headings and HDS components resolving against the surrounding palette.

To put one of them on a different surface, add a palette class to the same element:

```html
<section class="usa-section usa-section--dark hds-palette-blue">
  <!-- renders on the blue surface instead of the dark one -->
</section>
```

**Your own dark contexts still need a palette class.** Background utility classes (`.bg-base-darker`, `.bg-primary-darker`) and custom dark wrappers give you a dark background, but HDS components inside them still use white-palette colors. This can produce contrast failures, such as light-mode buttons on a dark background. Add `.hds-palette-dark` to the element or a parent wrapper:

```html
<!-- Before -->
<div class="bg-base-darker">
  <!-- components render with white-palette values -->

<!-- After -->
<div class="bg-base-darker hds-palette-dark">
  <!-- components render with dark-palette values -->

```

Review every page for dark-mode markup and add palette classes accordingly. Missing palette classes are a common source of visual issues during adoption.

### Header, footer, banner, and identifier

HDS Core does not theme the government banner, site header, footer, or identifier yet. They render as stock USWDS with HDS typography and color settings applied. Your markup keeps working, and there is nothing to change.

These four components set their own background (white for the banner, header, and footer, black for the identifier), so HDS pins each one to the palette that matches. That way a `.hds-palette-dark` wrapper higher up the page does not push white link text onto a white footer, and the identifier's required links stay white on its black bar.

To give one of them a different surface, put the palette class on the element itself:

```html
<footer class="usa-footer hds-palette-dark">...</footer>
```

A palette class set directly on the element takes effect; a palette wrapper around it does not reach these four components.

Dedicated HDS header and footer components are planned for the first post-v1.0 release. See the [Roadmap](./overview-roadmap.md).

### Custom CSS and the cascade layer contract

HDS Core uses CSS `@layer` to establish a predictable cascade:

```css
@layer uswds, uswds-utils, hds-base, hds-components, hds-dataviz, site;
```

The `site` layer is reserved for your custom CSS. Styles written inside `@layer site {}` always win over HDS without specificity hacks or `!important`.

#### The unlayered CSS trap

In the CSS cascade, any rule outside a named layer beats every rule inside one, whatever the specificity. So custom CSS you never put in a layer overrides HDS. On an existing USWDS site with years of accumulated custom CSS, that causes two problems:

- HDS may not render as designed, because your existing rules override it in places you do not expect.
- Cascade issues are harder to debug, since "unlayered beats layered" runs opposite to the specificity rules most people reason with.

#### Recommended adoption process for custom CSS

1. **Install HDS Core alongside your existing stylesheets.** Do not remove anything yet.

2. **Temporarily disable your site-specific CSS.** Comment out your custom stylesheets and navigate your site. This shows you what HDS delivers on its own.

3. **Note what breaks or looks wrong without your overrides.** These are the places where your site genuinely needs custom CSS beyond what HDS provides. Many rules that previously fought USWDS specificity are no longer necessary.

4. **Re-enable your CSS inside `@layer site {}`.**

   ```scss
   @layer site {
     /* your existing custom CSS */
   }
   ```

   Or with Sass:

   ```scss
   @use 'sass:meta';

   @layer site {
     @include meta.load-css('your-site-styles');
   }
   ```

5. **Audit and remove obsolete overrides over time.** Rules that existed as specificity workarounds against USWDS can often be deleted. Each removal simplifies your codebase.

### Utility class colors

Utility classes (`.text-primary`, `.bg-base-darker`, etc.) continue to work. Their color values use USWDS token approximations, which are close to but not identical to HDS hex values. This is a USWDS architectural constraint. For exact brand colors, use `var(--hds-color-*)` CSS custom properties.

## Brand compliance

Once installation and visual alignment are complete, review the following for brand and interaction patterns.

### Button intent

This is the component change most likely to affect your site. HDS uses a two-color wayfinding system: **red navigates away, blue stays on page.**

| USWDS class              | USWDS default  | Under HDS            | HDS meaning                   |
| ------------------------ | -------------- | -------------------- | ----------------------------- |
| `.usa-button`            | Blue filled    | **Red filled**       | Navigates to a new page       |
| `.usa-button--secondary` | Red filled     | **Blue filled**      | On-page action                |
| `.usa-button--outline`   | Blue border    | Blue border          | Lower-emphasis on-page action |
| `.usa-button--unstyled`  | Blue text link | Body-color text link | De-emphasized action          |

If your site uses `.usa-button` for actions that stay on the current page (form submits, toggles, dialogs), those buttons now appear red, which implies navigation. Switch them to `.usa-button--secondary`.

**USWDS button variants HDS does not support.** `.usa-button--accent-cool` and `.usa-button--accent-warm` fall outside the two-color wayfinding system and are not themed. If your site uses them, switch to `.usa-button` (away) or `.usa-button--secondary` (on-page). `.usa-button--base` (neutral) has no direct equivalent; use an [Icon Button](./components-icon-button-guidance.md) utility variant for neutral actions. HDS also adds one button type with no USWDS class, the [Primary Arrow](./components-button-guidance.md) (`.hds-btn-primary-arrow`), for editorial CTAs.

## For sites with existing Sass customization

If your site already customizes USWDS via `@use "uswds-core" with (...)`, you will need to reconcile your settings with HDS Core's.

### The singleton rule

A Sass module can only be configured once, by whichever file calls `@use "uswds-core" with (...)` first. A later call with different settings throws a compile error. When you adopt HDS Core:

- **Pre-compiled CSS path:** No conflict. HDS Core's CSS is already compiled. Your Sass pipeline keeps its own `uswds-core` configuration for any custom styles you compile separately.
- **Sass path:** `@forward '@nasa-hds/core/scss'` loads HDS Core's configuration first. Any `@use 'uswds-core' with (...)` in your own files throws a compile error, because a Sass module can only be configured once.

Do not reconfigure `uswds-core` directly. HDS Core's configuration handles all USWDS theme settings. Use your own Sass variables or CSS custom properties for project-specific values that HDS does not expose.

### Settings you may have customized

Review these against your current theme file. HDS Core overrides all of them:

| What you set                       | What HDS does                                              | Impact                                  |
| ---------------------------------- | ---------------------------------------------------------- | --------------------------------------- |
| Custom primary/secondary colors    | Swaps to NASA Red (primary) / NASA Blue (secondary)        | All buttons and links change color      |
| Custom font families               | Remaps to Inter, Public Sans, DM Mono                      | All typography changes                  |
| Custom focus styles                | Replaces with palette-aware dashed outlines, keyboard-only | Focus rings look and behave differently |
| Custom link colors                 | Changes to body-text color + dashed underline              | Links no longer appear blue             |
| Custom border radii / input styles | Sets HDS-specific values                                   | Form controls and buttons change shape  |

If any of these are intentional deviations your project needs to keep, raise them with the HDS team. Some can be accommodated; others are part of the HDS visual identity and will not change.

### Asset paths

USWDS projects usually set `$theme-image-path` and `$theme-font-path` so the compiled CSS can find fonts and images. With HDS Core you can't set those (see the singleton rule above), but you don't need to. Set `$hds-asset-path` when you load HDS Core instead:

```scss
@forward '@nasa-hds/core/scss' with (
  $hds-asset-path: '/hds-core/assets'
);
```

HDS passes it to both USWDS settings for you, and it also moves the HDS icons, which the USWDS settings never covered. Point it at HDS Core's `assets/` folder (see [Where the files go](#where-the-files-go)). See [Asset paths](./guides-sass-configuration.md#asset-paths) for `$hds-image-path` and `$hds-font-path`, which split images and fonts across locations.

### Customizing beyond the HDS theme

Because HDS Core configures `uswds-core` first, you cannot change any `$theme-*` setting from your own Sass, including the ones USWDS docs present as project-level knobs. For project-specific styling, write CSS in the `site` cascade layer or use your own Sass variables and CSS custom properties. See the [Sass Configuration guide](./guides-sass-configuration.md) for what HDS Core seals and what you can build with.

## Live preview

Use the **Documentation**, **Landing Page**, and **Multi-Step Form** stories in the sidebar to see unmodified USWDS template markup rendered under the HDS Core theme. [**Dark Sections**](https://nasa.github.io/hds-core/?path=/story/guides-existing-uswds-site-dark-sections--dark-sections) shows all three bridged dark contexts together, which is the quickest way to check how your own dark markup will land.
