// ============================================================
// Lab story helpers — @nasa-hds/core
// ============================================================
// Shared parameters and layout helpers for `stories/lab/`. See the
// README there.
//
// No tags here: Storybook's indexer can't read tags from an import,
// so each story writes `tags: ['!dev', '!test']` itself.
// ============================================================

import { paletteA11yParams, paletteRender, pseudoParams } from '../helpers/paletteTests';

export { paletteRender };

const palettes = ['white', 'light', 'midtone', 'dark', 'blue', 'black'];

/**
 * `paletteRender` for markup with ids. It passes the palette name to
 * `renderFn`, so each of the six copies can build unique ids; repeated
 * ids fail axe and make USWDS JS wire every copy to the first.
 *
 * @param {(palette: string) => string} renderFn
 */
export const labPaletteRender = (renderFn) => () =>
  palettes.map((p) => `<div class="hds-palette-${p}" style="padding: 2rem;">${renderFn(p)}</div>`).join('\n');

/**
 * Every lab story: no Chromatic snapshot (repeats the global default,
 * so promoting a file means changing one place), and axe results shown
 * in the panel without failing CI.
 */
export const labParams = {
  chromatic: { disableSnapshot: true },
  a11y: { test: 'todo' },
};

/** `paletteA11yParams` without the snapshot. */
export const labPaletteParams = {
  ...labParams,
  a11y: { ...paletteA11yParams.a11y, test: 'todo' },
};

/** With the hover pseudo-state. */
export const labPaletteHoverParams = {
  ...labPaletteParams,
  ...pseudoParams.hover,
};

// --- Layout ---

export const label = (text) => `<span class="hds-overline">${text}</span>`;

export const stack = (items) => `
  <div style="display: flex; flex-direction: column; gap: 2rem;">
    ${items.join('\n')}
  </div>`;

export const block = (labelText, content) => `
  <div>
    ${label(labelText)}
    <div style="margin-top: 0.5rem;">${content}</div>
  </div>`;

/**
 * `disabled` or `aria-disabled="true"`, the two forms USWDS documents.
 *
 * @param {'' | 'disabled' | 'aria-disabled'} state
 */
export const disabledAttr = (state) =>
  ({ disabled: ' disabled', 'aria-disabled': ' aria-disabled="true"' })[state] || '';
