import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), 'utf8');

// The package list scripts/visual-fingerprint.sh hashes.
const previewPackages = new RegExp(read('scripts/visual-fingerprint.sh').match(/^PREVIEW_PACKAGES='([^']+)'$/m)[1]);

// The patterns of one Dependabot group, read from the YAML text.
function groupPatterns(name) {
  const yml = read('.github/dependabot.yml');
  const block = yml.match(new RegExp(`^ {6}${name}:\\n((?: {8}.*\\n| *#.*\\n)+)`, 'm'));
  if (!block) throw new Error(`.github/dependabot.yml has no "${name}" group`);
  return [...block[1].matchAll(/^ {10}- '([^']+)'$/gm)].map((m) => m[1]);
}
// dependency-name patterns of the npm ignore rules that skip patch releases.
function patchIgnores() {
  const yml = read('.github/dependabot.yml');
  return [...yml.matchAll(/^ {6}- dependency-name: '([^']+)'\n {8}update-types: \[([^\]]*)\]$/gm)]
    .filter((m) => m[2].includes("'version-update:semver-patch'"))
    .map((m) => m[1]);
}
const globToRegExp = (glob) => new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);

const installed = Object.keys(JSON.parse(read('package-lock.json')).packages)
  .filter((key) => /^node_modules\/(@[^/]+\/)?[^/]+$/.test(key))
  .map((key) => key.slice('node_modules/'.length));
const triggering = installed.filter((name) => previewPackages.test(name));

describe('Chromatic-triggering dependency bumps', () => {
  it('finds the Storybook packages and Vite in the lockfile', () => {
    expect(triggering).toContain('storybook');
    expect(triggering).toContain('vite');
  });

  // A package the fingerprint hashes but Dependabot doesn't group arrives in
  // its own PR and spends its own Chromatic build.
  for (const group of ['storybook', 'storybook-security']) {
    it(`are all in the Dependabot "${group}" group`, () => {
      const patterns = groupPatterns(group).map(globToRegExp);
      const ungrouped = triggering.filter((name) => !patterns.some((re) => re.test(name)));
      expect(ungrouped, `add these to the "${group}" group in .github/dependabot.yml`).toEqual([]);
    });
  }

  // Each patch would otherwise spend a build; patches ride in with the next minor.
  it('skip patch releases in Dependabot version updates', () => {
    const patterns = patchIgnores().map(globToRegExp);
    const unignored = triggering.filter((name) => !patterns.some((re) => re.test(name)));
    expect(unignored, 'add a semver-patch ignore rule for these in .github/dependabot.yml').toEqual([]);
  });
});
