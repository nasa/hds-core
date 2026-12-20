// ============================================================
// Identifier — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. The surface bridge in `base/_palettes.scss` keeps it
// readable on every palette (docs/ARCHITECTURE.md → "USWDS surface
// bridges"), so the six palette copies should look the same.
//
// USWDS docs:   https://designsystem.digital.gov/components/identifier/
// USWDS styles: packages/usa-identifier/src/styles/_usa-identifier.scss
// USWDS JS:     none
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Identifier".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, paletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Identifier',
  parameters: labParams,
};

// --- Helpers ---

/** One `<li>` in the required-links nav. */
const requiredLink = (text, href) => `
          <li class="usa-identifier__required-links-item">
            <a href="${href}" class="usa-identifier__required-link usa-link">${text}</a>
          </li>`;

// The published, real required-links destinations. Hoisted to module
// scope and keyed `text`, not `label` (docs/DOCUMENTATION.md → "Parser
// safety for object arrays").
const requiredLinks = [
  { text: 'About NASA', href: 'https://www.nasa.gov/about/' },
  { text: 'Accessibility statement', href: 'https://www.nasa.gov/accessibility/' },
  { text: 'FOIA requests', href: 'https://www.nasa.gov/foia/' },
  { text: 'No FEAR Act data', href: 'https://www.nasa.gov/no-fear-act/' },
  { text: 'Office of the Inspector General', href: 'https://oig.nasa.gov/' },
  { text: 'Privacy Policy', href: 'https://www.nasa.gov/nasa-web-privacy-policy-and-important-notices/' },
];

const requiredLinksNav = () => `
      <nav class="usa-identifier__section usa-identifier__section--required-links" aria-label="Important links">
        <div class="usa-identifier__container">
          <ul class="usa-identifier__required-links-list">
            ${requiredLinks.map((l) => requiredLink(l.text, l.href)).join('')}
          </ul>
        </div>
      </nav>`;

const usagovSection = () => `
      <section class="usa-identifier__section usa-identifier__section--usagov" aria-label="U.S. government information and services">
        <div class="usa-identifier__container">
          <div class="usa-identifier__usagov-description">Looking for U.S. government information and services?</div>
          <a href="https://www.usa.gov/" class="usa-link">Visit USA.gov</a>
        </div>
      </section>`;

/**
 * One `.usa-identifier__logo` entry.
 *
 * @param {string} href Destination for the logo link
 * @param {string} name Agency/org name, used in the required `alt` text
 */
const logo = (href, name) => `
          <a href="${href}" class="usa-identifier__logo">
            <img class="usa-identifier__logo-img" src="assets/img/circle-124.png" alt="${name} logo" role="img" />
          </a>`;

/**
 * The full identifier component, matching the USWDS docs page
 * markup verbatim (`packages/usa-identifier/src/usa-identifier.twig`;
 * confirmed against the live docs page and against the placeholder
 * copy already used in `stories/guides/USWDSLandingPage.stories.js`).
 *
 * No `id` / `aria-controls` / `for` pairing exists anywhere in this
 * markup, so — unlike Banner — no `prefix` parameter is needed for the
 * stacked palette stories; `aria-label` values may repeat freely.
 *
 * @param {object} options
 * @param {string} options.domain           Domain line, e.g. "nasa.gov"
 * @param {string} options.logos            Pre-built `.usa-identifier__logos` HTML, or '' for none
 * @param {string} options.disclaimer       Identity-disclaimer paragraph body (raw HTML)
 * @param {boolean} options.taxpayer        Append the taxpayer-expense sentence
 */
const identifier = ({
  domain = 'nasa.gov',
  logos = logo('https://www.nasa.gov/', 'NASA'),
  disclaimer = '<span aria-hidden="true">An </span>official website of the <a href="https://www.nasa.gov/">National Aeronautics and Space Administration</a>',
  taxpayer = false,
} = {}) => `
  <div class="usa-identifier">
    <section class="usa-identifier__section usa-identifier__section--masthead" aria-label="Agency identifier">
      <div class="usa-identifier__container">
        ${logos ? `<div class="usa-identifier__logos">${logos}</div>` : ''}
        <section class="usa-identifier__identity" aria-label="Agency description">
          <p class="usa-identifier__identity-domain">${domain}</p>
          <p class="usa-identifier__identity-disclaimer">
            ${disclaimer}${taxpayer ? '. Produced and published at taxpayer expense.' : ''}
          </p>
        </section>
      </div>
    </section>
    ${requiredLinksNav()}
    ${usagovSection()}
  </div>
`;

const contentArgTypes = {
  domain: { control: 'text', name: 'Domain' },
  taxpayer: { control: 'boolean', name: 'Taxpayer disclaimer' },
};

/** Every documented variant, once. */
const allVariantBlocks = () => [
  block('Default (.gov)', identifier()),
  block('No logos', identifier({ logos: '' })),
  block(
    'Multiple parents and logos',
    identifier({
      domain: 'jpl.nasa.gov',
      logos: `${logo('https://www.nasa.gov/', 'NASA')}${logo('https://www.jpl.nasa.gov/', 'Jet Propulsion Laboratory')}`,
      disclaimer:
        '<span aria-hidden="true">An </span>official website of the <a href="https://www.nasa.gov/">National Aeronautics and Space Administration</a> and the <a href="https://www.jpl.nasa.gov/">Jet Propulsion Laboratory</a>',
    }),
  ),
  block('Taxpayer disclaimer', identifier({ taxpayer: true })),
];

// --- Variants ---

export const Default = {
  name: 'Default (.gov)',
  tags: ['!dev', '!test'],
  args: { domain: 'nasa.gov', taxpayer: false },
  argTypes: contentArgTypes,
  render: (args = {}) => identifier(args),
};

export const NoLogos = {
  name: 'No logos',
  tags: ['!dev', '!test'],
  render: () => identifier({ logos: '' }),
};

export const MultipleLogos = {
  name: 'Multiple parents and logos',
  tags: ['!dev', '!test'],
  render: () =>
    identifier({
      domain: 'jpl.nasa.gov',
      logos: `${logo('https://www.nasa.gov/', 'NASA')}${logo('https://www.jpl.nasa.gov/', 'Jet Propulsion Laboratory')}`,
      disclaimer:
        '<span aria-hidden="true">An </span>official website of the <a href="https://www.nasa.gov/">National Aeronautics and Space Administration</a> and the <a href="https://www.jpl.nasa.gov/">Jet Propulsion Laboratory</a>',
    }),
};

export const TaxpayerDisclaimer = {
  name: 'Taxpayer disclaimer',
  tags: ['!dev', '!test'],
  render: () => identifier({ taxpayer: true }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => stack(allVariantBlocks()),
};

// --- Palette accessibility tests ---
//
// Plain `paletteRender`, not the id-prefixed variant: nothing in this
// markup carries an `id`, `for`, or `aria-controls`. The identifier is
// pinned to the black palette by the surface bridge in
// `base/_palettes.scss` (unlike the white pin on banner, header and
// footer), so these six copies are expected to
// render near-identically; a difference between them would be the bug.

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: paletteRender(AllVariants.render),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: paletteRender(AllVariants.render),
};
