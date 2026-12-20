import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { annotateSelectors, canonicalize, parseAnnotations, SELECTOR_SECTION } from '../lib/annotations.js';
import { authoredSelectors, nextMajor, originOf } from '../../lib/class-inventory.mjs';

const repoRoot = path.resolve(import.meta.dirname, '..', '..', '..');
const snapshot = fs.readFileSync(path.join(repoRoot, 'public-api.snapshot.txt'), 'utf-8');
const section = (lines) => `${SELECTOR_SECTION}\n${lines.join('\n')}\n`;
const notInUswds = (cls) => !cls.startsWith('usa-');

describe('snapshot notes: parse', () => {
  it('reads hds-only and deprecated notes, with or without a migration note', () => {
    const notes = parseAnnotations(
      section([
        '.hds-a',
        '.usa-b # hds-only',
        '.hds-old # deprecated -> .hds-new',
        '.hds-c # deprecated->.hds-d; see x',
      ]),
    );
    expect([...notes.hdsOnly]).toEqual(['usa-b']);
    expect(Object.fromEntries(notes.deprecated)).toEqual({
      'hds-old': { use: 'hds-new', note: null },
      'hds-c': { use: 'hds-d', note: 'see x' },
    });
  });

  it('reads a deprecation with no replacement, which must carry a note', () => {
    const notes = parseAnnotations(section(['.usa-x # hds-only # deprecated; nest no lists']));
    expect(notes.deprecated.get('usa-x')).toEqual({ use: null, note: 'nest no lists' });
    expect(() => parseAnnotations(section(['.usa-x # deprecated']))).toThrow(/deprecated; note/);
    expect(canonicalize(section(['.usa-x #deprecated;  nest no lists']))).toBe(
      section(['.usa-x # deprecated; nest no lists']),
    );
  });

  it('rejects a note it does not recognize, instead of skipping it', () => {
    expect(() => parseAnnotations(section(['.hds-old # deprecated → .hds-new']))).toThrow(/deprecated -> \.new-class/);
    expect(() => parseAnnotations(section(['.hds-old # depreciated -> .hds-new']))).toThrow();
    expect(() => parseAnnotations(section(['.hds-old #']))).toThrow();
    expect(() => parseAnnotations(section(['.hds-old # deprecated -> .a # deprecated -> .b']))).toThrow();
  });

  it('reads stacked notes in either order', () => {
    const notes = parseAnnotations(
      section(['.usa-old # hds-only # deprecated -> .usa-new', '.usa-x # deprecated -> .usa-y; a note # hds-only']),
    );
    expect([...notes.hdsOnly]).toEqual(['usa-old', 'usa-x']);
    expect([...notes.deprecated.keys()]).toEqual(['usa-old', 'usa-x']);
  });

  it('compares notes regardless of spacing and order', () => {
    expect(canonicalize(section(['.usa-x  #deprecated->.usa-y;  a note  #  hds-only']))).toBe(
      section(['.usa-x # hds-only # deprecated -> .usa-y; a note']),
    );
  });
});

describe('snapshot notes: generate', () => {
  it('marks usa- classes USWDS does not define as hds-only', () => {
    const uswdsDefines = (cls) => cls === 'usa-link';
    expect(annotateSelectors(['.hds-a', '.usa-link', '.usa-link--internal'], { uswdsDefines })).toEqual([
      '.hds-a',
      '.usa-link',
      '.usa-link--internal # hds-only',
    ]);
  });

  it('keeps deprecated notes while the old name ships, and drops them once it is removed', () => {
    const previous = section(['.hds-gone # deprecated -> .hds-new', '.hds-old # deprecated -> .hds-new; a note']);
    expect(annotateSelectors(['.hds-new', '.hds-old'], { previous, uswdsDefines: notInUswds })).toEqual([
      '.hds-new',
      '.hds-old # deprecated -> .hds-new; a note',
    ]);
  });

  it('keeps a deprecated note on a class it also marks hds-only', () => {
    const previous = section(['.usa-old # deprecated -> .usa-new']);
    expect(annotateSelectors(['.usa-new', '.usa-old'], { previous, uswdsDefines: () => false })).toEqual([
      '.usa-new # hds-only',
      '.usa-old # hds-only # deprecated -> .usa-new',
    ]);
  });

  it('keeps a deprecation with no replacement', () => {
    const previous = section(['.usa-old # deprecated; a note']);
    expect(annotateSelectors(['.usa-old'], { previous, uswdsDefines: () => false })).toEqual([
      '.usa-old # hds-only # deprecated; a note',
    ]);
  });

  it('fails when the replacement does not ship', () => {
    const previous = section(['.hds-old # deprecated -> .hds-typo']);
    expect(() => annotateSelectors(['.hds-old'], { previous, uswdsDefines: notInUswds })).toThrow(/hds-typo/);
  });
});

describe('deprecated class names (docs/COMPONENTS.md "Rename a class")', () => {
  const { deprecated } = parseAnnotations(snapshot);
  const token = (cls) => new RegExp(`(?<![\\w-])${cls}(?![\\w-])`);
  const files = (dir, exts) =>
    fs
      .readdirSync(path.join(repoRoot, dir), { recursive: true })
      .map((rel) => path.join(dir, String(rel)))
      .filter((f) => exts.some((e) => f.endsWith(e)));

  it('are kept out of story markup', () => {
    const offenders = [];
    for (const file of files('stories', ['.js', '.jsx'])) {
      const src = fs.readFileSync(path.join(repoRoot, file), 'utf-8');
      for (const oldName of deprecated.keys()) if (token(oldName).test(src)) offenders.push(`${file}: ${oldName}`);
    }
    // MDX prose may name an old class (the deprecation notes do); only
    // copy-paste markup is checked: class attributes and html code blocks.
    for (const file of files('stories', ['.mdx'])) {
      const src = fs.readFileSync(path.join(repoRoot, file), 'utf-8');
      const markup = [
        ...[...src.matchAll(/\bclass(?:Name)?="([^"]*)"/g)].map((m) => m[1]),
        ...[...src.matchAll(/```html\s*\n([\s\S]*?)```/g)].map((m) => m[1]),
      ].join('\n');
      for (const oldName of deprecated.keys()) if (token(oldName).test(markup)) offenders.push(`${file}: ${oldName}`);
    }
    expect(offenders).toEqual([]);
  });
});

describe('class inventory Origin column', () => {
  it('tells each kind of class apart', () => {
    const authored = authoredSelectors(snapshot);
    const notes = parseAnnotations(snapshot);
    const origin = (cls) => originOf(cls, authored, notes, '1.0.0');
    expect(origin('hds-blockquote')).toBe('HDS');
    expect(origin('usa-button')).toBe('USWDS, restyled by HDS');
    expect(origin('usa-link--internal')).toBe('HDS-only, not in USWDS');
    expect(origin('usa-sr-only')).toBe('USWDS (inherited)');
    expect(origin('hds-link--internal')).toBe('Deprecated, will be removed in v1.0.0: use `.usa-link--internal`');
    expect(origin('hds-btn--primary')).toMatch(
      /^Deprecated, will be removed in v1\.0\.0: use `\.hds-btn-primary-arrow`; with `\.usa-link--external`, use `\.hds-btn-primary-arrow--external`/,
    );
  });

  it('shows the note alone for a class with no replacement', () => {
    const notes = parseAnnotations(section(['.usa-x # deprecated; use .usa-y and utilities']));
    expect(originOf('usa-x', new Set(['usa-x']), notes, '1.0.0')).toBe(
      'Deprecated, will be removed in v1.0.0: use `.usa-y` and utilities',
    );
  });

  it('removes deprecated names at the next major', () => {
    expect(nextMajor('0.11.0')).toBe('1.0.0');
    expect(nextMajor('1.4.2')).toBe('2.0.0');
  });
});
