// Shared by the forced-colors tests: compiles the full HDS stylesheet from
// source, the same way the build does, once per test file.

import { resolve } from 'node:path';

import { compile } from 'sass';

export const root = resolve(import.meta.dirname, '..', '..', '..');

let css;

export function compileHds() {
  css ??= compile(resolve(root, 'src/scss/hds.scss'), {
    loadPaths: [resolve(root, 'node_modules/@uswds/uswds/packages'), resolve(root, 'src/scss')],
    quietDeps: true,
  }).css;
  return css;
}
