---
name: hds-core
description: Build web pages and components with the NASA Horizon Design System (HDS) Core — a CSS-only theme layer over USWDS for NASA-branded *.nasa.gov sites. Use this skill whenever a project depends on @nasa-hds/core, loads hds.min.css, or uses hds-* or usa-* classes; whenever the user asks to build, style, review, or fix a page, component, or layout for a *.nasa.gov site, even if they never name HDS and no HDS files exist yet; and whenever they ask to convert or restyle an existing site to HDS or NASA branding from anything else — vanilla USWDS, Bootstrap, Tailwind, or Material. HDS ships no JavaScript and no React components: markup is hand-written HTML. HDS also inverts several USWDS defaults (button colors, breadcrumb structure, external link labels, accordion icon placement), so writing USWDS markup from memory produces wrong results. Provides tested markup for every component, a class inventory, and the rules for which sites may use HDS. Not for non-NASA or interagency .gov sites, which use plain USWDS.
license: CC0-1.0
---

# HDS Core

HDS Core is compiled CSS and Sass — a theme layer over the [U.S. Web Design System](https://designsystem.digital.gov/). There are no JavaScript exports and no components to import. You write HTML; HDS supplies the classes.

## Scope: HDS is for `*.nasa.gov` sites only

HDS Core applies NASA's brand. Applying it to a site that does not represent NASA misleads the public, so eligibility is a real constraint rather than a preference.

Proceed without asking when any of these is true:

- The project already depends on `@nasa-hds/core` or loads `hds.min.css`.
- The site is on a `*.nasa.gov` domain.
- The work is on HDS Core itself — contributing, testing, reviewing, or reproducing a bug.
- The work is a microapp, data visualization, or embed to be served on a NASA platform such as `science.data.nasa.gov` or a Flagship CMS site, even when styled outside the host theme.

Ask one question first when the target is none of those, and especially when it looks like an interagency or non-NASA `.gov` site. Sites NASA staff maintain that do not represent NASA — `earth.gov` among them — should use plain [USWDS](https://designsystem.digital.gov/) instead. Ask which domain the work deploys to, offer USWDS as the alternative, and do not quietly put NASA branding on a site that should not carry it.

`references/overview-getting-started.md` has the full criteria, including the cases where a site should consolidate into a Flagship CMS rather than adopt HDS at all.

## Before writing markup, read the component's reference page

`references/` contains one page per component, each with the **real rendered markup** for every variant. That markup is extracted from examples that run in a real browser and are checked with axe on every commit — copying it means inheriting verified accessibility rather than reconstructing it.

Read the relevant page first. It costs one file read and removes all guesswork:

```
references/components-button-guidance.md
references/components-breadcrumb-guidance.md
references/foundations-color-palettes.md
references/class-inventory.md
```

The full index is at the bottom of this file.

This matters more here than in most design systems. You have USWDS in training data, and HDS deliberately changes parts of it. Markup written from USWDS memory will look plausible and be wrong in ways that are hard to spot — a button in the wrong color, a missing screen reader label, a breadcrumb that violates the depth rule.

These files ship with the package and match the installed version. The same pages are published at <https://nasa.github.io/hds-core/llms.txt>, which always tracks the **latest** release — consult it only for a component `references/` does not cover, or when you know the project is on a newer version than this skill. Where the two disagree, `references/` matches the CSS actually installed.

## Markup precedence

**1. Use the markup HDS documents.** Copy it from `references/`. Don't paraphrase it, restructure it, or tidy it up — the structure and the ARIA attributes are load-bearing.

**2. If HDS documents no variant you need, use USWDS markup for that component.** `hds.min.css` contains every USWDS component, so USWDS markup renders and gets themed. Still read the HDS page first, because several components change USWDS behavior.

**3. Never infer `hds-*` markup from USWDS patterns.** These have no USWDS equivalent: `.hds-blockquote`, `.hds-btn-primary-arrow`, `.hds-btn-icon`, `.hds-stat-lg`, `.hds-overline`, and the typography classes. If `references/` doesn't show it, check `class-inventory.md` before assuming it exists.

**4. Invent markup only when nothing above covers it** — see "Writing new markup" below.

Prefixes follow a rule (see Class prefixes), but which variants exist does not, so don't extrapolate. `.hds-btn-primary-arrow` exists but `.hds-btn-secondary` does not — the secondary button is `.usa-button--secondary`. Meanwhile `.hds-btn-icon--secondary` does exist. Check `references/class-inventory.md` rather than guessing.

### What the class inventory does and does not list

`class-inventory.md` lists every class HDS Core ships that you may need, from two sources, with an **Origin** column saying which:

- **HDS-authored selectors**, taken from the enforced public API contract. Some appear in no documented example; they still exist.
- **Inherited USWDS classes that HDS's own examples depend on.** These are not HDS-authored, so they never appear in the API contract, but the examples do not work without them — `.usa-sr-only` is one of these.

So "not HDS-authored" does not mean "does not exist". A class absent from the inventory _entirely_ is not part of the surface, and inventing one is silent: it won't error, it just won't style. The inventory does not record which classes are prohibited (see "Do not use") or which need USWDS JavaScript.

Two Origin values need care. `HDS-only, not in USWDS` marks a `usa-` class HDS added, so the USWDS documentation will not describe it. `Deprecated` marks an old name that still renders but is being removed: write the replacement it names, and when editing existing markup, swap the old name for it.

## Where HDS differs from USWDS

Where the two disagree, HDS wins.

| Component | USWDS | HDS |
| --- | --- | --- |
| Button | primary = blue, secondary = red | **Inverted at the theme level.** `.usa-button` is NASA Red, `.usa-button--secondary` is NASA Blue. Same classes. |
| Button | `--inverse` turns border and text white | Only the text flips; the border stays NASA Blue. |
| Button | disabled uses `opacity` | Explicit colors, so disabled stays readable on every palette. |
| Button | secondary is fixed | On the blue palette, secondary filled auto-renders as outline. Automatic, no class change. |
| Accordion | 3.14.0 moved the icon to the leading edge | Chevron stays on the **trailing** edge. `.usa-accordion--icon-start` / `--icon-end` are not supported. |
| Breadcrumb | chevrons, unlimited depth | Slashes, **max 3 elements / 2 separators**, ellipsis truncation, current page always shown and never a link. |
| Link | `.usa-link--external` shows a launch icon and adds hidden "External." text | Diagonal arrow instead of the icon; the USWDS hidden text is kept. **Don't add your own** `usa-sr-only` "(external)" span, or the link is announced twice. |
| List | items inherit body size | One step smaller (14px vs 16px). Intentional. |
| List (ordered) | native numerals | CSS counters. **Add `role="list"`** or Safari VoiceOver won't announce it as a list. |
| Pagination | visible Previous/Next text | Text hidden visually, circle containers. The simplified variant adds HDS-only classes (`.usa-pagination__simplified-btn`). |
| Prose | browser markers, body-size list text | Smaller list text, palette-aware blue markers, 68ch measure. |
| Table | `<caption>` is a small bold label | Styled as a heading with an optional subtitle. Same markup. |
| Table | `--stacked` / `--stacked-header` | Not tested with HDS styling; use the scrollable variant for mobile. |
| Form errors | error message before the input | Recommended markup places it after; legacy order still supported. |
| Blockquote | no such component | HDS-only (`.hds-blockquote`). |
| Sass color | `color("primary")` = blue | `color("primary")` = NASA Red, `color("secondary")` = NASA Blue. |
| Sass fonts | four font slots | Inter is mapped to the "serif" slot. Use role tokens (`family("heading")`), never type tokens. |

## The two-color wayfinding rule

**Red means "go somewhere." Blue means "do something here."** This is the single most load-bearing convention in HDS, and it is the opposite of USWDS:

- `.usa-button` — NASA Red. The action **navigates away**: a download, a PDF, an external task, a new page.
- `.usa-button--secondary` and `.usa-button--outline` — NASA Blue. The action **stays on the page**: submit, filter, search, toggle.

Use at most one red button per visible section, and pair it with secondary or outline for the rest.

`.hds-btn-primary-arrow` (Primary Arrow) is a third, separate thing: an editorial CTA link with an animated arrow, for hero sections and content cards. It is not part of the red/blue system and does not replace it. It only ever appears on an `<a>`; for a link that leaves NASA, add `.hds-btn-primary-arrow--external`, never `.usa-link--external`. When a hero needs a button whose color carries the away/on-page signal, use `.usa-button` or `.usa-button--secondary`, not the arrow link.

## Palettes

Wrap a section in a palette class and everything inside adapts — text, links, borders, focus rings:

```html
<div class="hds-palette-dark">
  <h2 class="hds-h2">Mission Overview</h2>
  <p>Artemis II will carry four astronauts around the Moon.</p>
  <a class="usa-button" href="/reports/artemis-ii.pdf">Read the mission report</a>
  <button class="usa-button usa-button--secondary" type="button">Filter the gallery</button>
</div>
```

`hds-palette-white` (default), `hds-palette-light`, `hds-palette-midtone`, `hds-palette-dark`, `hds-palette-blue`, `hds-palette-black` (header/footer only).

A dark background means a palette wrapper, not a hardcoded color. If contrast looks wrong inside a palette, the wrapper is missing or nested incorrectly. Don't hardcode a color to compensate — that breaks the adaptation everywhere else the component appears.

## Class prefixes

The prefix says which component a class belongs to:

- `usa-*` belongs to a USWDS component, including the parts HDS adds to one. Those additions (`.usa-link--internal`, `.usa-pagination__simplified-btn`) are not in the USWDS documentation; the inventory marks them `HDS-only, not in USWDS`.
- `hds-*` is a whole HDS component with no USWDS equivalent (`.hds-blockquote`, `.hds-btn-icon`, `.hds-btn-primary-arrow`) or a utility that works on any element (`.hds-palette-dark`, `.hds-h2`).

Components nest, and utilities go on any element. Parts never cross prefixes: no `hds-` modifier or element on a `usa-` component, and no `usa-` modifier on an `hds-` one.

Icons show the nesting: a sprite icon is always USWDS's `.usa-icon`, including inside `.hds-btn-icon`, which sizes it. HDS has no icon class of its own; `.hds-icon` and `.hds-glyph` are deprecated.

```html
<section class="usa-section hds-palette-dark">
  <a class="hds-btn-primary-arrow hds-btn-primary-arrow--external" href="https://www.flickr.com/photos/nasa2explore/"
    >View on Flickr</a
  >
</section>
```

## JavaScript

HDS Core authors none. Accordion, banner, header nav, in-page navigation, mobile menu, and table sort need USWDS's own scripts, redistributed in the package:

```html
<script src="/js/uswds-init.min.js"></script>
<script src="/js/uswds.min.js" defer></script>
```

They initialize on page load and generate the rest of the markup at runtime — don't hand-write the generated parts. Anything rendered dynamically (React, Vue, HTMX swaps) needs reinitializing after mount.

## Overriding HDS styles

```css
@layer uswds, uswds-utils, hds-base, hds-components, hds-dataviz, site;
```

`site` is reserved for adopters and always wins, so `!important` is never necessary:

```css
@layer site {
  .my-hero {
    padding-block: 4rem;
  }
}
```

Stylesheet load order doesn't affect priority — layers do.

## Converting an existing site to HDS

Replacing another design system with HDS is a supported, ordinary task, and a vanilla USWDS site is the easiest case. This skill applies to that work.

**From vanilla USWDS.** Most `usa-*` markup carries over untouched, because HDS themes the same classes. Two things still need doing: apply the inversions in the table above — button colors and breadcrumb depth are the ones that bite — and add a palette class wherever the site used USWDS dark or light context markup. `references/guides-existing-uswds-site-guidance.md` is the step-by-step, including how to move accumulated custom CSS into `@layer site`.

**From Bootstrap, Tailwind, Material, or bespoke CSS.** Replace the old system; do not layer HDS over it. Translate each component to its `usa-*` or `hds-*` equivalent and delete the old framework's stylesheet and classes as you go. Keeping both is not a halfway state that mostly works: those stylesheets are unlayered, and in the CSS cascade an unlayered rule beats every rule inside a layer whatever its specificity, so the old framework silently wins over all of HDS. A page that keeps Bootstrap's button CSS and adds `.usa-button` renders a Bootstrap button.

Convert in slices — a template or a component at a time — and finish removing one slice's old classes before starting the next.

## Design tokens

- CSS: `var(--hds-color-nasa-red)`, `var(--hds-spacing-3)`, `var(--hds-font-weight-bold)`
- Sass: `$hds-color-nasa-red`, plus USWDS functions (`family()`, `size()`, `units()`, `color()`)

Layout spacing uses whole-number keys (`--hds-spacing-1`, `-2`, `-3`, …). Fractional keys (`-0-5`, `-1-5`, `-2-5`) are for spacing inside a component, never for layout. `--hds-dataviz-*` tokens are for charts only.

Never hardcode a value a token covers. When a design calls for something close to a token — 15px where `--hds-spacing-2` is 16px — use the token. When no token is close, say so instead of inventing a value. Every token is listed in `references/overview-design-tokens.md`.

## Accessibility

HDS Core targets **WCAG 2.1 AA**, and **AAA (7.0:1)** for body text and headings. Every component example is checked against WCAG 2.1 A and AA rules with axe-core in CI, across all six palettes, including hover and focus states. Conformance is documented in `docs/508.md` in the repository, covering WCAG 2.0 A/AA and Revised Section 508 Chapters 5 and 6.

Automated checks catch roughly half of real accessibility issues, so the documented markup is doing work you cannot verify by inspection. Copy it rather than reconstructing it, and keep these when you adapt it — each one is a rule an agent writing from USWDS memory gets wrong:

- **Current page in a breadcrumb:** `aria-current="page"`, and never a link.
- **Ordered lists:** add `role="list"`, or Safari VoiceOver won't announce them as lists.
- **External links:** use USWDS's `.usa-link--external` markup as is; it already gives screen readers an "External." label. Don't add an "(external)" span, or the link is announced twice. `.hds-btn-primary-arrow--external` labels itself the same way.
- **Disabled controls:** prefer `aria-disabled="true"` over `disabled` when the control must stay focusable.
- **Focus rings:** HDS applies a visible ring to every interactive element. Don't remove or override it. Don't remove a link's underline either — HDS links use body-text color, so the underline is the only non-color affordance (WCAG 1.4.1).
- **Interactive elements:** `<button>` for actions, `<a>` for navigation. Never a `<div>` or `<span>`.
- **Color is never the only signal.** Don't introduce a color outside the token palette; contrast is verified per palette, and a hardcoded value is untested on the other five.

`references/foundations-accessibility.md` has the full guidance, including what still needs manual testing.

## Do not use

- `.usa-button--accent-cool`, `.usa-button--accent-warm`, `.usa-button--base`. These render, because all of USWDS ships in the CSS, but they are not themed and fall outside the two-color wayfinding system. Switch to `.usa-button` (away) or `.usa-button--secondary` (on-page); for a neutral action use an icon button utility variant.
- More than one red (`.usa-button`) per visible section.
- `<div>` or `<span>` as an interactive control. `<button>` for actions, `<a>` for navigation; a link styled as a button is still an `<a>`.
- HDS layered over another design system's stylesheet. Replace it instead — see Converting an existing site to HDS.
- `import … from '@nasa-hds/core'` for components. The package ships CSS, Sass, fonts and the USWDS scripts — there are no JS or React exports to import.

## Components with no HDS theme yet

Card, modal, footer, banner, header, identifier, and nav ship with USWDS default styling only. They work but aren't NASA-branded yet. Don't assume an HDS-themed version exists, and don't fabricate `hds-*` classes for them.

## Writing new markup

When nothing in `references/` covers the case:

1. Start from the closest documented example and extend it.
2. Keep its semantic element. `.hds-btn-primary-arrow` only ever appears on `<a>`; `.usa-accordion__button` only on `<button>`. `class-inventory.md` records the element for every class a documented example uses.
3. Preserve every ARIA attribute from the source. They're there because the example is tested.
4. Use existing classes. An invented `hds-*` class silently does nothing.
5. For something genuinely new, write plain semantic HTML and style it in `@layer site`. Don't add classes to the `hds-` or `usa-` namespaces.

When you copy a documented example unchanged you inherit its axe coverage and its contrast review across all six palettes. When you modify it, that guarantee is yours to maintain — so keep the focus styles, keep the labels meaningful out of context, and use `aria-disabled="true"` rather than `disabled` when a control must stay focusable.

## Reference index

| Area | Files |
| --- | --- |
| Setup | `overview-installation.md`, `overview-getting-started.md`, `overview-introduction.md`, `guides-no-build-environments.md`, `guides-sass-configuration.md`, `guides-react-setup.md` |
| Migration | `guides-existing-uswds-site-guidance.md` |
| Foundations | `foundations-color.md`, `foundations-color-palettes.md`, `foundations-color-contrast-tool.md`, `foundations-typography.md`, `foundations-spacing.md`, `foundations-grid.md`, `foundations-icons.md`, `foundations-accessibility.md`, `foundations-data-visualization.md`, `foundations-data-visualization-palettes.md` |
| Components | `components-<name>-guidance.md` — accordion, blockquote, breadcrumb, button, checkbox, form, icon-button, in-page-navigation, intro-text, link, list, pagination, prose, radio-button, select, side-navigation, site-alert, table, text-input |
| Tokens and standards | `overview-design-tokens.md`, `overview-design-standards.md`, `overview-roadmap.md` |
| Class lookup | `class-inventory.md` |
