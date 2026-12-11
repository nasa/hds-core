---
'@nasa-hds/core': patch
---

**If you followed the earlier HDS Link guidance, remove the `<span class="usa-sr-only"> (external)</span>` from your `.usa-link--external` links.** USWDS already gives them a hidden "External." label, which HDS keeps, so the span made screen readers say "External" twice. Plain USWDS external link markup needs no change.

`.usa-link--internal` now drops that label as well as the arrow. An internal link that opens a new tab is announced "Opens in a new tab."
