// ============================================================
// Search — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on `.usa-search`. Its input and button are themed
// `.usa-input` and `.usa-button`, joined by an unthemed wrapper.
//
// USWDS docs:   https://designsystem.digital.gov/components/search/
// USWDS styles: packages/usa-search/src/styles/_usa-search.scss
// USWDS JS:     none needed here. Its init only drives the collapsible search
//               button in the extended header, which these stories don't use.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Search".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Search',
  parameters: labParams,
};

// --- Helpers ---

/**
 * @param {object} options
 * @param {string} options.prefix      Unique id prefix for this copy
 * @param {string} options.labelText   Visually-hidden `<label>` text
 * @param {string} options.placeholder Input placeholder text
 * @param {string} options.variant     '' | 'usa-search--big' | 'usa-search--small'
 */
const search = ({ prefix = 'search', labelText = 'Search', placeholder = '', variant = '' } = {}) => {
  const showText = variant !== 'usa-search--small';
  return `
  <form class="usa-search ${variant}" role="search">
    <label class="usa-sr-only" for="${prefix}-field">${labelText}</label>
    <input
      class="usa-input"
      id="${prefix}-field"
      type="search"
      name="search"
      placeholder="${placeholder}"
    />
    <button class="usa-button" type="submit">
      ${showText ? '<span class="usa-search__submit-text">Search </span>' : ''}
      <img src="assets/img/usa-icons-bg/search--white.svg" class="usa-search__submit-icon" alt="Search" />
    </button>
  </form>`;
};

const contentArgTypes = {
  labelText: { control: 'text', name: 'Label (visually hidden)' },
  placeholder: { control: 'text', name: 'Placeholder' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    prefix: 'default',
    labelText: 'Search',
    placeholder: 'Search NASA.gov',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => search(args),
};

export const Big = {
  name: 'Big',
  tags: ['!dev', '!test'],
  args: {
    prefix: 'big',
    labelText: 'Search',
    placeholder: 'Search missions, data, and imagery',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => search({ ...args, variant: 'usa-search--big' }),
};

export const Small = {
  name: 'Small (icon only)',
  tags: ['!dev', '!test'],
  args: {
    prefix: 'small',
    labelText: 'Search',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => search({ ...args, variant: 'usa-search--small' }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Default', search({ prefix: 'search-default', placeholder: 'Search NASA.gov' })),
      block(
        'Big',
        search({ prefix: 'search-big', placeholder: 'Search missions, data, and imagery', variant: 'usa-search--big' }),
      ),
      block('Small (icon only)', search({ prefix: 'search-small', variant: 'usa-search--small' })),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Default', search({ prefix: `${palette}-default`, placeholder: 'Search NASA.gov' })),
      block(
        'Big',
        search({
          prefix: `${palette}-big`,
          placeholder: 'Search missions, data, and imagery',
          variant: 'usa-search--big',
        }),
      ),
      block('Small (icon only)', search({ prefix: `${palette}-small`, variant: 'usa-search--small' })),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Default', search({ prefix: `${palette}-hover-default`, placeholder: 'Search NASA.gov' })),
      block(
        'Big',
        search({
          prefix: `${palette}-hover-big`,
          placeholder: 'Search missions, data, and imagery',
          variant: 'usa-search--big',
        }),
      ),
      block('Small (icon only)', search({ prefix: `${palette}-hover-small`, variant: 'usa-search--small' })),
    ]),
  ),
};
