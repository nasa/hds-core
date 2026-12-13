#!/usr/bin/env node
/* eslint-disable no-console */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { generateSnapshot } from './generate-snapshot.js';

const ROOT = resolve(import.meta.dirname, '..', '..');
const SNAPSHOT_PATH = resolve(ROOT, 'public-api.snapshot.txt');

// Keep the deprecated notes already written in the committed snapshot.
const previous = existsSync(SNAPSHOT_PATH) ? readFileSync(SNAPSHOT_PATH, 'utf-8') : '';
const snapshot = generateSnapshot({ previous });
writeFileSync(SNAPSHOT_PATH, snapshot, 'utf-8');
console.log('✓ public-api.snapshot.txt updated.');
