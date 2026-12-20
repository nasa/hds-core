// ============================================================
// Range Slider — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none.
//
// USWDS docs:   https://designsystem.digital.gov/components/range-slider/
// USWDS styles: packages/usa-range/src/styles/_usa-range.scss
// USWDS JS:     packages/usa-range/src/index.js (required)
//
// `init()` adds the visible value readout and builds `aria-valuetext`
// from `data-text-unit` and `data-text-preposition`. Without it there is
// no readout.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Range Slider".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import {
  disabledAttr,
  block,
  labParams,
  labPaletteHoverParams,
  labPaletteParams,
  stack,
  labPaletteRender,
} from './labHelpers';

export default {
  title: 'Components/Range Slider',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['range'],
  },
};

// --- Helpers ---

/**
 * A range slider, in its pre-enhancement form.
 *
 * `init()` (see header comment) wraps this input in `.usa-range__wrapper`
 * and adds the `.usa-range__value` readout, so the markup here is what
 * an author writes, not what ends up in the DOM after Storybook mounts.
 *
 * @param {object} options
 * @param {string} options.prefix      Unique id prefix — see "Unique IDs"
 * @param {string} options.labelText   `<label>` text
 * @param {string} options.hint        `.usa-hint` text (omit to skip the hint)
 * @param {number|string} options.min  `min` attribute
 * @param {number|string} options.max  `max` attribute
 * @param {number|string} options.step `step` attribute
 * @param {number|string} options.value `value` attribute
 * @param {string} options.unit        `data-text-unit` for the aria-valuetext callout
 * @param {string} options.preposition `data-text-preposition` (default "of")
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const range = ({
  prefix = 'range',
  labelText = 'Thruster throttle',
  hint = 'Move the slider to change the value',
  min = 0,
  max = 100,
  step = 1,
  value = 50,
  unit = '',
  preposition = '',
  disabledState = '',
} = {}) => {
  const hintId = `${prefix}-hint`;
  return `
  <form class="usa-form">
    <label class="usa-label" for="${prefix}-input">${labelText}</label>
    ${hint ? `<span class="usa-hint" id="${hintId}">${hint}</span>` : ''}
    <input
      id="${prefix}-input"
      class="usa-range"
      type="range"
      min="${min}"
      max="${max}"
      step="${step}"
      value="${value}"
      ${hint ? `aria-describedby="${hintId}"` : ''}
      ${unit ? `data-text-unit="${unit}"` : ''}
      ${preposition ? `data-text-preposition="${preposition}"` : ''}
      ${disabledAttr(disabledState)}
    />
  </form>`;
};

const rangeArgTypes = {
  labelText: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Hint' },
  min: { control: 'text', name: 'Min' },
  max: { control: 'text', name: 'Max' },
  step: { control: 'text', name: 'Step' },
  value: { control: 'text', name: 'Value' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    prefix: 'default',
    labelText: 'Thruster throttle',
    hint: 'Move the slider to change the value',
    min: 0,
    max: 100,
    step: 1,
    value: 50,
  },
  argTypes: rangeArgTypes,
  render: (args = {}) => range({ prefix: 'default', ...args }),
};

export const MinMaxStep = {
  name: 'Min/max/step',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Orbital altitude (km)',
    hint: 'Move the slider to change the value',
    min: 160,
    max: 400,
    step: 20,
    value: 260,
  },
  argTypes: rangeArgTypes,
  render: (args = {}) => range({ prefix: 'min-max-step', ...args }),
};

export const WithValuetextCallout = {
  name: 'With aria-valuetext callout',
  tags: ['!dev', '!test'],
  render: () =>
    range({
      prefix: 'valuetext',
      labelText: 'Thruster throttle',
      hint: 'Move the slider to change the value',
      min: 0,
      max: 100,
      step: 5,
      value: 50,
      unit: 'percent',
    }),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block(
        'Disabled',
        range({
          prefix: 'disabled',
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        range({
          prefix: 'aria-disabled',
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block(
        'Default',
        range({ prefix: 'range-slider-default', labelText: 'Thruster throttle', min: 0, max: 100, step: 1, value: 50 }),
      ),
      block(
        'Min/max/step',
        range({
          prefix: 'range-slider-min-max-step',
          labelText: 'Orbital altitude (km)',
          min: 160,
          max: 400,
          step: 20,
          value: 260,
        }),
      ),
      block(
        'With aria-valuetext callout',
        range({
          prefix: 'range-slider-valuetext',
          labelText: 'Thruster throttle',
          min: 0,
          max: 100,
          step: 5,
          value: 50,
          unit: 'percent',
        }),
      ),
      block(
        'Disabled',
        range({
          prefix: 'range-slider-disabled',
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        range({
          prefix: 'range-slider-aria-disabled',
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block(
        'Default',
        range({ prefix: `${palette}-default`, labelText: 'Thruster throttle', min: 0, max: 100, step: 1, value: 50 }),
      ),
      block(
        'Min/max/step',
        range({
          prefix: `${palette}-min-max-step`,
          labelText: 'Orbital altitude (km)',
          min: 160,
          max: 400,
          step: 20,
          value: 260,
        }),
      ),
      block(
        'With aria-valuetext callout',
        range({
          prefix: `${palette}-valuetext`,
          labelText: 'Thruster throttle',
          min: 0,
          max: 100,
          step: 5,
          value: 50,
          unit: 'percent',
        }),
      ),
      block(
        'Disabled',
        range({
          prefix: `${palette}-disabled`,
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        range({
          prefix: `${palette}-aria-disabled`,
          labelText: 'Thruster throttle (locked)',
          hint: 'This control is locked during ascent',
          min: 0,
          max: 100,
          step: 1,
          value: 100,
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: PaletteA11y.render,
};
