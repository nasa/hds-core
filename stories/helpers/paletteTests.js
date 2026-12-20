const palettes = ['white', 'light', 'midtone', 'dark', 'blue', 'black'];

export const paletteA11yParams = {
  chromatic: { disableSnapshot: false },
  a11y: {
    config: {
      rules: [
        { id: 'landmark-unique', enabled: false },
        { id: 'landmark-no-duplicate-banner', enabled: false },
        { id: 'landmark-no-duplicate-contentinfo', enabled: false },
        { id: 'landmark-no-duplicate-main', enabled: false },
      ],
    },
  },
};

export const pseudoParams = {
  // Hover states now transition in over the blink duration, so Chromatic can
  // catch a half-finished colour if it snapshots immediately. The delay covers
  // the longest hover transition with room to spare. The chromatic block also
  // repeats disableSnapshot because story files spread this after
  // paletteA11yParams, and the spread replaces the whole object.
  hover: {
    pseudo: { hover: true },
    chromatic: { disableSnapshot: false, delay: 600 },
  },
  focusVisible: { pseudo: { focusVisible: true } },
};

// Renders the story once per palette. Each copy gets its own ids and form
// names (suffixed with the palette), so the copies don't interfere: shared
// radio names made all six copies one radio group, so only the last copy
// showed its selected radios, and shared ids pointed every label and ARIA
// reference at the first copy.
export function paletteRender(renderFn) {
  return () =>
    palettes
      .map((p) => `<div class="hds-palette-${p}" style="padding: 2rem;">${uniqueIds(renderFn(), p)}</div>`)
      .join('\n');
}

// Attributes that hold one id, or a space-separated list of ids.
const ID_REFS = ['for', 'aria-controls', 'aria-describedby', 'aria-labelledby'];

export function uniqueIds(html, suffix) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const ref = (value) =>
    value
      .split(/\s+/)
      .map((id) => (ids.has(id) ? `${id}-${suffix}` : id))
      .join(' ');

  return html
    .replace(/(\sid=")([^"]+)"/g, (_, attr, id) => `${attr}${id}-${suffix}"`)
    .replace(/(\sname=")([^"]+)"/g, (_, attr, name) => `${attr}${name}-${suffix}"`)
    .replace(new RegExp(`(\\s(?:${ID_REFS.join('|')})=")([^"]+)"`, 'g'), (_, attr, value) => `${attr}${ref(value)}"`)
    .replace(/(\shref="#)([^"]+)"/g, (match, attr, id) => (ids.has(id) ? `${attr}${id}-${suffix}"` : match));
}
