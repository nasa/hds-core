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

When you move an external arrow button to `.hds-btn-primary-arrow--external`, start its link text with `<span class="usa-sr-only">External. </span>`. The new class doesn't add a screen reader label the way `.usa-link--external` did.
