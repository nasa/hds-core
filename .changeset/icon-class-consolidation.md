---
'@nasa-hds/core': minor
---

**Start moving icons to `.usa-icon`.** HDS's own icon classes still work, but will be removed in v1.0.0.

| Deprecated   | Use instead |
| ------------ | ----------- |
| `.hds-icon`  | `.usa-icon` |
| `.hds-glyph` | `.usa-icon` |

Icon buttons and simplified pagination size `.usa-icon` the same way, so a find-and-replace leaves them unchanged. On its own, `.usa-icon` is `1em`, where `.hds-icon` had no size and drew at 300×150.
