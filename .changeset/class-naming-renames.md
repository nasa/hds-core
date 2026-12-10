---
'@nasa-hds/core': minor
---

Rename six classes that broke the HDS class naming convention. The old names are deprecated: they still work in this release and are removed in v1.0.0.

| Deprecated                                  | Use instead                                                   |
| ------------------------------------------- | ------------------------------------------------------------- |
| `.hds-btn--primary`                         | `.hds-btn-primary-arrow`                                      |
| `.hds-btn--primary--{xs,sm,lg,xl,2xl}`      | `.hds-btn-primary-arrow--{xs,sm,lg,xl,2xl}`                   |
| `.hds-btn--primary` + `.usa-link--external` | `.hds-btn-primary-arrow` + `.hds-btn-primary-arrow--external` |
| `.hds-link--internal`                       | `.usa-link--internal`                                         |
| `.hds-pagination__simplified-btn`           | `.usa-pagination__simplified-btn`                             |
| `.hds-pagination__simplified-text`          | `.usa-pagination__simplified-text`                            |

Each old selector shares its rule with its replacement, so existing markup renders exactly as before. The convention is documented in `docs/COMPONENTS.md` under "Class naming": parts HDS adds to a USWDS component stay in that component's `usa-` namespace, `hds-` is for whole components and utilities, and the two prefixes never mix within one component.

**Migrating an external arrow button:** when you replace `usa-link--external` with `hds-btn-primary-arrow--external`, make sure the link text includes `<span class="usa-sr-only"> (external)</span>`. The old combination inherited a screen reader label from the USWDS external link styles; the new class does not, so a link without the span would no longer be announced as external.

**HDS-only classes:** `.usa-link--internal`, `.usa-pagination__simplified-btn`, `.usa-pagination__simplified-text`, `.usa-form-group--disabled`, `.usa-list--horizontal`, and `.usa-list--top-level` are HDS additions, not USWDS classes. Their Guidance pages now say so. `.usa-list--horizontal` and `.usa-list--top-level` are documented on the List page for the first time.
