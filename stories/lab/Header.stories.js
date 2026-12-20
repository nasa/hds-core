// ============================================================
// Header — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. The surface bridge in `base/_palettes.scss` pins it
// to the white palette (docs/ARCHITECTURE.md → "USWDS surface bridges").
//
// USWDS docs:   https://designsystem.digital.gov/components/header/
// USWDS styles: packages/usa-header/src/styles/ (header, megamenu,
//               nav container, navbar) and packages/usa-nav/src/styles/
// USWDS JS:     packages/usa-header/src/index.js, key `navigation` (required)
//
// `navigation` wires the mobile menu, its focus trap, and Escape. The
// submenu triggers are also `.usa-accordion__button`s, so `accordion` is
// listed too: on a real page its init is what starts them closed.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Header".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Header',
  parameters: {
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    ...labParams,
    uswds: ['accordion', 'navigation'],
  },
};

// --- Helpers ---

// Nav content hoisted to module scope, property named `text` (never
// `label`) so no render function holds an object array a `label:` key
// could break the Storybook indexer on (docs/DOCUMENTATION.md →
// "Parser safety for object arrays").
const missionLinks = ['Artemis', 'Mars Exploration Program', 'International Space Station', 'Earth Science Missions'];
const newsLinks = ['Image of the Day', 'Latest News', 'NASA+'];

const megaColumns = [
  { text: 'Missions', links: ['Artemis', 'Mars Exploration Program', 'International Space Station'] },
  { text: 'Science', links: ['Earth Science', 'Astrophysics', 'Heliophysics'] },
  { text: 'Multimedia', links: ['NASA+', 'NASA Images', 'NASA Podcasts'] },
  { text: 'About NASA', links: ['Leadership', 'Careers', 'Contact NASA'] },
];

const secondaryLinks = ['NASA en Español', 'Contact NASA'];

/** Skip navigation link — authored before the header, per USWDS guidance. */
const skipNav = () => `<a class="usa-skipnav" href="#main-content">Skip to main content</a>`;

/** Mobile menu backdrop — required for `init()`'s toggle to have a target. */
const overlay = () => `<div class="usa-overlay"></div>`;

/** Site title (`usa-site-title` package) — markup-only, no styles of its own. */
const siteTitle = ({ text = 'NASA', href = '/' } = {}) => `
  <div class="usa-logo">
    <em class="usa-logo__text">
      <a href="${href}" title="Home">${text}</a>
    </em>
  </div>`;

const menuBtn = () => `<button type="button" class="usa-menu-btn">Menu</button>`;

const navClose = () => `
  <button type="button" class="usa-nav__close">
    <img src="assets/img/usa-icons/close.svg" role="img" alt="Close" />
  </button>`;

/**
 * Inline search markup exactly as shown on the header docs page — the
 * standalone Search component has its own lab story and is not read or
 * modified here.
 *
 * @param {object} options
 * @param {string} options.prefix Unique id prefix for the `for`/`id` pair
 */
const searchForm = ({ prefix = 'header' } = {}) => `
  <section aria-label="Search component">
    <form class="usa-search usa-search--small" role="search">
      <label class="usa-sr-only" for="${prefix}-search-field">Search</label>
      <input class="usa-input" id="${prefix}-search-field" type="search" name="search" />
      <button class="usa-button" type="submit">
        <img src="assets/img/usa-icons-bg/search--white.svg" class="usa-search__submit-icon" alt="Search" />
      </button>
    </form>
  </section>`;

/** Plain list submenu (basic dropdown). */
const submenu = ({ id, items }) => `
  <ul id="${id}" class="usa-nav__submenu">
    ${items
      .map(
        (text) => `
    <li class="usa-nav__submenu-item">
      <a href="javascript:void(0);"><span>${text}</span></a>
    </li>`,
      )
      .join('\n')}
  </ul>`;

/** Multi-column megamenu panel. */
const megamenuPanel = (id) => `
  <div id="${id}" class="usa-nav__submenu usa-megamenu">
    <div class="grid-row grid-gap-4">
      ${megaColumns
        .map(
          (col) => `
      <div class="usa-col">
        <ul class="usa-nav__submenu-list">
          ${col.links
            .map(
              (text) => `
          <li class="usa-nav__submenu-item">
            <a href="javascript:void(0);">${text}</a>
          </li>`,
            )
            .join('\n')}
        </ul>
      </div>`,
        )
        .join('\n')}
    </div>
  </div>`;

/**
 * `usa-nav__primary` list — two dropdown sections plus one simple link.
 *
 * @param {object} options
 * @param {string} options.prefix   Unique id prefix for the submenu ids
 * @param {boolean} options.megamenu Render dropdowns as megamenu panels
 */
const primaryNav = ({ prefix = 'nav', megamenu = false } = {}) => `
  <ul class="usa-nav__primary usa-accordion">
    <li class="usa-nav__primary-item">
      <button
        type="button"
        class="usa-accordion__button usa-nav__link usa-current"
        aria-expanded="false"
        aria-controls="${prefix}-section-missions"
      >
        <span>Missions</span>
      </button>
      ${
        megamenu
          ? megamenuPanel(`${prefix}-section-missions`)
          : submenu({ id: `${prefix}-section-missions`, items: missionLinks })
      }
    </li>
    <li class="usa-nav__primary-item">
      <button
        type="button"
        class="usa-accordion__button usa-nav__link"
        aria-expanded="false"
        aria-controls="${prefix}-section-news"
      >
        <span>News &amp; Events</span>
      </button>
      ${
        megamenu ? megamenuPanel(`${prefix}-section-news`) : submenu({ id: `${prefix}-section-news`, items: newsLinks })
      }
    </li>
    <li class="usa-nav__primary-item">
      <a href="javascript:void(0);" class="usa-nav-link">
        <span>About NASA</span>
      </a>
    </li>
  </ul>`;

/**
 * Basic header — `.usa-header--basic`, dropdown menu wrapped inside
 * `.usa-nav-container` alongside the navbar.
 *
 * @param {object} options
 * @param {string} options.prefix        Unique id prefix for this copy
 * @param {string} options.siteTitleText Site title text
 * @param {boolean} options.megamenu     Render dropdowns as megamenu panels
 */
const basicHeader = ({ prefix = 'basic', siteTitleText = 'NASA', megamenu = false } = {}) => `
  ${skipNav()}
  ${overlay()}
  <header class="usa-header usa-header--basic${megamenu ? ' usa-header--megamenu' : ''}" aria-label="Header, ${prefix}">
    <div class="usa-nav-container">
      <div class="usa-navbar">
        ${siteTitle({ text: siteTitleText })}
        ${menuBtn()}
      </div>
      <nav aria-label="Primary navigation, ${prefix}" class="usa-nav">
        ${navClose()}
        ${primaryNav({ prefix, megamenu })}
        ${searchForm({ prefix })}
      </nav>
    </div>
  </header>`;

/**
 * Extended header — `.usa-header--extended`, navbar outside the nav,
 * secondary links + search inside `.usa-nav__secondary`. Never gets
 * `.usa-header--megamenu` — the docs' extended-with-megamenu markup
 * omits that modifier; `.usa-header--extended .usa-megamenu.usa-nav__submenu`
 * positioning (`_usa-header.scss`) applies without it.
 *
 * @param {object} options
 * @param {string} options.prefix        Unique id prefix for this copy
 * @param {string} options.siteTitleText Site title text
 * @param {boolean} options.megamenu     Render dropdowns as megamenu panels
 */
const extendedHeader = ({ prefix = 'extended', siteTitleText = 'NASA', megamenu = false } = {}) => `
  ${skipNav()}
  ${overlay()}
  <header class="usa-header usa-header--extended" aria-label="Header, ${prefix}">
    <div class="usa-navbar">
      ${siteTitle({ text: siteTitleText })}
      ${menuBtn()}
    </div>
    <nav aria-label="Primary navigation, ${prefix}" class="usa-nav">
      <div class="usa-nav__inner">
        ${navClose()}
        ${primaryNav({ prefix, megamenu })}
        <div class="usa-nav__secondary">
          <ul class="usa-nav__secondary-links">
            ${secondaryLinks
              .map((text) => `<li class="usa-nav__secondary-item"><a href="javascript:void(0);">${text}</a></li>`)
              .join('\n')}
          </ul>
          ${searchForm({ prefix })}
        </div>
      </div>
    </nav>
  </header>`;

const siteTitleArgTypes = {
  siteTitleText: { control: 'text', name: 'Site title' },
};

// --- Variants ---

export const Basic = {
  name: 'Basic header',
  tags: ['!dev', '!test'],
  args: { siteTitleText: 'NASA' },
  argTypes: siteTitleArgTypes,
  render: (args = {}) => basicHeader({ ...args, prefix: 'basic' }),
};

export const BasicMegamenu = {
  name: 'Basic header with megamenu',
  tags: ['!dev', '!test'],
  render: () => basicHeader({ prefix: 'basic-mega', megamenu: true }),
};

export const Extended = {
  name: 'Extended header',
  tags: ['!dev', '!test'],
  args: { siteTitleText: 'NASA' },
  argTypes: siteTitleArgTypes,
  render: (args = {}) => extendedHeader({ ...args, prefix: 'extended' }),
};

export const ExtendedMegamenu = {
  name: 'Extended header with megamenu',
  tags: ['!dev', '!test'],
  render: () => extendedHeader({ prefix: 'extended-mega', megamenu: true }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Basic header', basicHeader({ prefix: 'header-basic' })),
      block('Basic header with megamenu', basicHeader({ prefix: 'header-basic-mega', megamenu: true })),
      block('Extended header', extendedHeader({ prefix: 'header-extended' })),
      block('Extended header with megamenu', extendedHeader({ prefix: 'header-extended-mega', megamenu: true })),
    ]),
};

// --- Palette accessibility tests ---
//
// `labPaletteRender` rather than `paletteRender`: every variant carries
// `id`/`aria-controls` (submenus) and `for`/`id` (search field), so the
// six stacked palette copies need six id namespaces. The header is
// pinned to the white palette by the surface bridge in
// `base/_palettes.scss`, so these six should render near-identically —
// that sameness is the expected result, not a rendering failure (see
// stories/lab/Footer.stories.js and Banner.stories.js for the same
// pattern on peer bridged components).

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Basic header', basicHeader({ prefix: `${palette}-basic` })),
      block('Basic header with megamenu', basicHeader({ prefix: `${palette}-basic-mega`, megamenu: true })),
      block('Extended header', extendedHeader({ prefix: `${palette}-extended` })),
      block('Extended header with megamenu', extendedHeader({ prefix: `${palette}-extended-mega`, megamenu: true })),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Basic header', basicHeader({ prefix: `hover-${palette}-basic` })),
      block('Basic header with megamenu', basicHeader({ prefix: `hover-${palette}-basic-mega`, megamenu: true })),
      block('Extended header', extendedHeader({ prefix: `hover-${palette}-extended` })),
      block(
        'Extended header with megamenu',
        extendedHeader({ prefix: `hover-${palette}-extended-mega`, megamenu: true }),
      ),
    ]),
  ),
};
