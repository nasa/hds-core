---
'@nasa-hds/core': patch
---

Announce external links as external once, the way USWDS does.

USWDS's `.usa-link--external` styles add a hidden "External." label (or "External, opens in a new tab." with `target="_blank"`) that screen readers read before the link text. HDS replaces only the USWDS launch icon with its diagonal arrow, so that label always still worked. HDS's Link guidance wrongly said otherwise and told you to add `<span class="usa-sr-only"> (external)</span>`, which made screen readers say "External" twice.

- **Plain USWDS external link markup needs no change.** Sites that followed the USWDS markup are already correct.
- **If you followed the earlier HDS guidance, remove the `(external)` span** from your `.usa-link--external` links.
- **`.usa-link--internal` now drops the "External." label too**, not just the arrow. A link marked internal that opens a new tab is announced "Opens in a new tab." instead.
- **External arrow buttons** can't carry the USWDS label, so their guidance now says to start the link text with `<span class="usa-sr-only">External. </span>`, matching what USWDS links announce.

Nothing visible changes.
