// ============================================================
// Tag — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none.
//
// USWDS docs:   https://designsystem.digital.gov/components/tag/
// USWDS styles: packages/usa-tag/src/styles/_usa-tag.scss
// USWDS JS:     none
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Tag".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, paletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Tag',
  parameters: labParams,
};

// --- Helpers ---

/**
 * @param {object} options
 * @param {string} options.text Tag content
 * @param {boolean} options.big Apply `.usa-tag--big`
 */
const tag = ({ text = 'Earth Science', big = false } = {}) =>
  `<span class="usa-tag${big ? ' usa-tag--big' : ''}">${text}</span>`;

/** A row of tags as they appear on a dataset or mission listing. */
const tagRow = (items) => `
  <div style="display: flex; flex-wrap: wrap; align-items: center;">
    ${items.map((text) => tag({ text })).join('\n')}
  </div>`;

const missionDivisionTags = ['Planetary Science', 'Astrophysics', 'Heliophysics', 'Earth Science'];
const dataTypeTags = ['Imagery', 'Spectral Data', 'Radar', 'In Situ Measurements', 'Ephemeris'];

const contentArgTypes = {
  text: { control: 'text', name: 'Tag text' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    text: 'Earth Science',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => tag(args),
};

export const Big = {
  name: 'Big',
  tags: ['!dev', '!test'],
  args: {
    text: 'Active Mission',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => tag({ ...args, big: true }),
};

export const InlineText = {
  name: 'Inline in body text',
  tags: ['!dev', '!test'],
  render: () => `
    <p>
      The Europa Clipper spacecraft carries instruments spanning the
      ${tag({ text: 'Planetary Science' })} and ${tag({ text: 'Astrophysics' })}
      divisions, and its returned products are catalogued as
      ${tag({ text: 'Imagery' })} and ${tag({ text: 'Spectral Data' })} in the
      Planetary Data System.
    </p>`,
};

export const Collection = {
  name: 'Collection (row of tags)',
  tags: ['!dev', '!test'],
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div>
        <p style="margin: 0 0 0.5rem;"><strong>Science divisions</strong></p>
        ${tagRow(missionDivisionTags)}
      </div>
      <div>
        <p style="margin: 0 0 0.5rem;"><strong>Data types</strong></p>
        ${tagRow(dataTypeTags)}
      </div>
    </div>`,
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    stack([
      block('Default', tag({ ...args })),
      block('Big', tag({ text: 'Active Mission', big: true })),
      block(
        'Inline in body text',
        `<p>
          The Europa Clipper spacecraft carries instruments spanning the
          ${tag({ text: 'Planetary Science' })} and ${tag({ text: 'Astrophysics' })}
          divisions, and its returned products are catalogued as
          ${tag({ text: 'Imagery' })} and ${tag({ text: 'Spectral Data' })} in the
          Planetary Data System.
        </p>`,
      ),
      block(
        'Collection (row of tags)',
        `<div style="display: flex; flex-direction: column; gap: 1rem;">
          <div>
            <p style="margin: 0 0 0.5rem;"><strong>Science divisions</strong></p>
            ${tagRow(missionDivisionTags)}
          </div>
          <div>
            <p style="margin: 0 0 0.5rem;"><strong>Data types</strong></p>
            ${tagRow(dataTypeTags)}
          </div>
        </div>`,
      ),
    ]),
};

// --- Palette accessibility tests ---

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
