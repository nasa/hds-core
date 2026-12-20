import { resolve } from 'node:path';

import { chromium } from 'playwright';
import { compile } from 'sass';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..', '..', '..');

// Every element the print stylesheet hides (base/_print.scss), with
// the display value it has on screen.
const hidden = [
  ['.hds-btn-icon', '<button class="usa-button hds-btn-icon" type="button">Print</button>'],
  ['.usa-banner', '<section class="usa-banner">Official website</section>'],
  ['.usa-site-alert', '<section class="usa-site-alert usa-site-alert--emergency">Alert</section>'],
  ['.usa-nav', '<nav class="usa-nav">Nav</nav>'],
  ['.usa-footer', '<footer class="usa-footer">Footer</footer>'],
  ['.usa-skipnav', '<a class="usa-skipnav" href="#main">Skip</a>'],
];

const withClass = (html) => html.replace('class="', 'class="hds-print-visible ');

let browser;
let page;

beforeAll(async () => {
  const { css } = compile(resolve(root, 'src/scss/hds.scss'), {
    loadPaths: [resolve(root, 'node_modules/@uswds/uswds/packages'), resolve(root, 'src/scss')],
    quietDeps: true,
  });
  browser = await chromium.launch();
  page = await browser.newPage();
  await page.setContent(`<style>${css}</style><body></body>`);
}, 30_000);

afterAll(async () => {
  await browser?.close();
});

async function display(html, media) {
  await page.emulateMedia({ media });
  return page.evaluate((markup) => {
    document.body.innerHTML = markup;
    return getComputedStyle(document.body.firstElementChild).display;
  }, html);
}

describe('.hds-print-visible', () => {
  it.each(hidden)('%s is hidden in print by default', async (_, html) => {
    expect(await display(html, 'print')).toBe('none');
  });

  it.each(hidden)('%s prints with its screen display value when opted in', async (_, html) => {
    const screen = await display(withClass(html), 'screen');
    expect(screen).not.toBe('none');
    expect(await display(withClass(html), 'print')).toBe(screen);
  });

  it('does nothing on screen to an element that is not hidden', async () => {
    expect(await display('<span class="hds-print-visible">Text</span>', 'screen')).toBe('inline');
    expect(await display('<span class="hds-print-visible">Text</span>', 'print')).toBe('inline');
  });
});

describe('.hds-print-only', () => {
  it.each([
    ['<span class="hds-print-only">Printed from www.nasa.gov</span>', 'inline'],
    ['<p class="hds-print-only">Printed from www.nasa.gov</p>', 'block'],
    ['<div class="hds-print-only" style="display: flex">Source</div>', 'flex'],
  ])('%s is hidden on screen and prints as %s', async (html, printed) => {
    expect(await display(html, 'screen')).toBe('none');
    expect(await display(html, 'print')).toBe(printed);
  });

  it('beats a component display value on screen', async () => {
    const html = '<a class="usa-button hds-print-only" href="#">Print-only button</a>';
    expect(await display(html, 'screen')).toBe('none');
    expect(await display(html, 'print')).not.toBe('none');
  });

  it.each(hidden)('%s prints when it is print-only', async (_, html) => {
    const printOnly = html.replace('class="', 'class="hds-print-only ');
    expect(await display(printOnly, 'screen')).toBe('none');
    expect(await display(printOnly, 'print')).not.toBe('none');
  });
});
