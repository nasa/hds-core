<!-- Source: ./stories/overview/DesignTokens.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/overview-design-tokens--docs -->
# Design Tokens

The complete HDS Core token reference. Every table on this page is generated from `tokens.json`, so it always matches what ships. Each token is listed with its value, a one-line usage summary, and a live preview; use the filter to find a token by name, value, or usage.

These are the primitive values. For how they combine into type styles, see [Typography](./foundations-typography.md); for usage in context, see [Color](./foundations-color.md) and [Spacing](./foundations-spacing.md). For which motion curve goes with which duration, and the rules on what HDS animates, see [Motion](./foundations-motion.md).

## Colors

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-color-nasa-red` | `#f64137` | Primary NASA brand red, for actions that navigate to a new page and for error alerts. Red means 'go somewhere.' Used on .usa-button, .hds-btn-primary-arrow, and error/emergency alerts. Never for on-page actions, decorative use, or dataviz. |
| `--hds-color-nasa-red-tint` | `#ff5c52` | Lighter tint of NASA red, for hover states and error highlights. |
| `--hds-color-nasa-red-shade` | `#b60109` | Darker shade of NASA red, for button hover and dark error states. |
| `--hds-color-nasa-blue` | `#1c67e3` | Primary NASA brand blue, for on-page interactions, controls, and info alerts. Blue means 'do something here.' Used on .usa-button--secondary, .usa-button--outline, controls, list markers, table headers, and info alerts. Never for navigation CTAs or dataviz. |
| `--hds-color-nasa-blue-tint` | `#288bff` | Lighter tint of NASA blue, for active elements and dark palette buttons. |
| `--hds-color-nasa-blue-shade` | `#0b3d91` | Darker shade of NASA blue, for the blue palette background. |
| `--hds-color-international-orange` | `#ea6f24` | Secondary brand accent, for status emphasis and decorative markers. Examples include blockquote icons. Never for primary actions. Decorative uses are exempt from the 3:1 contrast minimum. |
| `--hds-color-active-green` | `#47da84` | Semantic brand green, for active mission status and confirmation states. Never for branding, decorative backgrounds, or dataviz. |
| `--hds-color-carbon-10` | `#e3e3e3` | Off-white carbon neutral. |
| `--hds-color-carbon-20` | `#d1d1d1` | Very light carbon neutral. |
| `--hds-color-carbon-30` | `#b9b9bb` | Light carbon neutral. |
| `--hds-color-carbon-40` | `#959599` | Medium-light carbon neutral. |
| `--hds-color-carbon-50` | `#77777a` | Medium carbon neutral. |
| `--hds-color-carbon-60` | `#58585b` | Medium-dark carbon neutral. |
| `--hds-color-carbon-70` | `#444447` | Dark carbon neutral. |
| `--hds-color-carbon-80` | `#2e2e32` | Very dark carbon neutral. |
| `--hds-color-carbon-90` | `#17171b` | Darkest carbon neutral, the default background for dark mode. |
| `--hds-color-carbon-black` | `#000000` | Pure black for maximum contrast text and outlines. |
| `--hds-color-carbon-05` | `#f6f6f6` | Lightest carbon neutral, an alternate background for light mode. |
| `--hds-color-spacesuit-white` | `#ffffff` | Pure white for maximum contrast text and default light backgrounds. |

## Spacing

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-spacing-0` | `0px` | Zero spacing, to explicitly collapse gaps. |
| `--hds-spacing-1` | `8px` | Tightest spacing, for closely related elements within a single component. |
| `--hds-spacing-2` | `16px` | Default horizontal and vertical spacing between sibling elements. |
| `--hds-spacing-3` | `24px` | Content section separation within the same component area. |
| `--hds-spacing-4` | `32px` | Component separation at mobile and tablet breakpoints. |
| `--hds-spacing-6` | `48px` | Component separation at desktop breakpoints. |
| `--hds-spacing-8` | `64px` | Section-level vertical padding for major layout blocks (.usa-section). |
| `--hds-spacing-9` | `72px` | Component separation at widescreen and TV breakpoints. |
| `--hds-spacing-15` | `120px` | Layout section division at desktop-lg and below. |
| `--hds-spacing-30` | `240px` | Layout section division at TV breakpoint. |
| `--hds-spacing-0-5` | `4px` | Component-internal step for compact table cell padding and in-page nav sub-link gaps. Not for layout spacing. |
| `--hds-spacing-1-5` | `12px` | The most common component-internal step, for table cell and button block padding. Also nav indentation and list marker gaps. Not for layout spacing. |
| `--hds-spacing-2-5` | `20px` | Component-internal step for list items, button inline padding, and form label margins. Also blockquote attribution spacing. Not for layout spacing. |

## Layout

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-layout-max-width` | `1200px` | Maximum content width, aligned with the desktop-lg breakpoint. |
| `--hds-layout-margin-mobile` | `16px` | Site margins below desktop. |
| `--hds-layout-margin-desktop` | `32px` | Site margins at desktop+. |
| `--hds-layout-gutter-sm` | `4px` | Used on mobile and mobile-lg breakpoints. |
| `--hds-layout-gutter-md` | `16px` | Used on tablet through desktop-lg breakpoints. |
| `--hds-layout-gutter-lg` | `24px` | Used on widescreen breakpoint. |
| `--hds-layout-gutter-xl` | `32px` | Grid gutter at the TV breakpoint; not yet implemented in SCSS. |

## Border widths

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-border-width-thin` | `1px` | Role token for single-pixel borders: card, inputs, table. |
| `--hds-border-width-thick` | `2px` | Role token for emphasis borders: button outlines, tag/chip outlines. |

## Border radius

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-border-radius` | `0px` | Default sharp (square) corners for most HDS components. Used on text buttons, cards, modals, and the header and footer. |
| `--hds-border-radius-control` | `2px` | Subtle rounding used only on small interactive controls. Used on checkboxes, radio and input tiles, selects, text fields, textareas, and tags/chips. |

## Focus

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-focus-width` | `1px` | Stroke width shared by every dashed focus ring. |
| `--hds-focus-style` | `dashed` | All dashed focus rings use a 2,3 dasharray. |
| `--hds-focus-offset` | `1px` | Visual gap between an element and its focus ring. Components may produce it differently (negative inset, outline-offset), but the visual result is consistent. |

## Font families

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-font-family-heading` | `'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif` | Heading font family for h1-h6 and display text |
| `--hds-font-family-body` | `'Public Sans Web', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` | Body text and default paragraph font |
| `--hds-font-family-code` | `'DM Mono', 'Consolas', 'Courier', monospace` | Monospace font for code blocks and inline code |

## Font sizes

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-font-size-4xl` | `7.5rem` | Size for H1-2XL and Number-lg; the fluid clamp() maximum, 120px at the 16px root. |
| `--hds-font-size-3xl` | `5rem` | Size for H1-xl; the fluid clamp() maximum, 80px at the 16px root. |
| `--hds-font-size-2xl` | `3rem` | Size for H1 and Number-md; the fluid clamp() maximum, 48px at the 16px root. |
| `--hds-font-size-xl` | `2.25rem` | Size for H2, Blockquote, and Number-sm; the fluid clamp() maximum, 36px at the 16px root. |
| `--hds-font-size-lg` | `1.75rem` | Size for Number-xs; the fluid clamp() maximum, 28px at the 16px root. |
| `--hds-font-size-md` | `1.375rem` | Size for H3; the fluid clamp() maximum, 22px at the 16px root. |
| `--hds-font-size-sm` | `1.125rem` | Size for H4; a static 18px at the 16px root. |
| `--hds-font-size-xs` | `1rem` | Size for H5, P, and Button; a static 16px at the 16px root. |
| `--hds-font-size-2xs` | `0.875rem` | Size for H6 and Label (form); a static 14px at the 16px root. |
| `--hds-font-size-3xs` | `0.75rem` | Size for Label (div), Figcaption, Overline, Caption, and Metadata; a static 12px at the 16px root. |

## Font weights

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-font-weight-light` | `300` | Light weight used for number display styles |
| `--hds-font-weight-normal` | `400` | Normal/regular weight used for body text |
| `--hds-font-weight-medium` | `500` | Medium weight used for overline |
| `--hds-font-weight-semibold` | `600` | Semibold weight used for h4, h5, h6 |
| `--hds-font-weight-bold` | `700` | Bold weight used for h1, h2, h3, display, metadata |

## Line heights

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-line-height-1` | `1` | 100% used for h1, h2 display, numbers |
| `--hds-line-height-2` | `1.15` | 115% used for h3 tight |
| `--hds-line-height-3` | `1.35` | 135% used for h4, h6, caption, figcaption |
| `--hds-line-height-4` | `1.5` | 150% used for intro text |
| `--hds-line-height-5` | `1.62` | 162% used for body paragraph |
| `--hds-line-height-6` | `1.75` | 175% used for overline, metadata, label |

## Letter spacing

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-letter-spacing-1` | `0.025em` | Caption, metadata, nav links |
| `--hds-letter-spacing-2` | `0.1em` | Code and pre blocks in prose |
| `--hds-letter-spacing-3` | `0.15em` | Reserve to maintain parity with USWDS scale; not currently used in HDS |
| `--hds-letter-spacing-neg-5` | `-0.05em` | H1-2xl, H1-xl, number-lg |
| `--hds-letter-spacing-neg-4` | `-0.04em` | Reserved; not currently used |
| `--hds-letter-spacing-neg-3` | `-0.03em` | H1 |
| `--hds-letter-spacing-neg-2` | `-0.02em` | H2, H3, H4, H5 |
| `--hds-letter-spacing-neg-1` | `-0.01em` | H6, intro |
| `--hds-letter-spacing-auto` | `0` | Normal letter spacing |

## Motion easing

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-motion-easing` | `cubic-bezier(0.3, 0, 0.2, 1)` | The default curve: leaves quickly and arrives gently, for Fast, Medium, and Slow. Also called the 30/80 curve, it reads as a heavier object coming to rest. Also for the exit half of any interaction state. Never with Blink. |
| `--hds-motion-easing-snap` | `cubic-bezier(0.1, 0, 0, 1)` | For the moment an interaction starts; use only with Blink. The 10/100 curve reaches full speed almost at once, so a change registers as an immediate answer to the pointer or key. Never for exits, and never for content-scale motion. |

## Motion duration

| Token | Value | Usage |
| --- | --- | --- |
| `--hds-motion-duration-blink` | `350ms` | For a control reacting the moment a pointer or key arrives; pair with Snap. The shortest duration, for the enter half of an interaction state such as a button, link, or nav item. Never for exits, and never for anything larger than a single control. |
| `--hds-motion-duration-fast` | `500ms` | For a control settling back after an interaction; pair with Default. The exit half of an interaction state, so a control settles more slowly than it lit up. Also for state changes inside an existing chart. Never for the arrival of a full block of content. |
| `--hds-motion-duration-medium` | `1000ms` | For content arriving or leaving at page scale; pair with Default. Chart and data entrances, full-screen transitions, large blocks of layout. Never for interaction feedback — a control that takes a full second to answer reads as broken. |
| `--hds-motion-duration-slow` | `1500ms` | For content-scale motion over real distance or in a staggered sequence; pair with Default. Never for interaction feedback, and never as a way to make a single element more noticeable. |
