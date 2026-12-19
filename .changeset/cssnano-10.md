---
'@nasa-hds/core': patch
---

Minify the compiled CSS with cssnano 10. Rendering is unchanged: every story was checked at four viewport widths and in forced colors, and computed styles match the cssnano 9 build element for element. The bytes differ, so a diff of `dist/css/*.min.css` will show changes: `calc(clamp(…))` loses its redundant `calc()`, `initial` is no longer rewritten (for example `order: initial` instead of `order: 0`), `@supports` conditions drop a redundant pair of parentheses, and some rules are regrouped. `hds.min.css` is slightly smaller.
