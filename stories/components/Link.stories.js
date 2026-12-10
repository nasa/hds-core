// ============================================================
// Link Stories — @nasa-hds/core
// CSS: components/_link.scss
//
// Sidebar structure:
//   Guidance   — Link.mdx (design rationale, Canvas embeds, usage rules)
//   Stories    — Internal (default), External, All Variants
//              (visible in sidebar)
//   Tests      — External link names (screen reader names), palette
//              a11y, focus (hidden from sidebar via !dev)
// ============================================================

import { configure, expect, getConfig } from 'storybook/test';
import { paletteModes } from '../../.storybook/modes';
import { paletteA11yParams, paletteRender, pseudoParams } from '../helpers/paletteTests';

export default {
  title: 'Components/Link',
};

// --- Helpers ---

const label = (text) => `<span class="hds-overline">${text}</span>`;

const grid = (items) => `
  <div style="display: flex; flex-wrap: wrap; gap: 2rem;">
    ${items}
  </div>`;

const gridItem = (labelText, content) => `
  <div style="min-width: 10rem;">
    ${label(labelText)}
    <div style="margin-top: 0.5rem;">${content}</div>
  </div>`;

const focusParams = {
  chromatic: {
    disableSnapshot: false,
    modes: paletteModes,
  },
};

// --- Stories (visible in sidebar) ---

export const Internal = {
  name: 'Internal (default)',
  args: {
    text: 'Artemis Program',
    href: '#',
  },
  argTypes: {
    text: { control: 'text', description: 'Link text' },
    href: { control: 'text', description: 'URL' },
  },
  render: (args = {}) => {
    const { text = 'Artemis Program', href = '#' } = args;
    return `<p>Learn more about the <a class="usa-link" href="${href}">${text}</a> and upcoming lunar missions.</p>`;
  },
};

export const External = {
  args: {
    text: "NASA's Flickr",
    href: 'https://flickr.com/nasa',
    suppressArrow: false,
  },
  argTypes: {
    text: { control: 'text', description: 'Link text' },
    href: { control: 'text', description: 'URL' },
    suppressArrow: {
      control: 'boolean',
      name: 'Internal escape (.usa-link--internal)',
      description: 'Suppress external arrow for NASA subdomains',
    },
  },
  render: (args = {}) => {
    const { text = "NASA's Flickr", href = 'https://flickr.com/nasa', suppressArrow = false } = args;
    const escapeClass = suppressArrow ? ' usa-link--internal' : '';
    return `<p>View the gallery on <a class="usa-link usa-link--external${escapeClass}" href="${href}" rel="noreferrer">${text}</a>.</p>`;
  },
};

export const AllVariants = {
  name: 'All Variants',
  render: (args = {}) =>
    grid([
      gridItem('Internal', '<a class="usa-link" href="#">Artemis Program</a>'),
      gridItem(
        'External',
        '<a class="usa-link usa-link--external" href="https://flickr.com/nasa" rel="noreferrer">NASA Flickr</a>',
      ),
      gridItem(
        'Internal escape',
        '<a class="usa-link usa-link--external usa-link--internal" href="https://science.nasa.gov/" rel="noreferrer">science.nasa.gov</a>',
      ),
    ]),
};

// --- Guidance embeds (MDX only) ---

export const InternalEscape = {
  name: 'Internal escape',
  tags: ['!dev'],
  render: () =>
    '<p>Explore the latest findings on <a class="usa-link usa-link--external usa-link--internal" href="https://science.nasa.gov/">science.nasa.gov</a>.</p>',
};

export const LinksInContext = {
  name: 'Links in context',
  tags: ['!dev'],
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        ${label('In headings')}
        <h2 style="margin-top: 0.5rem;">
          <a class="usa-link usa-link--external" href="https://www.spacex.com"
             rel="noreferrer">Heading with external link</a>
        </h2>
        <h3>
          <a class="usa-link" href="#">Heading with internal link</a>
        </h3>
      </div>
      <div>
        ${label('In body text')}
        <p style="margin-top: 0.5rem;">
          As NASA advances its plans to explore the Moon under its
          <a class="usa-link" href="#">Artemis program</a>, the two will
          discuss areas of collaboration that include support for
          <a class="usa-link" href="#">human spaceflight</a>, emerging
          space transportation, and
          <a class="usa-link usa-link--external"
             href="https://science.nasa.gov/"
             rel="noreferrer">scientific research</a>.
        </p>
      </div>
      <div>
        ${label('Multi-line wrap')}
        <p style="max-width: 320px; margin-top: 0.5rem;">
          On narrow viewports, this longer link wraps to multiple lines:
          <a class="usa-link usa-link--external" href="https://example.com"
             rel="noreferrer">a multi-line external link that demonstrates
          the underline following across line breaks</a>.
        </p>
      </div>
    </div>
  `,
};

// --- Screen reader name tests ---
// USWDS's external-link styles label .usa-link--external on ::before
// ("External."). HDS keeps that label and adds no SR text of its own,
// so each link must be announced as external exactly once, and the
// internal escape not at all. Runs in npm test.

export const ExternalLinkNames = {
  name: 'External link names',
  tags: ['!dev'],
  render: () => `
    <p><a class="usa-link usa-link--external" href="https://flickr.com/nasa" rel="noreferrer">NASA Flickr</a></p>
    <p><a class="usa-link usa-link--external" href="https://flickr.com/nasa" rel="noreferrer" target="_blank">NASA Flickr in a new tab</a></p>
    <p><a class="usa-link usa-link--alt usa-link--external" href="https://flickr.com/nasa" rel="noreferrer">NASA Flickr alt</a></p>
    <p><a class="usa-link usa-link--external usa-link--internal" href="https://science.nasa.gov/">science.nasa.gov</a></p>
    <p><a class="usa-link usa-link--external usa-link--internal" href="https://science.nasa.gov/" target="_blank">science.nasa.gov in a new tab</a></p>
  `,
  play: async ({ canvas }) => {
    // The label is CSS-generated text on ::before. Browsers include it in
    // the accessible name; Testing Library only does when told to.
    const previous = getConfig().computedStyleSupportsPseudoElements;
    configure({ computedStyleSupportsPseudoElements: true });
    try {
      await checkNames(canvas);
    } finally {
      configure({ computedStyleSupportsPseudoElements: previous });
    }
  },
};

async function checkNames(canvas) {
  const names = [
    'External. NASA Flickr',
    'External, opens in a new tab. NASA Flickr in a new tab',
    'External. NASA Flickr alt',
    'science.nasa.gov',
    'Opens in a new tab. science.nasa.gov in a new tab',
  ];
  for (const name of names) {
    const link = canvas.getByRole('link', { name });
    // The label must survive focus too (a focus ring drawn on ::before would erase it).
    link.focus();
    await expect(canvas.getByRole('link', { name })).toHaveFocus();
  }
}

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev'],
  parameters: paletteA11yParams,
  render: paletteRender(AllVariants.render),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev'],
  parameters: { ...paletteA11yParams, ...pseudoParams.hover },
  render: paletteRender(AllVariants.render),
};

// --- Focus tests (Chromatic modes + play function) ---

export const FocusLink = {
  name: 'Focus [link]',
  tags: ['!dev'],
  parameters: focusParams,
  render: () => `
    <p>Learn more about the <a class="usa-link" href="#">Artemis Program</a> and upcoming lunar missions.</p>
  `,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const link = canvas.getByRole('link', { name: 'Artemis Program' });
    await expect(link).toHaveFocus();
  },
};
