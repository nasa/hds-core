# Unstyled USWDS components: theming triage

What each USWDS component HDS Core has not themed yet looks like under the compiled HDS CSS today, so theming work can be prioritised on evidence. Each section has a hidden story at `stories/lab/{Name}.stories.js`, whose header links the USWDS docs, source and JavaScript. [`stories/lab/README.md`](../stories/lab/README.md) covers the lab stories and how to promote one.

Last updated: 2026-12-22, against `@uswds/uswds` 3.14.0.

## How to read this

| Severity    | Means                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `Unusable`  | Illegible, broken layout, or an accessibility failure on one or more palettes. Cannot ship as-is. |
| `Off-brand` | Works, but reads as USWDS rather than HDS: wrong type, radius, spacing or colour role.            |
| `Close`     | Inherits the HDS theme cleanly; only small gaps remain.                                           |

Findings come from the USWDS source in `node_modules/@uswds/uswds/packages/` and the HDS source in `src/scss/`. **Measured** marks a finding checked in a browser against the compiled CSS.

## Recurring causes

Most findings below come from one of these. Entries link here rather than explain them again.

### Layer order

HDS rules in `hds-base` and `hds-components` beat USWDS rules in `uswds` whatever their specificity ([ARCHITECTURE.md → "Entry points and layer structure"](ARCHITECTURE.md#entry-points-and-layer-structure)). Any HDS rule that matches a USWDS element wins, even a generic one such as `.usa-input` or `button:focus-visible`.

### Form classes

`components/_form.scss` themes `.usa-input`, `.usa-textarea` and `.usa-select`. A field USWDS builds with another class, such as `.usa-combo-box__input`, gets none of it. A component that puts `.usa-input` inside its own layout gets all of it, including padding and borders that layout doesn't expect.

### Plain links

`base/_focus.scss` covers buttons, inputs, selects, textareas, `[tabindex]` and `[contenteditable]`. A plain `<a>` gets HDS focus styling only as `.usa-link` or inside `.usa-prose`. Elsewhere it shows the USWDS outline as HDS configures it: 1px dashed `gray-60`.

### Fixed surfaces

Many components hardcode a white or black surface. Palette-aware content inside them resolves `--hds-palette-*` against the surrounding palette, not the surface it sits on. `components/_table.scss` solves the same problem with a fixed-surface override.

### Surface bridges

`base/_palettes.scss` pins banner, header and footer to white and identifier to black ([ARCHITECTURE.md → "USWDS surface bridges"](ARCHITECTURE.md#uswds-surface-bridges)). For these four, six identical palette copies is correct.

### The ui font

HDS maps `$theme-font-role-ui` to Inter, HDS's heading face. Components whose USWDS default is `ui` set their text in Inter rather than Public Sans.

## Summary

| Component | Severity | Headline |
| --- | --- | --- |
| [Input Mask](#input-mask) | `Unusable` | Mask invisible: HDS paints an opaque background over the transparent overlay USWDS relies on. |
| [Summary Box](#summary-box) | `Unusable` | White heading and link text at 1.11:1 on the pinned cyan surface across dark, blue and black. |
| [Combo Box](#combo-box) | `Unusable` | The themed control is the one USWDS hides; the visible field matches no HDS selector. |
| [Time Picker](#time-picker) | `Unusable` | Same defect as Combo Box, measured identical: one fix covers both. |
| [Character Count](#character-count) | `Unusable` | HDS `.usa-hint` erases the over-limit state: both states measure identical. |
| [Input Prefix and Suffix](#input-prefix-and-suffix) | `Unusable` | The input fills the whole group: typed text runs into the prefix, and focus hides an icon prefix. |
| [Card](#card) | `Unusable` | White card on every palette; on dark, blue and black its heading and links turn white too (1:1). |
| [Step Indicator](#step-indicator) | `Unusable` | Upstream USWDS: `--no-labels` removes the step-state text from the accessibility tree. |
| [File Input](#file-input) | `Unusable` | Rejected file types are reported in blue text on an orange border. |
| [Date Picker](#date-picker) | `Unusable` | Calendar unthemed; on dark, blue and black its weekday headers are white on white. |
| [Date Range Picker](#date-range-picker) | `Unusable` | Ships no styles of its own; inherits Date Picker entirely, invisible weekday headers included. |
| [Banner](#banner) | `Unusable` | On mobile, keyboard focus collapses the toggle; the bar is also borderless white on white. |
| [Validation](#validation) | `Unusable` | Its alert heading is white on pale cyan (1.11:1) on dark, blue and black; the checkmark can't be themed. |
| [Icon List](#icon-list) | `Unusable` | Static icon colour ignores the palette; red on blue measures 2.18:1, under the 3:1 threshold. |
| [Collection](#collection) | `Unusable` | Red calendar-date numerals at 2.18:1 on blue; body copy in Inter; tags ignore the palette. |
| [Modal](#modal) | `Off-brand` | No HDS theming: a fixed white panel in USWDS type. |
| [Search](#search) | `Off-brand` | A 2px content box where every other HDS field has 10px: crowded, though it does not clip. |
| [Header](#header) | `Off-brand` | Bridged to white; nav links and site title sit outside the HDS type and colour systems. |
| [Footer](#footer) | `Off-brand` | Bridge flattens three USWDS bands into one white panel separated by a 1px rule. |
| [Identifier](#identifier) | `Off-brand` | Pinned black; links get the USWDS `gray-60` outline, not the HDS ring. |
| [Language Selector](#language-selector) | `Off-brand` | Dropdown panel hardcodes NASA Red on all six palettes; its links get no HDS focus ring. |
| [Range Slider](#range-slider) | `Off-brand` | Two focus indicators at once: HDS dashed rectangle plus USWDS grey thumb ring. |
| [Tag](#tag) | `Off-brand` | No theme hook at all; a hardcoded gray-80 box that nearly vanishes on dark and black. |
| [Process List](#process-list) | `Off-brand` | Counter circles are literal white and ink, sitting as cutouts on dark, blue and black. |
| [Button Group](#button-group) | `Off-brand` | Segmented separators are static compiled colours; the blue palette leaves a seam. |
| [Tooltip](#tooltip) | `Off-brand` | Fixed black body on every palette, lost against the black palette. |
| [Memorable Date](#memorable-date) | `Close` | Themed almost entirely by composition; only field geometry is raw USWDS. |

27 components: 15 Unusable, 11 Off-brand, 1 Close.

## Components

## Input Mask

**Severity:** Unusable

**Inherits from HDS:** The real `.usa-input` gets the HDS palette background, border and focus treatment.

**Breaks:**

- **The mask is invisible.** USWDS sets `background-color: transparent` on `.usa-masked` so the overlay behind it shows through. HDS's `.usa-input` background replaces it ([layer order](#layer-order)). **Measured:** typing `202` into the phone mask builds an overlay reading `202-___-____`, visible and opaque, behind an input with a white background that shows only `202`. Same on every palette.
- **The overlay would be misaligned if visible.** HDS repads `.usa-input` to `14px 16px`; the overlay keeps USWDS's 8px. **Measured:** typed characters land 6px right and 6px below the mask glyphs.
- The overlay text is USWDS `gray-50`, not a palette colour, and its font size matches the input only by inheritance.

**Palettes:** The input adapts; the overlay takes no part in the palette system.

**Accessibility:** The overlay is `aria-hidden` and the hint stays linked, so screen readers are unaffected. Sighted users lose the format guide entirely.

**To theme:**

- Restore a transparent background on `.usa-masked`, or scope the HDS `.usa-input` background so it doesn't paint over the overlay. This is the fix that matters.
- Pad `.usa-input-mask--content` to match `.usa-input`, and keep the two in step whenever `_form.scss` changes.
- Colour the overlay text from a muted palette token.

## Summary Box

**Severity:** Unusable

**Inherits from HDS:** Only `$theme-summary-box-border-radius` and `-border-width`. `base/_component-properties.scss` also defines `--hds-summary-border-radius` and `--hds-summary-border-width`, but nothing applies them.

**Breaks:**

- **Link contrast fails inside `.usa-prose`,** the placement USWDS recommends. USWDS picks `.usa-summary-box__link`'s colour for the cyan surface; HDS's prose link rule in `base/_content-rules.scss` repaints it from the surrounding palette ([layer order](#layer-order), [fixed surfaces](#fixed-surfaces)).
- The surface is pinned to USWDS `cyan-5` with a `cyan-20` border, not a palette token.
- Text is Inter ([`ui` font](#the-ui-font)) at USWDS's type scale.
- Outside `.usa-prose`, the link gets no HDS focus ring ([plain links](#plain-links)).

**Palettes:** The box is the same pale cyan on all six; the link inside it moves with the palette.

**Accessibility:** **Measured**, "Within .usa-prose" story:

| Palette                 | Link color         | Box background     | Contrast   |
| ----------------------- | ------------------ | ------------------ | ---------- |
| white / light / midtone | `rgb(23,23,27)`    | `rgb(231,246,248)` | 16.12:1    |
| dark / blue / black     | `rgb(255,255,255)` | `rgb(231,246,248)` | **1.11:1** |

The heading takes the palette's heading colour the same way, in or out of prose: white at 1.11:1 on dark, blue and black.

**To theme:**

- Decide the surface's palette contract together with Card, which has the same problem.
- Move the background onto a palette token, or bridge the component in `base/_palettes.scss`, so link and surface move together.
- Apply `hds-focus-ring-inline` to `.usa-summary-box__link`. `components/_site-alert.scss` and `_alert.scss` are the closest precedent.

## Combo Box

**Severity:** Unusable

**Inherits from HDS:** The label, Public Sans type, and the HDS focus ring on the generated input, buttons and focused option (all matched by `base/_focus.scss`).

**Breaks:**

- **The themed control is the one nobody sees.** `init()` hides the authored `.usa-select` and builds a `.usa-combo-box__input` ([form classes](#form-classes)). The visible field keeps USWDS's border, square corners, black text, 8px padding and 16px type, and none of HDS's background, placeholder colour or solid-blue focus border. **Measured:**

  | Element                                      | Border               | Border radius |
  | -------------------------------------------- | -------------------- | ------------- |
  | `.usa-combo-box__input` (what the user sees) | `rgb(46, 46, 46)`    | `0px`         |
  | `.usa-input` (themed HDS text field)         | `rgb(209, 209, 209)` | `2px`         |

- **The listbox is a hardcoded white sheet** with a `base-dark` border and `base-lighter` dividers.
- **The selected option is USWDS red** (`#d83933`, from `primary`). HDS reserves red for navigation (`$hds-color-nasa-red` in `_hds-tokens.scss`) and marks on-page selection with `--hds-palette-control-fill`, as `.usa-checkbox` does.
- **The focused option changes style mid-interaction.** It opens with USWDS's navy dashed outline; once `highlightOption()` focuses it, `[tabindex]:focus-visible` replaces that with the HDS ring ([layer order](#layer-order)).
- **Disabled ignores the disabled tokens:** USWDS `u-disabled` greys, where `.usa-select:disabled` beside it uses `--hds-palette-disabled`.

**Palettes:** Doesn't adapt; no HDS rule mentions the combo box. White, light and midtone get by. On dark, blue and black the listbox stays white but its options take the palette's white text. **Measured:** options at 1:1, invisible. The input's black text sits on the browser's default field colour.

**Accessibility:** On dark, blue and black, black input text with no declared background (WCAG 1.4.3) and a `#2e2e2e` border (1.4.11). The focused option's navy outline on the red selected row is about 1.5:1. `docs/508.md` also contradicts itself: one line says HDS Core doesn't ship combo box, another that every USWDS component ships as-is.

**To theme:**

- Add `components/_combo-box.scss` and apply the `.usa-input` treatment to `.usa-combo-box__input`, including hover, focus and disabled. This also fixes Time Picker.
- Paint the listbox and options from palette tokens.
- Move `--selected` to `--hds-palette-control-fill`, and give the focused option one treatment: suppress the USWDS outline, or exclude the options from the `[tabindex]` baseline.
- Decide whether the chevron follows the select-chevron work deferred in `_form.scss`.

## Time Picker

**Severity:** Unusable

**Inherits from HDS:** Only what every unthemed USWDS component inherits through the `$theme-*` settings.

**Breaks:**

- **The Combo Box defect, exactly.** `init()` builds a `<select>` of times and calls `enhanceComboBox()` on it, so the visible field is a `.usa-combo-box__input` ([form classes](#form-classes)). **Measured:** border `rgb(46, 46, 46)` and radius `0px`, identical to Combo Box.
- `.usa-time-picker { width: 10em }` is a fixed USWDS width.

**Palettes:** Doesn't adapt, as Combo Box. **Measured:** on dark, the open list's options are white on white (1:1).

**Accessibility:** None beyond the USWDS issues `docs/508.md` records (3.3.2, 502.3.6).

**To theme:** Fixed by the Combo Box work; track the two together. Then decide whether the `10em` width stays.

## Character Count

**Severity:** Unusable

**Inherits from HDS:** The field is a fully themed `.usa-input` or `.usa-textarea`. The resting counter reads correctly, by accident: `init()` gives it the `usa-hint` class, which HDS themes.

**Breaks:**

- **The over-limit message looks identical to the resting one.** USWDS makes `.usa-character-count__status--invalid` bold and `error-dark`; the HDS `.usa-hint` rule resets both ([layer order](#layer-order)).
- The same thing removes `.usa-label--error`'s bold.
- So the only over-limit signal left is the input's red border: colour alone.
- The counter has no error icon, unlike `.usa-error-message` in the same form, and sits 4px under the field, outside the form group's spacing.

**Palettes:** The resting counter adapts through `--hds-palette-muted`. The over-limit red never paints, so every palette shows the same grey.

**Accessibility:** USWDS requires visible and audible feedback. The live region announces "Character limit exceeded"; the visible half is missing. **Measured:** resting and over-limit both compute to `rgb(88, 88, 91)` at weight 400 (WCAG 1.4.1).

**To theme:**

- Add `components/_character-count.scss` and restate the invalid state in `hds-components`: `color: var(--hds-palette-error-text)`, bold.
- Give the invalid counter the `.usa-error-message` icon.
- Decide whether `.usa-label--error` stays bold under HDS type.
- Space the counter like `.usa-error-message`.

## Input Prefix and Suffix

**Severity:** Unusable

**Inherits from HDS:** The inner `.usa-input`'s colours, background and focus treatment. Nothing styles `.usa-input-group`.

**Breaks:**

- **The input fills the whole group.** HDS's `.usa-input` border and `14px 16px` padding replace USWDS's `border: 0` and icon offset ([layer order](#layer-order)). **Measured:** the input spans the group edge to edge, and its text starts 17px in, while prefixes end 27–41px in. Typed text butts against a `$` prefix; on focus, the opaque input covers an icon prefix entirely.
- **Two borders.** The group's `#2e2e2e` border surrounds the input's own `#d1d1d1` one. In the error state, a red group border surrounds a blue focused input border.
- The error state never marks the input itself as invalid, so the two borders disagree.
- Prefix and suffix colour is USWDS `base`, not a palette colour.

**Palettes:** The layout defects are the same on every palette. **Measured:** prefix and suffix text is 4.56–4.61:1 against the input background on every palette.

**Accessibility:** A hidden icon prefix loses whatever it conveyed. Focus stays visible: the input shows the HDS ring and a 2px blue border, in place of USWDS's group outline.

**To theme:**

- Theme `.usa-input-group` as the field (border, radius, focus) and strip `.usa-input`'s border, padding and background inside it.
- Show focus and error on the group, not the inner input.
- Colour the prefix and suffix from palette tokens.

## Card

**Severity:** Unusable

**Inherits from HDS:** Square corners (`$theme-card-border-radius` is `$hds-border-radius`), the HDS type scale, and fully themed buttons in the footer.

**Breaks:**

- `.usa-card__container` hardcodes a white surface with ink text, but HDS colours headings and links from the surrounding palette ([fixed surfaces](#fixed-surfaces)).
- An HDS-themed button inside an unthemed white container is the most visible mismatch.

**Palettes:** The container is white on every palette, a bright cutout on dark, blue and black.

**Accessibility:** **Measured**, on the white card surface, with a `.usa-link` added to the card body:

| Palette                 | `.usa-card__heading`     | Body text | `.usa-link`              |
| ----------------------- | ------------------------ | --------- | ------------------------ |
| white / light / midtone | 21:1                     | 21:1      | 17.88:1                  |
| dark / blue / black     | **1:1** (white on white) | 21:1      | **1:1** (white on white) |

The heading is invisible on three palettes in the shipped markup; a link loses everything but its dotted underline. Body text and the footer button pass everywhere.

**To theme:** Decide the surface's palette contract (together with Summary Box) before styling anything inside it: a palette-aware surface, or a bridge like `.usa-banner`'s.

## Step Indicator

**Severity:** Unusable

**Inherits from HDS:** Segment colours, through the HDS remap of the `primary` family: current is `red-50`, complete is `red-70v`.

**Breaks:**

- Current and complete are now two shades of one red, where USWDS's default separated them by hue.
- The indicator paints its own white background, but its heading text takes the palette's heading colour.

**Palettes:** **Measured:** on dark, blue and black the heading text ("Records are searched and reviewed") is white on the indicator's white background, 1:1, so only "3 of 4" shows. Pending labels stay `base-dark` and pass at 13.58:1. Segment bars stay visible everywhere.

**Accessibility:** **Upstream defect.** `.usa-step-indicator--no-labels` hides the segment labels with `display: none`, and the `.usa-sr-only` "completed" / "not completed" text lives inside them. **Measured:** in `--no-labels` that text is out of the accessibility tree on every completed and pending segment, so step state is colour only for everyone (WCAG 1.4.1). `aria-current` still marks the current step. The labelled default variant is unaffected. `docs/508.md` already cites USWDS issue #5294 for this component.

**To theme:**

- Fix `--no-labels`: hide the labels visually only, or don't ship the variant.
- Give the three states distinct hues, or a non-colour cue on the bar.
- Pin the indicator to the light palette, as the surface bridges do, or colour its text from tokens that match its white background.
- Theme it early: Breadcrumb and Pagination guidance already send authors here for step-by-step processes.

## File Input

**Severity:** Unusable

**Inherits from HDS:** Label, hint and error message. The error-state border survives, because HDS's `.usa-form-group--error` rule touches only the left border and spacing.

**Breaks:**

- **A rejected file type is reported in blue text on an orange border** (`secondary-dark` on `accent-warm`). USWDS made the static error red, but not this path.
- **The drop zone's boundary is about 1.3:1:** a `gray-10` dashed border on a hardcoded white box.
- **Two reds.** **Measured:** the error border is `#b50909` (USWDS `red-60v`); the error message beside it is `#b60109` (`$hds-color-nasa-red-shade`). Themed inputs use `--hds-palette-error-indicator` at 1px and switch to a tint on dark palettes; this border is 2px and never changes.
- "Choose from folder" is a `<span>` styled as an ink link, so the HDS link treatment can't reach it.
- No radius, where HDS controls use `$hds-border-radius-control`.

**Palettes:** Doesn't adapt. The same white panel on all six, a cutout on dark, blue and black ([fixed surfaces](#fixed-surfaces)).

**Accessibility:**

- WCAG 1.4.1: the rejection message carries no error colour.
- WCAG 1.4.11: the boundary is about 1.3:1.
- WCAG 2.4.7: **Measured:** keyboard focus shows nothing. After `init()` the focusable input sits under the drop box; HDS removes its outline and draws the ring in `::before`, which an `<input>` never renders. No other style changes on focus. `docs/508.md` already cites USWDS #5616.

**To theme:**

- Put all three error paths on `--hds-palette-error-indicator` and `--hds-palette-error-text` at `$hds-border-width-thin`.
- Replace the white box and `gray-10` border with `--hds-palette-input-bg` and `--hds-palette-border`.
- Draw focus on `.usa-file-input__target`, driven by the input's `:focus-visible`.
- Style "Choose from folder" as an HDS link and apply `$hds-border-radius-control`.

## Date Picker

**Severity:** Unusable

**Inherits from HDS:** The visible input keeps `.usa-input`, so it is a fully themed field with the HDS focus ring. **Measured:** its box model matches a plain HDS text field exactly.

**Breaks:**

- No HDS rule mentions the date picker. The calendar button and calendar ship as USWDS: background-SVG icon, `base-lightest` fills, and a `blue-warm-80v` focus outline on dates.
- **The calendar is a white sheet whose headers follow the palette.** **Measured:** on dark, blue and black the weekday headers (S M T W T F S) are white on the calendar's white background, 1:1. Dates and month and year buttons stay dark.
- **Selected dates are neither NASA colour.** **Measured:** `rgb(228, 29, 61)`, USWDS `red-cool-50v`, HDS's `primary-vivid`. Range days use `blue-10v`.

**Palettes:** The input adapts. The calendar stays white on every palette.

**Accessibility:** Invisible weekday headers on dark, blue and black (WCAG 1.4.3). None found with the calendar closed.

**To theme:**

- Pin the calendar to the light palette, or theme `.usa-date-picker__button`, `__calendar` and the date states from palette tokens and the HDS focus ring. Either covers Date Range Picker too.
- Add a play-function story that opens the calendar, so it is snapshotted.

## Date Range Picker

**Severity:** Unusable

**Inherits from HDS:** Both inputs keep `.usa-input`, so both are themed fields. The range picker ships no styles of its own.

**Breaks:** Everything in [Date Picker](#date-picker), twice. **Measured:** range start and end dates are `rgb(228, 29, 61)` (`red-cool-50v`), the same as a single picker's selected date.

**Palettes:** As Date Picker.

**Accessibility:** As Date Picker: invisible weekday headers on dark, blue and black.

**To theme:** Covered by Date Picker. Also set `$theme-input-max-width`, which HDS leaves at the USWDS default and both wrappers use.

## Banner

**Severity:** Unusable

**Inherits from HDS:** Layout from USWDS, and ink text and links, kept readable on every palette by the [surface bridge](#surface-bridges).

**Breaks:**

- **The bar disappears into the page.** HDS maps `base-lightest`, the banner's background, to white, and the bridge repaints it white again. USWDS gives the banner no border, so it's a borderless white strip on a white page.
- Text is Inter ([`ui` font](#the-ui-font)).
- `components/_accordion.scss` deliberately excludes the banner (`$_accordion-guard`), so its toggle keeps the USWDS chevron.
- **Keyboard focus breaks the toggle below `tablet`.** There the banner button is absolutely positioned and, when open, draws its close swatch in `::before`. The HDS ring sets `position: relative` and draws in `::before` too ([layer order](#layer-order)). **Measured** at 400px wide: on focus the button goes from `absolute` to `relative`, moves 40px down and collapses to 0px high, so its label disappears and only the ring shows. When open, the close swatch is replaced by the ring.

**Palettes:** Bridged; six identical copies is correct.

**Accessibility:** On mobile, a keyboard user loses the toggle's label at the moment they focus it (WCAG 2.4.7, 1.3.1). Contrast passes. A white bar on a white page has no boundary, which weakens the "this is an official government site" signal the banner exists for. The Spanish stories add `lang="es"`, which USWDS's markup leaves out (WCAG 3.1.2).

**To theme:**

- Separate the bar from the page: a background token or a bottom border, and retire the background half of the bridge at the same time.
- Decide the font role, Public Sans or a deliberate Inter, and record it.
- Decide whether the HDS accordion chevron should reach the banner.
- Give `.usa-banner__button` a focus treatment that keeps its positioning and its `::before`, such as `hds-focus-ring` with `$pseudo: 'after'`.

## Validation

**Severity:** Unusable

**Inherits from HDS:** The input and button are themed. No HDS rule reaches the DOM `init()` generates, so Validation avoids the Character Count collision.

**Breaks:**

- **The alert around it is barely themed.** `components/_alert.scss` sets only the radius and left border width. The alert keeps USWDS's pale `info-lighter` background ([fixed surfaces](#fixed-surfaces)) while its heading takes the palette's heading colour. This affects every `.usa-alert`, not just validation: on a dark palette the info, warning, error and success headings and links are all white on a pale background.
- **The checkmark can't be themed.** It's a background image, `usa-icons-bg/check--blue-60v.svg` (`#005ea2`), so no colour setting reaches it.
- Checklist text uses USWDS `typeset`, not HDS typography.
- Unmet requirements show an empty box, as in USWDS.

**Palettes:** **Measured:** the alert heading is white on `rgb(231, 246, 248)` on dark, blue and black, 1.11:1. The checkmark is the same blue everywhere and stays legible.

**Accessibility:** The invisible heading above (WCAG 1.4.3). Upstream quirk: `init()` labels every item "status incomplete", including items marked checked, until the input next changes.

**To theme:**

- Fix `.usa-alert` first: pin each variant's surface to a matching palette, or give it palette-aware colours. That is a shipped-component fix, not lab work.
- Decide whether the checkmark takes the success colour, which means replacing the image, or stays USWDS blue.
- Apply HDS typography to the checklist.
- Consider a visible marker for unmet requirements.

## Icon List

**Severity:** Unusable

**Inherits from HDS:** Text and titles take palette colours, because USWDS doesn't colour them. An uncoloured icon inherits the text colour. Fonts resolve to Public Sans and Inter.

**Breaks:**

- **Coloured icons ignore the palette.** The colour modifiers, used in all but one USWDS example, set a static system colour.
- Icon sizes come from the USWDS type scale, not the HDS list sizing in `components/_list.scss`, which only targets `.usa-list`.

**Palettes:** **Measured**, red icon (`rgb(216, 57, 51)`) against each background:

| Palette  | Background         | Contrast   | WCAG 1.4.11 (3:1) |
| -------- | ------------------ | ---------- | ----------------- |
| white    | `rgb(255,255,255)` | 4.61:1     | pass              |
| light    | `rgb(246,246,246)` | 4.27:1     | pass              |
| midtone  | `rgb(209,209,209)` | 3.02:1     | marginal pass     |
| dark     | `rgb(23,23,27)`    | 3.88:1     | pass              |
| **blue** | `rgb(11,61,145)`   | **2.18:1** | **fail**          |
| black    | `rgb(0,0,0)`       | 4.55:1     | pass              |

**Accessibility:** The blue-palette failure above, for icons that carry meaning.

**To theme:**

- Colour icons from palette tokens.
- Decide whether icon sizes follow HDS list sizing; a distinct component may reasonably differ.

## Collection

**Severity:** Unusable

**Inherits from HDS:** Heading links are `.usa-link`, so fully themed. The calendar date is NASA Red by way of `primary`.

**Breaks:**

- Text is Inter ([`ui` font](#the-ui-font)).
- Tags are the unthemed [Tag](#tag); the "new" tag is `orange-50v`, outside HDS's colour roles.
- The calendar date block has a 2px radius against HDS's square corners.

**Palettes:** Only the heading links change; meta text, tags and the date block are the same on all six. **Measured:** the calendar day numeral is `primary` red (`rgb(216, 57, 51)`) straight on the palette background, 2.18:1 on blue.

**Accessibility:** The day numeral fails WCAG 1.4.3 on blue.

**To theme:** Set the font role, theme Tag first, then square the date block and move its colours to palette tokens.

## Modal

**Severity:** Off-brand

**Inherits from HDS:** Square corners (`$theme-modal-border-radius` is `$hds-border-radius`), and fully themed `.usa-button`s for the trigger, footer and close button.

**Breaks:**

- `.usa-modal` hardcodes a white surface ([fixed surfaces](#fixed-surfaces)). **Measured:** white, with square corners.
- Heading and body use USWDS type, not HDS typography.
- The close and footer buttons get the HDS dashed ring in place of USWDS's modal-tuned focus offset ([layer order](#layer-order)).

**Palettes:** Not applicable to the open dialog: `init()` moves each modal into a wrapper on `document.body`, outside every palette ancestor.

**Accessibility:** **Measured:** opening a modal moves focus into it and hides the rest of the page from assistive technology, and Escape closes it. Nothing fails; the gaps are visual.

**To theme:**

- Add `components/_modal.scss`: an HDS surface and HDS typography.
- Decide the panel's surface outright, since it never has a palette ancestor.
- Give the promoted story a play function that opens the dialog, so the open state is snapshotted and tested.

## Search

**Severity:** Off-brand

**Inherits from HDS:** The submit `.usa-button` (square, HDS focus ring) and the input's palette colours.

**Breaks:**

- **A crowded field.** USWDS pins the search input to 32px; HDS's `.usa-input` adds 14px of vertical padding ([form classes](#form-classes)). **Measured:**

  | Element                             | Height | Vertical padding | Content box |
  | ----------------------------------- | ------ | ---------------- | ----------- |
  | `.usa-search [type="search"]`       | 32px   | 14px             | **2px**     |
  | `.usa-input` (plain HDS text field) | 40px   | 14px             | 10px        |

  Text doesn't clip, because an `<input>` centres its value, but the field is shorter and more crowded than every other HDS field.

- **The seam with the button comes back.** USWDS removes the input's right border and right corners; HDS's border and radius shorthand restores them ([layer order](#layer-order)), and the 2px focus border makes it more visible.
- Type is the USWDS default, `ui` ([`ui` font](#the-ui-font)).

**Palettes:** Colours adapt; the geometry defects are the same everywhere.

**Accessibility:** None beyond USWDS defaults.

**To theme:**

- Size the search input for HDS padding at every size variant.
- Remove its right border and right corners again in a component rule.
- Check focus once the seam is fixed, and decide the font role.

## Header

**Severity:** Off-brand

**Inherits from HDS:** The [surface bridge](#surface-bridges) keeps text and links readable on every palette. The search input and button are themed `.usa-input` and `.usa-button`.

**Breaks:**

- The search field takes the HDS text-field padding, background and radius, unlike USWDS's compact search. The submit button is the NASA Red CTA fill.
- Nav links are USWDS `base-dark`, not a palette colour.
- The site title uses USWDS's sizes, not HDS's heading scale.

**Palettes:** Bridged; six identical copies is correct.

**Accessibility:** None found. The menu, close and submenu buttons get the base HDS ring; the search button gets `.usa-button`'s.

**To theme:**

- Decide between real HDS surfaces and the bridge, which ARCHITECTURE.md calls a stopgap.
- Colour nav links from palette tokens, and fit the site title to the HDS heading scale.
- Give the menu, close and submenu buttons a deliberate focus treatment rather than the base rule's.

## Footer

**Severity:** Off-brand

**Inherits from HDS:** The bridge applies the full light palette, so the sign-up label, input and button are themed and readable on any page.

**Breaks:**

- **Three bands become one.** USWDS's return-to-top, primary and secondary bands use `base-lightest` and `base-lighter`; HDS maps both near white and the bridge repaints white, leaving a 1px rule between them.
- Footer nav links aren't `.usa-link`, so they get none of the HDS link treatment: bold ink text.
- The themed sign-up form sits in an unthemed `.usa-sign-up` shell, and its `h3` and the section `h4`s aren't styled as a pair.

**Palettes:** Bridged; six identical copies is correct. **Measured** with no palette wrapper: the sign-up heading is still black, so the bridge covers the unwrapped page too.

**Accessibility:** None beyond USWDS defaults. Below 480px `init()` turns the section headings into disclosure buttons; above it they stay `<h4>`s, as designed.

**To theme:**

- Give the bands distinct surfaces, or decide on flat white deliberately.
- Decide the footer link treatment.
- Fit the sign-up shell and headings to HDS.

## Identifier

**Severity:** Off-brand

**Inherits from HDS:** The black surface and its white and grey text, through the HDS colour remap. All combinations pass contrast.

**Breaks:**

- Text is Inter ([`ui` font](#the-ui-font)).
- Links are white like the text around them, told apart only by underline. USWDS's contrast search can't use HDS's ink link colour on black.
- **Plain links, no HDS ring** ([plain links](#plain-links)). **Measured:** a focused link shows `1px dashed rgb(92, 92, 92)` (`gray-60`), with no HDS `::before` ring. That grey is about 3.1:1 on black.

**Palettes:** The [surface bridge](#surface-bridges) pins it black; six identical copies is correct.

**Accessibility:** Contrast passes. Focus is visible but barely clears 3:1 and doesn't match the rest of the site.

**To theme:**

- Set the font to the HDS body role.
- Choose a deliberate link colour.
- Give identifier links the HDS ring, then remove the bridge, as its comment says.

## Language Selector

**Severity:** Off-brand

**Inherits from HDS:** The trigger is a themed `.usa-button`.

**Breaks:**

- The dropdown panel hardcodes `primary-darker` (NASA Red 70v) with white text on every palette.
- Submenu type and the small trigger's size are USWDS defaults; HDS sets neither `$theme-navigation-font-family` nor `$theme-button-small-width`.

**Palettes:** The trigger adapts; the red panel doesn't, and is most jarring on blue, dark and black.

**Accessibility:** Submenu items are plain links ([plain links](#plain-links)): keyboard focus shows the USWDS outline right under a trigger with the HDS ring.

**To theme:**

- Paint the panel and its links from palette tokens.
- Give submenu links `hds-focus-ring-inline`.
- Set the navigation font role and check the small trigger against the header once header theming is scoped.

## Range Slider

**Severity:** Off-brand

**Inherits from HDS:** The value readout uses the input font. The track and thumb are neutral greys that don't clash with NASA red or blue.

**Breaks:**

- The 2px `base-darker` track and thumb border is hardcoded in USWDS's mixins, not a theme setting.
- **Two focus indicators.** `.usa-range` is an `<input>`, so it gets the HDS dashed ring around the whole control ([layer order](#layer-order)). The thumb keeps USWDS's grey ring, which HDS can't reach because it's a vendor pseudo-element. **Measured:** the host has the HDS `::before` at `inset: -2px`. Chromium doesn't report computed styles for the thumb, but a screenshot shows the grey ring appearing on focus.

**Palettes:** Neutral greys hold up on all six; the border measures about 17:1 on the track.

**Accessibility:** Confusing focus feedback rather than missing focus. No contrast failure.

**To theme:**

- Exclude `.usa-range` from the base input ring, or suppress the thumb ring, so there is one indicator.
- Add `components/_range.scss` for the thumb ring and the track's border colour and radius.

## Tag

**Severity:** Off-brand

**Inherits from HDS:** Nothing. Tag has no theme settings at all.

**Breaks:**

- The background is hardcoded `base-dark` (`#2e2e2e`), not NASA Red or Blue.
- The text is literal white, not `$theme-text-reverse-color`, and Inter ([`ui` font](#the-ui-font)).
- The 2px radius matches `$hds-border-radius-control` by coincidence.

**Palettes:** The same box everywhere. Its text passes at about 13.6:1, but the box against a dark or black page is about 1.3–1.5:1, so it nearly disappears as a shape.

**Accessibility:** Text passes. Whether a non-interactive tag needs a 3:1 boundary is a design call.

**To theme:**

- Add `components/_tag.scss` with a palette-aware background, reverse text colour and the body font.
- Name with care: HDS's `hds-tag-*` icons (`tag-data`, `tag-document`, `tag-topic`) are an unrelated content-category set, and `.usa-tag` has no icon slot.

## Process List

**Severity:** Off-brand

**Inherits from HDS:** Links in step content are `.usa-link`, so fully themed. The connector line is NASA Red `red-10` and the counter outline true black, both as side effects of global remaps, not process-list theming.

**Breaks:**

- Counter circles are literal white with a white halo, not palette colours ([fixed surfaces](#fixed-surfaces)).
- HDS's DM Mono, NASA Blue ordered-list numerals target `.usa-list` only, so process-list numerals don't share them.

**Palettes:** Doesn't adapt. On dark, blue and black the counters are bright cutouts, and the pale connector, faint on light palettes, becomes prominent.

**Accessibility:** None beyond USWDS defaults. Counter contrast is high everywhere, and the connector is decorative.

**To theme:**

- Colour the counters from palette tokens, or bridge the component.
- Decide the connector colour deliberately.
- Decide whether numerals should match HDS ordered lists.

## Button Group

**Severity:** Off-brand

**Inherits from HDS:** The buttons are fully themed. With HDS's square buttons, USWDS's corner-zeroing on the group is redundant, not wrong.

**Breaks:**

- The segmented separator is compiled from USWDS `primary-dark` and `secondary-dark`, not the `$hds-color-nasa-red-shade` the same button uses on hover.
- The separator is hidden for `.usa-button--outline` by class name. On the blue palette HDS draws `.usa-button--secondary` as an outline button without that class, so a separator shows on a transparent button (blue palette, `SegmentedSecondary`).
- Disabled segments get a separator in `$theme-body-background-color`, white, on every palette.

**Palettes:** Buttons adapt; separators don't.

**Accessibility:** None beyond USWDS defaults; the buttons keep HDS contrast and focus.

**To theme:**

- Add `components/_button-group.scss` with palette-aware separators.
- Hide the separator by appearance, not just the `--outline` class.
- Fix the disabled separator.

## Tooltip

**Severity:** Off-brand

**Inherits from HDS:** Font, and square corners. **Measured:** the body's radius is `0px`. Triggers get the HDS ring, as `.usa-button` or through the `tabindex` `init()` adds.

**Breaks:** The body is a fixed `ink` (black) surface with reverse text on every palette.

**Palettes:** **Measured:** `rgb(0, 0, 0)`. Reads well on five palettes, but has no separation on black.

**Accessibility:** The body has no boundary on the black palette.

**To theme:** Set the surface from the palette, or invert it on black.

## Memorable Date

**Severity:** Close

**Inherits from HDS:** Nearly everything. Its label, hints, select, inputs and error state are all themed `_form.scss` controls.

**Breaks:** Field widths and gaps are USWDS `units()` values.

**Palettes:** Adapts on all six.

**Accessibility:** None found.

**To theme:** Swap the widths for HDS spacing tokens if they matter. This mostly needs a guidance page, not CSS, and is the cheapest promotion in the set.
