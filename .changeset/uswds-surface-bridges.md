---
'@nasa-hds/core': minor
---

**Fixed unreadable text in USWDS components that HDS doesn't style yet**, on colored palettes. No markup change is needed.

- Headings and links in cards, summary boxes, modals, and validation alerts no longer turn white on a light background. The same goes for combo box and time picker options, and date picker weekday headers.
- Process list numbers and headings follow the palette.
- Icon list icons are white on the blue palette, and collection calendar dates use the heading color on every palette but white. USWDS red was too low contrast there.

To put a card, summary box, or other light surface on a different palette, add a palette class to that element (`class="usa-card__container hds-palette-dark"`).
