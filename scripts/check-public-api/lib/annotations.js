/**
 * Notes on selector lines in public-api.snapshot.txt.
 *
 *   .usa-link--internal # hds-only
 *   .hds-link--internal # deprecated -> .usa-link--internal
 *   .hds-btn--primary # deprecated -> .hds-btn-primary-arrow; with .usa-link--external, use ...
 *
 * `# hds-only` is written by the generator: a usa- class USWDS does not define.
 * `# deprecated -> .new-class` is the one note a person writes, when renaming
 * a class (docs/COMPONENTS.md, "Rename a class"). Anything after "; " is a
 * free-text migration note. The generator keeps a deprecated note while the
 * old selector ships and drops it once the selector is removed.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

export const SELECTOR_SECTION = '## Selectors — HDS Authored';

const NOTE = /^(\.[\w-]+)\s+#\s*(.*)$/;
const DEPRECATED = /^deprecated\s*->\s*\.([\w-]+)(?:\s*;\s*(.+))?$/;

/** Lines of the selector section of a snapshot. */
function selectorLines(snapshot) {
  if (!snapshot.includes(SELECTOR_SECTION)) return [];
  return snapshot.split(SELECTOR_SECTION)[1].split(/^## /m)[0].split('\n');
}

/**
 * Read the notes on a snapshot's selector lines.
 * Throws on a note it does not recognize, so a typo fails loudly.
 * @param {string} snapshot
 * @returns {{hdsOnly: Set<string>, deprecated: Map<string, {use: string, note: string|null}>}}
 */
export function parseAnnotations(snapshot) {
  const hdsOnly = new Set();
  const deprecated = new Map();
  for (const line of selectorLines(snapshot)) {
    if (!line.includes('#')) continue;
    const m = line.trim().match(NOTE);
    if (!m) throw new Error(`public-api.snapshot.txt: cannot read "${line}"`);
    const cls = m[1].slice(1);
    if (m[2] === 'hds-only') {
      hdsOnly.add(cls);
      continue;
    }
    const dep = m[2].match(DEPRECATED);
    if (!dep) {
      throw new Error(
        `public-api.snapshot.txt: "${line}" must end "# deprecated -> .new-class" ` +
          '(optionally followed by "; note") or "# hds-only"',
      );
    }
    deprecated.set(cls, { use: dep[1], note: dep[2]?.trim() || null });
  }
  return { hdsOnly, deprecated };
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
    if (shipped.has(cls) && !shipped.has(use)) {
      throw new Error(`public-api.snapshot.txt: .${cls} is deprecated in favor of .${use}, which does not ship`);
    }
  }
  return selectors.map((selector) => {
    const cls = selector.slice(1);
    const dep = deprecated.get(cls);
    if (dep) return `${selector} # deprecated -> .${dep.use}${dep.note ? `; ${dep.note}` : ''}`;
    if (cls.startsWith('usa-') && !uswdsDefines(cls)) return `${selector} # hds-only`;
    return selector;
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
