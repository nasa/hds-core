---
'@nasa-hds/core': patch
---

More fixes for forced-colors mode (Windows High Contrast), plus two for disabled and clicked form controls in every mode.

- **Disabled checkboxes and radio buttons** are dimmed with `GrayText`, label and box, as native controls are. Before, they looked the same as enabled ones.
- **Disabled, selected radio buttons** keep their dot. Before, the dot was dropped in every mode, so a disabled selected radio looked unselected. It now uses the dimmed colors the disabled checked checkbox uses.
- **Clicking a checkbox or radio button** no longer draws USWDS's dashed focus ring around the box. Keyboard focus is unchanged. In forced colors, the box keeps its edge on click.
- **Checkbox and radio focus ring:** the dashed ring around the label becomes a solid 2px outline in forced colors, as on other components.
- **Primary arrow button:** the arrow stays visible on light contrast themes. The circle is drawn in the link color with the arrow cut out of it.
- **External link arrow:** stays visible in Chromium-based browsers, where a backplate drawn behind text could cover it.
- **Blockquote:** the quote icon stays visible, in `.hds-blockquote` and in prose.

Refs #229.
