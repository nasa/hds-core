import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { authoredSelectors, originOf } from '../class-inventory.mjs';
import { parseHeader, readClassStatus } from '../class-status.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), 'utf8');

const shipped = authoredSelectors(read('public-api.snapshot.txt'));
const status = readClassStatus();
const token = (cls) => new RegExp(`(?<![\\w-])${cls}(?![\\w-])`);

function files(dir, exts) {
  return fs.readdirSync(path.join(repoRoot, dir), { recursive: true }).flatMap((rel) => {
    const full = path.join(dir, String(rel));
    return exts.some((e) => full.endsWith(e)) ? [full] : [];
  });
}

// What USWDS defines: its CSS, plus the classes its JavaScript and templates
// add at runtime. JavaScript builds names from parts (`${PREFIX}-in-page-nav`
// then `__link`), so a JS file that names the block and the part counts.
const USWDS = 'node_modules/@uswds/uswds';
const uswdsCss = read(`${USWDS}/dist/css/uswds.css`);
const uswdsSources = files(`${USWDS}/packages`, ['.js', '.twig'])
  .filter((f) => f.includes(`${path.sep}src${path.sep}`) && !f.includes(`${path.sep}test${path.sep}`))
  .filter((f) => !f.endsWith('.stories.js'))
  .map(read);
function uswdsDefines(cls) {
  if (token(`\\.${cls}`).test(uswdsCss)) return true;
  if (uswdsSources.some((src) => token(cls).test(src))) return true;
  const m = cls.match(/^usa-(.+?)((?:__|--)[\w-]+)$/);
  return Boolean(m) && uswdsSources.some((src) => src.includes(`\${PREFIX}-${m[1]}\``) && src.includes(`${m[2]}\``));
}

// Which SCSS file defines a class, for failure messages.
const scssFiles = files('src/scss', ['.scss']);
const definedIn = (cls) => scssFiles.find((f) => token(`\\.${cls}`).test(read(f))) ?? 'src/scss';

describe('HDS-only usa- classes (docs/COMPONENTS.md "Class naming")', () => {
  it('are labeled in the SCSS header of the file that defines them', () => {
    const unlabeled = [...shipped]
      .filter((cls) => cls.startsWith('usa-') && !uswdsDefines(cls) && !status.hdsOnly.has(cls))
      .map((cls) => `${cls}: add it under "// HDS-ONLY CLASSES (not in USWDS)" in ${definedIn(cls)}`);
    expect(unlabeled).toEqual([]);
  });

  it('are still shipped, and USWDS still does not define them', () => {
    for (const [cls, file] of status.hdsOnly) {
      expect(shipped.has(cls), `${cls} no longer ships; remove it from the header of ${file}`).toBe(true);
      // After a USWDS upgrade: USWDS now has a class with the same name.
      // Reconcile the two before releasing.
      expect(uswdsDefines(cls), `USWDS now defines .${cls} (labeled HDS-only in ${file})`).toBe(false);
    }
  });
});

describe('deprecated class names (docs/COMPONENTS.md "Rename a class")', () => {
  it('still ship, alongside their replacements', () => {
    for (const [oldName, { use, file }] of status.deprecated) {
      expect(shipped.has(oldName), `.${oldName} was removed; delete its line from the header of ${file}`).toBe(true);
      if (use) expect(shipped.has(use), `replacement .${use} (header of ${file}) does not ship`).toBe(true);
    }
  });

  it('are kept out of story markup', () => {
    const offenders = [];
    for (const file of files('stories', ['.js', '.jsx'])) {
      const src = read(file);
      for (const oldName of status.deprecated.keys()) {
        if (token(oldName).test(src)) offenders.push(`${file}: ${oldName}`);
      }
    }
    // MDX prose may name an old class (the deprecation notes do); only
    // copy-paste markup is checked: class attributes and html code blocks.
    for (const file of files('stories', ['.mdx'])) {
      const src = read(file);
      const markup = [
        ...[...src.matchAll(/\bclass(?:Name)?="([^"]*)"/g)].map((m) => m[1]),
        ...[...src.matchAll(/```html\s*\n([\s\S]*?)```/g)].map((m) => m[1]),
      ].join('\n');
      for (const oldName of status.deprecated.keys()) {
        if (token(oldName).test(markup)) offenders.push(`${file}: ${oldName}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('SCSS header labels', () => {
  it('parse the documented format', () => {
    const header = [
      '// HDS-ONLY CLASSES (not in USWDS)',
      '//   .usa-x--y',
      '//',
      '// DEPRECATED NAMES (will be removed in v1.0.0)',
      '//   .hds-a--{s,m} → .hds-b--{s,m}',
      '//   .hds-a.usa-c → .hds-b--c',
      '// Unrelated prose ends a block.',
      '//   .not-a-label',
      '.rule {}',
    ].join('\n');
    expect(parseHeader(header)).toEqual({
      hdsOnly: ['usa-x--y'],
      deprecated: [
        { old: 'hds-a--s', with: [], use: 'hds-b--s', removedIn: '1.0.0', file: '<scss>' },
        { old: 'hds-a--m', with: [], use: 'hds-b--m', removedIn: '1.0.0', file: '<scss>' },
        { old: 'hds-a', with: ['usa-c'], use: 'hds-b--c', removedIn: '1.0.0', file: '<scss>' },
      ],
    });
  });

  it('reject a malformed line instead of skipping it', () => {
    expect(() => parseHeader('// DEPRECATED NAMES (will be removed in v1.0.0)\n//   .old -> .new')).toThrow(
      /must read ".old → .new"/,
    );
  });
});

describe('class inventory Origin column', () => {
  it('tells each kind of class apart', () => {
    expect(originOf('hds-blockquote', shipped, status)).toBe('HDS');
    expect(originOf('usa-button', shipped, status)).toBe('USWDS, restyled by HDS');
    expect(originOf('usa-list--horizontal', shipped, status)).toBe('HDS-only, not in USWDS');
    expect(originOf('usa-sr-only', shipped, status)).toBe('USWDS (inherited)');
    expect(originOf('hds-link--internal', shipped, status)).toBe(
      'Deprecated, will be removed in v1.0.0: use `.usa-link--internal`',
    );
    expect(originOf('hds-btn--primary', shipped, status)).toBe(
      'Deprecated, will be removed in v1.0.0: use `.hds-btn-primary-arrow`; with `.usa-link--external`, use `.hds-btn-primary-arrow--external`',
    );
  });
});
