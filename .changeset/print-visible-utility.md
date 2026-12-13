---
'@nasa-hds/core': minor
---

**Print utilities: `.hds-print-visible` now works on any element, and new `.hds-print-only`.**

- `.hds-print-visible` used to affect only `.usa-site-alert`. It now keeps any element HDS hides when printing (`.usa-banner`, `.usa-nav`, `.usa-footer`, `.usa-site-alert`, `.usa-skipnav`, `.hds-btn-icon`), with its on-screen `display` value. Existing `.usa-site-alert.hds-print-visible` markup prints as before.
- `.hds-print-only` (new) shows content only in print: hidden on screen, printed with its natural `display` value.

See the Print section of the Sass Configuration guide.
