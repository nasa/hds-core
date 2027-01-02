/**
 * Extract the subpaths adopters can import, from package.json text.
 * Returns a sorted array of `exports` keys, e.g. './css'.
 */
export function extractExports(packageJson) {
  return Object.keys(JSON.parse(packageJson).exports).sort();
}

/**
 * Extract the icon IDs in the HDS sprite, from its SVG text.
 * Returns a sorted array of references as written in markup, e.g.
 * 'hds-sprite.svg#close'.
 */
export function extractIconIds(sprite) {
  return [...sprite.matchAll(/<symbol\b[^>]*\sid="([^"]+)"/g)].map(([, id]) => `hds-sprite.svg#${id}`).sort();
}
