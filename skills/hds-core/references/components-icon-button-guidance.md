<!-- Source: ./stories/components/IconButton.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/components-icon-button-guidance--docs -->
# Icon Button

Circle-shaped buttons containing a single icon and no visible text. Use them for compact actions where space is limited and the icon's meaning is universally understood. USWDS has no equivalent component; icon buttons use HDS-specific `.hds-btn-icon` classes.

All icon buttons follow the HDS wayfinding convention: **red navigates away**, **blue stays on the page**, **neutral colors are for UI controls**. See [Color](./foundations-color.md) for more on color roles.

## Variants

### CTA

`.hds-btn-icon--cta` is NASA Red. The action **navigates away** from the current page. Highest emphasis.

```html
<button class="hds-btn-icon hds-btn-icon--cta" type="button" aria-label="Navigate to page">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#arrow-line-right"></use>
    </svg></button>
```

### Secondary

`.hds-btn-icon--secondary` is NASA Blue filled. The action **stays on the page**: download, share, apply. Primary on-page emphasis.

```html
<button class="hds-btn-icon hds-btn-icon--secondary" type="button" aria-label="Download file">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#download"></use>
    </svg></button>
```

#### Share and subscribe

Share, notification, RSS, and email buttons are on-page actions, not links to a platform, so they use the secondary role rather than social. Use the XL size (32px).

```html
<ul class="usa-button-group">
  <li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xl" type="button" aria-label="Share this page">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#share"></use>
</svg></button></li><li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xl" type="button" aria-label="Get notifications">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#notification"></use>
</svg></button></li><li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xl" type="button" aria-label="Subscribe by RSS">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#rss"></use>
</svg></button></li><li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xl" type="button" aria-label="Share by email">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#mail"></use>
</svg></button></li>
</ul>
```

### Outline

`.hds-btn-icon--outline` is a NASA Blue border. Same on-page intent as secondary, but **lower emphasis**. Use when secondary feels too heavy alongside other elements.

```html
<button class="hds-btn-icon hds-btn-icon--outline" type="button" aria-label="Share page">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#share"></use>
    </svg></button>
```

#### Action bar

A row of on-page actions below content. Use secondary for the main actions and outline for the lower-priority ones.

```html
<ul class="usa-button-group">
  <li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--secondary" type="button" aria-label="Download report">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#download"></use>
</svg></button></li>
  <li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--outline" type="button" aria-label="Print report">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#print"></use>
</svg></button></li>
  <li class="usa-button-group__item"><button class="hds-btn-icon hds-btn-icon--outline" type="button" aria-label="View full screen">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#expand"></use>
</svg></button></li>
</ul>
```

### Utility

Neutral, adaptive circles for **UI controls**: carousel arrows, accordion toggles, media controls, settings, close. Utility buttons blend into the interface rather than drawing attention. Their color adapts to the surrounding palette automatically.

Use utility icons only with universally recognized icons in predictable locations. The circle outline is a subtle decorative treatment, not a strong interactive affordance. Users identify these as buttons through icon meaning and contextual placement.

```html
<button class="hds-btn-icon hds-btn-icon--utility hds-btn-icon--3xl" type="button" aria-label="Next slide">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#arrow-chevron-right"></use>
    </svg></button>
```

### Social

Links to NASA's accounts on external platforms. Use `<a>` tags, since these navigate away from the site. Social buttons are grayscale on every palette; HDS Core has no brand-color variant. Use the XL size (32px). For share, subscribe, and email buttons, use the secondary role instead (see Share and subscribe above).

```html
<a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Facebook">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#logo-facebook"></use>
    </svg></a>
```

#### Social row

Group social buttons in a USWDS button group.

```html
<ul class="usa-button-group">
  <li class="usa-button-group__item"><a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Facebook">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#logo-facebook"></use>
  </svg></a></li><li class="usa-button-group__item"><a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Instagram">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#logo-instagram"></use>
  </svg></a></li><li class="usa-button-group__item"><a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on X">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#logo-x"></use>
  </svg></a></li><li class="usa-button-group__item"><a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on YouTube">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#logo-youtube"></use>
  </svg></a></li><li class="usa-button-group__item"><a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on LinkedIn">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#logo-linkedin"></use>
  </svg></a></li>
</ul>
```

#### Available platforms

Each mark is the platform's current official monochrome logo. Spotify, LinkedIn, and Apple Podcasts logos include their own container shape, so they look slightly heavier in a row. Their brand guidelines forbid separating the mark from the container.

```html
<div style="display: flex; flex-wrap: wrap; gap: 0.25rem; max-width: 72em;">

    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA app for Android">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-android"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-android</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA app on the App Store">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-apple"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-apple</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA podcasts on Apple Podcasts">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-apple-podcasts"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-apple-podcasts</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Facebook">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-facebook"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-facebook</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Flickr">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-flickr"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-flickr</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Giphy">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-giphy"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-giphy</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on GitHub">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-github"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-github</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA app on Google Play">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-google-play"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-google-play</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Instagram">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-instagram"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-instagram</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on LinkedIn">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-linkedin"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-linkedin</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Pinterest">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-pinterest"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-pinterest</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Reddit">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-reddit"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-reddit</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Snapchat">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-snapchat"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-snapchat</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on SoundCloud">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-soundcloud"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-soundcloud</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Spotify">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-spotify"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-spotify</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="Share on Telegram">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-telegram"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-telegram</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Threads">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-threads"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-threads</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on TikTok">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-tiktok"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-tiktok</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Tumblr">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-tumblr"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-tumblr</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on Twitch">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-twitch"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-twitch</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="Share on WhatsApp">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-whatsapp"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-whatsapp</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on X">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-x"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-x</code>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.5rem; min-width: 6rem;">
      <a class="hds-btn-icon hds-btn-icon--social hds-btn-icon--xl" href="#" aria-label="NASA on YouTube">
<svg class="usa-icon" aria-hidden="true" focusable="false">
  <use xlink:href="assets/img/hds-sprite.svg#logo-youtube"></use>
</svg></a>
      <code style="font-size: 0.65rem; word-break: break-all; opacity: 0.7;">logo-youtube</code>
    </div>
</div>
```

App store badges ("Download on the App Store", "Get it on Google Play") are not included. Apple and Google require their badge artwork to be used unmodified, so use each vendor's supplied badge directly.

#### Adding a platform

To link to a platform HDS Core doesn't include, add the platform's official monochrome mark to your own sprite and reference it from the same button markup. Draw it on the HDS icon grid: `viewBox="-2 -2 24 24"`, `fill="currentColor"`, longest side 20 units, centered at (10, 10). Don't redraw or recolor a platform's logo; most brand guidelines forbid both.

> **Differs from Figma:** The HDS Figma social spec pairs each grayscale mark with a brand-color version. HDS Core ships only the grayscale version. Figma uses Carbon 80 for the circle; HDS Core uses Carbon 60 because Carbon 80 nearly disappears on the dark palette. Figma also shows the retired Twitter bird; HDS Core uses the X mark.

### Interactive

Disclosure triggers designed for use **over images, video, and 3D content**, not on plain palette backgrounds. Interactive buttons use fixed colors (not palette-aware) for high contrast on dynamic backgrounds.

The visual state inverts on hover and when expanded: NASA Blue Shade + white flips to white + black. Toggle `aria-expanded` to control the active/open state. The consuming application manages the popover show/hide.

```html
<button class="hds-btn-icon hds-btn-icon--interactive" type="button" aria-label="More info" aria-expanded="false">
    <svg class="usa-icon" aria-hidden="true" focusable="false">
      <use xlink:href="assets/img/hds-sprite.svg#plus"></use>
    </svg></button>
```

Per HDS Figma accessibility guidance, popovers should **automatically display when the button receives focus** and hide when the user tabs away. When the popover is open, users should be able to tab to the link inside the popover.

```html
<button class="hds-btn-icon hds-btn-icon--interactive" type="button" aria-label="Sample Handling" aria-expanded="false" aria-controls="popover-sample">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="/assets/img/hds-sprite.svg#plus"></use>
  </svg>
</button>

<div id="popover-sample" role="region" hidden>
  <h3>Sample Handling</h3>
  <p>The Sample Handling System is used to collect and store samples.</p>
  <a href="/missions/mars/sample-handling">Learn More</a>

```

> **Differs from Figma:** Interactive icons in HDS Figma use standalone SVGs with baked-in colors. HDS Core uses the standard sprite system with `currentColor` instead, and CSS handles the color inversion on hover and `aria-expanded`. The visual result is identical.

## Sizes

Eight sizes are available. Size and role classes are independent; combine any size with any role.

| Size    | Class                | Container | Use                                   |
| ------- | -------------------- | --------- | ------------------------------------- |
| 2XS\*   | `.hds-btn-icon--2xs` | 12px      | Filter dropdowns (desktop only)       |
| XS\*    | `.hds-btn-icon--xs`  | 16px      | Compact desktop UI                    |
| Small\* | `.hds-btn-icon--sm`  | 20px      | Inline with text, cards               |
| Default | _(no modifier)_      | 24px      | General purpose, primary arrow button |
| Large   | `.hds-btn-icon--lg`  | 28px      | Cards, navigation controls            |
| XL      | `.hds-btn-icon--xl`  | 32px      | Social buttons, standalone actions    |
| 2XL     | `.hds-btn-icon--2xl` | 36px      | Hero sections, prominent controls     |
| 3XL     | `.hds-btn-icon--3xl` | 40px      | Pagination arrows, carousel controls  |

\* Below the 24×24px minimum target size. See [touch target size](#accessibility) before using these on touch devices.

```html
<div style="display: flex; flex-wrap: wrap; gap: 2rem; align-items: flex-start;">

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">2XS (12px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--2xs" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">XS (16px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xs" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">SM (20px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--sm" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">Default (24px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">LG (28px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--lg" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">XL (32px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--xl" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">2XL (36px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--2xl" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

<div style="min-width: 5rem; text-align: center;">
  <span class="hds-overline">3XL (40px)</span>
  <div style="margin-top: 0.5rem;"><button class="hds-btn-icon hds-btn-icon--secondary hds-btn-icon--3xl" type="button" aria-label="Play">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="assets/img/hds-sprite.svg#play"></use>
  </svg></button></div>
</div>

</div>
```

> **Differs from Figma:** The HDS Figma icon button spec defines 6 sizes labeled XS through XXL (16–36px). HDS Core uses USWDS-style t-shirt naming (2xs through 3xl) so that modifier names always indicate size relative to the default. The pixel values for those 6 sizes are identical to Figma. Two additional sizes (2xs at 12px and 3xl at 40px) are not in the Figma icon button spec but are commonly observed in Figma modules and templates.

## When to use

- **Compact actions** where the icon's meaning is universally clear: play, download, share, close, expand
- **Social and share rows**: links to NASA's accounts, or share and subscribe actions
- **Carousel and accordion controls**: utility role arrows for previous/next and expand/collapse
- **Action bars**: a horizontal row of on-page actions below content
- **Disclosure triggers over images**: interactive role for tooltips, popovers, and contextual info

## When to consider something else

- If the action needs a **text label** for clarity, use a [Button](./components-button-guidance.md) instead
- For **text paired with a red arrow**, such as "Explore the mission", use the [Primary Arrow button](./components-button-guidance.md) rather than placing a CTA icon button next to text
- For **inline text navigation**, use a [Link](./components-link-guidance.md)
- If the icon's meaning is **not universally obvious** (e.g., a domain-specific glyph), use a text button. Don't rely on `aria-label` alone to convey meaning to sighted users
- For **decorative icons** that aren't interactive, use a bare `.usa-icon` instead. See [Icons](./foundations-icons.md) for all available glyphs.

## Usability guidance

- **Always provide `aria-label`.** Icon buttons have no visible text. The label is the only way screen readers and voice control users can identify the action.
- **Write action-oriented labels.** "Download report" is better than "Download." "Go to mission page" is better than "Arrow."
- **Use `<button>` for actions, `<a>` for navigation.** If the icon button navigates to a new page, use an `<a>` tag. If it triggers an on-page action, use `<button>`.
- **One icon per button.** Don't combine multiple icons in a single icon button.

## Accessibility

- **`aria-label` is required** on every icon button. Without it, the button is announced as empty by screen readers.
- **`aria-hidden="true"` on the SVG.** The icon is decorative; the `aria-label` on the button provides the accessible name.
- **`focusable="false"` on the SVG** prevents a double-focus issue in older browsers.
- **Don't remove focus styles.** HDS Core applies a visible focus ring on all interactive elements.
- **Touch target size.** Default (24px) and larger meet the WCAG 2.5.8 minimum target size. 2XS, XS, and Small are below it, but still pass if nothing else that can be tapped sits within 24px of the button's center. Don't pack small buttons tightly together; on touch devices, prefer Default or larger. Inside a fully clickable card, use a decorative `.usa-icon` instead of a separate button, since a button nested in a link is invalid HTML.
- **Interactive disclosure buttons** require `aria-expanded` and `aria-controls` linking the button to its popover. The icon glyph must have at least 3:1 contrast against its background. The circle stroke is decorative framing; accessibility does not depend on it being visible.
- **Name the destination in social labels.** Write `aria-label="NASA on Facebook"`, not `aria-label="Facebook icon"`. A brand mark has no accessible name of its own.

```html
<!-- ✅ Correct -->
<button class="hds-btn-icon hds-btn-icon--secondary" type="button" aria-label="Download report">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="/assets/img/hds-sprite.svg#download"></use>
  </svg>
</button>

<!-- ❌ Missing aria-label -->
<button class="hds-btn-icon hds-btn-icon--secondary" type="button">
  <svg class="usa-icon" aria-hidden="true" focusable="false">
    <use xlink:href="/assets/img/hds-sprite.svg#download"></use>
  </svg>
</button>
```

For the full icon inventory, see [Icons](./foundations-icons.md). For general accessibility guidance, see [Accessibility](./foundations-accessibility.md).
