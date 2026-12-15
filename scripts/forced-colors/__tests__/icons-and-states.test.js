// Forced-colors regression test for icons and state indicators (#229).
//
// Forced-colors mode (Windows High Contrast) repaints every author
// background-color that is not a system color as Canvas, the page color.
// An icon drawn with mask-image + background-color then paints Canvas on
// Canvas and disappears; so does a state fill or a marker bar. Box-shadow
// is dropped, so anything drawn with it needs an outline instead.
//
// Each case renders component markup against the compiled Sass in
// Chromium with forced colors emulated, on a light and a dark system
// palette, and checks the computed result: the indicator still paints in
// something other than Canvas, the control still draws an outline, or a
// disabled control is dimmed with GrayText. Where computed styles can't
// see a failure (a mask clipping an outline, a text backplate covering an
// icon), the later tests check painted pixels instead.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { chromium } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { compileHds, root } from './compile-hds.js';

const checkbox = (attrs) =>
  `<div class="usa-checkbox"><input class="usa-checkbox__input" id="cb" type="checkbox" ${attrs}><label class="usa-checkbox__label" for="cb">Artemis</label></div>`;

const radio = (attrs) =>
  `<div class="usa-radio"><input class="usa-radio__input" id="rb" type="radio" name="rb" ${attrs}><label class="usa-radio__label" for="rb">Crewed</label></div>`;

const siteAlert = (variant) =>
  `<section class="usa-site-alert usa-site-alert--${variant}" aria-label="Site alert"><div class="usa-alert"><div class="usa-alert__body"><p class="usa-alert__text">Scheduled site maintenance</p></div></div></section>`;

const accordion = `<div class="usa-accordion"><h4 class="usa-accordion__heading"><button type="button" class="usa-accordion__button" aria-expanded="false" aria-controls="acc">What is HDS?</button></h4><div id="acc" class="usa-accordion__content" hidden><p>Answer</p></div></div>`;

// `paint`: the pseudo-element renders and its background is not Canvas.
// `outline`: the element draws a visible outline, at least `minWidth` px.
// `gray-text` / `gray-outline`: the text color / outline color is GrayText.
// `focus` tabs to the first focusable element first, so :focus-visible
// applies; `click` clicks the target first, which gives :focus only.
const CASES = [
  { name: 'accordion chevron', html: accordion, target: '.usa-accordion__button', pseudo: '::after', check: 'paint' },
  {
    name: 'accordion chevron, focused',
    html: accordion,
    target: '.usa-accordion__button',
    pseudo: '::after',
    check: 'paint',
    focus: true,
  },
  {
    name: 'emergency site alert icon',
    html: siteAlert('emergency'),
    target: '.usa-alert__body',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'info site alert icon',
    html: siteAlert('info'),
    target: '.usa-alert__body',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'error message icon',
    html: '<span class="usa-error-message">Select at least one mission</span>',
    target: '.usa-error-message',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'checked checkbox',
    html: checkbox('checked'),
    target: '.usa-checkbox__label',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'disabled checked checkbox',
    html: checkbox('checked disabled'),
    target: '.usa-checkbox__label',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'checkbox box, focused',
    html: checkbox(''),
    target: '.usa-checkbox__label',
    pseudo: '::before',
    check: 'outline',
    focus: true,
  },
  {
    name: 'radio circle, focused',
    html: '<div class="usa-radio"><input class="usa-radio__input" id="rb" type="radio" name="rb"><label class="usa-radio__label" for="rb">Crewed</label></div>',
    target: '.usa-radio__label',
    pseudo: '::before',
    check: 'outline',
    focus: true,
  },
  {
    name: 'text input, focused',
    html: '<label class="usa-label" for="ti">Mission name</label><input class="usa-input" id="ti" type="text">',
    target: '.usa-input',
    check: 'outline',
    focus: true,
  },
  {
    name: 'select, focused',
    html: '<label class="usa-label" for="se">Topic</label><select class="usa-select" id="se"><option>Moon</option></select>',
    target: '.usa-select',
    check: 'outline',
    focus: true,
  },
  {
    name: 'side navigation current-page bar',
    html: '<nav aria-label="Side navigation"><ul class="usa-sidenav"><li class="usa-sidenav__item"><a href="#moon" class="usa-current">Moon</a></li><li class="usa-sidenav__item"><a href="#mars">Mars</a></li></ul></nav>',
    target: '.usa-current',
    pseudo: '::after',
    check: 'paint',
  },
  {
    name: 'in-page navigation current-section bar',
    html: '<nav class="usa-in-page-nav" aria-label="On this page"><ul class="usa-in-page-nav__list"><li class="usa-in-page-nav__item"><a href="#overview" class="usa-in-page-nav__link usa-current">Overview</a></li></ul></nav>',
    target: '.usa-current',
    pseudo: '::after',
    check: 'paint',
  },
  {
    name: 'blockquote icon',
    html: '<figure><blockquote class="hds-blockquote"><p>That\'s one small step.</p></blockquote></figure>',
    target: '.hds-blockquote',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'prose blockquote icon',
    html: '<div class="usa-prose"><blockquote><p>That\'s one small step.</p></blockquote></div>',
    target: 'blockquote',
    pseudo: '::before',
    check: 'paint',
  },
  { name: 'checked radio', html: radio('checked'), target: '.usa-radio__label', pseudo: '::before', check: 'paint' },
  {
    name: 'disabled checked radio',
    html: radio('checked disabled'),
    target: '.usa-radio__label',
    pseudo: '::before',
    check: 'paint',
  },
  {
    name: 'checkbox label row, focused',
    html: checkbox(''),
    target: '.usa-checkbox__label',
    check: 'outline',
    minWidth: 2,
    focus: true,
  },
  {
    name: 'radio label row, focused',
    html: radio(''),
    target: '.usa-radio__label',
    check: 'outline',
    minWidth: 2,
    focus: true,
  },
  {
    name: 'checkbox box, clicked',
    html: checkbox(''),
    target: '.usa-checkbox__label',
    pseudo: '::before',
    check: 'outline',
    minWidth: 2,
    click: true,
  },
  {
    name: 'radio circle, clicked',
    html: radio(''),
    target: '.usa-radio__label',
    pseudo: '::before',
    check: 'outline',
    minWidth: 2,
    click: true,
  },
  { name: 'disabled checkbox label', html: checkbox('disabled'), target: '.usa-checkbox__label', check: 'gray-text' },
  { name: 'disabled radio label', html: radio('disabled'), target: '.usa-radio__label', check: 'gray-text' },
  {
    name: 'disabled checkbox box',
    html: checkbox('disabled'),
    target: '.usa-checkbox__label',
    pseudo: '::before',
    check: 'gray-outline',
  },
  {
    name: 'disabled radio circle',
    html: radio('disabled'),
    target: '.usa-radio__label',
    pseudo: '::before',
    check: 'gray-outline',
  },
];

let css;
let browser;

beforeAll(async () => {
  css = compileHds();
  browser = await chromium.launch();
}, 60_000);

afterAll(async () => {
  await browser?.close();
});

describe.each(['light', 'dark'])('forced colors, %s system palette', (colorScheme) => {
  let context;
  let page;

  beforeAll(async () => {
    context = await browser.newContext({ forcedColors: 'active', colorScheme });
    page = await context.newPage();
  });

  afterAll(async () => {
    await context?.close();
  });

  it.each(CASES)('$name stays visible', async ({ html, target, pseudo = null, check, focus, click, minWidth = 1 }) => {
    // Inline <style>: a file:// stylesheet would be blocked on about:blank.
    await page.setContent(`<style>${css}</style><main>${html}</main>`);
    if (focus) await page.keyboard.press('Tab');
    if (click) await page.click(target);

    const result = await page.$eval(
      target,
      (el, pseudoElt) => {
        const probe = document.body.appendChild(document.createElement('div'));
        probe.style.backgroundColor = 'Canvas';
        probe.style.color = 'GrayText';
        const canvas = getComputedStyle(probe).backgroundColor;
        const grayText = getComputedStyle(probe).color;
        probe.remove();

        const style = getComputedStyle(el, pseudoElt);
        return {
          forcedColors: matchMedia('(forced-colors: active)').matches,
          hdsLoaded: getComputedStyle(document.documentElement).getPropertyValue('--hds-color-nasa-blue') !== '',
          canvas,
          grayText,
          color: style.color,
          display: style.display,
          content: style.content,
          backgroundColor: style.backgroundColor,
          outlineStyle: style.outlineStyle,
          outlineWidth: parseFloat(style.outlineWidth),
          outlineColor: style.outlineColor,
        };
      },
      pseudo,
    );

    // Positive controls: the media query really matched, and the HDS
    // stylesheet applied (a UA focus outline would otherwise pass).
    expect(result.forcedColors).toBe(true);
    expect(result.hdsLoaded).toBe(true);

    if (check === 'paint') {
      expect(result.display).not.toBe('none');
      if (pseudo) expect(result.content).not.toBe('none');
      expect(alpha(result.backgroundColor)).toBeGreaterThan(0);
      expect(rgb(result.backgroundColor)).not.toBe(rgb(result.canvas));
    } else if (check === 'gray-text') {
      expect(rgb(result.color)).toBe(rgb(result.grayText));
    } else if (check === 'gray-outline') {
      expect(result.outlineStyle).not.toBe('none');
      expect(rgb(result.outlineColor)).toBe(rgb(result.grayText));
    } else {
      expect(result.outlineStyle).not.toBe('none');
      expect(result.outlineWidth).toBeGreaterThanOrEqual(minWidth);
      expect(alpha(result.outlineColor)).toBeGreaterThan(0);
    }
  });

  // In forced colors the box edge is the USWDS high-contrast outline
  // (2px at a 2px offset), since box-shadow is dropped. A mask clips
  // outlines, yet getComputedStyle still reports one, so these cases
  // check painted pixels: the band where the outline sits must differ
  // from the page color most of the way round (rounded corners miss).
  // The unchecked box is the control that proves the probe sees a ring.
  it.each([
    { name: 'unchecked', attrs: '' },
    { name: 'checked', attrs: 'checked' },
    { name: 'checked and focused', attrs: 'checked', focus: true },
    { name: 'disabled and checked', attrs: 'checked disabled' },
  ])('$name checkbox paints its box edge', async ({ attrs, focus }) => {
    await page.setContent(`<style>${css}</style><main style="padding: 40px">${checkbox(attrs)}</main>`);
    if (focus) await page.keyboard.press('Tab');

    // The box is the label's ::before: 18px square at the label's top left.
    const { x, y } = await page.$eval('.usa-checkbox__label', (el) => el.getBoundingClientRect().toJSON());
    const pad = 10;
    const size = 18;
    const px = await pixelsOf(page, { x: x - pad, y: y - pad, width: size + 2 * pad, height: size + 2 * pad });
    const canvas = px(0, 0);

    // Sample the middle of the outline band, 3px outside the box.
    let hits = 0;
    let total = 0;
    for (let t = -3; t < size + 3; t++) {
      for (const [sx, sy] of [
        [pad + t, pad - 3],
        [pad + t, pad + size + 2],
        [pad - 3, pad + t],
        [pad + size + 2, pad + t],
      ]) {
        total++;
        if (px(sx, sy) !== canvas) hits++;
      }
    }
    const coverage = hits / total;

    expect(coverage).toBeGreaterThan(0.6);
  });

  // Arrows: share of the icon area that is not the page color. The arrow
  // buttons draw a white arrow image on a palette circle, which forced
  // colors repaints as the page color; the link arrow's ::after is a text
  // run, and Chromium's text backplate covers it. Computed styles look
  // right in both failures, so check pixels. The link arrow's mask loads
  // from src/assets, so the page is served from a stand-in origin.
  it.each([
    {
      name: 'primary arrow button',
      html: '<a class="hds-btn-primary-arrow" href="#missions">Explore missions</a>',
      icon: 24,
      min: 0.3,
      max: 0.95,
    },
    {
      name: 'external primary arrow button',
      html: '<a class="hds-btn-primary-arrow hds-btn-primary-arrow--external" href="#flickr">View on Flickr</a>',
      icon: 24,
      min: 0.3,
      max: 0.95,
    },
    {
      // The ::after box runs past the arrow (padding and the space), so take
      // 24px, and only the upper part of the line, clear of the underline.
      name: 'external link',
      html: '<p><a class="usa-link usa-link--external" href="#flickr">NASA on Flickr</a></p>',
      icon: 24,
      rows: 0.6,
      min: 0.02,
      max: 1,
    },
  ])('$name paints its arrow', async ({ html, icon, rows = 1, min, max }) => {
    await page.route('http://hds.test/**', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/css/page.html') {
        return route.fulfill({
          contentType: 'text/html',
          body: `<style>${css}</style><main style="padding: 20px">${html}</main>`,
        });
      }
      try {
        // ../assets/ in the compiled CSS resolves to /assets/ from /css/.
        return route.fulfill({
          body: readFileSync(resolve(root, 'src', pathname.slice(1))),
          // An SVG mask is not decoded without its image type.
          contentType: pathname.endsWith('.svg') ? 'image/svg+xml' : undefined,
        });
      } catch {
        return route.fulfill({ status: 404 });
      }
    });
    await page.goto('http://hds.test/css/page.html', { waitUntil: 'networkidle' });
    await page.unroute('http://hds.test/**');

    const canvas = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.backgroundColor = 'Canvas';
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color
        .match(/[\d.]+/g)
        .slice(0, 3)
        .join(',');
    });

    // The arrow is the link's ::after, at its right end.
    const r = await page.$eval('main a', (el) => el.getBoundingClientRect().toJSON());
    const clip = {
      x: Math.floor(r.right) - icon,
      y: Math.floor(r.top),
      width: icon,
      height: Math.floor(r.height * rows),
    };
    const px = await pixelsOf(page, clip);
    let ink = 0;
    for (let y = 0; y < clip.height; y++) for (let x = 0; x < clip.width; x++) if (px(x, y) !== canvas) ink++;
    const share = ink / (clip.width * clip.height);

    expect(share).toBeGreaterThan(min);
    // Below 1 for the buttons: the arrow is cut out of the circle.
    expect(share).toBeLessThan(max);
  });
});

// Screenshots `clip` and returns a lookup of its pixels as "r,g,b". The PNG
// is decoded in the page, so the test needs no image library.
async function pixelsOf(page, clip) {
  const shot = await page.screenshot({ clip });
  const { width, data } = await page.evaluate(
    async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const ctx = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }).getContext(
        '2d',
      );
      ctx.drawImage(img, 0, 0);
      return { width: img.width, data: Array.from(ctx.getImageData(0, 0, img.width, img.height).data) };
    },
    `data:image/png;base64,${shot.toString('base64')}`,
  );
  return (x, y) => data.slice((y * width + x) * 4, (y * width + x) * 4 + 3).join(',');
}

function channels(color) {
  return color.match(/[\d.]+/g).map(Number);
}

function rgb(color) {
  return channels(color).slice(0, 3).join(',');
}

function alpha(color) {
  return channels(color)[3] ?? 1;
}
