---
'@nasa-hds/core': minor
---

**Deprecate three undocumented utilities, and document two.** The deprecated classes still work, but will be removed in v1.0.0.

| Deprecated | Use instead |
| --- | --- |
| `.usa-list--horizontal` | `.usa-list--unstyled` with the USWDS `display-flex` and `flex-wrap` utilities |
| `.usa-list--top-level` | No replacement. It hid nested lists from screen readers too; leave content you don't want shown out of the markup. |
| `.grid-reverse-{breakpoint}` | Source order, plus the USWDS `order-first` and `order-last` utilities (`tablet:order-last`) where a wider layout needs a different order |

`.hds-p` and `.hds-intro` are now documented on the Typography page, and `--hds-palette-code` in the Color Palettes token table. The Form guide no longer lists a Switch field, which USWDS does not provide.

The API snapshot can now record a class deprecated with no replacement: `# deprecated; note`.
