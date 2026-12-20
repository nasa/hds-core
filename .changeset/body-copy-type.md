---
'@nasa-hds/core': patch
---

Give body copy the ramp's `p` style inside `.hds-global-styles` and `.usa-prose`

Paragraphs were the one content element the shared content styles did not type. Inside `.hds-global-styles`, headings, lists, links, tables and blockquotes all took HDS values, but `p` got margins only. A page adopting HDS through that one class showed NASA headings above body copy at the browser's default line-height of about 1.15.

`p` now takes `hds-type('p')`, the same ramp entry `.hds-p` emits: Public Sans, 1rem, weight 400, line-height 1.62.

**A visual change, but not a visual breaking change** under the definition in CONTRIBUTING.md. Measured at 568px wide in Chromium: line counts are unchanged, inline width is unchanged, and no contrast, target size or override contract moves. Block height grows in normal flow, which the definition excludes.

- **Inside `.hds-global-styles`:** paragraph line-height goes from 18.4px to 25.92px at 16px. A three-line paragraph grows from 55px to 78px tall.
- **Inside `.usa-prose`:** line-height goes from USWDS's normalized 25.6px to the raw HDS 25.92px, a third of a pixel per line.

Component paragraphs are untouched. A `:where(:not([class*='usa-'], [class*='hds-']))` guard skips any paragraph with a `usa-` or `hds-` class. Measured unchanged: `.usa-intro` 18px/27px, `.usa-alert__text` 15.84px/25.344px, `.usa-hint` 12px/14.4px, and table captions and cells. Adopters' own classed paragraphs are typed, and paragraphs outside both scopes are unchanged.

No `max-width` is applied, because `.hds-global-styles` often wraps a whole page. Measure stays an explicit choice through `.usa-prose` or `.hds-prose-measure`. Sites that set their own paragraph line-height keep it: unlayered author CSS and `@layer site` both win over `@layer hds-base`.
