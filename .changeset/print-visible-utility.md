---
'@nasa-hds/core': minor
---

**`.hds-print-visible` now works on any element.** It used to affect only `.usa-site-alert`. In print, it now:

- Keeps any element HDS hides when printing (`.usa-banner`, `.usa-nav`, `.usa-footer`, `.usa-site-alert`, `.usa-skipnav`, `.hds-btn-icon`). The element keeps its on-screen `display` value. Existing `.usa-site-alert.hds-print-visible` markup prints as before.
- Shows print-only content: an element hidden on screen with the `hidden` attribute prints as `display: block`.

See the Print section of the Sass Configuration guide.
