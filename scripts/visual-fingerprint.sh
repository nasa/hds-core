#!/bin/bash
# Prints one stable hash over everything a Chromatic snapshot can see.
# Requires a build first. CI uses it in detect-visual-change and chromatic
# (.github/workflows/ci.yml).
#
# Inputs: compiled CSS (via css-output-hash.sh, version stamp stripped),
# dist/js and dist/assets, tracked story sources and Storybook config,
# excluding .mdx/.md docs pages, and the locked versions of the packages
# that build and render the Storybook preview (PREVIEW_PACKAGES below).
#
# Full versions, so no bump reaches main without Chromatic. To keep that
# affordable, .github/dependabot.yml groups these packages into one PR and
# skips their patch releases (they arrive with the next minor). Keep the
# lists in step; scripts/__tests__/visual-fingerprint.test.js checks them.
#
# Usage: visual-fingerprint.sh [repo-root]   (default: this script's repo)
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "${1:-$SCRIPT_DIR/..}"

# Packages whose upgrade can change a snapshot with no change to our own
# files: Storybook and its addons render the preview, Vite builds it.
PREVIEW_PACKAGES='^(storybook|@storybook/[^/]+|storybook-addon-[^/]+|storybook-design-token|@chromatic-com/[^/]+|vite)$'

# shasum (not sha256sum) for macOS. Its mode marker (' ' vs '*') differs by
# OS, so sed strips it. Paths stay in the hash so renames count.
hash_files() {
  xargs -0 shasum -a 256 | sed -E 's/^([0-9a-f]+) [ *]/\1  /'
}

{
  printf '%s  compiled-css\n' "$(bash "$SCRIPT_DIR/css-output-hash.sh")"
  find dist/js dist/assets -type f -print0 | LC_ALL=C sort -z | hash_files
  git ls-files -z -- stories .storybook ':!*.mdx' ':!*.md' | LC_ALL=C sort -z | hash_files
  # Top-level installs only (node_modules/<name>), one "name@version" per line.
  PREVIEW_PACKAGES="$PREVIEW_PACKAGES" node -e '
    const re = new RegExp(process.env.PREVIEW_PACKAGES);
    const { packages } = require(require("path").resolve("package-lock.json"));
    for (const [key, { version }] of Object.entries(packages)) {
      const name = key.replace(/^node_modules\//, "");
      if (key.startsWith("node_modules/") && re.test(name)) console.log(`${name}@${version}`);
    }
  ' | LC_ALL=C sort
} | shasum -a 256 | cut -d' ' -f1
