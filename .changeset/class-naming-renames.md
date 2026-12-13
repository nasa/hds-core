---
'@nasa-hds/core': minor
---

**Start moving off six deprecated class names.** They still work, but will be removed in v1.0.0.

| Deprecated                                  | Use instead                                 |
| ------------------------------------------- | ------------------------------------------- |
| `.hds-btn--primary`                         | `.hds-btn-primary-arrow`                    |
| `.hds-btn--primary--{xs,sm,lg,xl,2xl}`      | `.hds-btn-primary-arrow--{xs,sm,lg,xl,2xl}` |
| `.hds-btn--primary` + `.usa-link--external` | `.hds-btn-primary-arrow--external`          |
| `.hds-link--internal`                       | `.usa-link--internal`                       |
| `.hds-pagination__simplified-btn`           | `.usa-pagination__simplified-btn`           |
| `.hds-pagination__simplified-text`          | `.usa-pagination__simplified-text`          |

`.hds-btn-primary-arrow--external` swaps the arrow and adds the hidden "External." label itself ("External, opens in a new tab." with `target="_blank"`), so drop `.usa-link--external` when you switch. Unlike the old combination, the label is still read while the button has focus.
