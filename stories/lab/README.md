# Lab stories: unstyled USWDS baseline

One hidden story file for each USWDS component HDS Core has not themed, rendered under the compiled HDS CSS as it ships today. They are a triage baseline, not documentation: [`docs/UNSTYLED-USWDS-INVENTORY.md`](../../docs/UNSTYLED-USWDS-INVENTORY.md) records what each one gets right and wrong, and when a component is themed its stories are promoted rather than rewritten.

A component is here if it is on the [USWDS components list](https://designsystem.digital.gov/components/overview/), has markup of its own, and no rule in `src/scss/components/` targets its classes. Components with an entry in `base/_palettes.scss` count: those are surface bridges, not theming.

`labHelpers.js` holds the shared parameters and layout helpers. There is no MDX; guidance pages are written when theming lands.

## Why they are hidden

Every export is tagged `tags: ['!dev', '!test']`:

| Tag | Effect |
| --- | --- |
| `!dev` | Out of the sidebar, so nobody mistakes an unthemed component for a documented one. Still reachable by URL and by `<Canvas of={} />`. |
| `!test` | Out of the Vitest axe run, so known defects don't fail CI before anyone has scheduled the work. |

Chromatic snapshots are off too (`labParams`). Tags have to be literal arrays on each export ([DOCUMENTATION.md → "Sidebar variants model"](../../docs/DOCUMENTATION.md#sidebar-variants-model)).

## Viewing a lab story

Every component's All Variants story is on Guides → Existing USWDS Site → Unstyled Components (`stories/guides/USWDSUnstyled.mdx`). `SKIP_DOCS` in `scripts/generate-llms.mjs` keeps that page out of `llms.txt` and the Agent Skill, so agents don't copy unthemed markup as HDS markup.

To open one story, use its URL, such as `?path=/story/components-card--all-variants`. To list every lab story in the sidebar, temporarily run:

```sh
sed -i "s/tags: \['!dev', '!test'\]/tags: ['!test']/" stories/lab/*.stories.js
```

## USWDS JavaScript

Components that build markup in `init()` list it in `parameters.uswds`, for example `uswds: ['comboBox']`. See [DOCUMENTATION.md → "USWDS JS-dependent components"](../../docs/DOCUMENTATION.md#uswds-js-dependent-components).

## Promoting a component

When HDS styling lands:

1. `git mv stories/lab/{Name}.stories.js stories/components/`
2. Remove `'!dev', '!test'` from every export, keeping `'!dev'` where `docs/DOCUMENTATION.md` asks for it (palette tests, guidance embeds).
3. Replace `labParams` and `labPaletteParams` with `paletteA11yParams` and `pseudoParams` from `stories/helpers/paletteTests.js`, which turn snapshots on and make axe blocking.
4. Add focus tests. Lab stories have none, since there is no HDS focus treatment to capture yet.
5. Write `{Name}.mdx` to the Component Guidance structure in `docs/DOCUMENTATION.md`.
6. Remove the component's surface bridge from `base/_palettes.scss` and `docs/ARCHITECTURE.md`, if it has one.
7. Delete the component's inventory entry, and its section and import in `stories/guides/USWDSUnstyled.mdx`. Step 1 breaks that import, so the build fails until you do.

Lab titles are already the final `Components/{Name}`, so story IDs don't change when the file moves. A second story file for the same component fails the build with duplicate IDs.
