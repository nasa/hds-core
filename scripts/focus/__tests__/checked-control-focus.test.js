// Checkbox and radio focus regression test.
//
// A keyboard-focused checkbox or radio draws a 2px highlight around its
// box (components/_form.scss). Two rules used to replace it: the selected
// rule, which has the same specificity and comes later, and the hover
// rule, which is more specific. Each case renders the control against
// the compiled Sass in Chromium, tabs to it so :focus-visible applies,
// and checks the box's computed box-shadow.

import { chromium } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { compileHds } from '../../forced-colors/__tests__/compile-hds.js';

const checkbox = (attrs) =>
  `<div class="usa-checkbox"><input class="usa-checkbox__input" id="control" type="checkbox" ${attrs}><label class="usa-checkbox__label" for="control">Artemis</label></div>`;

const radio = (attrs) =>
  `<div class="usa-radio"><input class="usa-radio__input" id="control" type="radio" name="control" ${attrs}><label class="usa-radio__label" for="control">Crewed</label></div>`;

const CASES = [
  ['checkbox', checkbox('')],
  ['checked checkbox', checkbox('checked')],
  ['radio', radio('')],
  ['checked radio', radio('checked')],
];

let browser;
let page;
let focusColor;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
  await page.setContent(`<style>${compileHds()}</style><body></body>`);
  focusColor = await page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--hds-palette-btn-secondary-bg)';
    document.body.append(probe);
    return getComputedStyle(probe).color;
  });
}, 30_000);

afterAll(async () => {
  await browser?.close();
});

// The box's box-shadow once the control has keyboard focus, and
// optionally with the pointer over its label as well.
async function focusedShadow(html, { hover = false } = {}) {
  await page.mouse.move(0, 0);
  await page.evaluate((markup) => {
    document.body.innerHTML = `<button type="button">Before</button>${markup}`;
    document.querySelector('button').focus();
  }, html);
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => document.activeElement.id)).toBe('control');
  if (hover) await page.hover('label[for="control"]');
  return page.evaluate(() => getComputedStyle(document.querySelector('label[for="control"]'), '::before').boxShadow);
}

describe('checkbox and radio focus highlight', () => {
  it.each(CASES)('%s draws the 2px focus highlight when focused', async (_, html) => {
    expect(await focusedShadow(html)).toContain(`${focusColor} 0px 0px 0px 2px`);
  });

  it.each(CASES)('%s keeps the focus highlight when hovered while focused', async (_, html) => {
    expect(await focusedShadow(html, { hover: true })).toContain(`${focusColor} 0px 0px 0px 2px`);
  });

  it('checked radio keeps its white gap ring when focused', async () => {
    expect(await focusedShadow(radio('checked'))).toMatch(/inset/);
  });
});
