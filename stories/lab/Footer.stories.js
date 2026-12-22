// ============================================================
// Footer — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the footer's own classes. The surface bridge in
// `base/_palettes.scss` pins it to the white palette (docs/ARCHITECTURE.md
// → "USWDS surface bridges"), so the six palette copies should look the
// same. The big footer's sign-up label, input and button pick up the
// global HDS form and button styles.
//
// USWDS docs:   https://designsystem.digital.gov/components/footer/
// USWDS styles: packages/usa-footer/src/styles/_usa-footer.scss
// USWDS JS:     packages/usa-footer/src/index.js (required for the big footer)
//
// Below 480px, `init()` turns each primary-link heading into a
// disclosure button. At the default canvas width that never happens, so
// the headings render as plain `<h4>`s, which is the correct desktop
// behavior.
//
// Content: the published NASA Headquarters address and contact details
// from https://www.nasa.gov/about/contact-nasa/. Social links name NASA's
// real accounts; their hrefs are the `javascript:void(0);` placeholder
// USWDS ships.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Footer".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Footer',
  parameters: {
    ...labParams,
    uswds: ['footer'],
  },
};

// --- Helpers ---

const bigNavSections = [
  {
    text: 'Missions',
    links: ['Artemis', 'Mars Exploration Program', 'International Space Station', 'Earth Science Missions'],
  },
  {
    text: 'Multimedia',
    links: ['NASA+', 'NASA Images', 'NASA Podcasts', 'NASA Blogs'],
  },
  {
    text: 'About NASA',
    links: ['Leadership', 'Centers and Facilities', 'NASA History', 'Doing Business with NASA'],
  },
  {
    text: 'Connect',
    links: ['Careers', 'Visit NASA', 'Contact NASA', 'Freedom of Information Act'],
  },
];

const mediumSlimLinks = ['NASA.gov', 'About NASA', 'Multimedia', 'Contact NASA'];

const socialNetworks = [
  { text: 'Facebook', icon: 'facebook' },
  { text: 'Twitter', icon: 'twitter' },
  { text: 'YouTube', icon: 'youtube' },
  { text: 'Instagram', icon: 'instagram' },
  { text: 'LinkedIn', icon: 'linkedin' },
];

/** NASA Headquarters' published contact details. */
const nasaAddress = {
  agencyName: 'National Aeronautics and Space Administration',
  contactHeading: 'NASA Headquarters',
  addressLine: '300 E Street SW, Washington, DC 20546',
  phone: '(202) 358-0001',
  email: 'public-inquiries@hq.nasa.gov',
};

const socialLinks = () => `
  <div class="usa-footer__social-links grid-row grid-gap-1">
    ${socialNetworks
      .map(
        (network) => `
      <div class="grid-col-auto">
        <a class="usa-social-link" href="javascript:void(0);">
          <img class="usa-social-link__icon" src="assets/img/usa-icons/${network.icon}.svg" alt="${network.text}" />
        </a>
      </div>`,
      )
      .join('\n')}
  </div>`;

const secondaryContact = () => `
  <p class="usa-footer__contact-heading">${nasaAddress.contactHeading}</p>
  <address class="usa-footer__address">
    <div class="usa-footer__contact-info grid-row grid-gap">
      <div class="grid-col-auto">
        <a href="tel:1-202-358-0001">${nasaAddress.phone}</a>
      </div>
      <div class="grid-col-auto">
        <a href="mailto:public-inquiries@hq.nasa.gov">${nasaAddress.email}</a>
      </div>
    </div>
    <div class="usa-footer__contact-info">${nasaAddress.addressLine}</div>
  </address>`;

/**
 * Medium footer, USWDS's default. No logo image: the repo has no NASA
 * logotype asset, so the agency name stands alone.
 */
const mediumFooter = ({ prefix = 'medium' } = {}) => `
  <footer class="usa-footer" aria-label="Footer, ${prefix}">
    <div class="grid-container usa-footer__return-to-top">
      <a href="#">Return to top</a>
    </div>
    <div class="usa-footer__primary-section">
      <div class="usa-footer__primary-container grid-row">
        <div class="mobile-lg:grid-col-8">
          <nav class="usa-footer__nav" aria-label="Footer navigation">
            <ul class="grid-row grid-gap">
              ${mediumSlimLinks
                .map(
                  (text) => `
                <li class="mobile-lg:grid-col-4 desktop:grid-col-auto usa-footer__primary-content">
                  <a class="usa-footer__primary-link" href="javascript:void(0);">${text}</a>
                </li>`,
                )
                .join('\n')}
            </ul>
          </nav>
        </div>
        <div class="mobile-lg:grid-col-4">
          <address class="usa-footer__address">
            <div class="grid-row grid-gap">
              <div class="grid-col-auto mobile-lg:grid-col-12 desktop:grid-col-auto">
                <div class="usa-footer__contact-info">
                  <a href="tel:1-202-358-0001">${nasaAddress.phone}</a>
                </div>
              </div>
              <div class="grid-col-auto mobile-lg:grid-col-12 desktop:grid-col-auto">
                <div class="usa-footer__contact-info">
                  <a href="mailto:public-inquiries@hq.nasa.gov">${nasaAddress.email}</a>
                </div>
              </div>
            </div>
          </address>
        </div>
      </div>
    </div>
    <div class="usa-footer__secondary-section">
      <div class="grid-container">
        <div class="grid-row grid-gap">
          <div class="usa-footer__logo grid-row mobile-lg:grid-col-6 mobile-lg:grid-gap-2">
            <div class="mobile-lg:grid-col-auto">
              <p class="usa-footer__logo-heading">${nasaAddress.agencyName}</p>
            </div>
          </div>
          <div class="usa-footer__contact-links mobile-lg:grid-col-6">
            ${socialLinks()}
            ${secondaryContact()}
          </div>
        </div>
      </div>
    </div>
  </footer>`;

/** Slim footer. */
const slimFooter = ({ prefix = 'slim' } = {}) => `
  <footer class="usa-footer usa-footer--slim" aria-label="Footer, ${prefix}">
    <div class="grid-container usa-footer__return-to-top">
      <a href="#">Return to top</a>
    </div>
    <div class="usa-footer__primary-section">
      <div class="usa-footer__primary-container grid-row">
        <div class="mobile-lg:grid-col-8">
          <nav class="usa-footer__nav" aria-label="Footer navigation">
            <ul class="grid-row grid-gap">
              ${mediumSlimLinks
                .map(
                  (text) => `
                <li class="mobile-lg:grid-col-6 desktop:grid-col-auto usa-footer__primary-content">
                  <a class="usa-footer__primary-link" href="javascript:void(0);">${text}</a>
                </li>`,
                )
                .join('\n')}
            </ul>
          </nav>
        </div>
        <div class="mobile-lg:grid-col-4">
          <address class="usa-footer__address">
            <div class="grid-row grid-gap">
              <div class="grid-col-auto mobile-lg:grid-col-12 desktop:grid-col-auto">
                <div class="usa-footer__contact-info">
                  <a href="tel:1-202-358-0001">${nasaAddress.phone}</a>
                </div>
              </div>
              <div class="grid-col-auto mobile-lg:grid-col-12 desktop:grid-col-auto">
                <div class="usa-footer__contact-info">
                  <a href="mailto:public-inquiries@hq.nasa.gov">${nasaAddress.email}</a>
                </div>
              </div>
            </div>
          </address>
        </div>
      </div>
    </div>
    <div class="usa-footer__secondary-section">
      <div class="grid-container">
        <div class="usa-footer__logo grid-row mobile-lg:grid-col-6 mobile-lg:grid-gap-2">
          <div class="mobile-lg:grid-col-auto">
            <p class="usa-footer__logo-heading">${nasaAddress.agencyName}</p>
          </div>
        </div>
      </div>
    </div>
  </footer>`;

/**
 * Big footer: topic nav and a sign-up form. Its headings become
 * buttons below 480px; see the header.
 *
 * @param {object} options
 * @param {string} options.prefix Unique id prefix for this copy
 */
const bigFooter = ({ prefix = 'big' } = {}) => `
  <footer class="usa-footer usa-footer--big" aria-label="Footer, ${prefix}">
    <div class="grid-container usa-footer__return-to-top">
      <a href="#">Return to top</a>
    </div>
    <div class="usa-footer__primary-section">
      <div class="grid-container">
        <div class="grid-row grid-gap">
          <div class="tablet:grid-col-8">
            <nav class="usa-footer__nav" aria-label="Footer navigation">
              <div class="grid-row grid-gap-4">
                ${bigNavSections
                  .map(
                    (section) => `
                <div class="mobile-lg:grid-col-6 desktop:grid-col-3">
                  <section class="usa-footer__primary-content usa-footer__primary-content--collapsible">
                    <h4 class="usa-footer__primary-link">${section.text}</h4>
                    <ul class="usa-list usa-list--unstyled">
                      ${section.links
                        .map(
                          (linkText) => `
                      <li class="usa-footer__secondary-link">
                        <a href="javascript:void(0);">${linkText}</a>
                      </li>`,
                        )
                        .join('\n')}
                    </ul>
                  </section>
                </div>`,
                  )
                  .join('\n')}
              </div>
            </nav>
          </div>
          <div class="tablet:grid-col-4">
            <div class="usa-sign-up">
              <h3 class="usa-sign-up__heading">Sign up</h3>
              <form class="usa-form">
                <label class="usa-label" for="${prefix}-signup-email">Your email address</label>
                <input
                  class="usa-input"
                  id="${prefix}-signup-email"
                  name="email"
                  type="email"
                  autocomplete="email"
                />
                <button class="usa-button" type="submit">Sign up</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="usa-footer__secondary-section">
      <div class="grid-container">
        <div class="grid-row grid-gap">
          <div class="usa-footer__logo grid-row mobile-lg:grid-col-6 mobile-lg:grid-gap-2">
            <div class="mobile-lg:grid-col-auto">
              <p class="usa-footer__logo-heading">${nasaAddress.agencyName}</p>
            </div>
          </div>
          <div class="usa-footer__contact-links mobile-lg:grid-col-6">
            ${socialLinks()}
            ${secondaryContact()}
          </div>
        </div>
      </div>
    </div>
  </footer>`;

const allVariantBlocks = (prefix) => [
  block('Slim footer', slimFooter({ prefix: `${prefix}-slim` })),
  block('Medium footer (default)', mediumFooter({ prefix: `${prefix}-medium` })),
  block('Big footer (collapsible nav + sign-up)', bigFooter({ prefix: `${prefix}-big` })),
];

// --- Variants ---

export const Slim = {
  name: 'Slim',
  tags: ['!dev', '!test'],
  render: () => slimFooter({ prefix: 'lab-slim' }),
};

export const Medium = {
  name: 'Medium (default)',
  tags: ['!dev', '!test'],
  render: () => mediumFooter({ prefix: 'lab-medium' }),
};

export const Big = {
  name: 'Big (collapsible nav + sign-up)',
  tags: ['!dev', '!test'],
  render: () => bigFooter({ prefix: 'lab-big' }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => stack(allVariantBlocks('footer')),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => stack(allVariantBlocks(palette))),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => stack(allVariantBlocks(`hover-${palette}`))),
};
