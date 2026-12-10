import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { authoredSelectors, originOf } from '../class-inventory.mjs';
import { DEPRECATED, HDS_ONLY, USWDS_RUNTIME } from '../class-status.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), 'utf8');

const shipped = authoredSelectors(read('public-api.snapshot.txt'));
const uswdsCss = read('node_modules/@uswds/uswds/dist/css/uswds.css');
const inUswdsCss = (cls) => new RegExp(`\\.${cls}(?![\\w-])`).test(uswdsCss);
const token = (cls) => new RegExp(`(?<![\\w-])${cls}(?![\\w-])`);

function files(dir, exts) {
  return fs.readdirSync(path.join(repoRoot, dir), { recursive: true }).flatMap((rel) => {
    const full = path.join(dir, String(rel));
    return exts.some((e) => full.endsWith(e)) ? [full] : [];
  });
}

describe('HDS-only usa- classes (docs/COMPONENTS.md "Class naming", rule 5)', () => {
  it('registers every shipped usa- class that USWDS CSS does not define', () => {
    const unregistered = [...shipped].filter(
      (cls) => cls.startsWith('usa-') && !inUswdsCss(cls) && !HDS_ONLY.includes(cls) && !USWDS_RUNTIME.includes(cls),
    );
    // A new HDS-invented usa- class: add it to HDS_ONLY in class-status.mjs and
    // label it HDS-only on its Guidance page. A USWDS class defined only in
    // its JavaScript or templates: add it to USWDS_RUNTIME.
    expect(unregistered).toEqual([]);
  });

  it('lists only classes that ship and that USWDS still does not define', () => {
    for (const cls of HDS_ONLY) {
      expect(shipped.has(cls), `${cls} is not in the API snapshot`).toBe(true);
      // Failing here after a USWDS upgrade means USWDS now ships a class with
      // the same name: reconcile the two before releasing.
      expect(inUswdsCss(cls), `USWDS now defines .${cls}`).toBe(false);
    }
  });
});

describe('deprecated class names (docs/COMPONENTS.md "Rename a class")', () => {
  it('still ships each old name and its replacement', () => {
    for (const [oldName, { use }] of Object.entries(DEPRECATED)) {
      expect(shipped.has(oldName), `.${oldName} was removed; delete its DEPRECATED entry`).toBe(true);
      expect(shipped.has(use), `replacement .${use} is not in the API snapshot`).toBe(true);
    }
  });

  it('keeps deprecated names out of story markup', () => {
    const offenders = [];
    for (const file of files('stories', ['.js', '.jsx'])) {
      const src = read(file);
      for (const oldName of Object.keys(DEPRECATED)) {
        if (token(oldName).test(src)) offenders.push(`${file}: ${oldName}`);
      }
    }
    // MDX prose may name an old class (the "Renamed classes" tables do); only
    // copy-paste markup is checked: class attributes and html code blocks.
    for (const file of files('stories', ['.mdx'])) {
      const src = read(file);
      const markup = [
        ...[...src.matchAll(/\bclass(?:Name)?="([^"]*)"/g)].map((m) => m[1]),
        ...[...src.matchAll(/```html\s*\n([\s\S]*?)```/g)].map((m) => m[1]),
      ].join('\n');
      for (const oldName of Object.keys(DEPRECATED)) {
        if (token(oldName).test(markup)) offenders.push(`${file}: ${oldName}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('class inventory Origin column', () => {
  it('tells each kind of class apart', () => {
    expect(originOf('hds-blockquote', shipped)).toBe('HDS');
    expect(originOf('usa-button', shipped)).toBe('USWDS, restyled by HDS');
    expect(originOf('usa-list--horizontal', shipped)).toBe('HDS-only, not in USWDS');
    expect(originOf('usa-sr-only', shipped)).toBe('USWDS (inherited)');
    expect(originOf('hds-link--internal', shipped)).toBe('Deprecated, removed in v1.0.0: use `.usa-link--internal`');
  });
});
