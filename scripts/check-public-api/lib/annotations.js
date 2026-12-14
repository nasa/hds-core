/**
 * Notes on selector lines in public-api.snapshot.txt.
 *
 *   .usa-link--internal # hds-only
 *   .hds-link--internal # deprecated -> .usa-link--internal
 *   .hds-btn--primary # deprecated -> .hds-btn-primary-arrow; with .usa-link--external, use ...
 *   .usa-old--name # hds-only # deprecated -> .usa-new--name
 *   .usa-unused # hds-only # deprecated; no replacement, see the List guide
 *
 * `# hds-only` is written by the generator: a usa- class USWDS does not define.
 * `# deprecated -> .new-class` is the one note a person writes, when renaming
 * a class (docs/COMPONENTS.md, "Rename a class"). A class deprecated with no
 * replacement drops the arrow and must carry a note: `# deprecated; note`.
 * Anything after "; " is a free-text migration note, which may not contain "#". The two notes stack on
 * one line, in either order. The generator keeps a deprecated note while the
 * old selector ships and drops it once the selector is removed.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

export const SELECTOR_SECTION = '## Selectors — HDS Authored';

const DEPRECATED = /^deprecated(?:\s*->\s*\.([\w-]+)(?:\s*;\s*(.+))?|\s*;\s*(.+))$/;

/** Lines of the selector section of a snapshot. */
function selectorLines(snapshot) {
  if (!snapshot.includes(SELECTOR_SECTION)) return [];
  return snapshot.split(SELECTOR_SECTION)[1].split(/^## /m)[0].split('\n');
}

/**
 * Read one selector line.
 * Throws on a note it does not recognize, so a typo fails loudly.
 * @param {string} line
 * @returns {{selector: string, hdsOnly: boolean, deprecated: {use: string|null, note: string|null}|null}|null}
 */
export function parseLine(line) {
  const [head, ...notes] = line.trim().split('#');
  const selector = head.trim();
  if (!/^\.[\w-]+$/.test(selector)) return null;
  const parsed = { selector, hdsOnly: false, deprecated: null };
  for (const raw of notes) {
    const note = raw.trim();
    const dep = note.match(DEPRECATED);
    if (note === 'hds-only' && !parsed.hdsOnly) parsed.hdsOnly = true;
    else if (dep && !parsed.deprecated)
      parsed.deprecated = { use: dep[1] ?? null, note: (dep[2] ?? dep[3])?.trim() || null };
    else {
      throw new Error(
        `public-api.snapshot.txt: cannot read "${line.trim()}". A note is "# hds-only" (generated) or ` +
          '"# deprecated -> .new-class", optionally followed by "; note" without a "#", ' +
          'or "# deprecated; note" for a class with no replacement',
      );
    }
  }
  return parsed;
}

/** A selector line written the way the generator writes it. */
export function renderLine({ selector, hdsOnly, deprecated }) {
  let line = selector;
  if (hdsOnly) line += ' # hds-only';
  if (deprecated) {
    line += ' # deprecated';
    if (deprecated.use) line += ` -> .${deprecated.use}`;
    if (deprecated.note) line += `; ${deprecated.note}`;
  }
  return line;
}

/**
 * Read the notes on a snapshot's selector lines.
 * @param {string} snapshot
 * @returns {{hdsOnly: Set<string>, deprecated: Map<string, {use: string|null, note: string|null}>}}
 */
export function parseAnnotations(snapshot) {
  const hdsOnly = new Set();
  const deprecated = new Map();
  for (const line of selectorLines(snapshot)) {
    const parsed = parseLine(line);
    if (!parsed) continue;
    const cls = parsed.selector.slice(1);
    if (parsed.hdsOnly) hdsOnly.add(cls);
    if (parsed.deprecated) deprecated.set(cls, parsed.deprecated);
  }
  return { hdsOnly, deprecated };
}

/**
 * A snapshot with its selector lines rewritten the way the generator writes
 * them, so the check ignores how a person spaced or ordered a note.
 * @param {string} snapshot
 */
export function canonicalize(snapshot) {
  return snapshot
    .split('\n')
    .map((line) => {
      const parsed = line.startsWith('.') ? parseLine(line) : null;
      return parsed ? renderLine(parsed) : line;
    })
    .join('\n');
}

/**
 * Annotate a sorted selector list.
 * @param {string[]} selectors e.g. ['.usa-link--internal']
 * @param {{previous?: string, uswdsDefines: (cls: string) => boolean}} options
 *   previous: the committed snapshot, whose deprecated notes carry over
 * @returns {string[]} selector lines
 */
export function annotateSelectors(selectors, { previous = '', uswdsDefines }) {
  const { deprecated } = parseAnnotations(previous);
  const shipped = new Set(selectors.map((s) => s.slice(1)));
  for (const [cls, { use }] of deprecated) {
    if (use && shipped.has(cls) && !shipped.has(use)) {
      throw new Error(`public-api.snapshot.txt: .${cls} is deprecated in favor of .${use}, which does not ship`);
    }
  }
  return selectors.map((selector) => {
    const cls = selector.slice(1);
    return renderLine({
      selector,
      hdsOnly: cls.startsWith('usa-') && !uswdsDefines(cls),
      deprecated: deprecated.get(cls) ?? null,
    });
  });
}

/**
 * Whether USWDS defines a class: in its CSS, or added by its JavaScript or
 * templates at runtime. JavaScript builds names from parts
 * (`${PREFIX}-in-page-nav` then `__link`), so a file that names both counts.
 * @param {string} root repository root
 * @returns {(cls: string) => boolean}
 */
export function uswdsLookup(root) {
  const uswds = resolve(root, 'node_modules/@uswds/uswds');
  const css = readFileSync(join(uswds, 'dist/css/uswds.css'), 'utf-8');
  const sources = readdirSync(join(uswds, 'packages'), { recursive: true })
    .map(String)
    .filter((f) => /\.(js|twig)$/.test(f) && !f.endsWith('.stories.js'))
    .filter((f) => f.includes(`${sep}src${sep}`) && !f.includes(`${sep}test${sep}`))
    .map((f) => readFileSync(join(uswds, 'packages', f), 'utf-8'));
  const token = (text) => new RegExp(`(?<![\\w-])${text}(?![\\w-])`);
  return (cls) => {
    if (token(`\\.${cls}`).test(css)) return true;
    if (sources.some((src) => token(cls).test(src))) return true;
    const m = cls.match(/^usa-(.+?)((?:__|--)[\w-]+)$/);
    return Boolean(m) && sources.some((src) => src.includes(`\${PREFIX}-${m[1]}\``) && src.includes(`${m[2]}\``));
  };
}
