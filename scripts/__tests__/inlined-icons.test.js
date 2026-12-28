// components/_inlined-icons.scss holds copies of icons from
// src/assets/img/hds-icons/. A copy that isn't regenerated after an icon
// edit, or is pasted into another Sass file, keeps drawing the old icon.

import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { expect, it } from 'vitest';

import { OUTPUT, render } from '../generate-inlined-icons.mjs';

const scssDir = resolve(import.meta.dirname, '../../src/scss');

it('inlined icons match the icon files', () => {
  expect(readFileSync(OUTPUT, 'utf-8'), 'run `npm run build:icons` and commit the result').toBe(render());
});

it('no other Sass file has an icon pasted into it', () => {
  const pasted = readdirSync(scssDir, { recursive: true })
    .map((file) => join(scssDir, String(file)))
    .filter((file) => file.endsWith('.scss') && file !== OUTPUT)
    .filter((file) =>
      readFileSync(file, 'utf-8')
        .split('\n')
        // The dashed focus rings in _hds-mixins.scss are drawn to size, not copied from an icon.
        .some((line) => line.includes('data:image/svg') && !line.includes('stroke-dasharray')),
    );
  expect(pasted, 'add the icon to ICONS in scripts/generate-inlined-icons.mjs instead').toEqual([]);
});
