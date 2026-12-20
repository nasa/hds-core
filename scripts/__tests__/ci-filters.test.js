import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), 'utf8');

// Paths listed under one paths-filter key in ci.yml, read from the YAML text.
function filterPaths(name) {
  const block = read('.github/workflows/ci.yml').match(new RegExp(`^ {12}${name}:\\n((?: {14}- .*\\n)+)`, 'm'));
  if (!block) throw new Error(`.github/workflows/ci.yml has no "${name}" path filter`);
  return [...block[1].matchAll(/^ {14}- '([^']+)'$/gm)].map((m) => m[1]);
}

// Repo files the About pages pull in with `import x from '…/X.md?raw'`.
const mdxFiles = fs
  .readdirSync(path.join(repoRoot, 'stories'), { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.mdx'));
const rawImports = mdxFiles.flatMap((rel) => {
  const file = path.join('stories', rel);
  return [...read(file).matchAll(/^import\s+\w+\s+from\s+'([^']+\.md)\?raw';/gm)].map((m) =>
    path
      .relative(repoRoot, path.resolve(repoRoot, path.dirname(file), m[1]))
      .split(path.sep)
      .join('/'),
  );
});

describe('CI path filters', () => {
  it('find the About pages', () => {
    expect(rawImports).toContain('CONTRIBUTING.md');
  });

  // Those files are docs pages, llms.txt pages, and Agent Skill references.
  // Unlisted, an edit to one skips the Storybook build and check:skill, and
  // the stale copy fails some later, unrelated PR.
  it('list every Markdown file an About page imports under about_pages', () => {
    const listed = new Set(filterPaths('about_pages'));
    const missing = [...new Set(rawImports)].filter((f) => !listed.has(f));
    expect(missing, 'add these to the about_pages filter in .github/workflows/ci.yml').toEqual([]);
  });
});
