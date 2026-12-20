<!-- Source: ./stories/about/Section508.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/about-section-508-conformance--docs -->
# HDS Core Section 508 Conformance

Accessibility conformance documentation for the NASA software release process. Covers WCAG 2.0 Level A, WCAG 2.0 Level AA, Revised Section 508 Chapter 5 (Software), and Chapter 6 (Support Documentation).

Last updated: 2026-12-20

## Approach

HDS Core is a CSS/Sass theme layer on [USWDS v3.14.0](https://designsystem.digital.gov/). USWDS publishes its own accessibility conformance report: [USWDS ACR v3.11.0 (May 2025)](https://designsystem.digital.gov/documentation/accessibility/) using the VPAT 2.5 International Edition format, evaluating 44 components with a combination of automated testing, manual assistive technology testing, and moderated usability studies.

HDS Core inherits USWDS's conformance baseline and documents additional testing for what HDS Core changes on top of USWDS:

- **Color palette system**: 6 palettes with custom CSS properties overriding all USWDS colors. Contrast verified via automated axe-core testing across all palette and pseudo-state combinations, plus manual review of non-text elements.
- **Typography**: Custom font families (Inter, Public Sans, DM Mono), per-element line-heights and letterspacing. Resize behavior verified via 200% browser zoom.
- **Focus ring**: Two-layer architecture: USWDS theme settings plus palette-aware `:focus-visible` overrides. Visibility verified manually on all six palettes.
- **Component overrides**: CSS-only overrides on ~18 USWDS components. Markup is unmodified (except `role="list"` on ordered lists for Safari VoiceOver).
- **Motion**: Interaction feedback only, 500ms or less, never carrying information. One `prefers-reduced-motion: reduce` block removes all of it. See the Storybook Foundations → Motion page for the full rules on what is and is not animated.
- **Net-new components**: Icon Button and Primary Arrow Button (no USWDS equivalent). Tested independently for keyboard, screen reader, and contrast conformance.

Several USWDS components have known accessibility issues in the USWDS ACR (step indicator, range slider, input mask, combo box, time picker, language selector, tooltip, button group, file input, character counter). Although HDS Core does not style or otherwise touch those default USWDS components, it now ships all USWDS components as is (inc. unstyled ones) for convenience. We thus mirror the USWDS ACR and report "Partially Supports" for the affected USWDS components.

Automated testing: Vitest 4.x runs axe-core (WCAG 2.1 A + AA) on every Storybook story in headless Chromium via Playwright. Palette-aware components have dedicated PaletteA11y stories testing contrast across all six palettes including hover and focus-visible states.

## WCAG 2.0 Level A

| # | Criterion | Conformance Level | Remarks and Explanation |
| --- | --- | --- | --- |
| 1.1.1 | Non-text Content | Supports | HDS Core components provide text equivalents for all non-text content. Icons use SVG sprite with `aria-hidden="true"` on decorative icons and `aria-label` on meaningful ones. Automated axe-core testing validates non-text content across all component stories. |
| 1.2.1 | Audio-only and Video-only (Prerecorded) | Not Applicable | HDS Core components do not include audio or video content. |
| 1.2.2 | Captions (Prerecorded) | Not Applicable | HDS Core components do not include synchronized media. |
| 1.2.3 | Audio Description or Media Alternative (Prerecorded) | Not Applicable | HDS Core components do not include time-based media. |
| 1.3.1 | Info and Relationships | Partially Supports | HDS Core components use semantic HTML to convey structure: headings, lists with `role="list"`, tables with `<th scope>`, forms with `<fieldset>`/`<legend>`/`<label>`, and ARIA attributes where required. USWDS reports issues in step indicator (#5294), which is not yet styled by HDS and thus ships as-is in HDS Core v1.0. Automated axe-core testing validates structure across all stories. Manual screen reader verification performed for v1.0 baseline. |
| 1.3.2 | Meaningful Sequence | Partially Supports | DOM reading order matches visual presentation order in all HDS Core components. No CSS reordering (`order`, absolute positioning) is used on meaningful content. USWDS reports a step indicator issue (#5294) that is not styled by HDS and thus ships as-is in HDS Core v1.0. |
| 1.3.3 | Sensory Characteristics | Supports | Instructions for using HDS Core components do not rely solely on shape, size, visual location, or orientation. |
| 1.4.1 | Use of Color | Supports | HDS Core does not use color as the sole means of conveying information. Error states use red border plus text label. Required fields use asterisk indicator. Links include dashed underline treatment across all six color palettes. Manual review of error states and required field indicators performed for v1.0 baseline. |
| 1.4.2 | Audio Control | Not Applicable | HDS Core components do not include audio content. |
| 2.1.1 | Keyboard | Supports | All interactive HDS Core components are operable via keyboard. Tier 1 components (accordion, buttons, forms, pagination, table sort, breadcrumb, links) inherit USWDS keyboard behavior via unmodified HTML markup and USWDS JavaScript. Tier 3 components (Icon Button, Primary Arrow Button) use native `<button>` and `<a>` elements, natively keyboard-operable. Manual keyboard testing performed for v1.0 baseline. |
| 2.1.2 | No Keyboard Trap | Supports | No HDS Core-styled component traps keyboard focus. HDS Core ships all USWDS components as-is, including the modal, whose intentional focus trap is dismissible via Escape and the close button (mirrored from the USWDS ACR). Users can navigate away from all HDS-styled components using standard Tab/Shift+Tab. Manual keyboard testing performed for v1.0 baseline. |
| 2.2.1 | Timing Adjustable | Not Applicable | HDS Core components do not impose time limits on user interaction. |
| 2.2.2 | Pause, Stop, Hide | Supports | No HDS Core component moves, blinks, scrolls, or updates on its own. The motion HDS Core ships is entirely interaction feedback — a control responding to hover or activation — which starts only when the user acts and finishes in 500ms or less. Looping and attention-seeking animation is prohibited by the motion token descriptions in `tokens.json`. Consuming applications that build longer or automatic motion on the HDS motion tokens are responsible for their own pause mechanism. |
| 2.3.1 | Three Flashes or Below Threshold | Supports | No HDS Core component flashes. Each interactive element transitions at most once per user action, well under three times per second. The Data Visualization guidance carries the same limit for chart animation built by consuming applications. |
| 2.4.1 | Bypass Blocks | Not Applicable | HDS Core is a component library. Skip navigation and bypass mechanisms are the responsibility of the consuming application. |
| 2.4.2 | Page Titled | Not Applicable | HDS Core components do not control page titles. Page titles are the responsibility of the consuming application. |
| 2.4.3 | Focus Order | Supports | Focus order in HDS Core components follows a logical sequence consistent with DOM order. No programmatic focus management is implemented in HDS-styled components. Manual keyboard testing verified logical tab order for accordion, table sort, pagination, and form elements for v1.0 baseline. |
| 2.4.4 | Link Purpose (In Context) | Supports | HDS link components use descriptive text. Icon-only interactive elements (Icon Button, Primary Arrow Button) require `aria-label` as documented in component Guidance pages. Automated axe-core testing validates that no empty links or buttons are present. |
| 3.1.1 | Language of Page | Not Applicable | HDS Core components do not control the `<html lang>` attribute. Language declaration is the responsibility of the consuming application. |
| 3.2.1 | On Focus | Supports | No HDS Core component initiates a change of context when it receives focus. |
| 3.2.2 | On Input | Partially Supports | No HDS Core component initiates a change of context on input without prior user instruction. USWDS reports an issue with the language selector that is not styled by HDS and thus ships as-is in HDS Core v1.0. |
| 3.3.1 | Error Identification | Partially Supports | HDS Core form components identify errors in text using descriptive error messages associated with the input via `aria-describedby`. Error states use text plus icon (not color alone). USWDS reports an input mask issue (#5481) that is not styled by HDS and thus ships as-is in HDS Core v1.0. Manual verification of form error patterns performed for v1.0 baseline. |
| 3.3.2 | Labels or Instructions | Partially Supports | All HDS Core form inputs have associated `<label>` elements. Required fields use the USWDS asterisk pattern with `<abbr>` for screen reader announcement. Help text is associated via `aria-describedby`. USWDS reports issues in combo box, search, time picker, and input mask that are not styled by HDS and thus ship as-is in HDS Core v1.0. Manual verification of form labeling performed for v1.0 baseline. |
| 4.1.1 | Parsing | Supports | Per WCAG 2.0 errata, this criterion is always considered satisfied. HDS Core generates valid HTML verified by automated axe-core testing (checks duplicate IDs, broken ARIA references, nesting errors). |
| 4.1.2 | Name, Role, Value | Supports | All HDS Core interactive components expose correct name, role, and value to assistive technology. Tier 1 components use standard USWDS HTML markup with semantic elements and ARIA attributes. Tier 3 components (Icon Button, Primary Arrow Button) use native `<button>`/`<a>` elements with `aria-label`. USWDS reports issues in button group, banner, and tooltip that are not styled by HDS and thus ship as-is in HDS Core v1.0. Screen reader testing (VoiceOver) performed for v1.0 baseline. |

## WCAG 2.0 Level AA

| # | Criterion | Conformance Level | Remarks and Explanation |
| --- | --- | --- | --- |
| 1.2.4 | Captions (Live) | Not Applicable | HDS Core components do not include live audio in synchronized media. |
| 1.2.5 | Audio Description (Prerecorded) | Not Applicable | HDS Core components do not include synchronized media. |
| 1.4.3 | Contrast (Minimum) | Supports | HDS Core maintains minimum 4.5:1 contrast ratio for normal text and 3:1 for large text across all six color palettes (white, light, midtone, dark, blue, black). Automated axe-core contrast testing runs on every component story plus dedicated PaletteA11y stories testing all palette and pseudo-state combinations (default, hover, focus-visible). Manual verification of text contrast performed for v1.0 baseline. |
| 1.4.4 | Resize Text | Supports | HDS Core typography uses the USWDS rem-based token system. Text can be resized up to 200% without loss of content or functionality. Icon button sizing uses px values intentionally (documented in `components/_icon-button.scss`) but does not clip at 200% zoom. Manual 200% browser zoom testing performed for v1.0 baseline. |
| 1.4.5 | Images of Text | Not Applicable | HDS Core components do not use images of text. All text is rendered as styled HTML. |
| 2.4.5 | Multiple Ways | Not Applicable | HDS Core is a component library. Providing multiple ways to locate pages is the responsibility of the consuming application. |
| 2.4.6 | Headings and Labels | Supports | HDS Core components use descriptive headings and labels. Form labels describe their associated inputs. Accordion headings describe their content sections. USWDS reports ongoing breadcrumb research (#6114) for enhancements/context; HDS Core uses unmodified USWDS breadcrumb markup with CSS-only overrides. |
| 2.4.7 | Focus Visible | Supports | All interactive HDS Core components have a visible focus indicator. HDS Core implements a two-layer focus ring: USWDS theme settings plus palette-aware `:focus-visible` styling that ensures visibility across all six color palettes. Manual keyboard testing verified visible focus on every interactive element across all palettes for v1.0 baseline. |
| 3.1.2 | Language of Parts | Not Applicable | HDS Core components do not contain content in multiple languages. |
| 3.2.3 | Consistent Navigation | Not Applicable | HDS Core is a component library. Consistent navigation across pages is the responsibility of the consuming application. |
| 3.2.4 | Consistent Identification | Supports | HDS Core is a design system — consistent identification is a core purpose. Components with the same function are identified consistently across all instances. Visual presentation, markup patterns, and ARIA attributes are standardized for each component. |
| 3.3.3 | Error Suggestion | Partially Supports | HDS Core form components support error suggestion patterns through descriptive error message elements associated with inputs. USWDS reports issues with character counter (#5873) and input mask (#5481) that are not styled by HDS and thus ship as-is in HDS Core v1.0. |
| 3.3.4 | Error Prevention (Legal, Financial, Data) | Not Applicable | HDS Core components do not handle legal commitments, financial transactions, or irreversible data submissions. These safeguards are the responsibility of the consuming application. |

## Revised Section 508 — Chapter 5: Software

| # | Criterion | Conformance Level | Remarks and Explanation |
| --- | --- | --- | --- |
| 502.2.1 | User Control of Accessibility Features | Supports | HDS Core does not offer accessibility-specific features. It makes components accessible via users' choice of assistive technology. HDS Core is a CSS theme layer on USWDS and does not override any accessibility feature controls. |
| 502.2.2 | No Disruption of Accessibility Features | Supports | HDS Core components do not disrupt platform accessibility features. All overrides are CSS-only (colors, typography, spacing) — no changes to USWDS event handling or ARIA behavior. |
| 502.3.1 | Object Information | Supports | USWDS reports issues with button group, banner (button styled as link), and tooltip (not announced as "tooltip"). HDS Core v1.0 does not ship these components. All shipped components expose object information programmatically via unmodified USWDS markup. |
| 502.3.2 | Modification of Object Information | Supports | HDS Core does not modify USWDS's programmatic state and property handling. All interactive behavior is inherited from USWDS JavaScript. |
| 502.3.3 | Row, Column, and Headers | Supports | HDS table component uses standard USWDS `usa-table` markup with `<th>` scope attributes. CSS-only overrides for colors and sort icon presentation — no changes to table structure or header associations. |
| 502.3.4 | Values | Supports | HDS Core does not modify how USWDS components expose values. Form input values, ranges, and states are programmatically determinable via standard HTML and ARIA attributes. |
| 502.3.5 | Modification of Values | Supports | HDS Core does not modify how values are set programmatically. All form controls use standard USWDS markup. |
| 502.3.6 | Label Relationships | Supports | USWDS reports issues in combo box, time picker, range slider, input mask, search, and breadcrumb. HDS Core v1.0 does not ship combo box, time picker, range slider, input mask, or search. Breadcrumb uses unmodified USWDS markup with CSS-only overrides. |
| 502.3.7 | Hierarchical Relationships | Supports | HDS Core components maintain USWDS's programmatic hierarchy. Accordion parent-child relationships, list nesting, and table structure are preserved. |
| 502.3.8 | Text | Supports | HDS Core typography overrides (font families, sizes, line-heights, letterspacing) do not affect programmatic text determinability. Text content, attributes, and boundaries remain accessible to assistive technology. |
| 502.3.9 | Modification of Text | Supports | HDS Core does not modify USWDS's text modification capabilities. |
| 502.3.10 | List of Actions | Supports | HDS styled lists and interactive components expose available actions to assistive technology via standard HTML semantics. |
| 502.3.11 | Actions on Objects | Supports | HDS Core does not modify USWDS's programmatic action execution. All interactive behaviors (accordion expand/collapse, table sort, pagination) use USWDS JavaScript. |
| 502.3.12 | Focus Cursor | Supports | HDS Core's palette-aware focus ring architecture maintains visible focus tracking across all six palettes. Focus information remains programmatically determinable. |
| 502.3.13 | Modification of Focus Cursor | Supports | HDS Core does not modify USWDS's focus attribute handling. Focus and selection attributes can be set programmatically by assistive technology. |
| 502.3.14 | Event Notification | Partially Supports | USWDS reports issues in button group, banner, and tooltip that are not styled by HDS and thus ship as-is in HDS Core v1.0. All HDS Core-styled components provide change notifications to assistive technology via unmodified USWDS JavaScript. |
| 502.4 | Platform Accessibility Features | Supports | HDS Core is delivered as CSS/Sass. It does not interact with platform accessibility APIs directly — the browser and USWDS JavaScript handle platform integration. No platform features are overridden or suppressed. |
| 503.2 | User Preferences | Not Applicable | HDS Core is a CSS theme layer, not an application. |
| 503.3 | Alternative User Interfaces | Not Applicable | HDS Core does not provide alternative user interfaces. |
| 503.4.1 | Caption Controls | Not Applicable | HDS Core does not include media playback components. |
| 503.4.2 | Audio Description Controls | Not Applicable | HDS Core does not include media playback components. |
| 504.2 | Content Creation or Editing | Not Applicable | HDS Core is not an authoring tool. It is a CSS/Sass theme layer for building websites. |
| 504.2.1 | Preservation of Information Provided for Accessibility in Format Conversion | Not Applicable | HDS Core is not an authoring tool. |
| 504.2.2 | PDF Export | Not Applicable | HDS Core is not an authoring tool. |
| 504.3 | Prompts | Not Applicable | HDS Core is not an authoring tool. |
| 504.4 | Templates | Not Applicable | HDS Core is not an authoring tool. |

## Revised Section 508 — Chapter 6: Support Documentation and Services

| # | Criterion | Conformance Level | Remarks and Explanation |
| --- | --- | --- | --- |
| 602.2 | Accessibility and Compatibility Features | Supports | HDS Core documents accessibility features and compatibility requirements in its Storybook documentation. Each component Guidance page includes an Accessibility section listing required ARIA attributes, keyboard interactions, and developer responsibilities. The Foundations section includes a dedicated Accessibility page. |
| 602.3 | Electronic Support Documentation | Supports | All HDS Core documentation is delivered electronically as Storybook (static HTML/CSS/JS). Storybook uses semantic HTML, supports keyboard navigation, and is compatible with screen readers. |
| 602.4 | Alternate Formats for Non-Electronic Support Documentation | Not Applicable | HDS Core does not provide non-electronic (printed) support documentation. All documentation is delivered electronically via Storybook and the GitHub repository. |

## WCAG 2.1 Level A and AA — Beyond Required Scope

The NASA software release form requires WCAG 2.0 A/AA conformance. This section documents best-practice evaluation against WCAG 2.1 criteria that are **new in 2.1** (not present in 2.0). HDS Core's automated test suite (axe-core) already runs WCAG 2.1 A+AA rules on every story — criteria with automated coverage are noted below.

This section is informational and not required for the release process.

### WCAG 2.1 Level A (new criteria)

| # | Criterion | Status | Remarks |
| --- | --- | --- | --- |
| 1.3.4 | Orientation | Supports | HDS Core components do not restrict display to a single orientation. No CSS `orientation` locks are used. |
| 2.1.4 | Character Key Shortcuts | Not Applicable | HDS Core does not implement character key shortcuts. All keyboard interaction uses standard Tab, Enter, Space, Escape, and Arrow keys via USWDS JavaScript. |
| 2.5.1 | Pointer Gestures | Not Applicable | HDS Core components do not require multipoint or path-based gestures. All interactions use simple click/tap. |
| 2.5.2 | Pointer Cancellation | Supports | All interactive HDS Core components use native `<button>` and `<a>` elements, which fire on `click` (up event) by default. No custom `mousedown`/`touchstart` handlers are implemented. |
| 2.5.3 | Label in Name | Supports | Automated axe-core testing validates that accessible names include visible label text (`label-content-name-mismatch` rule). Icon-only components (Icon Button, Primary Arrow Button) use `aria-label` which serves as both visible and accessible name. |
| 2.5.4 | Motion Actuation | Not Applicable | HDS Core components do not use device motion or user motion for any functionality. |

### WCAG 2.1 Level AA (new criteria)

| # | Criterion | Status | Remarks |
| --- | --- | --- | --- |
| 1.3.5 | Identify Input Purpose | Not yet evaluated | HDS Core form components use standard USWDS `<input>` markup. `autocomplete` attributes are the responsibility of the consuming application. axe-core validates `autocomplete` values when present (`autocomplete-valid` rule). |
| 1.4.10 | Reflow | Not yet evaluated | HDS Core components use responsive USWDS grid and relative units. No horizontal scrolling observed at 320px viewport width during 200% zoom testing, but a dedicated reflow audit has not been performed. Breadcrumbs keep short trails (maximum 3 elements, deep trails collapsed to `… / parent / current`), and ancestor links are always shown in full. The one exception is the current-page label, which is capped with an ellipsis at 40 characters or the container width, whichever is smaller. |
| 1.4.11 | Non-text Contrast | Partially evaluated | Non-text contrast for list markers, table sort icons, accordion chevrons, external link arrows, link underlines, checkbox icons, and icon button glyphs was verified by manual measurement. Icon glyphs meet the 3:1 minimum on all six palettes; decorative circle strokes are exempt (the glyph and contextual placement provide the interactive affordance). Two known shortfalls (bold focus on light backgrounds; the unsorted table sort icon on hover) are documented with rationale in [Component non-text contrast judgment calls](#component-non-text-contrast-judgment-calls). axe-core cannot inspect pseudo-elements or CSS-generated content. |
| 1.4.12 | Text Spacing | Not yet evaluated | HDS Core typography uses USWDS rem-based tokens. No `!important` overrides prevent user text spacing adjustments. A dedicated text spacing override test has not been performed. |
| 1.4.13 | Content on Hover or Focus | Supports | HDS Core does not display additional content on hover or focus that obscures other content. Hover states change existing element styling (underline style, background color) but do not reveal new content. No tooltips or popovers are styled by HDS Core in v1.0. |
| 4.1.3 | Status Messages | Partially Supports | HDS-styled components do not generate status messages, and their form error messages are present in the DOM at render time (not dynamically injected). HDS Core ships all USWDS components as-is, including the character count, which does emit a status message (mirrored from the USWDS ACR). Accordion expand/collapse uses USWDS JavaScript with `aria-expanded` as a state change, not a status message. |

#### Component non-text contrast judgment calls

WCAG 2.1 § 1.4.11 (3:1 for non-text UI) is beyond the required WCAG 2.0 scope for this release, but HDS Core evaluated it manually because axe-core cannot inspect pseudo-elements or CSS-generated content. This section records the component-level calls a reviewer would otherwise have to reconstruct from the SCSS.

**Icon glyphs pass on all palettes.** Icon button, accordion chevron, and utility-circle glyphs are Carbon Black on a light fill or white on a dark fill, measuring 10:1 or better against their background on every palette. These carry the interactive affordance and meet the 3:1 minimum comfortably.

**Decorative circle strokes are exempt.** The thin stroke framing utility circles and accordion chevrons ranges from roughly 1.4:1 to 3:1 depending on palette, failing 3:1 on several. It is exempt under 1.4.11 because the stroke is not the visual information "required to identify" the control. The glyph inside, plus contextual placement (accordion header, pagination arrow, media control), provides identification. Per-palette token values are in `base/_palettes.scss`.

**Table sort icons carry one known shortfall.** Active sort triangles measure about 4:1 (NASA Blue on the sorted-column header). The unsorted icon is transparent until hover or focus; on the light table its hover state is Carbon 40 on Carbon 05 (2.76:1), which fails 3:1. The sort affordance is also conveyed by the header's pointer cursor, and a color fix is deferred to Phase 2. All other sort-icon states pass.

**Bold focus ring on light backgrounds carries one known shortfall.** The bold focus treatment (Carbon 30) fails 3:1 on the white, light, and midtone palettes. It ships as the Figma specification for now; a darker light-background value is under review (tracked in [Issue #40](https://github.com/nasa/hds-core/issues/40)).

### WCAG 2.1 Level AAA — motion

Level AAA is not part of the required scope. This one criterion is recorded because HDS Core meets it by design and adopters ask about it.

| # | Criterion | Status | Remarks |
| --- | --- | --- | --- |
| 2.3.3 | Animation from Interactions | Supports | HDS Core animates hover and activation states on a small set of components (buttons, icon buttons, navigation links, pagination, breadcrumb, accordion chevron, sortable table headers). All of it is non-essential: it changes color, shadow, or filter, and never conveys information on its own. A single `prefers-reduced-motion: reduce` block in `base/_reduced-motion.scss` sets all four `--hds-motion-duration-*` custom properties to `0ms`, which removes every HDS transition at once because components read their durations from those properties. Verified in headless Chromium with the reduced-motion preference emulated. |

## Testing Methodology

Conformance was evaluated using the following methods:

**Automated testing (continuous):**

- axe-core via `@storybook/addon-a11y` and `@storybook/addon-vitest`, running in headless Chromium via Playwright
- axe-core rule set covers WCAG 2.1 A+AA, providing automated coverage for criteria including 2.5.3 (Label in Name), 1.3.5 (Identify Input Purpose validation), and text contrast (1.4.3); criteria requiring visual inspection or interaction testing (1.4.11, 1.4.12, 1.4.10) are not covered by automated testing
- Dedicated PaletteA11y stories test contrast across all six color palettes (white, light, midtone, dark, blue, black) including hover and focus-visible pseudo-states for interactive components
- Results via `npm test` (Vitest CLI)

**Manual testing (v1.0 baseline):**

- Keyboard navigation: Tab, Shift+Tab, Enter, Space, Escape, Arrow keys on all interactive components
- Screen reader: Apple VoiceOver on macOS
- Visual inspection: Focus ring visibility across all six palettes
- Zoom: 200% browser zoom on all Storybook stories
- Form patterns: Error identification, label association, required field indication

**Non-text contrast (WCAG 2.1 — beyond required scope):**

- Visual inspection: Pseudo-element and CSS-generated content contrast (list markers, accordion chevron, table sort icons, external link arrow, link underline, checkbox icon, icon button glyphs). axe-core cannot inspect these elements.
- Component-level results and the two known shortfalls are recorded in [Component non-text contrast judgment calls](#component-non-text-contrast-judgment-calls) above.

**Upstream conformance:**

- USWDS v3.14.0: see [USWDS ACR v3.11.0 (May 2025)](https://designsystem.digital.gov/documentation/accessibility/) for upstream evaluation covering 44 components using ANDI, pa11y, VoiceOver, NVDA, JAWS, and moderated usability studies with 13 participants

**Tools:**

- axe-core (via Storybook addon-a11y and addon-vitest)
- Vitest 4.x + Playwright (Chromium)
- Apple VoiceOver on macOS
- Browser developer tools (Chrome, Safari)

**Scope:**

- HDS Core v1.0 component inventory: Accordion, Blockquote, Breadcrumb, Button (CTA/Secondary/Outline/Unstyled), Checkbox, Form (composed), Icon Button, In-Page Navigation, Intro Text, Link, List, Pagination, Primary Arrow Button, Prose, Radio Button, Select, Side Navigation, Site Alert, Table, Text Input
- Evaluation date: 2026-09-14 (USWDS 3.14.0 upgrade); v1.0 baseline evaluated 2026-06-30
- Evaluators: Abby Bowman (@abbybowman), Justin Peacock (@justin-peacock)

## Appendix: Color Contrast Reference

A raw contrast ratio lookup for every combination of HDS primitive colors. Fetched directly from the WebAIM API to ensure strict WCAG 2.1 truncation compliance.

### Key

| Symbol | Level    | Min ratio | Applies to                                     |
| ------ | -------- | --------- | ---------------------------------------------- |
| 💎     | AAA      | 7:1       | Normal text                                    |
| ✅     | AA       | 4.5:1     | Normal text                                    |
| ⚠️     | AA Large | 3:1       | Large text (≥ 18pt / ≥ 14pt bold), non-text UI |
| ❌     | Fail     | < 3:1     | Fails all thresholds                           |

### Color reference

| Short name | Token                      | Hex       |
| ---------- | -------------------------- | --------- |
| White      | color.spacesuit-white      | `#ffffff` |
| C-05       | color.carbon.05            | `#f6f6f6` |
| C-10       | color.carbon.10            | `#e3e3e3` |
| C-20       | color.carbon.20            | `#d1d1d1` |
| C-30       | color.carbon.30            | `#b9b9bb` |
| C-40       | color.carbon.40            | `#959599` |
| C-50       | color.carbon.50            | `#77777a` |
| C-60       | color.carbon.60            | `#58585b` |
| C-70       | color.carbon.70            | `#444447` |
| C-80       | color.carbon.80            | `#2e2e32` |
| C-90       | color.carbon.90            | `#17171b` |
| Black      | color.carbon-black         | `#000000` |
| R-Tint     | color.nasa-red-tint        | `#ff5c52` |
| Red        | color.nasa-red             | `#f64137` |
| R-Shade    | color.nasa-red-shade       | `#b60109` |
| B-Tint     | color.nasa-blue-tint       | `#288bff` |
| Blue       | color.nasa-blue            | `#1c67e3` |
| B-Shade    | color.nasa-blue-shade      | `#0b3d91` |
| I-Org      | color.international-orange | `#ea6f24` |
| A-Grn      | color.active-green         | `#47da84` |

### Contrast matrix

**Row = foreground (text or icon). Column = background.** Find the intersection to get the contrast ratio.

|  | White | C-05 | C-10 | C-20 | C-30 | C-40 | C-50 | C-60 | C-70 | C-80 | C-90 | Black | R-Tint | Red | R-Shade | B-Tint | Blue | B-Shade | I-Org | A-Grn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **White** | — | 1.08:1 ❌ | 1.28:1 ❌ | 1.52:1 ❌ | 1.95:1 ❌ | 2.98:1 ❌ | 4.46:1 ⚠️ | 7.09:1 💎 | 9.70:1 💎 | 13.5:1 💎 | 17.8:1 💎 | 21:1 💎 | 3.04:1 ⚠️ | 3.66:1 ⚠️ | 7.00:1 💎 | 3.37:1 ⚠️ | 5.12:1 ✅ | 10.0:1 💎 | 3.08:1 ⚠️ | 1.80:1 ❌ |
| **C-05** | 1.08:1 ❌ | — | 1.18:1 ❌ | 1.41:1 ❌ | 1.81:1 ❌ | 2.76:1 ❌ | 4.13:1 ⚠️ | 6.56:1 ✅ | 8.98:1 💎 | 12.5:1 💎 | 16.5:1 💎 | 19.4:1 💎 | 2.81:1 ❌ | 3.39:1 ⚠️ | 6.48:1 ✅ | 3.12:1 ⚠️ | 4.74:1 ✅ | 9.29:1 💎 | 2.85:1 ❌ | 1.67:1 ❌ |
| **C-10** | 1.28:1 ❌ | 1.18:1 ❌ | — | 1.18:1 ❌ | 1.52:1 ❌ | 2.32:1 ❌ | 3.47:1 ⚠️ | 5.52:1 ✅ | 7.56:1 💎 | 10.5:1 💎 | 13.9:1 💎 | 16.3:1 💎 | 2.36:1 ❌ | 2.85:1 ❌ | 5.45:1 ✅ | 2.62:1 ❌ | 3.99:1 ⚠️ | 7.82:1 💎 | 2.40:1 ❌ | 1.40:1 ❌ |
| **C-20** | 1.52:1 ❌ | 1.41:1 ❌ | 1.18:1 ❌ | — | 1.28:1 ❌ | 1.95:1 ❌ | 2.92:1 ❌ | 4.64:1 ✅ | 6.35:1 ✅ | 8.85:1 💎 | 11.7:1 💎 | 13.7:1 💎 | 1.99:1 ❌ | 2.40:1 ❌ | 4.58:1 ✅ | 2.20:1 ❌ | 3.35:1 ⚠️ | 6.57:1 ✅ | 2.02:1 ❌ | 1.18:1 ❌ |
| **C-30** | 1.95:1 ❌ | 1.81:1 ❌ | 1.52:1 ❌ | 1.28:1 ❌ | — | 1.52:1 ❌ | 2.27:1 ❌ | 3.61:1 ⚠️ | 4.95:1 ✅ | 6.90:1 ✅ | 9.12:1 💎 | 10.7:1 💎 | 1.55:1 ❌ | 1.87:1 ❌ | 3.57:1 ⚠️ | 1.72:1 ❌ | 2.61:1 ❌ | 5.12:1 ✅ | 1.57:1 ❌ | 1.08:1 ❌ |
| **C-40** | 2.98:1 ❌ | 2.76:1 ❌ | 2.32:1 ❌ | 1.95:1 ❌ | 1.52:1 ❌ | — | 1.49:1 ❌ | 2.37:1 ❌ | 3.25:1 ⚠️ | 4.53:1 ✅ | 5.98:1 ✅ | 7.03:1 💎 | 1.01:1 ❌ | 1.22:1 ❌ | 2.34:1 ❌ | 1.13:1 ❌ | 1.71:1 ❌ | 3.36:1 ⚠️ | 1.03:1 ❌ | 1.65:1 ❌ |
| **C-50** | 4.46:1 ⚠️ | 4.13:1 ⚠️ | 3.47:1 ⚠️ | 2.92:1 ❌ | 2.27:1 ❌ | 1.49:1 ❌ | — | 1.58:1 ❌ | 2.17:1 ❌ | 3.02:1 ⚠️ | 4.00:1 ⚠️ | 4.70:1 ✅ | 1.46:1 ❌ | 1.21:1 ❌ | 1.56:1 ❌ | 1.32:1 ❌ | 1.14:1 ❌ | 2.25:1 ❌ | 1.44:1 ❌ | 2.47:1 ❌ |
| **C-60** | 7.09:1 💎 | 6.56:1 ✅ | 5.52:1 ✅ | 4.64:1 ✅ | 3.61:1 ⚠️ | 2.37:1 ❌ | 1.58:1 ❌ | — | 1.36:1 ❌ | 1.90:1 ❌ | 2.52:1 ❌ | 2.96:1 ❌ | 2.33:1 ❌ | 1.93:1 ❌ | 1.01:1 ❌ | 2.10:1 ❌ | 1.38:1 ❌ | 1.41:1 ❌ | 2.29:1 ❌ | 3.92:1 ⚠️ |
| **C-70** | 9.70:1 💎 | 8.98:1 💎 | 7.56:1 💎 | 6.35:1 ✅ | 4.95:1 ✅ | 3.25:1 ⚠️ | 2.17:1 ❌ | 1.36:1 ❌ | — | 1.39:1 ❌ | 1.84:1 ❌ | 2.16:1 ❌ | 3.19:1 ⚠️ | 2.64:1 ❌ | 1.38:1 ❌ | 2.87:1 ❌ | 1.89:1 ❌ | 1.03:1 ❌ | 3.14:1 ⚠️ | 5.37:1 ✅ |
| **C-80** | 13.5:1 💎 | 12.5:1 💎 | 10.5:1 💎 | 8.85:1 💎 | 6.90:1 ✅ | 4.53:1 ✅ | 3.02:1 ⚠️ | 1.90:1 ❌ | 1.39:1 ❌ | — | 1.32:1 ❌ | 1.55:1 ❌ | 4.44:1 ⚠️ | 3.68:1 ⚠️ | 1.92:1 ❌ | 4.00:1 ⚠️ | 2.63:1 ❌ | 1.34:1 ❌ | 4.37:1 ⚠️ | 7.48:1 💎 |
| **C-90** | 17.8:1 💎 | 16.5:1 💎 | 13.9:1 💎 | 11.7:1 💎 | 9.12:1 💎 | 5.98:1 ✅ | 4.00:1 ⚠️ | 2.52:1 ❌ | 1.84:1 ❌ | 1.32:1 ❌ | — | 1.17:1 ❌ | 5.87:1 ✅ | 4.87:1 ✅ | 2.55:1 ❌ | 5.30:1 ✅ | 3.48:1 ⚠️ | 1.77:1 ❌ | 5.78:1 ✅ | 9.89:1 💎 |
| **Black** | 21:1 💎 | 19.4:1 💎 | 16.3:1 💎 | 13.7:1 💎 | 10.7:1 💎 | 7.03:1 💎 | 4.70:1 ✅ | 2.96:1 ❌ | 2.16:1 ❌ | 1.55:1 ❌ | 1.17:1 ❌ | — | 6.90:1 ✅ | 5.72:1 ✅ | 2.99:1 ❌ | 6.22:1 ✅ | 4.09:1 ⚠️ | 2.09:1 ❌ | 6.79:1 ✅ | 11.6:1 💎 |
| **R-Tint** | 3.04:1 ⚠️ | 2.81:1 ❌ | 2.36:1 ❌ | 1.99:1 ❌ | 1.55:1 ❌ | 1.01:1 ❌ | 1.46:1 ❌ | 2.33:1 ❌ | 3.19:1 ⚠️ | 4.44:1 ⚠️ | 5.87:1 ✅ | 6.90:1 ✅ | — | 1.20:1 ❌ | 2.30:1 ❌ | 1.10:1 ❌ | 1.68:1 ❌ | 3.30:1 ⚠️ | 1.01:1 ❌ | 1.68:1 ❌ |
| **Red** | 3.66:1 ⚠️ | 3.39:1 ⚠️ | 2.85:1 ❌ | 2.40:1 ❌ | 1.87:1 ❌ | 1.22:1 ❌ | 1.21:1 ❌ | 1.93:1 ❌ | 2.64:1 ❌ | 3.68:1 ⚠️ | 4.87:1 ✅ | 5.72:1 ✅ | 1.20:1 ❌ | — | 1.91:1 ❌ | 1.08:1 ❌ | 1.39:1 ❌ | 2.74:1 ❌ | 1.18:1 ❌ | 2.02:1 ❌ |
| **R-Shade** | 7.00:1 💎 | 6.48:1 ✅ | 5.45:1 ✅ | 4.58:1 ✅ | 3.57:1 ⚠️ | 2.34:1 ❌ | 1.56:1 ❌ | 1.01:1 ❌ | 1.38:1 ❌ | 1.92:1 ❌ | 2.55:1 ❌ | 2.99:1 ❌ | 2.30:1 ❌ | 1.91:1 ❌ | — | 2.07:1 ❌ | 1.36:1 ❌ | 1.43:1 ❌ | 2.26:1 ❌ | 3.88:1 ⚠️ |
| **B-Tint** | 3.37:1 ⚠️ | 3.12:1 ⚠️ | 2.62:1 ❌ | 2.20:1 ❌ | 1.72:1 ❌ | 1.13:1 ❌ | 1.32:1 ❌ | 2.10:1 ❌ | 2.87:1 ❌ | 4.00:1 ⚠️ | 5.30:1 ✅ | 6.22:1 ✅ | 1.10:1 ❌ | 1.08:1 ❌ | 2.07:1 ❌ | — | 1.51:1 ❌ | 2.97:1 ❌ | 1.09:1 ❌ | 1.86:1 ❌ |
| **Blue** | 5.12:1 ✅ | 4.74:1 ✅ | 3.99:1 ⚠️ | 3.35:1 ⚠️ | 2.61:1 ❌ | 1.71:1 ❌ | 1.14:1 ❌ | 1.38:1 ❌ | 1.89:1 ❌ | 2.63:1 ❌ | 3.48:1 ⚠️ | 4.09:1 ⚠️ | 1.68:1 ❌ | 1.39:1 ❌ | 1.36:1 ❌ | 1.51:1 ❌ | — | 1.96:1 ❌ | 1.65:1 ❌ | 2.83:1 ❌ |
| **B-Shade** | 10.0:1 💎 | 9.29:1 💎 | 7.82:1 💎 | 6.57:1 ✅ | 5.12:1 ✅ | 3.36:1 ⚠️ | 2.25:1 ❌ | 1.41:1 ❌ | 1.03:1 ❌ | 1.34:1 ❌ | 1.77:1 ❌ | 2.09:1 ❌ | 3.30:1 ⚠️ | 2.74:1 ❌ | 1.43:1 ❌ | 2.97:1 ❌ | 1.96:1 ❌ | — | 3.25:1 ⚠️ | 5.56:1 ✅ |
| **I-Org** | 3.08:1 ⚠️ | 2.85:1 ❌ | 2.40:1 ❌ | 2.02:1 ❌ | 1.57:1 ❌ | 1.03:1 ❌ | 1.44:1 ❌ | 2.29:1 ❌ | 3.14:1 ⚠️ | 4.37:1 ⚠️ | 5.78:1 ✅ | 6.79:1 ✅ | 1.01:1 ❌ | 1.18:1 ❌ | 2.26:1 ❌ | 1.09:1 ❌ | 1.65:1 ❌ | 3.25:1 ⚠️ | — | 1.71:1 ❌ |
| **A-Grn** | 1.80:1 ❌ | 1.67:1 ❌ | 1.40:1 ❌ | 1.18:1 ❌ | 1.08:1 ❌ | 1.65:1 ❌ | 2.47:1 ❌ | 3.92:1 ⚠️ | 5.37:1 ✅ | 7.48:1 💎 | 9.89:1 💎 | 11.6:1 💎 | 1.68:1 ❌ | 2.02:1 ❌ | 3.88:1 ⚠️ | 1.86:1 ❌ | 2.83:1 ❌ | 5.56:1 ✅ | 1.71:1 ❌ | — |
