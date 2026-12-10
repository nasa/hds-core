---
'@nasa-hds/core': minor
---

Use USWDS's `.usa-icon` for every sprite icon, and deprecate HDS's own `.hds-icon` and `.hds-glyph`. Both old names still work in this release and are removed in v1.0.0.

| Deprecated   | Use instead |
| ------------ | ----------- |
| `.hds-icon`  | `.usa-icon` |
| `.hds-glyph` | `.usa-icon` |

`.usa-icon` is already in the bundle, and it did the job of both. `.hds-glyph` renders identically to it. `.hds-icon` had no size of its own and was only sized inside `.hds-btn-icon` and the simplified pagination button. Those containers now size `.usa-icon` the same way, so a find-and-replace leaves icon buttons and pagination unchanged. A bare `.usa-icon` is `1em`, where a bare `.hds-icon` drew at the SVG default of 300×150, and it comes with the USWDS size modifiers `usa-icon--size-3` through `--size-9`.

The Icons page no longer recommends the bare `.hds-icon` snippet, and the React setup guide's icon button example now uses `.usa-icon` and the packaged sprite path.
