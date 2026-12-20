#!/usr/bin/env node
/**
 * generate-docs-meta.mjs
 *
 * Generates stories/docs-meta.json — a build-time manifest mapping each MDX
 * file to its last-commit metadata. Used by the Storybook docs footer to
 * satisfy NAII 2800.2 §14.2 (Page Editor) and §14.3 (Last Updated date).
 *
 * Output per file:
 *   date           "June 4, 2026"     — NAII 14.3 display format
 *   dateISO        "2026-06-04"       — for <time datetime="...">
 *   authorName     "Abby Bowman"      — the page editor (see below), from
 *                                       git %aN (honors .mailmap)
 *   githubUsername "abbybowman"       — resolved from noreply email or
 *                                       GITHUB_USERNAMES fallback map
 *
 * Page editor: the author of the file's last commit, unless an automated
 * author wrote it (Claude, or a GitHub [bot] account). Then it is the
 * person who merged that commit into main (the author of the merge commit
 * GitHub records for the PR), or failing that the file's most recent human
 * author. Last Updated stays the date of the last commit.
 *
 * Note: authorEmail is intentionally excluded from the manifest.
 * docs-meta.json is bundled into the public Storybook static build —
 * email addresses must not be included.
 *
 * Runs automatically before npm run dev and npm run build-storybook
 * via the docs:meta script entry in package.json.
 *
 * ⚠️  Requires full git history for accurate dates.
 * - Local dev: works as long as the repo is a full (non-shallow) clone.
 * - GitHub Pages deploy: the checkout step MUST set fetch-depth: 0.
 *   When the Pages deploy workflow is added (roadmap §2), include:
 *
 *     - uses: actions/checkout@v6
 *       with:
 *         fetch-depth: 0
 *
 *   Without this, shallow clones show the deployment date for all files
 *   rather than each file's actual last-edit date.
 */

import { execFileSync } from 'child_process';
import { writeFileSync, readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, resolve, dirname, relative } from 'path';
import { pathToFileURL } from 'url';

// ─── GitHub username fallback map ─────────────────────────────────────────────
// Contributors who commit locally with a real email address (rather than
// GitHub's noreply format) won't resolve automatically from the email pattern.
// Add them here so their names still link to their GitHub profiles.
//
// Contributors using GitHub's web editor, or whose git client is configured
// to use the GitHub noreply email, resolve automatically without an entry here.
const GITHUB_USERNAMES = {
  'Abby Bowman': 'abbybowman',
};

// ─── Automated authors ────────────────────────────────────────────────────────
// Commits by these never make someone a page editor: an agent or bot wrote
// the change, and the person who merged it is the one responsible for it.
const AUTOMATED_EMAILS = new Set(['noreply@anthropic.com']);

/** True for an AI agent or a GitHub [bot] account. */
export function isAutomatedAuthor(name, email) {
  return AUTOMATED_EMAILS.has(email?.toLowerCase()) || /\[bot\]/i.test(name ?? '') || /\[bot\]@/i.test(email ?? '');
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Recursively collect all .mdx files under dir. */
function findMdxFiles(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...findMdxFiles(fullPath));
    } else if (entry.endsWith('.mdx')) {
      files.push(fullPath.replace(/\\/g, '/'));
    }
  }
  return files;
}

/**
 * Format a Unix timestamp as "Month D, YYYY".
 * e.g. "June 4, 2026" — the format specified in NAII 2800.2 §14.3.
 */
function formatDate(unixSeconds) {
  const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const d = new Date(unixSeconds * 1000);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

/** ISO date string from a Unix timestamp, for use in <time datetime="...">. */
function toISODate(unixSeconds) {
  return new Date(unixSeconds * 1000).toISOString().split('T')[0];
}

/**
 * Resolves a GitHub username from a commit email or the fallback map.
 * Returns null if neither source provides a match — the name will still
 * appear in the footer, just without a profile link.
 */
function resolveGitHubUsername(email, name) {
  // GitHub noreply format: {numeric_id}+{username}@users.noreply.github.com
  const match = email?.match(/^\d+\+(.+)@users\.noreply\.github\.com$/);
  if (match) return match[1];
  // Fallback: known contributors who commit with a real email address
  return GITHUB_USERNAMES[name] ?? null;
}

/**
 * Some About pages are thin wrappers that render a canonical .md from docs/
 * via a `?raw` import. For those, the footer should track the source doc's
 * history, not the wrapper's. Returns the repo-relative path of the imported
 * .md if this MDX file is such a wrapper, otherwise null.
 */
function resolveRenderedSource(mdxFile) {
  const src = readFileSync(mdxFile, 'utf8');
  const match = src.match(/import\s+\w+\s+from\s+['"]([^'"]+\.md)\?raw['"]/);
  if (!match) return null;
  const target = resolve(dirname(mdxFile), match[1]);
  if (!existsSync(target)) return null;
  return relative('.', target).replace(/\\/g, '/');
}

/** Runs git in `cwd` and returns stdout without the trailing newline. */
function runGit(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trimEnd();
}

/** True if commit `a` is an ancestor of commit `b`. */
function isAncestor(a, b, cwd) {
  try {
    runGit(['merge-base', '--is-ancestor', a, b], cwd);
    return true;
  } catch {
    return false;
  }
}

/** Parses "a|b|c" lines from a git --format into arrays of fields. */
function parseLines(out) {
  return out ? out.split('\n').map((line) => line.split('|')) : [];
}

/**
 * Last-edit metadata for one file: the date of its last commit, and its
 * page editor (see the header). Returns null if the file has no history.
 *
 * `cwd` is the repository to read; it defaults to the current directory.
 */
export function lastEdit(file, cwd) {
  // %H commit, %at author Unix timestamp, %aN / %aE author name / email
  // (both honor .mailmap). --follow tracks the file across renames.
  const commits = parseLines(runGit(['log', '--follow', '--format=%H|%at|%aN|%aE', '--', file], cwd));
  if (commits.length === 0) return null;

  const [sha, timestamp, name, email] = commits[0];
  let editor = { name, email };

  if (isAutomatedAuthor(name, email)) {
    // The merge commit on main's first-parent line that brought this commit
    // in: the oldest first-parent merge that has it as an ancestor. GitHub
    // makes the person who merged the PR that merge commit's author.
    const merges = parseLines(
      runGit(['log', '--first-parent', '--merges', '--ancestry-path', '--format=%H|%aN|%aE', `${sha}..HEAD`], cwd),
    );
    const [mergeSha, mergeName, mergeEmail] = merges.at(-1) ?? [];
    // A commit made straight on the first-parent line is already in every
    // later merge's first parent; no merge brought it in.
    const merged = mergeSha && !isAncestor(sha, `${mergeSha}^1`, cwd);
    const human = commits.find(([, , n, e]) => !isAutomatedAuthor(n, e));

    if (merged && !isAutomatedAuthor(mergeName, mergeEmail)) editor = { name: mergeName, email: mergeEmail };
    else if (human) editor = { name: human[2], email: human[3] };
    else editor = null;
  }

  return { timestamp: parseInt(timestamp, 10), editor };
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  const files = findMdxFiles('stories');
  const manifest = {};

  for (const file of files) {
    try {
      // Wrapper pages stamp from the .md they render, not the wrapper itself.
      const edit = lastEdit(resolveRenderedSource(file) ?? file);

      if (edit) {
        const ts = edit.timestamp;

        manifest[file] = {
          date: ts ? formatDate(ts) : null,
          dateISO: ts ? toISODate(ts) : null,
          authorName: edit.editor?.name || null,
          githubUsername: edit.editor ? resolveGitHubUsername(edit.editor.email, edit.editor.name) : null,
          // authorEmail is intentionally excluded — this manifest is bundled
          // into the public Storybook build and must not expose email addresses.
        };
      }
    } catch {
      // File has no git history yet. Omit from manifest.
    }
  }

  writeFileSync('stories/docs-meta.json', JSON.stringify(manifest, null, 2));
  console.log(`  ✓ docs-meta.json — ${Object.keys(manifest).length} MDX files indexed`);
}

// Run when called as a script (npm run docs:meta), not when a test imports it.
if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
