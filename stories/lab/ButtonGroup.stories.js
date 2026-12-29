// ============================================================
// Button Group — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the group. The buttons inside it are fully themed
// `.usa-button`s, so this is themed parts in an unthemed container.
//
// USWDS docs:   https://designsystem.digital.gov/components/button-group/
// USWDS styles: packages/usa-button-group/src/styles/_usa-button-group.scss
// USWDS JS:     none
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Button Group".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, paletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Button Group',
  parameters: labParams,
};

// --- Helpers ---

/**
 * @param {object} options
 * @param {string} options.text     Button label
 * @param {string} options.classes  `.usa-button` + modifier classes
 * @param {boolean} options.disabled Native disabled attribute
 */
const groupItem = ({ text = 'Continue', classes = 'usa-button', disabled = false } = {}) => `
    <li class="usa-button-group__item">
      <button type="button" class="${classes}"${disabled ? ' disabled="disabled"' : ''}>${text}</button>
    </li>`;

/**
 * @param {object} options
 * @param {Array<{text: string, classes: string, disabled?: boolean}>} options.items
 * @param {boolean} options.segmented Add `usa-button-group--segmented`
 */
const buttonGroup = ({ items = [], segmented = false } = {}) => `
  <ul class="usa-button-group${segmented ? ' usa-button-group--segmented' : ''}">
    ${items.map((item) => groupItem(item)).join('')}
  </ul>`;

const contentArgTypes = {
  backText: { control: 'text', name: 'Back label' },
  continueText: { control: 'text', name: 'Continue label' },
};

const cameraViews = [
  { key: 'navcam', text: 'Navcam' },
  { key: 'hazcam', text: 'Hazcam' },
  { key: 'mastcam', text: 'Mastcam-Z' },
];

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    backText: 'Back',
    continueText: 'Continue',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => {
    const { backText = 'Back', continueText = 'Continue' } = args;
    return buttonGroup({
      items: [
        { text: backText, classes: 'usa-button usa-button--outline' },
        { text: continueText, classes: 'usa-button' },
      ],
    });
  },
};

export const Segmented = {
  name: 'Segmented (current / non-current)',
  tags: ['!dev', '!test'],
  args: { current: 'navcam' },
  argTypes: {
    current: {
      control: 'select',
      options: cameraViews.map((v) => v.key),
      name: 'Current view',
    },
  },
  render: (args = {}) => {
    const { current = 'navcam' } = args;
    return buttonGroup({
      segmented: true,
      items: cameraViews.map((v) => ({
        text: v.text,
        classes: `usa-button${v.key === current ? '' : ' usa-button--outline'}`,
      })),
    });
  },
};

export const SegmentedOutline = {
  name: 'Segmented, all outline',
  tags: ['!dev', '!test'],
  render: () =>
    buttonGroup({
      segmented: true,
      items: [
        { text: '24 hours', classes: 'usa-button usa-button--outline' },
        { text: '7 sols', classes: 'usa-button usa-button--outline' },
        { text: '30 sols', classes: 'usa-button usa-button--outline' },
      ],
    }),
};

export const SegmentedSecondary = {
  name: 'Segmented, secondary (blue)',
  tags: ['!dev', '!test'],
  render: () =>
    buttonGroup({
      segmented: true,
      items: [
        { text: 'Elevation', classes: 'usa-button usa-button--secondary' },
        { text: 'Temperature', classes: 'usa-button usa-button--secondary' },
        { text: 'Vegetation', classes: 'usa-button usa-button--secondary' },
      ],
    }),
};

export const SegmentedDisabled = {
  name: 'Segmented, disabled item',
  tags: ['!dev', '!test'],
  render: () =>
    buttonGroup({
      segmented: true,
      items: [
        { text: 'Visible', classes: 'usa-button' },
        { text: 'Infrared', classes: 'usa-button usa-button--outline' },
        { text: 'Thermal', classes: 'usa-button usa-button--outline', disabled: true },
      ],
    }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block(
        'Default',
        buttonGroup({
          items: [
            { text: 'Back', classes: 'usa-button usa-button--outline' },
            { text: 'Continue', classes: 'usa-button' },
          ],
        }),
      ),
      block(
        'Segmented (current / non-current)',
        buttonGroup({
          segmented: true,
          items: cameraViews.map((v) => ({
            text: v.text,
            classes: `usa-button${v.key === 'navcam' ? '' : ' usa-button--outline'}`,
          })),
        }),
      ),
      block(
        'Segmented, all outline',
        buttonGroup({
          segmented: true,
          items: [
            { text: '24 hours', classes: 'usa-button usa-button--outline' },
            { text: '7 sols', classes: 'usa-button usa-button--outline' },
            { text: '30 sols', classes: 'usa-button usa-button--outline' },
          ],
        }),
      ),
      block(
        'Segmented, secondary (blue)',
        buttonGroup({
          segmented: true,
          items: [
            { text: 'Elevation', classes: 'usa-button usa-button--secondary' },
            { text: 'Temperature', classes: 'usa-button usa-button--secondary' },
            { text: 'Vegetation', classes: 'usa-button usa-button--secondary' },
          ],
        }),
      ),
      block(
        'Segmented, disabled item',
        buttonGroup({
          segmented: true,
          items: [
            { text: 'Visible', classes: 'usa-button' },
            { text: 'Infrared', classes: 'usa-button usa-button--outline' },
            { text: 'Thermal', classes: 'usa-button usa-button--outline', disabled: true },
          ],
        }),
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
