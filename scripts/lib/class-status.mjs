/**
 * class-status.mjs
 *
 * Reads two class labels from the comment header of each SCSS partial in
 * src/scss, so the labels live in the file a contributor is already editing:
 *
 *   // HDS-ONLY CLASSES (not in USWDS)
 *   //   .usa-link--internal
 *
 *   // DEPRECATED NAMES (will be removed in v1.0.0)
 *   //   .hds-link--internal → .usa-link--internal
 *
 * Nothing is recorded here. To label a class, edit the SCSS header; see
 * docs/COMPONENTS.md, "Class naming" and "Rename a class". The class
 * inventory and scripts/lib/__tests__/class-status.test.js read the result.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCSS_DIR = 'src/scss';

const HDS_ONLY_HEADING = /^\/\/ HDS-ONLY CLASSES\b/;
const DEPRECATED_HEADING = /^\/\/ DEPRECATED NAMES \(will be removed in v(\d+\.\d+\.\d+)\)/;
const LISTED_LINE = /^\/\/ {3}(\S.*)$/;

/** `.a--{x,y}` → [`.a--x`, `.a--y`]; anything else unchanged. */
function expandBraces(text) {
  const m = text.match(/^(.*)\{([^}]+)\}(.*)$/);
  return m ? m[2].split(',').flatMap((part) => expandBraces(`${m[1]}${part.trim()}${m[3]}`)) : [text];
}

/** Leading comment lines of an SCSS file. */
function headerLines(src) {
  const lines = [];
  for (const line of src.split('\n')) {
    if (!line.startsWith('//')) break;
    lines.push(line.trimEnd());
  }
  return lines;
}

/**
 * Parse one SCSS header.
 * @param {string} src SCSS source
 * @param {string} file path for error messages
 */
export function parseHeader(src, file = '<scss>') {
  const hdsOnly = [];
  const deprecated = [];
  let section = null;
  let removedIn = null;
  for (const line of headerLines(src)) {
    const dep = line.match(DEPRECATED_HEADING);
    if (dep) {
      section = 'deprecated';
      removedIn = dep[1];
      continue;
    }
    if (HDS_ONLY_HEADING.test(line)) {
      section = 'hds-only';
      continue;
    }
    const listed = line.match(LISTED_LINE);
    if (!section || !listed) {
      section = null;
      continue;
    }
    if (section === 'hds-only') {
      const cls = listed[1].match(/^\.([\w-]+)$/);
      if (!cls) throw new Error(`${file}: HDS-ONLY CLASSES line must be one class, got "${listed[1]}"`);
      hdsOnly.push(cls[1]);
    } else {
      const pair = listed[1].match(/^(\S+)\s+→\s+\.([\w{},-]+)$/);
      if (!pair) throw new Error(`${file}: DEPRECATED NAMES line must read ".old → .new", got "${listed[1]}"`);
      const olds = expandBraces(pair[1]);
      const news = expandBraces(pair[2]);
      if (olds.length !== news.length) throw new Error(`${file}: brace lists differ in length in "${listed[1]}"`);
      olds.forEach((oldSelector, i) => {
        // A compound old selector (.a.b) is a usage note on its first class.
        const [first, ...with_] = oldSelector.replace(/^\./, '').split('.');
        deprecated.push({ old: first, with: with_, use: news[i], removedIn, file });
      });
    }
  }
  return { hdsOnly, deprecated };
}

/**
 * Labels from every SCSS header in src/scss.
 * @returns {{hdsOnly: Map<string, string>, deprecated: Map<string, {use: string, removedIn: string, file: string, notes: string[]}>}}
 *   hdsOnly maps class → file; deprecated maps old class → its replacement.
 */
export function readClassStatus(root = repoRoot) {
  const hdsOnly = new Map();
  const deprecated = new Map();
  const dir = path.join(root, SCSS_DIR);
  for (const rel of fs.readdirSync(dir, { recursive: true }).map(String).sort()) {
    if (!rel.endsWith('.scss')) continue;
    const file = path.join(SCSS_DIR, rel);
    const parsed = parseHeader(fs.readFileSync(path.join(root, file), 'utf8'), file);
    for (const cls of parsed.hdsOnly) hdsOnly.set(cls, file);
    for (const d of parsed.deprecated) {
      if (d.with.length) {
        const entry = deprecated.get(d.old);
        const note = `with \`.${d.with.join('.')}\`, use \`.${d.use}\``;
        if (entry) entry.notes.push(note);
        else deprecated.set(d.old, { use: null, removedIn: d.removedIn, file, notes: [note] });
      } else {
        const entry = deprecated.get(d.old);
        if (entry) Object.assign(entry, { use: d.use, removedIn: d.removedIn, file });
        else deprecated.set(d.old, { use: d.use, removedIn: d.removedIn, file, notes: [] });
      }
    }
  }
  return { hdsOnly, deprecated };
}
