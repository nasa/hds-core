<!-- Source: ./stories/components/Link.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/components-link-guidance--docs -->
# Link

Links direct visitors to other pages on and off the NASA website. HDS links use USWDS [`.usa-link`](https://designsystem.digital.gov/components/link/) markup.

HDS links use **body-text color** for the link text itself — not a brand color. The dashed underline and (for external links) the diagonal arrow provide the visual affordance. See [Color](./foundations-color.md) for more on how HDS uses color for wayfinding.

## Variants

### Internal link

The default link. Apply `.usa-link` to any `<a>` tag. The link renders in the current text color with a dashed underline.

```html
<p>Learn more about the <a class="usa-link" href="#">Artemis Program</a> and upcoming lunar missions.</p>
```

### External link

Add `.usa-link--external` to display a diagonal arrow icon after the link text. Use this for any URL that takes the visitor **outside of NASA.gov**.

```html
<p>View the gallery on <a class="usa-link usa-link--external" href="https://flickr.com/nasa" rel="noreferrer">NASA's Flickr</a>.</p>
```

> **Differs from USWDS:** Use the USWDS markup as is. HDS swaps the USWDS launch icon for its diagonal arrow but keeps the USWDS screen reader label, so a screen reader still hears "External." before the link text, or "External, opens in a new tab." when the link has `target="_blank"`. Don't add your own screen reader text such as `&lt;span class="usa-sr-only"&gt; (external)&lt;/span&gt;`: the link would be announced as external twice. Earlier HDS versions told you to add that span; remove it.

Add `.usa-link--internal` to suppress the arrow on links to NASA subdomains (e.g., `science.nasa.gov`) while keeping any CMS-driven external class intact. It also drops the "External." screen reader label. A link that opens a new tab is still announced "Opens in a new tab."

```html
<p>Explore the latest findings on <a class="usa-link usa-link--external usa-link--internal" href="https://science.nasa.gov/">science.nasa.gov</a>.</p>
```

> **Differs from USWDS:** `.usa-link--internal` is an HDS addition, not a USWDS class. You won't find it in the USWDS documentation, and it has no effect without HDS Core CSS.

#### Renamed class

`.hds-link--internal` was renamed to `.usa-link--internal` in v0.11.0 to follow the HDS [class naming convention](https://github.com/nasa/hds-core/blob/main/docs/COMPONENTS.md#class-naming). The old name still works in v0.11 and is removed in v1.0.

## Links in context

Links work in headings, body text, and across line breaks. The external arrow scales proportionally with the parent font size.

```html
<div style="display: flex; flex-direction: column; gap: 2rem;">
  <div>
    <span class="hds-overline">In headings</span>
    <h2 style="margin-top: 0.5rem;">
      <a class="usa-link usa-link--external" href="https://www.spacex.com"
         rel="noreferrer">Heading with external link</a>
    </h2>
    <h3>
      <a class="usa-link" href="#">Heading with internal link</a>
    </h3>
  </div>
  <div>
    <span class="hds-overline">In body text</span>
    <p style="margin-top: 0.5rem;">
      As NASA advances its plans to explore the Moon under its
      <a class="usa-link" href="#">Artemis program</a>, the two will
      discuss areas of collaboration that include support for
      <a class="usa-link" href="#">human spaceflight</a>, emerging
      space transportation, and
      <a class="usa-link usa-link--external"
         href="https://science.nasa.gov/"
         rel="noreferrer">scientific research</a>.
    </p>
  </div>
  <div>
    <span class="hds-overline">Multi-line wrap</span>
    <p style="max-width: 320px; margin-top: 0.5rem;">
      On narrow viewports, this longer link wraps to multiple lines:
      <a class="usa-link usa-link--external" href="https://example.com"
         rel="noreferrer">a multi-line external link that demonstrates
      the underline following across line breaks</a>.
    </p>
  </div>
</div>
```

## When to use

- **Navigating to another page** — internal or external
- **Inline within body text** — links embed in any paragraph or heading
- **Standalone navigation** — a subtle alternative to a button when the action is purely navigational

## When to consider something else

- **Triggering an on-page action** (toggle, submit, open modal) — use a [Button](./components-button-guidance.md)
- **Primary call-to-action** — use a [Button](./components-button-guidance.md) (CTA or secondary) for high-emphasis actions
- **Icon-only actions** — use an [Icon Button](./components-icon-button-guidance.md)

## Usability guidance

- **Don't rely on color alone.** HDS links use body-text color intentionally — the dashed underline is the affordance. This meets WCAG 1.4.1 (Use of Color).
- **Write meaningful link text.** Avoid "click here" or "read more." The link text should make sense out of context (e.g., in a screen reader's links list).
- **Mark external links consistently.** Any URL that leaves NASA.gov should get `.usa-link--external` unless the destination is a NASA subdomain using `.usa-link--internal`.
- **Links inherit font size.** No link-specific size classes. Links scale with their parent text.
- **Never remove the underline in the default state.** Because HDS links use body-text color, the dashed underline is the **sole** visual differentiator. On focus, the underline is replaced by the full dashed focus ring; the bottom edge of the ring serves the same purpose.

## Bare link styling (opt-in)

By default, bare `<a>` tags are unstyled. HDS link treatment only applies via `.usa-link` or inside a `.usa-prose` container. To enable global bare link styling, set either of these USWDS flags to `true`:

- `$theme-global-link-styles`
- `$theme-global-content-styles`

## Accessibility

- **External links are announced by USWDS, once.** The arrow is decorative. The USWDS styles that `.usa-link--external` brings add a hidden "External." label (or "External, opens in a new tab.") that screen readers read before the link text, so no extra markup is needed:
  ```html
  <a class="usa-link usa-link--external" href="https://example.com" rel="noreferrer">Example</a>
  ```
  Don't add a `usa-sr-only` "(external)" span as well, or the link is announced as external twice.
- **Visited links** look the same as unvisited links — intentional to prevent contrast issues across palettes.
- **Don't remove focus styles.** HDS Core applies a visible focus ring on all interactive elements.
- **Underline is the affordance.** Removing it breaks accessibility.

The recommended markup shown above includes all necessary attributes. See [Accessibility](./foundations-accessibility.md) for HDS-wide guidance and the [USWDS link accessibility tests](https://designsystem.digital.gov/components/link/accessibility-tests/) for component-specific manual testing guidance.
