// Page editor in the Storybook docs footer (stories/docs-meta.json).
// Each case builds a small git repository with the history to resolve.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { isAutomatedAuthor, lastEdit } from '../generate-docs-meta.mjs';

const HUMAN = { name: 'Ada Editor', email: 'ada@example.gov' };
const MERGER = { name: 'Grace Merger', email: 'grace@example.gov' };
const CLAUDE = { name: 'Claude', email: 'noreply@anthropic.com' };
const BOT = { name: 'dependabot[bot]', email: '49699333+dependabot[bot]@users.noreply.github.com' };

let dir;

afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
  dir = undefined;
});

function repo() {
  dir = mkdtempSync(join(tmpdir(), 'docs-meta-'));
  git(['init', '-q', '-b', 'main']);
  return dir;
}

function git(args, who = HUMAN) {
  return execFileSync('git', args, {
    cwd: dir,
    encoding: 'utf8',
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: who.name,
      GIT_AUTHOR_EMAIL: who.email,
      GIT_COMMITTER_NAME: who.name,
      GIT_COMMITTER_EMAIL: who.email,
      GIT_CONFIG_NOSYSTEM: '1',
      HOME: dir,
    },
  });
}

function commit(who, file = 'page.mdx') {
  writeFileSync(join(dir, file), `${Math.random()}\n`);
  git(['add', file], who);
  git(['commit', '-q', '-m', `edit ${file}`], who);
}

// A PR: a branch with `who`'s commit, merged into main by `merger` the way
// GitHub's merge button does it (a merge commit authored by the merger).
function mergedPr(who, merger, file) {
  git(['checkout', '-q', '-b', 'pr']);
  commit(who, file);
  git(['checkout', '-q', 'main']);
  commit(HUMAN, 'other.txt'); // main moved on, so the merge is a real merge
  git(['merge', '-q', '--no-ff', '-m', 'Merge pull request', 'pr'], merger);
  git(['branch', '-q', '-D', 'pr']);
}

describe('page editor', () => {
  it('is the last commit author when a person wrote it', () => {
    repo();
    commit(CLAUDE);
    commit(HUMAN);
    expect(lastEdit('page.mdx', dir).editor.name).toBe(HUMAN.name);
  });

  it('is the person who merged an agent-written change', () => {
    repo();
    commit(HUMAN);
    mergedPr(CLAUDE, MERGER);
    expect(lastEdit('page.mdx', dir).editor.name).toBe(MERGER.name);
  });

  it('is the most recent human author when an agent committed straight to main', () => {
    repo();
    commit(HUMAN);
    commit(CLAUDE);
    // A later, unrelated merge must not be credited for the agent's commit.
    mergedPr(HUMAN, MERGER, 'unrelated.mdx');
    expect(lastEdit('page.mdx', dir).editor.name).toBe(HUMAN.name);
  });

  it('is the most recent human author when a bot merged a bot change', () => {
    repo();
    commit(HUMAN);
    mergedPr(BOT, BOT);
    expect(lastEdit('page.mdx', dir).editor.name).toBe(HUMAN.name);
  });

  it('is empty when no person ever edited or merged the page', () => {
    repo();
    commit(CLAUDE);
    expect(lastEdit('page.mdx', dir).editor).toBeNull();
  });

  it('keeps Last Updated as the date of the last commit', () => {
    repo();
    commit(HUMAN);
    mergedPr(CLAUDE, MERGER);
    const last = Number(git(['log', '-1', '--format=%at', '--', 'page.mdx']).trim());
    expect(lastEdit('page.mdx', dir).timestamp).toBe(last);
  });

  it('is null for a file with no history', () => {
    repo();
    commit(HUMAN);
    expect(lastEdit('missing.mdx', dir)).toBeNull();
  });
});

describe('isAutomatedAuthor', () => {
  it.each([
    [CLAUDE, true],
    [BOT, true],
    [{ name: 'github-actions[bot]', email: '41898282+github-actions[bot]@users.noreply.github.com' }, true],
    [HUMAN, false],
    [{ name: 'Claudette Person', email: 'claudette@example.gov' }, false],
  ])('%o → %s', (who, expected) => {
    expect(isAutomatedAuthor(who.name, who.email)).toBe(expected);
  });
});
