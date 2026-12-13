/**
 * class-inventory.mjs
 *
 * Builds the HDS Core class inventory: the lookup table that tells an agent
 * which classes exist, so it can rule out an invented one.
 *
 * The table is the union of two sources, because neither alone is complete:
 *   - the HDS-authored selectors in public-api.snapshot.txt (the adopter
 *     contract, including classes that no example happens to use), and
 *   - every hds- or usa- prefixed class in documented example markup, which
 *     catches the inherited USWDS classes the examples depend on (usa-sr-only
 *     is required by the external-link pattern but is not HDS-authored).
 *
 * Each row records where the class comes from, so an agent can tell an hds-
 * class from a USWDS class HDS restyles, an HDS-only class in a usa- namespace
 * (which USWDS documents nowhere), and inherited USWDS. Deprecated names say
 * what replaces them. Both labels come from the notes on the snapshot's
 * selector lines (scripts/check-public-api/lib/annotations.js).
 *
 * Lives here rather than in either generator because the table ships twice:
 * published alongside llms.txt for agents working from the URL, and copied
 * into the Agent Skill payload for agents working offline.
 */

import { SELECTOR_SECTION as SECTION, parseAnnotations } from '../check-public-api/lib/annotations.js';

/** `.a` → `` `.a` `` in free text, so class names render as code. */
const codeClasses = (text) => text.replace(/(?<![\w`])(\.[a-z][\w-]*)/g, '`$1`');

/**
 * The Origin column value for one class.
 * @param {string} cls class name, no leading dot
 * @param {Set<string>} authored HDS-authored selectors
 * @param {ReturnType<typeof parseAnnotations>} notes notes from the snapshot
 * @param {string} removedIn version deprecated names are removed in
 * @returns {string}
 */
export function originOf(cls, authored, notes, removedIn) {
  const dep = notes.deprecated.get(cls);
  if (dep) {
    const uses = [`use \`.${dep.use}\``, dep.note && codeClasses(dep.note)].filter(Boolean).join('; ');
    return `Deprecated, will be removed in v${removedIn}: ${uses}`;
  }
  if (!authored.has(cls)) return 'USWDS (inherited)';
  if (cls.startsWith('hds-')) return 'HDS';
  if (notes.hdsOnly.has(cls)) return 'HDS-only, not in USWDS';
  return 'USWDS, restyled by HDS';
}

/** The next major version: deprecated names are removed there. */
export const nextMajor = (version) => `${Number(version.split('.')[0]) + 1}.0.0`;

/**
 * HDS-authored selectors from the public API snapshot.
 * @param {string} snapshot contents of public-api.snapshot.txt
 * @returns {Set<string>} class names, no leading dot
 */
export function authoredSelectors(snapshot) {
  if (!snapshot.includes(SECTION)) {
    throw new Error(`public-api.snapshot.txt has no "${SECTION}" section; cannot build the inventory.`);
  }
  return new Set(
    [
      ...snapshot
        .split(SECTION)[1]
        .split(/^## /m)[0]
        .matchAll(/^\.([A-Za-z0-9_-]+)(?:\s+#.*)?$/gm),
    ].map((m) => m[1]),
  );
}

/**
 * Every hds-/usa- class that appears in an ```html example block, with the
 * elements it sits on and the pages that document it.
 * @param {{slug: string, body: string}[]} pages
 * @returns {Map<string, {elements: Set<string>, pages: Set<string>}>}
 */
export function classesInExamples(pages) {
  const used = new Map();
  for (const { slug, body } of pages) {
    for (const [, block] of body.matchAll(/```html\s*\n([\s\S]*?)```/g)) {
      for (const [, tag, classAttr] of block.matchAll(/<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*\bclass="([^"]*)"/g)) {
        for (const cls of classAttr.split(/\s+/)) {
          if (!/^(hds|usa)-/.test(cls)) continue;
          if (!used.has(cls)) used.set(cls, { elements: new Set(), pages: new Set() });
          const rec = used.get(cls);
          rec.elements.add(tag.toLowerCase());
          rec.pages.add(slug);
        }
      }
    }
  }
  return used;
}

/**
 * The class names recorded in an inventory page, for validating that markup
 * elsewhere only uses classes that exist.
 * @param {string} markdown a generated inventory page
 * @returns {string[]} class names, no leading dot
 */
export function parseInventoryClasses(markdown) {
  return [...markdown.matchAll(/^\| `\.([A-Za-z0-9_-]+)` \|/gm)].map((m) => m[1]);
}

/**
 * @param {object} opts
 * @param {{slug: string, body: string}[]} opts.pages documentation pages to scan for examples
 * @param {string} opts.snapshot contents of public-api.snapshot.txt
 * @param {string} opts.version package version, for the page header
 * @param {string} opts.generator script path to credit in the do-not-edit comment
 * @param {string} [opts.linkBase] if set, page slugs link to `${linkBase}/<slug>.md`
 * @returns {{markdown: string, classes: string[], stats: object}}
 */
export function buildInventory({ pages, snapshot, version, generator, linkBase }) {
  const authored = authoredSelectors(snapshot);
  const used = classesInExamples(pages);
  const classes = [...new Set([...authored, ...used.keys()])].sort();
  const notes = parseAnnotations(snapshot);
  const removedIn = nextMajor(version);

  const pageRef = (slug) => (linkBase ? `[\`${slug}\`](${linkBase}/${slug}.md)` : `\`${slug}\``);

  const rows = classes.map((cls) => {
    const rec = used.get(cls);
    const elements = rec
      ? [...rec.elements]
          .sort()
          .map((e) => `\`<${e}>\``)
          .join(', ')
      : '—';
    const origin = originOf(cls, authored, notes, removedIn);
    const where = rec
      ? [...rec.pages].sort().slice(0, 2).map(pageRef).join(', ') +
        (rec.pages.size > 2 ? ` +${rec.pages.size - 2}` : '')
      : '— not in an example';
    return `| \`.${cls}\` | ${elements} | ${origin} | ${where} |`;
  });

  const authoredUndocumented = classes.filter((c) => authored.has(c) && !used.has(c));
  const inheritedUsed = classes.filter((c) => !authored.has(c) && used.has(c));

  const markdown = `<!-- Generated by ${generator}. Do not edit directly. -->
<!-- Source: public-api.snapshot.txt + the example markup on the documentation pages -->

# HDS Core class inventory

Every class HDS Core ships that an agent may need, for \`@nasa-hds/core\` v${version}.

This table is the union of two sources, because neither is complete on its own:

- **${authored.size} HDS-authored selectors** from \`public-api.snapshot.txt\`, the enforced adopter
  contract. ${authoredUndocumented.length} of them appear in no documented example, so their
  element column reads \`—\`; they still exist in the shipped CSS.
- **${inheritedUsed.length} inherited USWDS classes** that documented example markup depends on.
  These are not HDS-authored and will never appear in the snapshot, but the examples do not work
  without them — \`.usa-sr-only\` is required by the external-link pattern, for instance.

The **Origin** column says where each class comes from:

- \`HDS\`: an HDS Core component or utility, part of the versioned public API.
- \`USWDS, restyled by HDS\`: a USWDS class HDS restyles. The USWDS documentation describes it,
  but HDS's guidance page wins where they differ.
- \`HDS-only, not in USWDS\`: a class HDS added to a USWDS component's namespace. Despite the
  \`usa-\` prefix, the USWDS documentation does not describe it.
- \`USWDS (inherited)\`: a USWDS class HDS does not restyle, which ships inside \`hds.min.css\` and
  is used by HDS's own examples.
- \`Deprecated\`: an old name that still works but is being removed. Write the replacement it
  names, never the deprecated class.

Two things this table does **not** record: whether a class is prohibited by HDS conventions (the
\`.usa-button--accent-*\` variants render but are not part of the HDS color system) and whether a
component needs USWDS JavaScript. See the component guidance pages for both.

A class absent from this table is not part of HDS Core's surface. Inventing one is silent: it will
not error, it just will not style.

| Class | Element(s) | Origin | Documented in |
| --- | --- | --- | --- |
${rows.join('\n')}
`;

  return {
    markdown,
    classes,
    stats: {
      total: classes.length,
      authored: authored.size,
      authoredUndocumented: authoredUndocumented.length,
      inheritedUsed: inheritedUsed.length,
    },
  };
}
